import { NextRequest, NextResponse } from 'next/server';
import { getFeedbackContext, cleanText, FEEDBACK_TYPES, notifyFeedback } from '@/lib/feedback';

export async function POST(request: NextRequest) {
  const { env, session, anonymousId } = await getFeedbackContext();
  const body = await request.json().catch(() => null) as Record<string, unknown> | null;
  if (!body || body.website) return NextResponse.json({ error: 'Invalid submission' }, { status: 400 });
  const type = cleanText(body.feedbackType, 40) as typeof FEEDBACK_TYPES[number];
  const source = cleanText(body.feedbackSource, 80) || 'global_feedback';
  const message = cleanText(body.message, 2000);
  const selectedOption = cleanText(body.selectedOption, 160);
  const pageUrl = cleanText(body.pageUrl, 500) || request.url;
  const toolName = cleanText(body.toolName, 80) || null;
  const analysisId = cleanText(body.analysisId, 120) || null;
  if (!FEEDBACK_TYPES.includes(type) || (type !== 'review_helpful' && type !== 'user_need' && !message && !selectedOption)) return NextResponse.json({ error: 'Please choose a type and add feedback.' }, { status: 400 });
  const recent = await env.DB.prepare("SELECT COUNT(*) AS count FROM feedback WHERE anonymous_session_id = ? AND created_at > datetime('now','-1 hour')").bind(anonymousId).first<{ count: number }>();
  if (Number(recent?.count || 0) >= 8) return NextResponse.json({ error: 'Please wait before sending more feedback.' }, { status: 429 });
  const id = crypto.randomUUID(); const createdAt = new Date().toISOString();
  await env.DB.prepare(`INSERT INTO feedback (id, feedback_type, feedback_source, message, selected_option, page_url, tool_name, analysis_id, user_id, anonymous_session_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .bind(id, type, source, message || null, selectedOption || null, pageUrl, toolName, analysisId, (session as unknown as { user?: { id?: string } } | null)?.user?.id || null, anonymousId, createdAt, createdAt).run();
  if (message) void notifyFeedback(env as unknown as Record<string, unknown>, { type, source, message, pageUrl, createdAt });
  const response = NextResponse.json({ success: true, id });
  response.cookies.set('lr_feedback_session', anonymousId, { httpOnly: true, sameSite: 'lax', secure: true, maxAge: 60 * 60 * 24 * 365, path: '/' });
  return response;
}
