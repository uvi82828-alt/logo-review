import OpenAI from 'openai';
import { getProviderModelId } from '../ai-models';
import {
  BACKGROUND_AI_SURFACES,
  buildBackgroundReadinessAiResult,
  parseBackgroundModelContent,
  BackgroundAiJsonError,
  BackgroundAiSchemaError,
  BackgroundStatusInputSchema,
  type BackgroundReadinessAiResult,
} from './background-readiness-ai';

const BACKGROUND_SYSTEM_PROMPT = `You are a constrained visual QA reviewer checking whether one supplied logo stays visually usable on the backgrounds shown in a labeled contact sheet. The sheet contains exactly: Original, White preview, Light Neutral preview, Mid Gray preview, and Dark preview. The Original panel uses a checkerboard only to reveal transparency; judge each labeled preview against its own background.

Assess only these observable usability questions:
- Does the logo remain clear and recognizable?
- Does any wordmark or lettering disappear or become difficult to read?
- Does the symbol blend into its background?
- Are meaningful edges lost?
- Do any logo colors or details become invisible?
- Would a reversed light-color logo variant be needed for dark surfaces?

Do not assess or mention brand strategy, creativity, brand personality, color psychology, commercial value, aesthetics, visual taste, or whether the color combination is beautiful. Do not suggest new brand directions or redesigns. Discuss only visible legibility and separation in these exact previews.

Use consistent conservative labels for each background:
- pass: the logo and any essential wordmark remain clear and distinguishable.
- warning: a specific detail or lettering loses some clarity, but the main mark remains identifiable.
- fail: essential lettering or the core symbol becomes materially unreadable or blends into that particular background.
A FAIL on one background does not mean the logo is fundamentally bad; a surface-specific reversed variant may solve it. Do not infer a problem from the original panel's transparency checkerboard. If the evidence is uncertain, use warning and state the uncertainty concretely.

Return exactly one JSON object matching the required schema. Include exactly one finding in this order: white, light_neutral, mid_gray, dark. Use issue:null for pass and a concise concrete issue for warning/fail. The application discards your overall_status and recomputes it from the per-background findings plus local pixel checks. Set reversed_version_recommended true only when a light-color reversed mark would plausibly solve a visibility problem on dark surfaces. Keep summary and recommendation short, practical, and within the allowed visual-usage scope.`;

const BACKGROUND_JSON_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    overall_status: { type: 'string', enum: ['pass', 'warning', 'fail'] },
    backgrounds: {
      type: 'array',
      minItems: 4,
      maxItems: 4,
      items: {
        type: 'object',
        additionalProperties: false,
        properties: {
          background: { type: 'string', enum: ['white', 'light_neutral', 'mid_gray', 'dark'] },
          status: { type: 'string', enum: ['pass', 'warning', 'fail'] },
          issue: { type: ['string', 'null'] },
        },
        required: ['background', 'status', 'issue'],
      },
    },
    summary: { type: 'string' },
    recommendation: { type: 'string' },
    confidence: { type: 'number', minimum: 0, maximum: 1 },
    reversed_version_recommended: { type: 'boolean' },
  },
  required: ['overall_status', 'backgrounds', 'summary', 'recommendation', 'confidence', 'reversed_version_recommended'],
} as const;

export interface AnalyzeBackgroundOptions {
  contactSheet: string;
  apiKey: string;
  baseURL?: string;
  runtimeEnv?: Record<string, unknown>;
}

/** Shared by the production route and the visual-analysis calibration harness. */
export async function analyzeBackgroundContactSheet({
  contactSheet,
  apiKey,
  baseURL,
  runtimeEnv = {},
}: AnalyzeBackgroundOptions): Promise<{ result: BackgroundReadinessAiResult; model: string }> {
  const model = getProviderModelId('luna', runtimeEnv);
  const modelOnlyLocalStatuses = BackgroundStatusInputSchema.parse(BACKGROUND_AI_SURFACES.map((surface) => ({
    background: surface.background,
    status: 'pass',
  })));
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
        { role: 'system', content: BACKGROUND_SYSTEM_PROMPT },
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: 'Inspect all five labeled panels. Return findings for the four named previews only, using the exact required JSON structure and scope.',
            },
            { type: 'image_url', image_url: { url: contactSheet, detail: 'high' } },
          ],
        },
      ],
      max_tokens: 1400,
      response_format: {
        type: 'json_schema',
        json_schema: {
          name: 'logo_background_compatibility_assessment',
          strict: true,
          schema: BACKGROUND_JSON_SCHEMA,
        },
      },
    });

    const content = response.choices[0]?.message?.content;
    try {
      if (!content) throw new BackgroundAiJsonError('The visual model returned an empty response.');
      const output = parseBackgroundModelContent(content);
      return { result: buildBackgroundReadinessAiResult(output, modelOnlyLocalStatuses), model };
    } catch (error) {
      const invalidStructuredOutput = error instanceof BackgroundAiJsonError || error instanceof BackgroundAiSchemaError;
      if (!invalidStructuredOutput || attempt === 1) throw error;
      // Retry one malformed or out-of-scope result; never return unvalidated model text.
    }
  }

  throw new BackgroundAiJsonError();
}

export { BackgroundAiJsonError, BackgroundAiSchemaError };
