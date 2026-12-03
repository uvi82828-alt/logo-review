import { NextRequest, NextResponse } from 'next/server';
import { createRuntimeAuth } from '@/lib/auth-runtime';
import { createPayPalSingleCheckOrder } from '@/lib/paypal';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { v4 as uuidv4 } from 'uuid';

export async function GET(request: NextRequest) {
  const { auth } = createRuntimeAuth();
  const session = await auth();
  if (!session?.user?.id || !session.user.email) {
    return NextResponse.redirect(new URL(`/login?callbackUrl=${encodeURIComponent('/api/payment/single-check/checkout')}`, request.url));
  }

  try {
    const result = await createPayPalSingleCheckOrder(
      session.user.id,
      session.user.email,
      request.nextUrl.origin,
    );
    const { env } = getCloudflareContext();
    await env.DB.prepare(
      `INSERT INTO payments (id, user_id, paypal_order_id, amount, currency, status, tier, billing_cycle, product_type)
       VALUES (?, ?, ?, 2.99, 'USD', 'pending', 'single_check', 'one_time', 'single_check')`
    ).bind(uuidv4(), session.user.id, result.orderId).run();

    return NextResponse.redirect(result.approvalUrl);
  } catch (error) {
    console.error('Single Check checkout error:', error);
    return NextResponse.redirect(new URL('/pricing?payment=checkout_failed', request.url));
  }
}
