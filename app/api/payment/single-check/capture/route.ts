import { NextRequest, NextResponse } from 'next/server';
import { capturePayPalOrder } from '@/lib/paypal';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { grantSingleCheckCredits } from '@/lib/db/credits';

export async function GET(request: NextRequest) {
  const orderId = request.nextUrl.searchParams.get('token');
  if (!orderId) return NextResponse.redirect(new URL('/pricing?payment=missing_order', request.url));

  try {
    const { env } = getCloudflareContext();
    const payment = await env.DB.prepare(
      `SELECT id, user_id, status FROM payments
       WHERE paypal_order_id = ? AND product_type = 'single_check'`
    ).bind(orderId).first<{ id: string; user_id: string; status: string }>();
    if (!payment) return NextResponse.redirect(new URL('/pricing?payment=unknown_order', request.url));

    if (payment.status !== 'completed') {
      const captured = await capturePayPalOrder(orderId);
      if (captured.status !== 'COMPLETED') {
        return NextResponse.redirect(new URL('/pricing?payment=not_completed', request.url));
      }
      const capture = captured.purchase_units?.[0]?.payments?.captures?.[0];
      const result = await env.DB.prepare(
        `UPDATE payments
         SET status = 'completed', paypal_capture_id = ?, updated_at = CURRENT_TIMESTAMP
         WHERE id = ? AND status <> 'completed'`
      ).bind(capture?.id ?? null, payment.id).run();
      const changed = (result.meta as { changes?: number } | undefined)?.changes ?? 0;
      if (changed > 0) {
        await grantSingleCheckCredits(env.DB, payment.user_id);
      }
    }

    return NextResponse.redirect(new URL('/pricing?payment=success&product=single_check', request.url));
  } catch (error) {
    console.error('Single Check capture error:', error);
    return NextResponse.redirect(new URL('/pricing?payment=verification_failed', request.url));
  }
}
