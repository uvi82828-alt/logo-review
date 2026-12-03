import { ASSET_EXPORT_COST, COMPLETE_CHECK_COST, PLAN_CONFIG, QUICK_REVIEW_COST, TOOL_USE_COST, type UserTier } from '@/lib/entitlements';

export type CreditReservationSource = 'monthly' | 'single_check';
export type CreditReservation =
  | { allowed: true; source: CreditReservationSource; tier: UserTier; remainingCredits: number }
  | { allowed: false; reason: 'plan_required' | 'insufficient_credits' };

function periodBounds(now = new Date()): { start: string; end: string } {
  const year = now.getUTCFullYear();
  const month = now.getUTCMonth();
  return {
    start: new Date(Date.UTC(year, month, 1)).toISOString(),
    end: new Date(Date.UTC(year, month + 1, 1)).toISOString(),
  };
}

async function resetExpiredMonthlyCredits(db: D1Database, userId: string, tier: UserTier): Promise<void> {
  const monthlyCredits = PLAN_CONFIG[tier].monthlyCredits ?? 0;
  const bounds = periodBounds();
  await db.prepare(`
    UPDATE users
    SET monthly_credit_balance = ?,
        credit_balance = credit_balance - monthly_credit_balance + ?,
        complete_check_used_this_month = 0,
        quick_review_used_this_month = 0,
        usage_period_start = ?,
        usage_period_end = ?,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
      AND (usage_period_end IS NULL OR usage_period_end <= ?)
  `).bind(monthlyCredits, monthlyCredits, bounds.start, bounds.end, userId, new Date().toISOString()).run();
}

async function reserve(
  db: D1Database,
  userId: string,
  cost: number,
): Promise<CreditReservation> {
  const user = await db.prepare(`
    SELECT tier, credit_balance, monthly_credit_balance, single_check_credits,
           usage_period_end
    FROM users WHERE id = ?
  `).bind(userId).first<{
    tier: UserTier;
    credit_balance: number;
    monthly_credit_balance: number;
    single_check_credits: number;
    usage_period_end: string | null;
  }>();

  if (!user) return { allowed: false, reason: 'plan_required' };
  await resetExpiredMonthlyCredits(db, userId, user.tier);

  // One-time credits are consumed first and survive subscription changes.
  const oneTime = await db.prepare(`
    UPDATE users
    SET credit_balance = credit_balance - ?,
        single_check_credits = single_check_credits - ?,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = ? AND credit_balance >= ? AND single_check_credits >= ?
  `).bind(cost, cost, userId, cost, cost).run();
  if (((oneTime.meta as { changes?: number } | undefined)?.changes ?? 0) > 0) {
    const remaining = await db.prepare('SELECT credit_balance FROM users WHERE id = ?').bind(userId).first<{ credit_balance: number }>();
    return { allowed: true, source: 'single_check', tier: user.tier, remainingCredits: remaining?.credit_balance ?? 0 };
  }

  const monthly = await db.prepare(`
    UPDATE users
    SET credit_balance = credit_balance - ?,
        monthly_credit_balance = monthly_credit_balance - ?,
        complete_check_used_this_month = complete_check_used_this_month + CASE WHEN ? = ? THEN 1 ELSE 0 END,
        quick_review_used_this_month = quick_review_used_this_month + CASE WHEN ? = ? THEN 1 ELSE 0 END,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = ? AND monthly_credit_balance >= ? AND credit_balance >= ?
  `).bind(cost, cost, cost, COMPLETE_CHECK_COST, cost, QUICK_REVIEW_COST, userId, cost, cost).run();
  if (((monthly.meta as { changes?: number } | undefined)?.changes ?? 0) > 0) {
    const remaining = await db.prepare('SELECT credit_balance FROM users WHERE id = ?').bind(userId).first<{ credit_balance: number }>();
    return { allowed: true, source: 'monthly', tier: user.tier, remainingCredits: remaining?.credit_balance ?? 0 };
  }

  return { allowed: false, reason: 'insufficient_credits' };
}

export type ToolUseAuthorization =
  | { allowed: true; member: boolean; cost: number; remainingCredits: number }
  | { allowed: false; reason: 'plan_required' | 'insufficient_credits' };

/** Members use the browser-local tools without a credit charge; free users spend 4 credits per use. */
export async function authorizeToolUse(db: D1Database, userId: string): Promise<ToolUseAuthorization> {
  const user = await db.prepare('SELECT tier FROM users WHERE id = ?').bind(userId).first<{ tier: UserTier }>();
  if (!user) return { allowed: false, reason: 'plan_required' };
  if (user.tier === 'plus' || user.tier === 'pro') {
    const balance = await db.prepare('SELECT credit_balance FROM users WHERE id = ?').bind(userId).first<{ credit_balance: number }>();
    return { allowed: true, member: true, cost: 0, remainingCredits: balance?.credit_balance ?? 0 };
  }
  const reservation = await reserve(db, userId, TOOL_USE_COST);
  if (!reservation.allowed) return reservation;
  return { allowed: true, member: false, cost: TOOL_USE_COST, remainingCredits: reservation.remainingCredits };
}

export function reserveQuickReviewCredits(db: D1Database, userId: string): Promise<CreditReservation> {
  return reserve(db, userId, QUICK_REVIEW_COST);
}

export function reserveCompleteCheckCredits(db: D1Database, userId: string): Promise<CreditReservation> {
  return reserve(db, userId, COMPLETE_CHECK_COST);
}

