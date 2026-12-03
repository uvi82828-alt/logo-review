/**
 * D1 Database Adapter for NextAuth.js
 * Handles user creation and lookup for OAuth providers
 */

import { getCloudflareContext } from '@opennextjs/cloudflare';
import { v4 as uuidv4 } from 'uuid';
import { PLAN_ENTITLEMENTS, terraCreditsForTier } from '@/lib/entitlements';

export interface User {
  id: string;
  email: string;
  name: string | null;
  image: string | null;
  oauth_provider: string | null;
  oauth_id: string | null;
  tier: 'free' | 'plus' | 'pro';
  priority_credits: number;
  created_at: string;
  last_login: string | null;
}

/**
 * Find or create user by OAuth provider ID
 */
export async function findOrCreateUserByOAuth(
  email: string,
  name: string | null,
  image: string | null,
  provider: string,
  providerId: string
): Promise<User> {
  const { env } = getCloudflareContext();
  const db = env.DB;

  // First, try to find by OAuth provider + ID
  const existingOAuth = await db
    .prepare('SELECT * FROM users WHERE oauth_provider = ? AND oauth_id = ?')
    .bind(provider, providerId)
    .first<User>();

  if (existingOAuth) {
    // Update last_login
    await db
      .prepare('UPDATE users SET last_login = ?, name = ?, image = ? WHERE id = ?')
      .bind(new Date().toISOString(), name, image, existingOAuth.id)
      .run();

    return { ...existingOAuth, name, image };
  }

  // If not found, try to find by email
  const existingEmail = await db
    .prepare('SELECT * FROM users WHERE email = ?')
    .bind(email)
    .first<User>();

  if (existingEmail) {
    // Link OAuth to existing account
    await db
      .prepare(
        'UPDATE users SET oauth_provider = ?, oauth_id = ?, last_login = ?, name = ?, image = ? WHERE id = ?'
      )
      .bind(provider, providerId, new Date().toISOString(), name, image, existingEmail.id)
      .run();

    return { ...existingEmail, oauth_provider: provider, oauth_id: providerId, name, image };
  }

  // Create new user
  const userId = `user_${Date.now()}_${uuidv4().split('-')[0]}`;
  const now = new Date().toISOString();

  await db
    .prepare(
      `INSERT INTO users (id, email, name, image, oauth_provider, oauth_id, created_at, last_login, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(userId, email, name, image, provider, providerId, now, now, now)
    .run();

  return {
    id: userId,
    email,
    name,
    image,
    oauth_provider: provider,
    oauth_id: providerId,
    tier: 'free',
    priority_credits: terraCreditsForTier('free'),
    created_at: now,
    last_login: now,
  };
}

/**
 * Get user by ID
 */
export async function getUserById(userId: string): Promise<User | null> {
  const { env } = getCloudflareContext();
  const db = env.DB;

  return await db.prepare('SELECT * FROM users WHERE id = ?').bind(userId).first<User>();
}

/**
 * Get user by email
 */
export async function getUserByEmail(email: string): Promise<User | null> {
  const { env } = getCloudflareContext();
  const db = env.DB;

  return await db.prepare('SELECT * FROM users WHERE email = ?').bind(email).first<User>();
}

/**
 * Check whether a user can access premium Terra analysis.
 */
export async function userHasPremiumAccess(userId: string): Promise<boolean> {
  const user = await getUserById(userId);
  return user ? PLAN_ENTITLEMENTS[user.tier].terraAccess : false;
}

export type TerraAccessReservation =
  | { allowed: true; tier: 'plus'; creditReserved: true }
  | { allowed: true; tier: 'pro'; creditReserved: false }
  | { allowed: false; reason: 'plan_required' | 'no_credits' };

/**
 * Reserve one Terra analysis for the current billing allowance.
 * Plus users have a finite monthly quota; Pro users are unlimited.
 */
export async function reserveTerraAccess(userId: string): Promise<TerraAccessReservation> {
  const user = await getUserById(userId);

  if (!user) {
    return { allowed: false, reason: 'plan_required' };
  }
  if (!PLAN_ENTITLEMENTS[user.tier].terraAccess) {
    return { allowed: false, reason: 'plan_required' };
  }

  if (user.tier === 'pro') {
    return { allowed: true, tier: 'pro', creditReserved: false };
  }

  if (user.priority_credits <= 0) {
    return { allowed: false, reason: 'no_credits' };
  }

  const { env } = getCloudflareContext();
  const result = await env.DB
    .prepare(
      `UPDATE users
       SET priority_credits = priority_credits - 1,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = ? AND tier = 'plus' AND priority_credits > 0`
    )
    .bind(userId)
    .run();

  const changes = (result.meta as { changes?: number } | undefined)?.changes ?? 0;
  if (changes < 1) {
    return { allowed: false, reason: 'no_credits' };
  }

  return { allowed: true, tier: 'plus', creditReserved: true };
}

/**
 * Refund a reserved Terra credit when analysis fails after quota reservation.
 */
export async function refundTerraCredit(userId: string): Promise<void> {
  const { env } = getCloudflareContext();
  await env.DB
    .prepare(
      `UPDATE users
       SET priority_credits = priority_credits + 1,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = ? AND tier = 'plus'`
    )
    .bind(userId)
    .run();
}
