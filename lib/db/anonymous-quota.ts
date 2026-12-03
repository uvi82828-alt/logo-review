const ANONYMOUS_MONTHLY_LIMIT = 3;

type AnonymousReservation = {
  allowed: boolean;
  reservationId?: string;
  remaining?: number;
};

function utcPeriodStart(now = new Date()): string {
  return `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}-01`;
}

async function hashIp(ip: string): Promise<string> {
  const bytes = new TextEncoder().encode(ip);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export function getClientIp(request: Request): string {
  // CF-Connecting-IP is set by Cloudflare and is the trusted production value.
  return request.headers.get('CF-Connecting-IP')
    || request.headers.get('X-Real-IP')
    || request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim()
    || 'unknown';
}

export async function reserveAnonymousQuickReview(db: D1Database, ip: string): Promise<AnonymousReservation> {
  const ipHash = await hashIp(ip);
  const periodStart = utcPeriodStart();
  const reservationId = crypto.randomUUID();

  const result = await db.prepare(`
    INSERT INTO anonymous_ip_monthly_usage (ip_hash, period_start, analysis_count)
    VALUES (?, ?, 1)
    ON CONFLICT(ip_hash, period_start) DO UPDATE SET
      analysis_count = analysis_count + 1,
      updated_at = CURRENT_TIMESTAMP
    WHERE analysis_count < ?
  `).bind(ipHash, periodStart, ANONYMOUS_MONTHLY_LIMIT).run();

  const changed = (result.meta as { changes?: number } | undefined)?.changes ?? 0;
  if (changed < 1) return { allowed: false, remaining: 0 };

  try {
    await db.prepare(`
      INSERT INTO anonymous_ip_monthly_reservations (id, ip_hash, period_start)
      VALUES (?, ?, ?)
    `).bind(reservationId, ipHash, periodStart).run();
  } catch (error) {
    await db.prepare(`
      UPDATE anonymous_ip_monthly_usage
      SET analysis_count = MAX(analysis_count - 1, 0), updated_at = CURRENT_TIMESTAMP
      WHERE ip_hash = ? AND period_start = ?
    `).bind(ipHash, periodStart).run();
    throw error;
  }

  const usage = await db.prepare(`SELECT analysis_count FROM anonymous_ip_monthly_usage WHERE ip_hash = ? AND period_start = ?`).bind(ipHash, periodStart).first<{ analysis_count: number }>();
  return { allowed: true, reservationId, remaining: Math.max(0, ANONYMOUS_MONTHLY_LIMIT - (usage?.analysis_count ?? 0)) };
}

export async function finalizeAnonymousQuickReview(
  db: D1Database,
  ip: string,
  reservationId: string,
  status: 'completed' | 'refunded',
): Promise<void> {
  const ipHash = await hashIp(ip);
  const reservation = await db.prepare(`
    SELECT ip_hash, period_start FROM anonymous_ip_monthly_reservations
    WHERE id = ? AND status = 'reserved'
  `).bind(reservationId).first<{ ip_hash: string; period_start: string }>();
  if (!reservation) return;

  const changed = await db.prepare(`
    UPDATE anonymous_ip_monthly_reservations
    SET status = ?, finalized_at = CURRENT_TIMESTAMP
    WHERE id = ? AND status = 'reserved'
  `).bind(status, reservationId).run();
  if (((changed.meta as { changes?: number } | undefined)?.changes ?? 0) < 1) return;

  if (status === 'refunded') {
    await db.prepare(`
      UPDATE anonymous_ip_monthly_usage
      SET analysis_count = MAX(analysis_count - 1, 0), updated_at = CURRENT_TIMESTAMP
      WHERE ip_hash = ? AND period_start = ?
    `).bind(ipHash, reservation.period_start).run();
  }
}
