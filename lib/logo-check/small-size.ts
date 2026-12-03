import { z } from 'zod';
import { LogoCheckStatusSchema, LogoTestResultSchema, type LogoCheckSeverity, type LogoCheckStatus, type LogoTestResult } from './types';

export const SMALL_SIZE_TEST_SIZES = [128, 64, 32, 16] as const;
export type LogoSmallSize = (typeof SMALL_SIZE_TEST_SIZES)[number];

const LogoSmallSizeSchema = z.union([
  z.literal(128), z.literal(64), z.literal(32), z.literal(16),
]);

const SmallSizeModelFindingSchema = z.object({
  size: LogoSmallSizeSchema,
  status: LogoCheckStatusSchema,
  issue: z.string().max(320).nullable(),
}).strict();

export const SmallSizeFindingSchema = SmallSizeModelFindingSchema.extend({
  severity: z.enum(['critical', 'high', 'medium', 'low']),
  recommendation: z.string().max(320).nullable(),
}).strict();
export type SmallSizeFinding = z.infer<typeof SmallSizeFindingSchema>;

/** The strict shape required from the vision model. Aggregate fields are checked but never trusted. */
export const SmallSizeModelOutputSchema = z.object({
  overall_status: LogoCheckStatusSchema,
  first_problem_size: LogoSmallSizeSchema.nullable(),
  sizes: z.array(SmallSizeModelFindingSchema).length(SMALL_SIZE_TEST_SIZES.length),
  summary: z.string().trim().min(1).max(900),
  recommendation: z.string().trim().min(1).max(900),
  confidence: z.number().min(0).max(1),
}).strict().superRefine((result, context) => {
  for (const [index, expectedSize] of SMALL_SIZE_TEST_SIZES.entries()) {
    const finding = result.sizes[index];
    if (finding?.size !== expectedSize) {
      context.addIssue({
        code: 'custom',
        path: ['sizes', index, 'size'],
        message: `Expected size ${expectedSize}px at index ${index}.`,
      });
    }
    if (finding?.status === 'pass' && finding.issue !== null) {
      context.addIssue({ code: 'custom', path: ['sizes', index, 'issue'], message: 'PASS findings must use a null issue.' });
    }
    if (finding && finding.status !== 'pass' && !finding.issue?.trim()) {
      context.addIssue({ code: 'custom', path: ['sizes', index, 'issue'], message: 'WARNING and FAIL findings require an issue.' });
    }
  }
  const outOfScope = /brand strategy|creativity|color psychology|commercial value|personal preference|aesthetic preference/i;
  const reviewText = [result.summary, result.recommendation, ...result.sizes.map((finding) => finding.issue ?? '')].join(' ');
  if (outOfScope.test(reviewText)) {
    context.addIssue({ code: 'custom', path: ['summary'], message: 'The response includes analysis outside small-size usability.' });
  }
});
export type SmallSizeModelOutput = z.infer<typeof SmallSizeModelOutputSchema>;

export const SmallSizeTestResultSchema = z.object({
  overall_status: LogoCheckStatusSchema,
  first_problem_size: LogoSmallSizeSchema.nullable(),
  sizes: z.array(SmallSizeFindingSchema).length(SMALL_SIZE_TEST_SIZES.length),
  summary: z.string().trim().min(1).max(900),
  recommendation: z.string().trim().min(1).max(900),
  confidence: z.number().min(0).max(1),
}).strict().superRefine((result, context) => {
  result.sizes.forEach((finding, index) => {
    const expectedSeverity = finding.status === 'fail' ? 'high' : finding.status === 'warning' ? 'medium' : 'low';
    if (finding.severity !== expectedSeverity) {
      context.addIssue({ code: 'custom', path: ['sizes', index, 'severity'], message: 'Severity must be derived from status.' });
    }
  });
  const firstProblem = result.sizes.find((finding) => finding.status !== 'pass')?.size ?? null;
  if (result.first_problem_size !== firstProblem) {
    context.addIssue({ code: 'custom', path: ['first_problem_size'], message: 'First problem size must match the returned findings.' });
  }
  const failedSizeCount = result.sizes.filter((finding) => finding.status === 'fail').length;
  const expectedOverall = failedSizeCount >= 2
    ? 'fail'
    : result.sizes.some((finding) => finding.status !== 'pass') ? 'warning' : 'pass';
  if (result.overall_status !== expectedOverall) {
    context.addIssue({ code: 'custom', path: ['overall_status'], message: 'Overall status must be derived from the size findings.' });
  }
});
export type SmallSizeTestResult = z.infer<typeof SmallSizeTestResultSchema>;

