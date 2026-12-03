import { NextResponse } from 'next/server';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { createRuntimeAuth } from '@/lib/auth-runtime';
import { getUserById } from '@/lib/db/users';
import { PLAN_CONFIG, planIdForUser } from '@/lib/entitlements';

export async function GET() {
  try {
    const { auth } = createRuntimeAuth();
    const session = await auth();
    const userId = session?.user?.id;
    if (!userId) return NextResponse.json({ success: false, error: 'Authentication required' }, { status: 401 });

    const { env } = getCloudflareContext();
    const user = await getUserById(userId);
    if (!user) return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 });

    const row = await env.DB.prepare(`
      SELECT credit_balance, monthly_credit_balance, single_check_credits,
             billing_type, subscription_status, usage_period_start AS current_period_start,
             usage_period_end AS current_period_end,
             report_history_retention_days, pdf_export_enabled, final_report_enabled,
             client_ready_report_enabled, priority_queue_enabled
      FROM users WHERE id = ?
    `).bind(userId).first<{
      credit_balance: number;
      monthly_credit_balance: number;
      single_check_credits: number;
      billing_type: 'none' | 'one_time' | 'subscription';
      subscription_status: 'none' | 'active' | 'past_due' | 'cancelled' | 'expired';
      current_period_start: string | null;
      current_period_end: string | null;
      report_history_retention_days: number | null;
      pdf_export_enabled: number;
      final_report_enabled: number;
      client_ready_report_enabled: number;
      priority_queue_enabled: number;
    }>();
    if (!row) return NextResponse.json({ success: false, error: 'Entitlements unavailable' }, { status: 503 });

    const planId = planIdForUser(user.tier, row.single_check_credits);
    const plan = PLAN_CONFIG[planId];
    return NextResponse.json({
      success: true,
      data: {
        planId,
        monthlyCredits: plan.monthlyCredits,
        creditBalance: row.credit_balance,
        quickReviewCost: 4,
        completeCheckCost: 40,
        pdfExportEnabled: Boolean(row.pdf_export_enabled),
        finalReportEnabled: Boolean(row.final_report_enabled),
        clientReadyReportEnabled: Boolean(row.client_ready_report_enabled),
        historyRetentionDays: row.report_history_retention_days,
        priorityQueue: Boolean(row.priority_queue_enabled),
        billingType: row.billing_type,
        subscriptionStatus: row.subscription_status,
        currentPeriodStart: row.current_period_start,
        currentPeriodEnd: row.current_period_end,
        oneTimeCredits: row.single_check_credits,
        monthlyCreditBalance: row.monthly_credit_balance,
      },
    });
  } catch (error) {
    console.error('Entitlements API error:', error instanceof Error ? error.message : 'UnknownError');
    return NextResponse.json({ success: false, error: 'Unable to load entitlements' }, { status: 503 });
  }
}
