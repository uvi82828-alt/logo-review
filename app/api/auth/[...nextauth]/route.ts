/**
 * NextAuth API Route Handler for Cloudflare Workers
 */

import { createRuntimeAuth } from '@/lib/auth-runtime';

export async function GET(request: Request) {
  const { handlers } = createRuntimeAuth();
  return handlers.GET(request as never);
}

export async function POST(request: Request) {
  const { handlers } = createRuntimeAuth();
  return handlers.POST(request as never);
}
