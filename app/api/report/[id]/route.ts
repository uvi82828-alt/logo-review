/** Report API Endpoint - reads the real seven-day report stored by /api/analyze. */
import { NextRequest, NextResponse } from 'next/server';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { createRuntimeAuth } from '@/lib/auth-runtime';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { env } = getCloudflareContext();
    const { id } = await params;

    // Complete Logo Check reports are D1 records and require both ownership and
    // an active Final Report entitlement. Keep the legacy KV branch below intact
    // for seven-day Quick Logo Review reports.
    const completeReport = await env.DB.prepare(`
      SELECT id, user_id, brand_name, status, readiness_status, summary_json, created_at, completed_at
      FROM logo_checks WHERE id = ?
    `).bind(id).first<{
      id: string;
      user_id: string | null;
      brand_name: string | null;
      status: string;
      readiness_status: string | null;
      summary_json: string | null;
      created_at: string;
      completed_at: string | null;
    }>();
    if (completeReport) {
      const { auth } = createRuntimeAuth();
      const session = await auth();
      const userId = session?.user?.id;
      if (!userId || completeReport.user_id !== userId) {
        return NextResponse.json({ success: false, code: 'REPORT_ACCESS_DENIED', error: 'You do not have access to this report.' }, { status: 403 });
      }
      const entitlement = await env.DB.prepare(`
        SELECT final_report_enabled, report_history_retention_days
        FROM users WHERE id = ?
      `).bind(userId).first<{ final_report_enabled: number; report_history_retention_days: number | null }>();
      if (!entitlement?.final_report_enabled) {
        return NextResponse.json({ success: false, code: 'FINAL_REPORT_REQUIRED', error: 'Final Report access is required to view this report.' }, { status: 403 });
      }
      if (entitlement.report_history_retention_days !== null && entitlement.report_history_retention_days <= 0) {
        return NextResponse.json({ success: false, code: 'REPORT_HISTORY_UNAVAILABLE', error: 'This report is not retained on your current plan.' }, { status: 403 });
      }
      if (entitlement.report_history_retention_days !== null) {
        const expiresAt = Date.parse(completeReport.created_at) + entitlement.report_history_retention_days * 86400000;
        if (Number.isFinite(expiresAt) && expiresAt <= Date.now()) {
          return NextResponse.json({ success: false, code: 'REPORT_EXPIRED', error: 'This report has expired.' }, { status: 404 });
        }
      }
      const tests = await env.DB.prepare(`
        SELECT test_type, execution_state, status, severity, affected_variants_json, issue_summary, recommendation, evidence_json, engine, evaluated_at
        FROM logo_check_tests WHERE logo_check_id = ? ORDER BY test_type
      `).bind(id).all();
      return NextResponse.json({ success: true, data: {
        id: completeReport.id,
        report_type: 'complete_logo_check',
        brand_name: completeReport.brand_name,
        status: completeReport.status,
        readiness_status: completeReport.readiness_status,
        summary: completeReport.summary_json ? JSON.parse(completeReport.summary_json) : null,
        tests: tests.results,
        created_at: completeReport.created_at,
        completed_at: completeReport.completed_at,
      } });
    }

    const cache = (env as unknown as { CACHE?: KVNamespace }).CACHE;
    const report = await cache?.get(`analysis:${id}`, 'json');

    if (!report || typeof report !== 'object') {
      return NextResponse.json(
        { success: false, error: 'Report not found or expired' },
        { status: 404 },
      );
    }

    return NextResponse.json({ success: true, data: report });
  } catch (error) {
    console.error('Report fetch error:', error);
    return NextResponse.json(
      { success: false, error: 'Report not found or expired' },
      { status: 404 },
    );
  }
}
