import { getCloudflareContext } from '@opennextjs/cloudflare';
import { NextResponse } from 'next/server';

const FORBIDDEN_EVENTS = new Set(['purchase', 'refund', 'checkout_started', 'checkout_completed']);
const ALLOWED_PROPS = new Set([
  'entrance', 'referrer', 'utm_source', 'returning', 'retry', 'probe', 'reason',
  'plan', 'plan_id', 'offer_id', 'variant', 'moment', 'where', 'attempt_id',
]);

function safeProps(value: unknown): Record<string, string | number | boolean> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const props: Record<string, string | number | boolean> = {};
  for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
    if (!ALLOWED_PROPS.has(key)) continue;
    if (typeof entry === 'string' && entry.length <= 80) props[key] = entry;
    else if (typeof entry === 'boolean' || (typeof entry === 'number' && Number.isFinite(entry))) props[key] = entry;
  }
  return props;
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null) as {
    name?: unknown; path?: unknown; props?: unknown; sid?: unknown;
  } | null;
  if (!body || typeof body.name !== 'string' || !/^[a-z][a-z0-9_]{1,39}$/.test(body.name)) {
    return NextResponse.json({ success: false, error: 'Invalid event.' }, { status: 400 });
  }
  if (FORBIDDEN_EVENTS.has(body.name)) {
    return NextResponse.json({ success: false, error: 'This event is recorded by the payment system only.' }, { status: 400 });
  }
  if (typeof body.path !== 'string' || !body.path.startsWith('/') || body.path.length > 500) {
    return NextResponse.json({ success: false, error: 'Invalid path.' }, { status: 400 });
  }
  const sid = typeof body.sid === 'string' && /^[a-f0-9]{16}$/.test(body.sid) ? body.sid : '';

  try {
    const { env } = getCloudflareContext();
    const db = (env as unknown as Record<string, D1Database>).DB;
    if (!db) return NextResponse.json({ success: false, error: 'Event storage is unavailable.' }, { status: 503 });
    const count = await db.prepare(
      "SELECT COUNT(*) AS total FROM shipsite_events WHERE occurred_at >= ? AND (sid = ? OR sid = '')",
    ).bind(new Date(Date.now() - 60_000).toISOString(), sid).first<{ total: number }>();
    if ((count?.total ?? 0) >= 60) return NextResponse.json({ success: false, error: 'Rate limit exceeded.' }, { status: 429 });

    const random = new Uint8Array(8);
    crypto.getRandomValues(random);
    const id = `evt_${Array.from(random, (byte) => byte.toString(16).padStart(2, '0')).join('')}`;
    await db.prepare(
      'INSERT INTO shipsite_events (id, name, path, props, occurred_at, sid) VALUES (?, ?, ?, ?, ?, ?)',
    ).bind(id, body.name, body.path, JSON.stringify(safeProps(body.props)), new Date().toISOString(), sid).run();
    await db.prepare("DELETE FROM shipsite_events WHERE occurred_at < ?").bind(new Date(Date.now() - 90 * 86400_000).toISOString()).run();
    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json({ success: false, error: 'Unable to store event.' }, { status: 503 });
  }
}
