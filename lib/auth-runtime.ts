/**
 * Runtime NextAuth factory for Cloudflare Workers.
 * All secrets/bindings must be read from getCloudflareContext().env at request time.
 */

import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { findOrCreateUserByOAuth } from '@/lib/db/users';

// Extend the Session type to include user id and plan limits
declare module 'next-auth' {
  interface Session {
    user: {
      id?: string;
      email: string;
      name?: string | null;
      image?: string | null;
      tier?: 'free' | 'plus' | 'pro';
      priority_credits?: number;
      credit_balance?: number;
    };
  }
}

export function createRuntimeAuth() {
  const { env } = getCloudflareContext();

  return NextAuth({
    providers: [
      Google({
        clientId: env.GOOGLE_CLIENT_ID,
        clientSecret: env.GOOGLE_CLIENT_SECRET,
      }),
    ],
    secret: env.NEXTAUTH_SECRET,
    trustHost: true,
    session: {
      strategy: 'jwt',
    },
    callbacks: {
      async signIn({ user, account }) {
        if (account?.provider === 'google' && user.email) {
          try {
            const dbUser = await findOrCreateUserByOAuth(
              user.email,
              user.name || null,
              user.image || null,
              'google',
              account.providerAccountId
            );
            user.id = dbUser.id;
            return true;
          } catch (error) {
            console.error('Error creating/finding user:', error);
            return false;
          }
        }
        return false;
      },
      async jwt({ token, user }) {
        if (user?.id) {
          token.id = user.id;
        }

        if (token.id) {
          try {
            const { env } = getCloudflareContext();
            const dbUser = await env.DB
              .prepare('SELECT tier, priority_credits, credit_balance FROM users WHERE id = ?')
              .bind(token.id)
              .first<{ tier: 'free' | 'plus' | 'pro'; priority_credits: number; credit_balance: number }>();

            token.tier = dbUser?.tier || 'free';
            token.priority_credits = dbUser?.priority_credits ?? 0;
            token.credit_balance = dbUser?.credit_balance ?? 0;
          } catch (error) {
            console.error('Error loading user tier:', error);
            token.tier = token.tier || 'free';
            token.priority_credits = token.priority_credits ?? 0;
          }
        }

        return token;
      },
      async session({ session, token }) {
        if (session.user && token.id) {
          session.user.id = token.id as string;
          session.user.tier = (token.tier as 'free' | 'plus' | 'pro') || 'free';
          session.user.priority_credits = Number(token.priority_credits ?? 0);
          session.user.credit_balance = Number(token.credit_balance ?? 0);
        }
        return session;
      },
    },
    pages: {
      signIn: '/login',
      error: '/login',
    },
  });
}
