/**
 * Subscription API - Create PayPal Subscription
 */

import { NextRequest, NextResponse } from 'next/server';
import { createRuntimeAuth } from '@/lib/auth-runtime';
import { createPayPalSubscription, getPayPalPlanId } from '@/lib/paypal';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { v4 as uuidv4 } from 'uuid';

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const { auth } = createRuntimeAuth();
    const session = await auth();
    
    if (!session?.user?.id || !session.user.email) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    // Parse request
    const body = await request.json();
    const { tier } = body as { tier: 'plus' | 'pro' };
    
    if (!['plus', 'pro'].includes(tier)) {
      return NextResponse.json(
        { error: 'Invalid tier' },
        { status: 400 }
      );
    }
    
    // Create PayPal subscription
    const result = await createPayPalSubscription(
      tier,
      session.user.id,
      session.user.email
    );
    
    // Store pending subscription in database
    const { env } = getCloudflareContext();
    const db = env.DB;
    
    const planId = getPayPalPlanId(tier);
    
    await db
      .prepare(
        `INSERT INTO subscriptions (id, user_id, paypal_subscription_id, paypal_plan_id, tier, status)
         VALUES (?, ?, ?, ?, ?, 'pending')`
      )
      .bind(
        uuidv4(),
        session.user.id,
        result.subscriptionId,
        planId,
        tier
      )
      .run();
    
    return NextResponse.json({
      success: true,
      subscriptionId: result.subscriptionId,
      approvalUrl: result.approvalUrl,
    });
  } catch (error) {
    console.error('Subscription creation error:', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to create subscription',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
