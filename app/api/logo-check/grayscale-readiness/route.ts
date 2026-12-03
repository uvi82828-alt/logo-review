import { NextRequest, NextResponse } from 'next/server';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { z } from 'zod';
import { analyzeGrayscale } from '@/lib/logo-check/grayscale-visual-ai';
import { createRuntimeAuth } from '@/lib/auth-runtime';
import { hasTestAiAccess } from '@/lib/logo-check/test-access';

const RequestSchema = z.object({ original: z.string().startsWith('data:image/'), grayscale: z.string().startsWith('data:image/') }).strict();
const MAX = 1_700_000;

export async function POST(request: NextRequest) {
  let anonymousSessionId: string | undefined;
  let setAnonymousCookie = false;
  const attachAnonymousCookie = (response: NextResponse) => {
    if (setAnonymousCookie && anonymousSessionId) response.cookies.set('lr_free_session', anonymousSessionId, { httpOnly: true, sameSite: 'lax', secure: request.nextUrl.protocol === 'https:', maxAge: 60 * 60 * 24 * 365, path: '/' });
    return response;
  };
  try {
    const body = await request.text();
    if (body.length > MAX) return NextResponse.json({ success: false, error: 'The grayscale previews are too large.', retryable: false }, { status: 413 });
    const input = RequestSchema.parse(JSON.parse(body));
    const { env } = getCloudflareContext();
    const runtimeEnv = env as unknown as Record<string, unknown>;
    const apiKey = (typeof runtimeEnv.OPENAI_API_KEY === 'string' && runtimeEnv.OPENAI_API_KEY) || process.env.OPENAI_API_KEY;
    const baseURL = (typeof runtimeEnv.OPENAI_BASE_URL === 'string' && runtimeEnv.OPENAI_BASE_URL) || process.env.OPENAI_BASE_URL;
    if (!apiKey) return NextResponse.json({ success: false, error: 'Visual analysis is temporarily unavailable.', retryable: false }, { status: 503 });
    const data = await analyzeGrayscale(input.original, input.grayscale, apiKey, baseURL, runtimeEnv);
    return attachAnonymousCookie(NextResponse.json({ success: true, data }));
  } catch (error) {
    if (error instanceof z.ZodError || error instanceof SyntaxError) {
      return attachAnonymousCookie(NextResponse.json({ success: false, error: 'Original and grayscale previews are required.', retryable: false }, { status: 400 }));
    }
    console.error('Grayscale readiness analysis failed', { name: error instanceof Error ? error.name : 'UnknownError' });
    return attachAnonymousCookie(NextResponse.json({ success: false, error: 'The grayscale analysis could not be completed. Please retry.', retryable: true }, { status: 503 }));
  }
}
