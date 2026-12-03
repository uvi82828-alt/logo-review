/**
 * PayPal Configuration and Utilities
 * Handles PayPal subscription integration
 */

import { getCloudflareContext } from '@opennextjs/cloudflare';

export const PAYPAL_CONFIG = {
  SANDBOX_API: 'https://api-m.sandbox.paypal.com',
  PRODUCTION_API: 'https://api-m.paypal.com',
  PRICING: {
    plus: {
      amount: 6.99,
      currency: 'USD',
      name: 'Plus Monthly',
      description: 'Priority access + 800 Credits per month',
    },
    pro: {
      amount: 14.99,
      currency: 'USD',
      name: 'Pro Monthly',
      description: 'Priority access + 2,000 Credits per month',
    },
    single_check: {
      amount: 2.99,
      currency: 'USD',
      name: 'Complete Logo Check',
      description: 'One Complete Logo Check with Final Report and PDF export',
    },
  },
} as const;

function getEnv() {
  return getCloudflareContext().env;
}

/**
 * Get PayPal API base URL. Defaults to sandbox while testing.
 */
export function getPayPalApiUrl(): string {
  const env = getEnv();
  return env.PAYPAL_MODE === 'live'
    ? PAYPAL_CONFIG.PRODUCTION_API
    : PAYPAL_CONFIG.SANDBOX_API;
}

export function getPayPalPlanId(tier: 'plus' | 'pro'): string {
  const env = getEnv();
  const planId = tier === 'plus'
    ? env.PAYPAL_PLAN_PLUS_MONTHLY
    : env.PAYPAL_PLAN_PRO_MONTHLY;

  if (!planId) {
    throw new Error(`PayPal ${tier} plan ID not configured`);
  }

  return planId;
}

/**
 * Get PayPal Access Token
 */
export async function getPayPalAccessToken(): Promise<string> {
  const env = getEnv();
  const clientId = env.PAYPAL_CLIENT_ID;
  const clientSecret = env.PAYPAL_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error('PayPal credentials not configured');
  }

  const apiUrl = getPayPalApiUrl();
  const auth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

  const response = await fetch(`${apiUrl}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`PayPal auth failed: ${error}`);
  }

  const data = await response.json() as { access_token: string };
  return data.access_token;
}

/**
 * Create PayPal Subscription
 */
export async function createPayPalSubscription(
  tier: 'plus' | 'pro',
  userId: string,
  userEmail: string
): Promise<{ subscriptionId: string; approvalUrl: string }> {
  const accessToken = await getPayPalAccessToken();
  const apiUrl = getPayPalApiUrl();
  const planId = getPayPalPlanId(tier);

  const response = await fetch(`${apiUrl}/v1/billing/subscriptions`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      'PayPal-Request-Id': `sub_${userId}_${Date.now()}`,
    },
    body: JSON.stringify({
      plan_id: planId,
      subscriber: {
        email_address: userEmail,
      },
      application_context: {
        brand_name: 'LogoReview',
        locale: 'en-US',
        user_action: 'SUBSCRIBE_NOW',
        payment_method: {
          payer_selected: 'PAYPAL',
          payee_preferred: 'IMMEDIATE_PAYMENT_REQUIRED',
        },
        return_url: `https://logoreview.org/subscription/success?user_id=${userId}`,
        cancel_url: `https://logoreview.org/pricing?canceled=true`,
      },
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`PayPal subscription creation failed: ${error}`);
  }

  const data = await response.json() as {
    id: string;
    links: Array<{ rel: string; href: string }>;
  };

  const approvalLink = data.links.find(link => link.rel === 'approve');

  if (!approvalLink) {
    throw new Error('No approval link found in PayPal response');
  }

  return {
    subscriptionId: data.id,
    approvalUrl: approvalLink.href,
  };
}

/**
 * Get Subscription Details
 */
export async function getPayPalSubscription(subscriptionId: string): Promise<{
  billing_info?: {
    next_billing_time: string;
  };
  [key: string]: unknown;
}> {
  const accessToken = await getPayPalAccessToken();
  const apiUrl = getPayPalApiUrl();

  const response = await fetch(`${apiUrl}/v1/billing/subscriptions/${subscriptionId}`, {
    headers: {
      'Authorization': `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to get subscription: ${await response.text()}`);
  }

  return await response.json();
}

/**
 * Cancel Subscription
 */
export async function cancelPayPalSubscription(
  subscriptionId: string,
  reason: string
): Promise<void> {
  const accessToken = await getPayPalAccessToken();
  const apiUrl = getPayPalApiUrl();

  const response = await fetch(
    `${apiUrl}/v1/billing/subscriptions/${subscriptionId}/cancel`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ reason }),
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to cancel subscription: ${await response.text()}`);
  }
}

export async function createPayPalSingleCheckOrder(
  userId: string,
  userEmail: string,
  origin: string,
): Promise<{ orderId: string; approvalUrl: string }> {
  const accessToken = await getPayPalAccessToken();
  const apiUrl = getPayPalApiUrl();
  const response = await fetch(`${apiUrl}/v2/checkout/orders`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      'PayPal-Request-Id': `single_check_${userId}_${Date.now()}`,
    },
    body: JSON.stringify({
      intent: 'CAPTURE',
      purchase_units: [{
        reference_id: 'complete_logo_check',
        custom_id: userId,
        description: PAYPAL_CONFIG.PRICING.single_check.description,
        amount: {
          currency_code: PAYPAL_CONFIG.PRICING.single_check.currency,
          value: PAYPAL_CONFIG.PRICING.single_check.amount.toFixed(2),
        },
      }],
      payer: { email_address: userEmail },
      application_context: {
        brand_name: 'LogoReview',
        locale: 'en-US',
        user_action: 'PAY_NOW',
        return_url: `${origin}/api/payment/single-check/capture`,
        cancel_url: `${origin}/pricing?payment=cancelled`,
      },
    }),
  });
  if (!response.ok) throw new Error(`PayPal order creation failed: ${await response.text()}`);
  const data = await response.json() as { id: string; links?: Array<{ rel: string; href: string }> };
  const approvalLink = data.links?.find((link) => link.rel === 'approve');
  if (!approvalLink) throw new Error('No PayPal approval link found');
  return { orderId: data.id, approvalUrl: approvalLink.href };
}

export async function capturePayPalOrder(orderId: string): Promise<{
  id: string;
  status: string;
  purchase_units?: Array<{ custom_id?: string; payments?: { captures?: Array<{ id: string; status: string }> } }>;
}> {
  const accessToken = await getPayPalAccessToken();
  const response = await fetch(`${getPayPalApiUrl()}/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: '{}',
  });
  if (!response.ok) throw new Error(`PayPal order capture failed: ${await response.text()}`);
  return await response.json() as {
    id: string;
    status: string;
    purchase_units?: Array<{ custom_id?: string; payments?: { captures?: Array<{ id: string; status: string }> } }>;
  };
}
