import { NextRequest, NextResponse } from 'next/server';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { createRuntimeAuth } from '@/lib/auth-runtime';

function pdfEscape(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)').replace(/[\r\n]+/g, ' ');
}

function createPdf(lines: string[]): Uint8Array {
  const content = ['BT', '/F1 18 Tf', '50 760 Td', ...lines.flatMap((line, index) => [index === 0 ? `(${pdfEscape(line)}) Tj` : `0 -28 Td (${pdfEscape(line)}) Tj`]), 'ET'].join('\n');
  const contentByteLength = new TextEncoder().encode(content).byteLength;
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    `<< /Length ${contentByteLength} >>\nstream\n${content}\nendstream`,
  ];
  const parts = ['%PDF-1.4\n'];
  const offsets = [0];
  for (let i = 0; i < objects.length; i += 1) {
    offsets.push(parts.join('').length);
    parts.push(`${i + 1} 0 obj\n${objects[i]}\nendobj\n`);
  }
  const startXref = parts.join('').length;
  parts.push(`xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.slice(1).map((offset) => `${String(offset).padStart(10, '0')} 00000 n `).join('\n')}\ntrailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${startXref}\n%%EOF`);
  return new TextEncoder().encode(parts.join(''));
}

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { auth } = createRuntimeAuth();
    const session = await auth();
    const userId = session?.user?.id;
    if (!userId) return NextResponse.json({ success: false, code: 'AUTH_REQUIRED', error: 'Sign in to export this report.' }, { status: 401 });

    const { id } = await params;
    const { env } = getCloudflareContext();
    const report = await env.DB.prepare(`
      SELECT id, user_id, brand_name, status, readiness_status, summary_json, created_at
      FROM logo_checks WHERE id = ?
    `).bind(id).first<{ id: string; user_id: string | null; brand_name: string | null; status: string; readiness_status: string | null; summary_json: string | null; created_at: string }>();
    if (!report || report.user_id !== userId) return NextResponse.json({ success: false, code: 'REPORT_ACCESS_DENIED', error: 'You do not have access to this report.' }, { status: 403 });

    const entitlement = await env.DB.prepare(`
      SELECT pdf_export_enabled, final_report_enabled, report_history_retention_days
      FROM users WHERE id = ?
    `).bind(userId).first<{ pdf_export_enabled: number; final_report_enabled: number; report_history_retention_days: number | null }>();
    if (!entitlement?.final_report_enabled || !entitlement.pdf_export_enabled) {
      return NextResponse.json({ success: false, code: 'PDF_EXPORT_REQUIRED', error: 'PDF export is not included in your current plan.' }, { status: 403 });
    }
    if (entitlement.report_history_retention_days !== null) {
      const expiresAt = Date.parse(report.created_at) + entitlement.report_history_retention_days * 86400000;
      if (Number.isFinite(expiresAt) && expiresAt <= Date.now()) return NextResponse.json({ success: false, code: 'REPORT_EXPIRED', error: 'This report has expired.' }, { status: 404 });
    }

    const summary = report.summary_json ? JSON.parse(report.summary_json) as { summary?: string } : {};
    const pdf = createPdf([
      'Complete Logo Check',
      report.brand_name ? `Logo: ${report.brand_name}` : 'Logo report',
      `Status: ${report.readiness_status || report.status}`,
      summary.summary || 'Final readiness report',
      `Generated: ${new Date(report.created_at).toLocaleDateString('en-US')}`,
    ]);
    return new Response(pdf as unknown as BodyInit, { status: 200, headers: { 'Content-Type': 'application/pdf', 'Content-Disposition': `attachment; filename="logo-check-${report.id}.pdf"`, 'Cache-Control': 'private, no-store' } });
  } catch (error) {
    console.error('PDF export error', error instanceof Error ? error.name : 'UnknownError');
    return NextResponse.json({ success: false, error: 'The PDF export could not be completed.' }, { status: 503 });
  }
}
