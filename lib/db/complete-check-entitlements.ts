import { COMPLETE_CHECK_COST } from '@/lib/entitlements';
import {
  refundCredits,
  reserveCompleteCheckCredits,
  type CreditReservationSource,
} from '@/lib/db/credits';

export type CompleteCheckCreditReservation = {
  allowed: true;
  reservationId: string;
  source: CreditReservationSource;
  remainingCredits: number;
} | {
  allowed: false;
  reason: 'insufficient_credits' | 'user_not_found' | 'plan_required';
};

export async function reserveCompleteCheck(db: D1Database, userId: string): Promise<CompleteCheckCreditReservation> {
  const reservation = await reserveCompleteCheckCredits(db, userId);
  if (!reservation.allowed) return reservation;

  const reservationId = crypto.randomUUID();
  try {
    await db.prepare(`
      INSERT INTO credit_reservations (id, user_id, source, cost)
      VALUES (?, ?, ?, ?)
    `).bind(reservationId, userId, reservation.source, COMPLETE_CHECK_COST).run();
  } catch {
    await refundCredits(db, userId, reservation.source, COMPLETE_CHECK_COST);
    throw new Error('Unable to persist the Complete Check Credit reservation.');
  }
  return { ...reservation, reservationId };
}

export async function finalizeCompleteCheck(
  db: D1Database,
  userId: string,
  reservationId: string,
  status: 'completed' | 'refunded',
): Promise<void> {
  const reservation = await db.prepare(`
    SELECT source, cost FROM credit_reservations
    WHERE id = ? AND user_id = ? AND status = 'reserved'
  `).bind(reservationId, userId).first<{ source: CreditReservationSource; cost: number }>();
  if (!reservation) throw new Error('Complete Check reservation is missing or already finalized.');

  const changed = await db.prepare(`
    UPDATE credit_reservations SET status = ?, finalized_at = CURRENT_TIMESTAMP
    WHERE id = ? AND user_id = ? AND status = 'reserved'
  `).bind(status, reservationId, userId).run();
  if (((changed.meta as { changes?: number } | undefined)?.changes ?? 0) < 1) {
    throw new Error('Complete Check reservation was finalized concurrently.');
  }
  if (status === 'refunded') await refundCredits(db, userId, reservation.source, reservation.cost);
}

export function createCompleteCheckCreditCallbacks(db: D1Database, userId: string) {
  let reservationId: string | null = null;
  return {
    reserveCredits: async () => {
      const reservation = await reserveCompleteCheck(db, userId);
      if (!reservation.allowed) throw new Error('INSUFFICIENT_CREDITS');
      reservationId = reservation.reservationId;
    },
    finalizeCredits: async (status: 'completed' | 'refunded') => {
      if (!reservationId) return;
      await finalizeCompleteCheck(db, userId, reservationId, status);
    },
  };
}
