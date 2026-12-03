import OpenAI from 'openai';
import { SocialAvatarAiResultSchema, type SocialAvatarAiResult } from './social-avatar';

const SOCIAL_AVATAR_SYSTEM_PROMPT = `You are a strict visual QA reviewer for social profile avatars. The image is a labeled contact sheet with TESTING ASSET, SQUARE AVATAR AREA, CIRCULAR AVATAR 256PX, and ACTUAL SIZE 64PX panels. This test intentionally applies two sequential geometric operations that must be judged separately: first the complete logo is center-cropped into a fixed 1:1 square, then that square is clipped by a circular mask. Treat crop_status primarily as the safety of the center square crop from the complete logo; do not blame the circle for content already lost at the square step. The local geometry metrics separately report Square Crop Safety and Circular Mask Safety, where circular mask loss means only additional foreground lost outside the circle after the square crop. At 64px, always judge the primary icon and the wordmark as separate dimensions: recognition_status means ONLY whether the icon/primary mark is recognizable; wordmark_status means ONLY whether the wordmark text is readable. It is valid and expected for recognition_status=pass while wordmark_status=fail when the icon survives but the wordmark is cropped or too small. Assess also whether the primary mark or wordmark is cropped by either boundary, avatar composition, and important content loss. A horizontal logo that loses important content in the center crop is not suitable as-is for a social profile image. Use crop_status=fail when the square crop cuts the main mark or text; use crop_status=warning for secondary decoration or partial non-critical loss. The presence of a wordmark alone is not a warning. Use recognition_status=fail only when the primary icon is not recognizable at 64px. Use wordmark_status=fail when text is clearly cut or unreadable, warning when visible but borderline, and pass when readable. Recommendations must be proportional: warning may recommend an icon-only or simplified social avatar variant; fail should recommend creating one. Return JSON only with exactly: crop_status, recognition_status, wordmark_status, edge_status (each pass|warning|fail), issue, impact, recommendation, confidence (0..1).`;

export async function analyzeSocialAvatarContactSheet({
  contactSheet,
  apiKey,
  baseURL,
  model,
}: {
  contactSheet: string;
  apiKey: string;
  baseURL?: string;
  model: string;
}): Promise<{ result: SocialAvatarAiResult; model: string }> {
  const client = new OpenAI({ apiKey, ...(baseURL ? { baseURL } : {}), timeout: 45_000, maxRetries: 1 });
  const response = await client.chat.completions.create({
    model,
    temperature: 0.1,
    max_tokens: 900,
    response_format: { type: 'json_object' },
    messages: [
      { role: 'system', content: SOCIAL_AVATAR_SYSTEM_PROMPT },
      { role: 'user', content: [{ type: 'text', text: 'Review this social avatar contact sheet.' }, { type: 'image_url', image_url: { url: contactSheet, detail: 'high' } }] },
    ],
  });
  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error('The social avatar model returned an empty response.');
  let parsed: unknown;
  try { parsed = JSON.parse(content); } catch { throw new Error('The social avatar model returned invalid JSON.'); }
  const result = SocialAvatarAiResultSchema.safeParse(parsed);
  if (!result.success) throw new Error('The social avatar model response did not match the required structure.');
  return { result: result.data, model };
}
