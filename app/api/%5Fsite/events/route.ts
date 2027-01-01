import { getCloudflareContext } from '@opennextjs/cloudflare';
import { NextResponse } from 'next/server';

const FORBIDDEN_EVENTS = new Set([
  'purchase', 'refund', 'checkout_started', 'checkout_completed',
  'checkout_expired', 'payment_failed', 'paid_task',
]);
const ALLOWED_PROPS = new Set([
  'entrance', 'referrer', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content',
  'returning', 'retry', 'probe', 'reason', 'plan', 'plan_id', 'offer_id', 'variant',
  'moment', 'where',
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
  if (typeof body.path !== 'string' || !body.path.startsWith('/') || body.path.length > 500 || /[?#]/.test(body.path)) {
    return NextResponse.json({ success: false, error: 'Invalid path.' }, { status: 400 });
  }
  const sid = typeof body.sid === 'string' && /^[a-f0-9]{16}$/.test(body.sid) ? body.sid : '';

  try {
    const { env } = getCloudflareContext();
    const bindings = env as unknown as Record<string, unknown>;
    const db = bindings.DB as D1Database | undefined;
    if (!db) return NextResponse.json({ success: false, error: 'Event storage is unavailable.' }, { status: 503 });

    const props = safeProps(body.props);
    const requestProbe = request.headers.get('x-shipsite-probe') === '1' || request.headers.has('x-shipsite-qa-visit');
    if (requestProbe || (body.props && typeof body.props === 'object' && (body.props as Record<string, unknown>).probe === 1)) props.probe = 1;

    // Build markers are sourced only from trusted Worker bindings. Never retain
    // browser-provided site_version_id or site_commit_sha values.
    const deploymentVersion = bindings.SHIPSITE_EVENT_VERSION;
    if (typeof deploymentVersion === 'string' && /^[a-zA-Z0-9._-]{1,80}$/.test(deploymentVersion)) {
      props.site_version_id = deploymentVersion;
    } else {
      const deploymentCommit = bindings.SHIPSITE_EVENT_COMMIT_SHA;
      if (typeof deploymentCommit === 'string' && /^[a-f0-9]{40}$/.test(deploymentCommit)) {
        props.site_commit_sha = deploymentCommit;
      }
    }
    // Browser-supplied marker fields are never retained, including when no
    // trusted deployment marker is available.
    delete props.site_version_id;
    delete props.site_commit_sha;
    if (typeof deploymentVersion === 'string' && /^[a-zA-Z0-9._-]{1,80}$/.test(deploymentVersion)) {
      props.site_version_id = deploymentVersion;
    } else {
      const deploymentCommit = bindings.SHIPSITE_EVENT_COMMIT_SHA;
      if (typeof deploymentCommit === 'string' && /^[a-f0-9]{40}$/.test(deploymentCommit)) {
        props.site_commit_sha = deploymentCommit;
      }
    }

    const count = await db.prepare(
      "SELECT COUNT(*) AS total FROM shipsite_events WHERE occurred_at >= ? AND (sid = ? OR sid = '')",
    ).bind(new Date(Date.now() - 60_000).toISOString(), sid).first<{ total: number }>();
    if ((count?.total ?? 0) >= 60) return NextResponse.json({ success: false, error: 'Rate limit exceeded.' }, { status: 429 });

    const random = new Uint8Array(8);
    crypto.getRandomValues(random);
    const id = `evt_${Array.from(random, (byte) => byte.toString(16).padStart(2, '0')).join('')}`;
    await db.prepare(
      'INSERT INTO shipsite_events (id, name, path, props, occurred_at, sid) VALUES (?, ?, ?, ?, ?, ?)',
    ).bind(id, body.name, body.path, JSON.stringify(props), new Date().toISOString(), sid).run();
    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json({ success: false, error: 'Unable to store event.' }, { status: 503 });
  }
}
