import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { z } from 'zod';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { createRuntimeAuth } from '@/lib/auth-runtime';
import {
  analyzeBackgroundContactSheet,
  BackgroundAiJsonError,
  BackgroundAiSchemaError,
} from '@/lib/logo-check/background-readiness-visual-ai';
import { parseBackgroundContactSheetRequest } from '@/lib/logo-check/background-readiness-api';
import { hasTestAiAccess } from '@/lib/logo-check/test-access';

const MAX_REQUEST_BYTES = 1_700_000;

class RequestBodyTooLargeError extends Error {}
class InvalidRequestJsonError extends Error {}

async function readBoundedText(request: NextRequest): Promise<string> {
  const contentLength = Number(request.headers.get('content-length'));
  if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BYTES) throw new RequestBodyTooLargeError();
  if (!request.body) throw new InvalidRequestJsonError();

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > MAX_REQUEST_BYTES) {
        await reader.cancel();
        throw new RequestBodyTooLargeError();
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const body = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(body);
}

function jsonResponse(payload: unknown, status: number): NextResponse {
  const response = NextResponse.json(payload, { status });
  response.headers.set('Cache-Control', 'no-store');
  return response;
}

function setAnonymousSessionCookie(response: NextResponse, sessionId: string | undefined, shouldSet: boolean, request: NextRequest) {
  if (!shouldSet || !sessionId) return response;
  response.cookies.set('lr_free_session', sessionId, {
    httpOnly: true,
    sameSite: 'lax',
    secure: request.nextUrl.protocol === 'https:',
    maxAge: 60 * 60 * 24 * 365,
    path: '/',
  });
  return response;
}

function apiError(
  request: NextRequest,
  code: string,
  error: string,
  status: number,
  retryable: boolean,
  sessionId?: string,
  setSessionCookie = false,
): NextResponse {
  return setAnonymousSessionCookie(
    jsonResponse({ success: false, code, error, retryable }, status),
    sessionId,
    setSessionCookie,
    request,
  );
}

export async function POST(request: NextRequest) {
  let freeSessionId: string | undefined;
  let setFreeSessionCookie = false;
  let requestStage = 'content-type';

  try {
    if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
      return apiError(request, 'UNSUPPORTED_CONTENT_TYPE', 'Send the contact sheet as application/json.', 415, false);
    }

    let rawBody: string;
    try {
      rawBody = await readBoundedText(request);
    } catch (error) {
      if (error instanceof RequestBodyTooLargeError) {
        return apiError(request, 'REQUEST_TOO_LARGE', 'The generated contact sheet exceeds the request size limit.', 413, false);
      }
      return apiError(request, 'INVALID_REQUEST_JSON', 'The request body is not valid JSON.', 400, false);
    }

    let body: unknown;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return apiError(request, 'INVALID_REQUEST_JSON', 'The request body is not valid JSON.', 400, false);
    }

    const validated = parseBackgroundContactSheetRequest(body);
    if (!validated) {
      return apiError(request, 'INVALID_CONTACT_SHEET', 'A valid labeled PNG contact sheet with the original and four background previews is required.', 400, false);
    }

    requestStage = 'cloudflare-context';
    const { env } = getCloudflareContext();
    const runtimeEnv = env as unknown as Record<string, unknown>;
    const apiKey = (typeof runtimeEnv.OPENAI_API_KEY === 'string' && runtimeEnv.OPENAI_API_KEY)
      || process.env.OPENAI_API_KEY;
    const baseURL = (typeof runtimeEnv.OPENAI_BASE_URL === 'string' && runtimeEnv.OPENAI_BASE_URL)
      || process.env.OPENAI_BASE_URL;

    if (!apiKey) {
      return apiError(request, 'MODEL_NOT_CONFIGURED', 'Visual analysis is temporarily unavailable.', 503, false);
    }

    requestStage = 'auth';
    const { auth } = createRuntimeAuth();
    await auth();

    requestStage = 'model-call';
    const analysis = await analyzeBackgroundContactSheet({
      contactSheet: validated.contact_sheet,
      apiKey,
      baseURL,
      runtimeEnv,
    });

    const response = setAnonymousSessionCookie(
      jsonResponse({ success: true, data: analysis.result }, 200),
      freeSessionId,
      setFreeSessionCookie,
      request,
    );
    console.info('Background compatibility visual analysis completed', { model: analysis.model });
    return response;
  } catch (error) {
    if (error instanceof BackgroundAiJsonError) {
      return apiError(request, 'MODEL_JSON_INVALID', 'The visual model returned invalid JSON. Please retry the analysis.', 502, true, freeSessionId, setFreeSessionCookie);
    }
    if (error instanceof BackgroundAiSchemaError || error instanceof z.ZodError) {
      return apiError(request, 'MODEL_SCHEMA_INVALID', 'The visual model response did not match the required result structure. Please retry.', 502, true, freeSessionId, setFreeSessionCookie);
    }
    if (error instanceof OpenAI.APIError) {
      const retryable = error.status === 429 || (typeof error.status === 'number' && error.status >= 500);
      console.error('Background compatibility visual model request failed', { status: error.status, name: error.name });
      return apiError(
        request,
        retryable ? 'MODEL_TEMPORARILY_UNAVAILABLE' : 'MODEL_REQUEST_REJECTED',
        retryable ? 'The visual model could not complete this check. Please retry.' : 'The visual model rejected this request. Please try again later.',
        retryable ? 503 : 502,
        retryable,
        freeSessionId,
        setFreeSessionCookie,
      );
    }

    console.error('Background compatibility API request failed', {
      stage: requestStage,
      errorName: error instanceof Error ? error.name : 'UnknownError',
    });
    return apiError(request, 'SERVICE_TEMPORARILY_UNAVAILABLE', 'The background compatibility check could not be completed. Please retry.', 503, true, freeSessionId, setFreeSessionCookie);
  }
}
