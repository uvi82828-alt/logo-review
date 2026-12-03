import { NextResponse } from 'next/server';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { createRuntimeAuth } from '@/lib/auth-runtime';
import { reserveAssetExport } from '@/lib/db/credits';
import { ASSET_EXPORT_COST } from '@/lib/entitlements';

export async function POST(request: Request) {
  try {
    const { auth } = createRuntimeAuth();
    const session = await auth();
    const userId = session?.user?.id;
    if (!userId) {
      return NextResponse.json({ success: false, error: 'Sign in to export your edited logo.' }, { status: 401 });
    }

    const body = await request.json().catch(() => ({})) as { reservationId?: unknown };
    const reservationId = typeof body.reservationId === 'string' ? body.reservationId : '';
    if (!/^[0-9a-f-]{36}$/i.test(reservationId)) {
      return NextResponse.json({ success: false, error: 'Invalid export request.' }, { status: 400 });
    }

    const { env } = getCloudflareContext();
    const result = await reserveAssetExport(env.DB, userId, reservationId);
    if (!result.allowed) {
      return NextResponse.json({
        success: false,
        error: `You need ${ASSET_EXPORT_COST} credits to export this logo.`,
        code: result.reason,
        cost: ASSET_EXPORT_COST,
      }, { status: 402 });
    }

    return NextResponse.json({
      success: true,
      cost: ASSET_EXPORT_COST,
      remainingCredits: result.remainingCredits,
    });
  } catch (error) {
    console.error('Asset export credit error:', error instanceof Error ? error.message : 'UnknownError');
    return NextResponse.json({ success: false, error: 'Unable to authorize this export. Please try again.' }, { status: 503 });
  }
}
