import { z } from 'zod';
import { LogoCheckStatusSchema, type LogoCheckStatus } from './types';

export const BACKGROUND_CONTACT_SHEET_DIMENSIONS = Object.freeze({ width: 1008, height: 902 });
export const BACKGROUND_AI_NAMES = ['white', 'light_neutral', 'mid_gray', 'dark'] as const;
export type BackgroundAiName = (typeof BACKGROUND_AI_NAMES)[number];
export const BackgroundLocalStatusSchema = z.enum(['pass', 'review']);
export type BackgroundLocalStatus = z.infer<typeof BackgroundLocalStatusSchema>;

export const BACKGROUND_AI_SURFACES = [
  { background: 'white', variantId: 'background_white' },
  { background: 'light_neutral', variantId: 'background_light_neutral' },
  { background: 'mid_gray', variantId: 'background_mid_gray' },
  { background: 'dark', variantId: 'background_dark' },
] as const;

const BackgroundNameSchema = z.enum(BACKGROUND_AI_NAMES);
const ModelFindingSchema = z.object({
  background: BackgroundNameSchema,
  status: LogoCheckStatusSchema,
  issue: z.string().trim().min(1).max(320).nullable(),
}).strict();

const OUT_OF_SCOPE_TERMS = /brand\s*strategy|creativ(e|ity)|color\s+psychology|commercial\s+value|brand\s+personality|aesthetic|subjective\s+taste|\bbeautiful\b|\bprettier\b|more\s+attractive/i;

function validateFindings(
  backgrounds: Array<{ background: BackgroundAiName; status: LogoCheckStatus; issue: string | null }>,
  context: z.RefinementCtx,
) {
  for (const [index, expectedBackground] of BACKGROUND_AI_NAMES.entries()) {
    const finding = backgrounds[index];
    if (finding?.background !== expectedBackground) {
      context.addIssue({
        code: 'custom',
        path: ['backgrounds', index, 'background'],
        message: `Expected ${expectedBackground} at index ${index}.`,
      });
    }
    if (finding?.status === 'pass' && finding.issue !== null) {
      context.addIssue({ code: 'custom', path: ['backgrounds', index, 'issue'], message: 'PASS findings must use a null issue.' });
    }
    if (finding && finding.status !== 'pass' && !finding.issue?.trim()) {
      context.addIssue({ code: 'custom', path: ['backgrounds', index, 'issue'], message: 'WARNING and FAIL findings require an issue.' });
    }
  }
}

function rejectOutOfScopeText(
  text: string,
  path: Array<string | number>,
  context: z.RefinementCtx,
) {
  if (OUT_OF_SCOPE_TERMS.test(text)) {
    context.addIssue({ code: 'custom', path, message: 'The response includes analysis outside visual background usability.' });
  }
}

/** Strict model contract. The model's aggregate status is validated but never trusted. */
export const BackgroundModelOutputSchema = z.object({
  overall_status: LogoCheckStatusSchema,
  backgrounds: z.array(ModelFindingSchema).length(BACKGROUND_AI_NAMES.length),
  summary: z.string().trim().min(1).max(800),
  recommendation: z.string().trim().min(1).max(800),
  confidence: z.number().min(0).max(1),
  reversed_version_recommended: z.boolean(),
}).strict().superRefine((output, context) => {
  validateFindings(output.backgrounds, context);
  rejectOutOfScopeText(
    [output.summary, output.recommendation, ...output.backgrounds.map((finding) => finding.issue ?? '')].join(' '),
    ['summary'],
    context,
  );
});
export type BackgroundModelOutput = z.infer<typeof BackgroundModelOutputSchema>;

export const BackgroundStatusInputSchema = z.array(z.object({
  background: BackgroundNameSchema,
  status: BackgroundLocalStatusSchema,
}).strict()).length(BACKGROUND_AI_NAMES.length).superRefine((items, context) => {
  for (const [index, expectedBackground] of BACKGROUND_AI_NAMES.entries()) {
    if (items[index]?.background !== expectedBackground) {
      context.addIssue({ code: 'custom', path: [index, 'background'], message: `Expected ${expectedBackground} at index ${index}.` });
    }
  }
});
export type BackgroundStatusInput = z.infer<typeof BackgroundStatusInputSchema>;