export async function refundCredits(
  db: D1Database,
  userId: string,
  source: CreditReservationSource,
  cost: number,
): Promise<void> {
  const column = source === 'single_check' ? 'single_check_credits' : 'monthly_credit_balance';
  await db.prepare(`
    UPDATE users
    SET credit_balance = credit_balance + ?,
        ${column} = ${column} + ?,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `).bind(cost, cost, userId).run();
}

export type QuickReviewReservation =
  | { allowed: true; reservationId: string; source: CreditReservationSource; remainingCredits: number }
  | { allowed: false; reason: 'plan_required' | 'insufficient_credits' };

/** Reserve one Quick Logo Review and persist an auditable reservation row. */
export async function reserveQuickReview(db: D1Database, userId: string): Promise<QuickReviewReservation> {
  const reservation = await reserveQuickReviewCredits(db, userId);
  if (!reservation.allowed) return reservation;

  const reservationId = crypto.randomUUID();
  try {
    await db.prepare(`
      INSERT INTO credit_reservations (id, user_id, source, cost)
      VALUES (?, ?, ?, ?)
    `).bind(reservationId, userId, reservation.source, QUICK_REVIEW_COST).run();
  } catch {
    await refundCredits(db, userId, reservation.source, QUICK_REVIEW_COST);
    throw new Error('Unable to persist the Quick Logo Review Credit reservation.');
  }
  return { ...reservation, reservationId };
}

/** Finalize a Quick Logo Review reservation exactly once; refund on failure. */
export async function finalizeQuickReview(
  db: D1Database,
  userId: string,
  reservationId: string,
  status: 'completed' | 'refunded',
): Promise<void> {
  const reservation = await db.prepare(`
    SELECT source, cost FROM credit_reservations
    WHERE id = ? AND user_id = ? AND status = 'reserved'
  `).bind(reservationId, userId).first<{ source: CreditReservationSource; cost: number }>();
  if (!reservation) throw new Error('Quick Logo Review reservation is missing or already finalized.');

  const changed = await db.prepare(`
    UPDATE credit_reservations SET status = ?, finalized_at = CURRENT_TIMESTAMP
    WHERE id = ? AND user_id = ? AND status = 'reserved'
  `).bind(status, reservationId, userId).run();
  if (((changed.meta as { changes?: number } | undefined)?.changes ?? 0) < 1) {
    throw new Error('Quick Logo Review reservation was finalized concurrently.');
  }
  if (status === 'refunded') await refundCredits(db, userId, reservation.source, reservation.cost);
}

export async function reserveAssetExport(db: D1Database, userId: string, reservationId: string): Promise<
  | { allowed: true; remainingCredits: number }
  | { allowed: false; reason: 'insufficient_credits' }
> {
  const existing = await db.prepare(`
    SELECT status FROM credit_reservations WHERE id = ? AND user_id = ?
  `).bind(reservationId, userId).first<{ status: 'reserved' | 'completed' | 'refunded' }>();
  if (existing?.status === 'completed') {
    const balance = await db.prepare('SELECT credit_balance FROM users WHERE id = ?').bind(userId).first<{ credit_balance: number }>();
    return { allowed: true, remainingCredits: balance?.credit_balance ?? 0 };
  }
  if (existing) throw new Error('This export request has already been finalized.');

  const sourceRow = await db.prepare(`
    SELECT monthly_credit_balance, single_check_credits FROM users WHERE id = ?
  `).bind(userId).first<{ monthly_credit_balance: number; single_check_credits: number }>();
  const monthlyDebit = Math.min(sourceRow?.monthly_credit_balance ?? 0, ASSET_EXPORT_COST);
  const singleDebit = ASSET_EXPORT_COST - monthlyDebit;
  const source = monthlyDebit > 0 ? 'monthly' : 'single_check';

  const changed = await db.prepare(`
    UPDATE users
    SET credit_balance = credit_balance - ?,
        monthly_credit_balance = MAX(monthly_credit_balance - ?, 0),
        single_check_credits = single_check_credits - MAX(? - monthly_credit_balance, 0),
        updated_at = CURRENT_TIMESTAMP
    WHERE id = ? AND credit_balance >= ? AND (monthly_credit_balance + single_check_credits) >= ?
  `).bind(
    ASSET_EXPORT_COST,
    ASSET_EXPORT_COST,
    ASSET_EXPORT_COST,
    userId,
    ASSET_EXPORT_COST,
    ASSET_EXPORT_COST,
  ).run();
  if (((changed.meta as { changes?: number } | undefined)?.changes ?? 0) < 1) {
    return { allowed: false, reason: 'insufficient_credits' };
  }

  try {
    await db.prepare(`
      INSERT INTO credit_reservations (id, user_id, source, cost, status, finalized_at)
      SELECT ?, ?, ?, ?, 'completed', CURRENT_TIMESTAMP
    `).bind(reservationId, userId, source, ASSET_EXPORT_COST).run();
  } catch (error) {
    await db.prepare(`UPDATE users
      SET credit_balance = credit_balance + ?,
          monthly_credit_balance = monthly_credit_balance + ?,
          single_check_credits = single_check_credits + ?,
          updated_at = CURRENT_TIMESTAMP
      WHERE id = ?`)
      .bind(ASSET_EXPORT_COST, monthlyDebit, singleDebit, userId).run();
    throw error;
  }

  const balance = await db.prepare('SELECT credit_balance FROM users WHERE id = ?').bind(userId).first<{ credit_balance: number }>();
  return { allowed: true, remainingCredits: balance?.credit_balance ?? 0 };
}

export async function grantSingleCheckCredits(db: D1Database, userId: string): Promise<void> {
  await db.prepare(`
    UPDATE users
    SET credit_balance = credit_balance + 60,
        single_check_credits = single_check_credits + 60,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `).bind(userId).run();
}
