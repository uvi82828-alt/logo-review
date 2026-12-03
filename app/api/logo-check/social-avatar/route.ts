import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { analyzeSocialAvatarContactSheet } from '@/lib/logo-check/social-avatar-ai';
import { hasTestAiAccess } from '@/lib/logo-check/test-access';
import { createRuntimeAuth } from '@/lib/auth-runtime';

const MAX_REQUEST_BYTES = 1_700_000;

function json(payload: unknown, status = 200) {
  const response = NextResponse.json(payload, { status });
  response.headers.set('Cache-Control', 'no-store');
  return response;
}

export async function POST(request: NextRequest) {
  let anonymousSessionId: string | undefined;
  let setAnonymousCookie = false;
  const attachAnonymousCookie = (response: NextResponse) => {
    if (setAnonymousCookie && anonymousSessionId) response.cookies.set('lr_free_session', anonymousSessionId, { httpOnly: true, sameSite: 'lax', secure: request.nextUrl.protocol === 'https:', maxAge: 60 * 60 * 24 * 365, path: '/' });
    return response;
  };
  try {
    if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
      return json({ success: false, code: 'UNSUPPORTED_CONTENT_TYPE', error: 'Send the contact sheet as application/json.' }, 415);
    }
    const contentLength = Number(request.headers.get('content-length'));
    if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BYTES) {
      return json({ success: false, code: 'REQUEST_TOO_LARGE', error: 'The generated contact sheet exceeds the request size limit.' }, 413);
    }
    const body = await request.json() as { contact_sheet?: unknown };
    if (typeof body.contact_sheet !== 'string' || !body.contact_sheet.startsWith('data:image/png;base64,')) {
      return json({ success: false, code: 'INVALID_CONTACT_SHEET', error: 'A valid social avatar contact sheet is required.' }, 400);
    }

    const { env } = getCloudflareContext();
    const runtimeEnv = env as unknown as Record<string, unknown>;
    const apiKey = typeof runtimeEnv.OPENAI_API_KEY === 'string' ? runtimeEnv.OPENAI_API_KEY : process.env.OPENAI_API_KEY;
    const baseURL = typeof runtimeEnv.OPENAI_BASE_URL === 'string' ? runtimeEnv.OPENAI_BASE_URL : process.env.OPENAI_BASE_URL;
    if (!apiKey) return json({ success: false, code: 'MODEL_NOT_CONFIGURED', error: 'Visual analysis is temporarily unavailable.' }, 503);

    const { auth } = createRuntimeAuth();
    await auth();

    const model = typeof runtimeEnv.LUNA_MODEL === 'string' ? runtimeEnv.LUNA_MODEL : process.env.LUNA_MODEL || 'openai/gpt-5.6-luna';
    const analysis = await analyzeSocialAvatarContactSheet({ contactSheet: body.contact_sheet, apiKey, baseURL, model });
    return attachAnonymousCookie(json({ success: true, data: analysis.result }));
  } catch (error) {
    if (error instanceof OpenAI.APIError) {
      return attachAnonymousCookie(json({ success: false, code: 'MODEL_REQUEST_FAILED', error: 'The visual model could not complete this check. Please retry.' }, 503));
    }
    console.error('Social avatar API request failed', error instanceof Error ? error.message : 'UnknownError');
    return attachAnonymousCookie(json({ success: false, code: 'SERVICE_TEMPORARILY_UNAVAILABLE', error: 'The social avatar check could not be completed. Please retry.' }, 503));
  }
}