export class SmallSizeJsonError extends Error {
  constructor(message = 'The visual model did not return valid JSON.') {
    super(message);
    this.name = 'SmallSizeJsonError';
  }
}

export class SmallSizeSchemaError extends Error {
  constructor(message = 'The visual model response did not match the required small-size result schema.') {
    super(message);
    this.name = 'SmallSizeSchemaError';
  }
}

function severityFor(status: LogoCheckStatus): LogoCheckSeverity {
  if (status === 'fail') return 'high';
  if (status === 'warning') return 'medium';
  return 'low';
}

function recommendationForSize(size: LogoSmallSize, status: LogoCheckStatus, issue: string | null): string | null {
  if (status === 'pass') return null;
  if (size === 16) {
    if (status === 'fail') return 'Create a simplified favicon mark that preserves the core symbol and silhouette at 16px.';
    if (issue && /wordmark|text|lettering/i.test(issue)) return 'Prepare an icon-only favicon variant for the smallest placements.';
    return 'Simplify or strengthen the distinguishing shapes so the mark remains recognizable at favicon size.';
  }
  if (size === 32) return 'Simplify or strengthen details that merge at this size.';
  if (size === 64) return 'Review the compact mark and remove details that compromise recognition.';
  return 'Keep a high-resolution source and review the logo at intended sizes.';
}

export function buildSmallSizeTestResult(output: SmallSizeModelOutput): SmallSizeTestResult {
  // The AI aggregate is deliberately discarded: the application's size rules are authoritative.
  const sizes = output.sizes.map((finding) => ({
    ...finding,
    severity: severityFor(finding.status),
    recommendation: recommendationForSize(finding.size, finding.status, finding.issue),
  }));
  const firstProblem = sizes.find((finding) => finding.status !== 'pass');
  const failedSizeCount = sizes.filter((finding) => finding.status === 'fail').length;
  const hasAnyIssue = sizes.some((finding) => finding.status !== 'pass');
  const overallStatus: LogoCheckStatus = failedSizeCount >= 2
    ? 'fail'
    : hasAnyIssue ? 'warning' : 'pass';
  return SmallSizeTestResultSchema.parse({
    ...output,
    sizes,
    overall_status: overallStatus,
    first_problem_size: firstProblem?.size ?? null,
  });
}

export function normalizeSmallSizeResult(result: SmallSizeTestResult): LogoTestResult {
  return LogoTestResultSchema.parse({
    testType: 'small_size',
    overallStatus: result.overall_status,
    items: result.sizes.map((finding) => ({
      name: `${finding.size}px`,
      status: finding.status,
      severity: finding.severity,
      issue: finding.issue,
      recommendation: finding.recommendation,
    })),
  });
}

/** Parse untrusted model output, rejecting malformed JSON, missing sizes, duplicates, and reordered sizes. */
export function parseSmallSizeModelContent(content: string): SmallSizeTestResult {
  let untrusted: unknown;
  try {
    untrusted = JSON.parse(content);
  } catch {
    throw new SmallSizeJsonError();
  }

  const parsed = SmallSizeModelOutputSchema.safeParse(untrusted);
  if (!parsed.success) throw new SmallSizeSchemaError();
  return buildSmallSizeTestResult(parsed.data);
}

/**
 * Deterministic sample data retained for UI/contract tests only. Production UI
 * must never show these findings as if they came from the uploaded logo.
 */
export function getMockSmallSizeResult(): SmallSizeTestResult {
  return SmallSizeTestResultSchema.parse({
    overall_status: 'warning',
    first_problem_size: 32,
    sizes: [
      { size: 128, status: 'pass', severity: 'low', issue: null, recommendation: null },
      { size: 64, status: 'pass', severity: 'low', issue: null, recommendation: null },
      { size: 32, status: 'warning', severity: 'medium', issue: 'Fine internal details begin to merge.', recommendation: 'Simplify or strengthen details that merge at this size.' },
      { size: 16, status: 'warning', severity: 'medium', issue: 'The full wordmark is difficult to read at favicon size.', recommendation: 'Prepare an icon-only favicon variant for the smallest placements.' },
    ],
    summary: 'Fine internal details begin to merge at 32px and become difficult to recognize at 16px.',
    recommendation: 'Prepare a simplified icon-only version for favicon and very small UI placements.',
    confidence: 0.86,
  });
}
