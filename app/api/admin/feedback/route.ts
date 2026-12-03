import { NextRequest, NextResponse } from 'next/server';
import { getFeedbackContext, isFeedbackAdmin, cleanText } from '@/lib/feedback';

export async function GET(request: NextRequest) {
  const { env, session } = await getFeedbackContext();
  if (!isFeedbackAdmin(session as unknown as { user?: { email?: string | null } } | null, env as unknown as Record<string, unknown>)) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const url = new URL(request.url); const type = cleanText(url.searchParams.get('type'), 40); const status = cleanText(url.searchParams.get('status'), 20); const source = cleanText(url.searchParams.get('source'), 80);
  const where: string[] = []; const args: string[] = [];
  if (type) { where.push('feedback_type = ?'); args.push(type); } if (status) { where.push('status = ?'); args.push(status); } if (source) { where.push('feedback_source = ?'); args.push(source); }
  const query = `SELECT * FROM feedback ${where.length ? `WHERE ${where.join(' AND ')}` : ''} ORDER BY created_at DESC LIMIT 500`;
  const rows = await env.DB.prepare(query).bind(...args).all();
  const counts = await env.DB.prepare('SELECT feedback_type, COUNT(*) AS count FROM feedback GROUP BY feedback_type ORDER BY count DESC').all();
  const needs = await env.DB.prepare("SELECT selected_option, COUNT(*) AS count FROM feedback WHERE feedback_type = 'user_need' AND selected_option IS NOT NULL GROUP BY selected_option ORDER BY count DESC").all();
  return NextResponse.json({ success: true, feedback: rows.results, counts: counts.results, needs: needs.results });
}

export async function PATCH(request: NextRequest) {
  const { env, session } = await getFeedbackContext();
  if (!isFeedbackAdmin(session as unknown as { user?: { email?: string | null } } | null, env as unknown as Record<string, unknown>)) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const body = await request.json().catch(() => null) as Record<string, unknown> | null; const id = cleanText(body?.id, 80); const status = cleanText(body?.status, 20);
  if (!id || !['new','reviewing','planned','resolved'].includes(status)) return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
  await env.DB.prepare("UPDATE feedback SET status = ?, updated_at = datetime('now') WHERE id = ?").bind(status, id).run();
  return NextResponse.json({ success: true });
}
