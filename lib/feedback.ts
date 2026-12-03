import { cookies } from 'next/headers';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { createRuntimeAuth } from '@/lib/auth-runtime';

export const FEEDBACK_TYPES = ['feature_request','bug_report','suggest_improvement','other_feedback','review_helpful','review_not_helpful','user_need'] as const;
export const FEEDBACK_STATUSES = ['new','reviewing','planned','resolved'] as const;
export type FeedbackType = typeof FEEDBACK_TYPES[number];

export function cleanText(value: unknown, max: number) {
  return typeof value === 'string' ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max) : '';
}

export async function getFeedbackContext() {
  const { env } = getCloudflareContext();
  let session = null as Awaited<ReturnType<ReturnType<typeof createRuntimeAuth>['auth']>>;
  try { session = await createRuntimeAuth().auth(); } catch { /* anonymous/local environments */ }
  const jar = await cookies();
  let anonymousId = jar.get('lr_feedback_session')?.value;
  if (!anonymousId || !/^[a-zA-Z0-9_-]{16,80}$/.test(anonymousId)) anonymousId = crypto.randomUUID();
  return { env, session, anonymousId };
}

export function isFeedbackAdmin(session: { user?: { email?: string | null } } | null, env: Record<string, unknown>) {
  const configured = String(env.FEEDBACK_ADMIN_EMAILS || '').split(',').map((x) => x.trim().toLowerCase()).filter(Boolean);
  return Boolean(session?.user?.email && configured.includes(session.user.email.toLowerCase()));
}

export async function notifyFeedback(env: Record<string, unknown>, payload: { type: string; source: string; message?: string; pageUrl: string; createdAt: string }) {
  const token = String(env.TELEGRAM_BOT_TOKEN || '');
  const chatId = String(env.TELEGRAM_CHAT_ID || '');
  if (!token || !chatId) return;
  const text = `📝 LogoReview feedback\nType: ${payload.type}\nSource: ${payload.source}\nPage: ${payload.pageUrl}\nTime: ${payload.createdAt}\n\n${payload.message || '(no message)'}\n\nAdmin: https://logoreview.org/admin/feedback`;
  try { await fetch(`https://api.telegram.org/bot${token}/sendMessage`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ chat_id: chatId, text }) }); } catch (error) { console.error('feedback telegram notification failed', error); }
}
