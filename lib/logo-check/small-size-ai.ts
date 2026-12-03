import OpenAI from 'openai';
import { getProviderModelId } from '../ai-models';
import {
  parseSmallSizeModelContent,
  SmallSizeJsonError,
  SmallSizeSchemaError,
  type SmallSizeTestResult,
} from './small-size';

const SMALL_SIZE_SYSTEM_PROMPT = `You are a careful visual QA reviewer assessing a logo's small-size legibility. The image is a labeled contact sheet containing Original and exact raster sizes 128px, 64px, 32px, and 16px. Variant panels are nearest-neighbor enlargements of the corresponding exact-size PNG; judge source pixels, not the enlargement. Assess only whether details disappear, shapes merge, negative space closes, wordmarks become hard to read, symbols lose recognition, or silhouette changes materially. Do not assess brand strategy, creativity, color psychology, commercial value, aesthetics, trademark risk, or design preference.

Use the same calibrated rules for every logo:
- 128px: PASS unless the main mark or essential wordmark is already materially unclear, clipped, or merged.
- 64px: PASS when the primary mark remains clear; decorative detail loss alone is not an issue. Inspect exact source pixels; do not infer a failure merely from nearest-neighbor enlargement.
- 32px: PASS when the primary mark remains recognizable and essential lettering remains usable. WARNING only when a meaningful defining stroke, letter, gap, or component actually disappears or merges in the exact-size raster; FAIL only when the core identity becomes difficult to recognize.
- 16px: PASS by default when the core symbol and outer silhouette remain recognizable. Normal pixelation, anti-aliasing, reduced gradient nuance, or loss of decorative detail alone is NOT a problem and must not trigger WARNING. Use WARNING only for a concrete usability loss: a meaningful negative space closes, distinct defining shapes merge, or an essential full wordmark becomes unreadable while the symbol remains usable. Use per-size FAIL only when the core symbol/silhouette itself is no longer distinguishable.
- The application derives the overall status from all four findings. One size may remain FAIL while the overall result is WARNING; two or more failed sizes can make the overall result FAIL.
- For simple, bold, clean symbols (circle, letterform, basic geometric mark), return PASS at 16px unless you can name a concrete recognition failure beyond ordinary pixelation. Do not invent detail-loss issues just because the favicon is small.
- Do not penalize a full wordmark merely for being too small to read if the symbol still clearly identifies the logo; state specifically that an icon-only small-size variant is advisable.
- A lower-size detail disappearing is not by itself a FAIL. Reserve FAIL for a material loss of recognition or usability at that target size.
- Return exactly this JSON shape: overall_status (pass | warning | fail), first_problem_size (128 | 64 | 32 | 16 | null), sizes (exactly four objects with size, status, issue; use issue: null only for pass), summary, recommendation, and numeric confidence from 0 to 1. The application recomputes overall_status and first_problem_size from the findings, so do not treat your aggregate as authoritative.`;

const SMALL_SIZE_JSON_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    overall_status: { type: 'string', enum: ['pass', 'warning', 'fail'] },
    first_problem_size: { type: ['integer', 'null'], enum: [128, 64, 32, 16, null] },
    sizes: {
      type: 'array',
      minItems: 4,
      maxItems: 4,
      items: {
        type: 'object',
        additionalProperties: false,
        properties: {
          size: { type: 'integer', enum: [128, 64, 32, 16] },
          status: { type: 'string', enum: ['pass', 'warning', 'fail'] },
          issue: { type: ['string', 'null'] },
        },
        required: ['size', 'status', 'issue'],
      },
    },
    summary: { type: 'string' },
    recommendation: { type: 'string' },
    confidence: { type: 'number', minimum: 0, maximum: 1 },
  },
  required: ['overall_status', 'first_problem_size', 'sizes', 'summary', 'recommendation', 'confidence'],
} as const;

export interface AnalyzeSmallSizeOptions {
  contactSheet: string;
  apiKey: string;
  baseURL?: string;
  runtimeEnv?: Record<string, unknown>;
}

/** Shared by the production endpoint and the model calibration harness. */
export async function analyzeSmallSizeContactSheet({
  contactSheet,
  apiKey,
  baseURL,
  runtimeEnv = {},
}: AnalyzeSmallSizeOptions): Promise<{ result: SmallSizeTestResult; model: string }> {
  const model = getProviderModelId('luna', runtimeEnv);
  const client = new OpenAI({
    apiKey,
    ...(baseURL ? { baseURL } : {}),
    timeout: 30_000,
    maxRetries: 1,
  });

  for (let attempt = 0; attempt < 2; attempt += 1) {
    const response = await client.chat.completions.create({
      model,
      messages: [
        { role: 'system', content: SMALL_SIZE_SYSTEM_PROMPT },
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: 'Assess each labeled size in this contact sheet. Follow the stated thresholds and return the exact required JSON structure.',
            },
            { type: 'image_url', image_url: { url: contactSheet, detail: 'high' } },
          ],
        },
      ],
      max_tokens: 1200,
      response_format: {
        type: 'json_schema',
        json_schema: {
          name: 'small_size_logo_assessment',
          strict: true,
          schema: SMALL_SIZE_JSON_SCHEMA,
        },
      },
    });

    const content = response.choices[0]?.message?.content;
    try {
      if (!content) throw new SmallSizeJsonError('The visual model returned an empty response.');
      return { result: parseSmallSizeModelContent(content), model };
    } catch (error) {
      const isInvalidStructuredOutput = error instanceof SmallSizeJsonError || error instanceof SmallSizeSchemaError;
      if (!isInvalidStructuredOutput || attempt === 1) throw error;
      // Retry one malformed/incomplete response without exposing or rendering it.
    }
  }

  throw new SmallSizeJsonError();
}

export { SmallSizeJsonError, SmallSizeSchemaError };
