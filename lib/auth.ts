/**
 * NextAuth.js Configuration for LogoReview.org
 * Supports Google OAuth authentication with D1 database
 */

import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import type { NextAuthConfig } from 'next-auth';
import { findOrCreateUserByOAuth } from './db/users';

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

export const authConfig: NextAuthConfig = {
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      // Handle Google OAuth sign-in
      if (account?.provider === 'google' && user.email) {
        try {
          // Find or create user in D1 database
          const dbUser = await findOrCreateUserByOAuth(
            user.email,
            user.name || null,
            user.image || null,
            'google',
            account.providerAccountId
          );

          // Store the database user ID in the user object for JWT callback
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
      // Persist the user id from the signIn callback
      if (user?.id) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      // Add user id to session from token
      if (session.user && token.id) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },
  pages: {
    signIn: '/login',
    error: '/login',
  },
};

export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);
