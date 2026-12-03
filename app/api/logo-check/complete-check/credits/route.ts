import { NextRequest, NextResponse } from 'next/server';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { createRuntimeAuth } from '@/lib/auth-runtime';
import { COMPLETE_CHECK_COST } from '@/lib/entitlements';
import { refundCredits, reserveCompleteCheckCredits } from '@/lib/db/credits';

async function currentUserId(): Promise<string | null> {
  const { auth } = createRuntimeAuth();
  const session = await auth();
  return session?.user?.id ?? null;
}

export async function POST() {
  const userId = await currentUserId();
  if (!userId) return NextResponse.json({ success: false, error: 'Authentication required' }, { status: 401 });

  const { env } = getCloudflareContext();
  const reservation = await reserveCompleteCheckCredits(env.DB, userId);
  if (!reservation.allowed) {
    return NextResponse.json({
      success: false,
      code: reservation.reason === 'insufficient_credits' ? 'INSUFFICIENT_CREDITS' : 'PLAN_REQUIRED',
      error: 'You need more Credits to run this feature.',
      actions: ['Buy Credits', 'View Plans'],
    }, { status: 402 });
  }

  const reservationId = crypto.randomUUID();
  try {
    await env.DB.prepare(`
      INSERT INTO credit_reservations (id, user_id, source, cost)
      VALUES (?, ?, ?, ?)
    `).bind(reservationId, userId, reservation.source, COMPLETE_CHECK_COST).run();
  } catch (error) {
    await refundCredits(env.DB, userId, reservation.source, COMPLETE_CHECK_COST);
    console.error('Complete Check reservation persistence failed:', error instanceof Error ? error.message : 'UnknownError');
    return NextResponse.json({ success: false, error: 'Unable to start this check. Your Credits were restored.' }, { status: 503 });
  }

  return NextResponse.json({
    success: true,
    reservationId,
    cost: COMPLETE_CHECK_COST,
    source: reservation.source,
    remainingCredits: reservation.remainingCredits,
  });
}

export async function PATCH(request: NextRequest) {
  return finalize(request, 'completed');
}

export async function DELETE(request: NextRequest) {
  return finalize(request, 'refunded');
}

async function finalize(request: NextRequest, finalStatus: 'completed' | 'refunded') {
  const userId = await currentUserId();
  if (!userId) return NextResponse.json({ success: false, error: 'Authentication required' }, { status: 401 });

  let body: { reservationId?: string };
  try { body = await request.json() as { reservationId?: string }; } catch { return NextResponse.json({ success: false, error: 'Invalid JSON' }, { status: 400 }); }
  if (!body.reservationId) return NextResponse.json({ success: false, error: 'reservationId is required' }, { status: 400 });

  const { env } = getCloudflareContext();
  const reservation = await env.DB.prepare(`
    SELECT id, source, cost FROM credit_reservations
    WHERE id = ? AND user_id = ? AND status = 'reserved'
  `).bind(body.reservationId, userId).first<{ id: string; source: 'monthly' | 'single_check'; cost: number }>();
  if (!reservation) return NextResponse.json({ success: false, error: 'Reservation not found or already finalized' }, { status: 404 });

  const changed = await env.DB.prepare(`
    UPDATE credit_reservations SET status = ?, finalized_at = CURRENT_TIMESTAMP
    WHERE id = ? AND user_id = ? AND status = 'reserved'
  `).bind(finalStatus, reservation.id, userId).run();
  if (((changed.meta as { changes?: number } | undefined)?.changes ?? 0) < 1) {
    return NextResponse.json({ success: false, error: 'Reservation was already finalized' }, { status: 409 });
  }

  if (finalStatus === 'refunded') {
    await refundCredits(env.DB, userId, reservation.source, reservation.cost);
  }
  return NextResponse.json({ success: true, status: finalStatus });
}