export const BackgroundReadinessAiResultSchema = z.object({
  overall_status: LogoCheckStatusSchema,
  backgrounds: z.array(ModelFindingSchema).length(BACKGROUND_AI_NAMES.length),
  summary: z.string().trim().min(1).max(800),
  recommendation: z.string().trim().min(1).max(800),
  confidence: z.number().min(0).max(1),
  reversed_version_recommended: z.boolean(),
}).strict().superRefine((result, context) => {
  validateFindings(result.backgrounds, context);
  const computed = computeBackgroundOverallStatus(result.backgrounds);
  if (result.overall_status !== computed) {
    context.addIssue({ code: 'custom', path: ['overall_status'], message: 'Overall status must be derived from the final per-background findings.' });
  }
});
export type BackgroundReadinessAiResult = z.infer<typeof BackgroundReadinessAiResultSchema>;

export class BackgroundAiJsonError extends Error {
  constructor(message = 'The visual model did not return valid JSON.') {
    super(message);
    this.name = 'BackgroundAiJsonError';
  }
}

export class BackgroundAiSchemaError extends Error {
  constructor(message = 'The visual model response did not match the required background result schema.') {
    super(message);
    this.name = 'BackgroundAiSchemaError';
  }
}

/**
 * The program, not the vision model, owns the aggregate decision.
 * FAIL requires neither light nor dark surfaces to have a passing option.
 * If one family has no passing surface but the other does, use WARNING so a
 * reversed variant or other surface-specific asset can address the limitation.
 */
export function computeBackgroundOverallStatus(
  backgrounds: readonly { background: BackgroundAiName; status: LogoCheckStatus }[],
): LogoCheckStatus {
  const lightUsable = backgrounds.some((item) =>
    (item.background === 'white' || item.background === 'light_neutral') && item.status === 'pass');
  const darkUsable = backgrounds.some((item) =>
    (item.background === 'mid_gray' || item.background === 'dark') && item.status === 'pass');

  if (!lightUsable && !darkUsable) return 'fail';
  if (!lightUsable || !darkUsable) return 'warning';
  if (backgrounds.some((item) => item.status !== 'pass')) return 'warning';
  return 'pass';
}

export function parseBackgroundModelContent(content: string): BackgroundModelOutput {
  let untrusted: unknown;
  try {
    untrusted = JSON.parse(content);
  } catch {
    throw new BackgroundAiJsonError();
  }
  const parsed = BackgroundModelOutputSchema.safeParse(untrusted);
  if (!parsed.success) throw new BackgroundAiSchemaError();
  return parsed.data;
}

/**
 * Merge the final visual findings with local review signals.
 *
 * Local pixel checks are intentionally advisory: they can request AI review,
 * but they cannot force a final WARNING/FAIL after the visual reviewer has
 * confirmed that the mark remains distinguishable.
 */
export function buildBackgroundReadinessAiResult(
  output: Pick<BackgroundModelOutput, 'backgrounds' | 'summary' | 'recommendation' | 'confidence' | 'reversed_version_recommended'>,
  localStatuses: BackgroundStatusInput,
): BackgroundReadinessAiResult {
  void localStatuses;
  const backgrounds = output.backgrounds.map((visualFinding) => ({
    background: visualFinding.background,
    status: visualFinding.status,
    issue: visualFinding.status === 'pass' ? null : visualFinding.issue,
  }));

  const darkFail = backgrounds.some((item) =>
    (item.background === 'mid_gray' || item.background === 'dark') && item.status === 'fail');
  const lightPass = backgrounds.some((item) =>
    (item.background === 'white' || item.background === 'light_neutral') && item.status === 'pass');

  return BackgroundReadinessAiResultSchema.parse({
    overall_status: computeBackgroundOverallStatus(backgrounds),
    backgrounds,
    summary: output.summary,
    recommendation: output.recommendation,
    confidence: output.confidence,
    reversed_version_recommended: lightPass && (darkFail || output.reversed_version_recommended),
  });
}
