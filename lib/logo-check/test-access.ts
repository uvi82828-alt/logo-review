/**
 * Returns true only for explicitly configured test access.
 * Cloudflare normally supplies CF-Connecting-IP. A short-lived test cookie
 * is also supported when a user's network masks or rewrites the client IP.
 */
function normalizeIp(value: string): string {
  const trimmed = value.trim().replace(/^\[|\]$/g, '');
  return trimmed.startsWith('::ffff:') ? trimmed.slice(7) : trimmed;
}

function readCookie(request: Request, name: string): string | undefined {
  const header = request.headers.get('cookie') ?? '';
  const prefix = `${name}=`;
  return header.split(';').map((part) => part.trim()).find((part) => part.startsWith(prefix))?.slice(prefix.length);
}

export function isTestAiIp(request: Request, runtimeEnv: Record<string, unknown>): boolean {
  const configured = typeof runtimeEnv.TEST_AI_IP_ALLOWLIST === 'string'
    ? runtimeEnv.TEST_AI_IP_ALLOWLIST.split(',').map(normalizeIp).filter(Boolean)
    : [];
  const candidates = [
    request.headers.get('cf-connecting-ip'),
    request.headers.get('true-client-ip'),
    request.headers.get('x-real-ip'),
    ...(request.headers.get('x-forwarded-for')?.split(',') ?? []),
  ].filter((value): value is string => Boolean(value)).map(normalizeIp);
  return candidates.some((candidate) => configured.includes(candidate));
}

export function hasTestAiAccess(request: Request, runtimeEnv: Record<string, unknown>): boolean {
  if (isTestAiIp(request, runtimeEnv)) return true;
  const configured = typeof runtimeEnv.TEST_AI_ACCESS_SECRET === 'string'
    ? runtimeEnv.TEST_AI_ACCESS_SECRET
    : runtimeEnv.TEST_AI_ACCESS_TOKEN;
  const token = typeof configured === 'string' ? configured : '';
  return Boolean(token && readCookie(request, 'lr_test_ai_access') === token);
}

export const TEST_AI_COOKIE = 'lr_test_ai_access';
