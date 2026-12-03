/**
 * Server-side subscription checkout redirect.
 * Works without client-side hydration.
 */

import { NextRequest, NextResponse } from 'next/server';
import { createRuntimeAuth } from '@/lib/auth-runtime';
import { createPayPalSubscription, getPayPalPlanId } from '@/lib/paypal';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { v4 as uuidv4 } from 'uuid';

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const tier = url.searchParams.get('tier');

  if (tier !== 'plus' && tier !== 'pro') {
    return NextResponse.redirect(new URL('/pricing?error=invalid_tier', request.url));
  }

  const { auth } = createRuntimeAuth();
  const session = await auth();
  if (!session?.user?.id || !session.user.email) {
    return NextResponse.redirect(
      new URL(`/login?callbackUrl=${encodeURIComponent(`/api/subscription/checkout?tier=${tier}`)}`, request.url)
    );
  }

  try {
    const result = await createPayPalSubscription(tier, session.user.id, session.user.email);
    const { env } = getCloudflareContext();
    const db = env.DB;
    const planId = getPayPalPlanId(tier);

    await db
      .prepare(
        `INSERT INTO subscriptions (id, user_id, paypal_subscription_id, paypal_plan_id, tier, status)
         VALUES (?, ?, ?, ?, ?, 'pending')`
      )
      .bind(uuidv4(), session.user.id, result.subscriptionId, planId, tier)
      .run();

    return NextResponse.redirect(result.approvalUrl);
  } catch (error) {
    console.error('Subscription checkout error:', error);
    const message = encodeURIComponent(error instanceof Error ? error.message : 'checkout_failed');
    return NextResponse.redirect(new URL(`/pricing?error=${message}`, request.url));
  }
}
