import OpenAI from 'openai';
import { z } from 'zod';
import { getProviderModelId } from '../ai-models';

export const GrayscaleAiSchema = z.object({
  icon_recognition: z.enum(['pass', 'warning', 'fail']),
  wordmark_readability: z.enum(['pass', 'warning', 'fail']),
  internal_detail_contrast: z.enum(['pass', 'warning', 'fail']),
  summary: z.string().max(600),
  confidence: z.number().min(0).max(1),
}).strict();
export type GrayscaleAiResult = z.infer<typeof GrayscaleAiSchema>;

const SYSTEM = `You are a constrained visual QA reviewer comparing an Original Logo and a Grayscale Logo. Assess only: icon outline recognition, wordmark readability, and internal detail contrast after color removal. Do not assess brand quality, aesthetics, print suitability, whether a black or white logo is needed, or redesign direction. PASS means clear, WARNING means recognizable but some detail loses contrast, FAIL means the icon or wordmark becomes materially unreadable or key structure disappears. Return only the required JSON, including confidence from 0 to 1. Confidence reflects certainty in the visual evidence, not how good the logo is.`;

export async function analyzeGrayscale(original: string, grayscale: string, apiKey: string, baseURL?: string, runtimeEnv: Record<string, unknown> = {}) {
  const client = new OpenAI({ apiKey, ...(baseURL ? { baseURL } : {}), timeout: 30_000, maxRetries: 1 });
  const response = await client.chat.completions.create({
    model: getProviderModelId('luna', runtimeEnv),
    messages: [{ role: 'system', content: SYSTEM }, { role: 'user', content: [
      { type: 'text', text: 'Compare these two labeled panels and return icon_recognition, wordmark_readability, internal_detail_contrast, confidence, and a concise summary.' },
      { type: 'image_url', image_url: { url: original, detail: 'high' } },
      { type: 'image_url', image_url: { url: grayscale, detail: 'high' } },
    ] }],
    max_tokens: 700,
    response_format: { type: 'json_object' },
  });
  const raw = response.choices[0]?.message?.content;
  if (!raw) throw new Error('The visual model returned an empty response.');
  return GrayscaleAiSchema.parse(JSON.parse(raw));
}
