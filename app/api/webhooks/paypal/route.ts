/** PayPal webhook handler with idempotent event processing. */
import { NextRequest, NextResponse } from 'next/server';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { getPayPalSubscription, getPayPalAccessToken, getPayPalApiUrl } from '@/lib/paypal';
import { PLAN_CONFIG, type PaidTier } from '@/lib/entitlements';

const EVENTS = {
  ACTIVATED: 'BILLING.SUBSCRIPTION.ACTIVATED',
  CANCELLED: 'BILLING.SUBSCRIPTION.CANCELLED',
  EXPIRED: 'BILLING.SUBSCRIPTION.EXPIRED',
  SUSPENDED: 'BILLING.SUBSCRIPTION.SUSPENDED',
  PAYMENT_COMPLETED: 'PAYMENT.SALE.COMPLETED',
  PAYMENT_FAILED: 'PAYMENT.SALE.DENIED',
} as const;

type PayPalEvent = {
  id?: string;
  event_type: string;
  create_time?: string;
  resource: {
    id: string;
    status?: string;
    billing_agreement_id?: string;
    billing_info?: { next_billing_time?: string };
  };
};

async function verifyWebhook(request: NextRequest, body: string): Promise<boolean> {
  const { env } = getCloudflareContext();
  const webhookId = env.PAYPAL_WEBHOOK_ID;
  if (!webhookId) return false;
  const headers = {
    'auth_algo': request.headers.get('paypal-auth-algo') ?? '',
    'cert_url': request.headers.get('paypal-cert-url') ?? '',
    'transmission_id': request.headers.get('paypal-transmission-id') ?? '',
    'transmission_sig': request.headers.get('paypal-transmission-sig') ?? '',
    'transmission_time': request.headers.get('paypal-transmission-time') ?? '',
  };
  if (Object.values(headers).some((value) => !value)) return false;
  const token = await getPayPalAccessToken();
  const response = await fetch(`${getPayPalApiUrl()}/v1/notifications/verify-webhook-signature`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...headers, webhook_id: webhookId, webhook_event: JSON.parse(body) }),
  });
  if (!response.ok) return false;
  const result = await response.json() as { verification_status?: string };
  return result.verification_status === 'SUCCESS';
}

async function claimEvent(db: D1Database, event: PayPalEvent): Promise<boolean> {
  const eventId = event.id ?? `${event.event_type}:${event.resource.id}:${event.create_time ?? ''}`;
  const result = await db.prepare(
    `INSERT OR IGNORE INTO paypal_webhook_events (event_id, event_type, resource_id)
     VALUES (?, ?, ?)`
  ).bind(eventId, event.event_type, event.resource.id).run();
  return ((result.meta as { changes?: number } | undefined)?.changes ?? 0) > 0;
}

async function markEvent(db: D1Database, event: PayPalEvent, status: 'processed' | 'failed', error?: string) {
  const eventId = event.id ?? `${event.event_type}:${event.resource.id}:${event.create_time ?? ''}`;
  await db.prepare(
    `UPDATE paypal_webhook_events SET status = ?, processed_at = CURRENT_TIMESTAMP, error_message = ? WHERE event_id = ?`
  ).bind(status, error ?? null, eventId).run();
}

