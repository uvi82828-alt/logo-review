import { NextRequest, NextResponse } from 'next/server';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { TEST_AI_COOKIE } from '@/lib/logo-check/test-access';

export function GET(request: NextRequest) {
  const { env } = getCloudflareContext();
  const runtimeEnv = env as unknown as Record<string, unknown>;
  const configured = typeof runtimeEnv.TEST_AI_ACCESS_SECRET === 'string'
    ? runtimeEnv.TEST_AI_ACCESS_SECRET
    : runtimeEnv.TEST_AI_ACCESS_TOKEN;
  const token = request.nextUrl.searchParams.get('token');
  if (typeof configured !== 'string' || !configured || token !== configured) {
    return NextResponse.json({ success: false, error: 'Invalid test access token.' }, { status: 403 });
  }

  const response = NextResponse.redirect(new URL('/tools/file-resolution-readiness', request.url));
  response.cookies.set(TEST_AI_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: request.nextUrl.protocol === 'https:',
    maxAge: 60 * 60 * 24,
    path: '/',
  });
  return response;
}