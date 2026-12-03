import { NextResponse } from 'next/server';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { createRuntimeAuth } from '@/lib/auth-runtime';

export async function GET() {
  try {
    const { auth } = createRuntimeAuth();
    const session = await auth();
    const userId = session?.user?.id;
    if (!userId) return NextResponse.json({ success: false, code: 'AUTH_REQUIRED', error: 'Sign in to view report history.' }, { status: 401 });

    const { env } = getCloudflareContext();
    const entitlement = await env.DB.prepare(`
      SELECT final_report_enabled, report_history_retention_days
      FROM users WHERE id = ?
    `).bind(userId).first<{ final_report_enabled: number; report_history_retention_days: number | null }>();
    if (!entitlement?.final_report_enabled || entitlement.report_history_retention_days === 0) {
      return NextResponse.json({ success: false, code: 'HISTORY_NOT_INCLUDED', error: 'Report history is not included in your current plan.' }, { status: 403 });
    }

    const retention = entitlement.report_history_retention_days;
    const rows = await env.DB.prepare(`
      SELECT id, brand_name, status, readiness_status, created_at, completed_at
      FROM logo_checks
      WHERE user_id = ?
        AND (? IS NULL OR created_at >= datetime('now', ?))
      ORDER BY created_at DESC
    `).bind(userId, retention, retention === null ? null : `-${retention} days`).all();
    return NextResponse.json({ success: true, data: rows.results, retention_days: retention });
  } catch (error) {
    console.error('Report history fetch error', error instanceof Error ? error.name : 'UnknownError');
    return NextResponse.json({ success: false, error: 'Report history is temporarily unavailable.' }, { status: 503 });
  }
}