export async function POST(request: NextRequest) {
  const body = await request.text();
  let event: PayPalEvent;
  try { event = JSON.parse(body) as PayPalEvent; } catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }); }

  try {
    if (!(await verifyWebhook(request, body))) return NextResponse.json({ error: 'Invalid webhook signature' }, { status: 401 });
    const { env } = getCloudflareContext();
    const db = env.DB;
    if (!(await claimEvent(db, event))) return NextResponse.json({ received: true, duplicate: true });

    const subscriptionId = event.resource.billing_agreement_id ?? event.resource.id;
    if (event.event_type === EVENTS.ACTIVATED) {
      const paypalSubscription = await getPayPalSubscription(subscriptionId);
      const record = await db.prepare(
        `SELECT id, user_id, tier FROM subscriptions WHERE paypal_subscription_id = ?`
      ).bind(subscriptionId).first<{ id: string; user_id: string; tier: PaidTier }>();
      if (record) {
        const periodEnd = paypalSubscription.billing_info?.next_billing_time ?? event.resource.billing_info?.next_billing_time ?? null;
        await db.prepare(
          `UPDATE subscriptions SET status = 'active', current_period_start = CURRENT_TIMESTAMP,
           current_period_end = ?, updated_at = CURRENT_TIMESTAMP WHERE paypal_subscription_id = ?`
        ).bind(periodEnd, subscriptionId).run();
        await db.prepare(
          `UPDATE users SET tier = ?, subscription_status = 'active', billing_type = 'subscription',
           monthly_credit_balance = ?, credit_balance = credit_balance - monthly_credit_balance + ?,
           pdf_export_enabled = 1, final_report_enabled = 1,
           client_ready_report_enabled = ?, priority_queue_enabled = ?,
           report_history_retention_days = ?, complete_check_used_this_month = 0,
           quick_review_used_this_month = 0, usage_period_start = CURRENT_TIMESTAMP,
           usage_period_end = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`
        ).bind(
          record.tier,
          PLAN_CONFIG[record.tier].monthlyCredits,
          PLAN_CONFIG[record.tier].monthlyCredits,
          record.tier === 'pro' ? 1 : 0,
          record.tier === 'pro' ? 1 : 0,
          PLAN_CONFIG[record.tier].historyRetentionDays,
          periodEnd,
          record.user_id,
        ).run();
      }
    } else if (event.event_type === EVENTS.CANCELLED) {
      // Cancellation is effective at the end of the paid period; do not revoke now.
      await db.prepare(
        `UPDATE subscriptions SET status = 'cancelled', cancel_at_period_end = 1,
         canceled_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP WHERE paypal_subscription_id = ?`
      ).bind(subscriptionId).run();
      await db.prepare(
        `UPDATE users SET subscription_status = 'cancelled', updated_at = CURRENT_TIMESTAMP
         WHERE id = (SELECT user_id FROM subscriptions WHERE paypal_subscription_id = ?)`
      ).bind(subscriptionId).run();
    } else if (event.event_type === EVENTS.EXPIRED) {
      await db.prepare(
        `UPDATE subscriptions SET status = 'expired', updated_at = CURRENT_TIMESTAMP WHERE paypal_subscription_id = ?`
      ).bind(subscriptionId).run();
      await db.prepare(
        `UPDATE users SET tier = 'free', subscription_status = 'expired', billing_type = 'none',
         monthly_credit_balance = 0, credit_balance = credit_balance - monthly_credit_balance,
         pdf_export_enabled = 0, final_report_enabled = 0, client_ready_report_enabled = 0,
         priority_queue_enabled = 0, report_history_retention_days = 0,
         complete_check_used_this_month = 0, quick_review_used_this_month = 0,
         updated_at = CURRENT_TIMESTAMP WHERE id =
         (SELECT user_id FROM subscriptions WHERE paypal_subscription_id = ?)`
      ).bind(subscriptionId).run();
    } else if (event.event_type === EVENTS.SUSPENDED) {
      await db.prepare(
        `UPDATE subscriptions SET status = 'past_due', updated_at = CURRENT_TIMESTAMP WHERE paypal_subscription_id = ?`
      ).bind(subscriptionId).run();
      await db.prepare(
        `UPDATE users SET subscription_status = 'past_due', updated_at = CURRENT_TIMESTAMP WHERE id =
         (SELECT user_id FROM subscriptions WHERE paypal_subscription_id = ?)`
      ).bind(subscriptionId).run();
    } else if (event.event_type === EVENTS.PAYMENT_COMPLETED) {
      const record = await db.prepare(
        `SELECT id, user_id, tier FROM subscriptions WHERE paypal_subscription_id = ?`
      ).bind(subscriptionId).first<{ id: string; user_id: string; tier: PaidTier }>();
      if (record) {
        const amount = PLAN_CONFIG[record.tier].price;
        await db.prepare(
          `INSERT OR IGNORE INTO payments
           (id, user_id, subscription_id, paypal_order_id, amount, status, tier, billing_cycle, product_type, paypal_event_id)
           VALUES (?, ?, ?, ?, ?, 'completed', ?, 'monthly', 'subscription', ?)`
        ).bind(`payment_${event.id ?? event.resource.id}`, record.user_id, record.id, event.resource.id, amount, record.tier, event.id ?? null).run();
        const nextPeriod = event.resource.billing_info?.next_billing_time ?? null;
        await db.prepare(
          `UPDATE users SET tier = ?, subscription_status = 'active', billing_type = 'subscription',
           monthly_credit_balance = ?, credit_balance = credit_balance - monthly_credit_balance + ?,
           pdf_export_enabled = 1, final_report_enabled = 1,
           client_ready_report_enabled = ?, priority_queue_enabled = ?,
           report_history_retention_days = ?, complete_check_used_this_month = 0,
           quick_review_used_this_month = 0, usage_period_start = CURRENT_TIMESTAMP,
           usage_period_end = COALESCE(?, usage_period_end), updated_at = CURRENT_TIMESTAMP WHERE id = ?`
        ).bind(
          record.tier,
          PLAN_CONFIG[record.tier].monthlyCredits,
          PLAN_CONFIG[record.tier].monthlyCredits,
          record.tier === 'pro' ? 1 : 0,
          record.tier === 'pro' ? 1 : 0,
          PLAN_CONFIG[record.tier].historyRetentionDays,
          nextPeriod,
          record.user_id,
        ).run();
      }
    }

    await markEvent(db, event, 'processed');
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('PayPal webhook error:', error);
    try {
      const { env } = getCloudflareContext();
      await markEvent(env.DB, event, 'failed', error instanceof Error ? error.message : 'Unknown error');
    } catch (markError) { console.error('Failed to mark webhook event:', markError); }
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 });
  }
}
