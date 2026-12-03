import { z } from 'zod';

export const LOGO_CHECK_TEST_TYPES = [
  'small_size',
  'background_readiness',
  'monochrome',
  'social_avatar',
  'website_header',
  'misread_risk',
  'safe_area_padding',
  'file_resolution',
] as const;

export const LogoCheckTestTypeSchema = z.enum(LOGO_CHECK_TEST_TYPES);
export type LogoCheckTestType = z.infer<typeof LogoCheckTestTypeSchema>;

export type TestingAssetKind = 'original' | 'prepared';

export interface LogoAsset {
  url: string;
  mimeType: string;
  width: number;
  height: number;
  hasTransparency: boolean;
}

export interface LogoCheckAssets {
  original: LogoAsset;
  prepared?: LogoAsset;
  testingAsset: TestingAssetKind;
  preparationStatus: 'transparent_original' | 'prepared_success' | 'needs_review';
  backgroundRemovalConfidence?: number;
  assetConfirmed: boolean;
}

export const TEST_REQUIREMENTS: Record<LogoCheckTestType, { requiresTransparency: boolean; preference: 'testing' | 'prepared' }> = {
  small_size: { requiresTransparency: false, preference: 'testing' },
  background_readiness: { requiresTransparency: true, preference: 'prepared' },
  monochrome: { requiresTransparency: true, preference: 'prepared' },
  social_avatar: { requiresTransparency: true, preference: 'prepared' },
  website_header: { requiresTransparency: false, preference: 'prepared' },
  misread_risk: { requiresTransparency: false, preference: 'testing' },
  safe_area_padding: { requiresTransparency: true, preference: 'prepared' },
  file_resolution: { requiresTransparency: false, preference: 'testing' },
};

export function testCanRun(testType: LogoCheckTestType, asset: Pick<LogoAsset, 'hasTransparency'>): boolean {
  return !TEST_REQUIREMENTS[testType].requiresTransparency || asset.hasTransparency;
}

export const LOGO_CHECK_TEST_LABELS: Record<LogoCheckTestType, string> = {
  small_size: 'Small-size / Favicon',
  background_readiness: 'Dark / Light Background',
  monochrome: 'Grayscale / One-color',
  social_avatar: 'Social Avatar / Circular Crop',
  website_header: 'Website Header',
  misread_risk: 'Misread Risk',
  safe_area_padding: 'Safe Area & Asset Padding',
  file_resolution: 'File & Resolution Readiness',
};

export const LogoCheckStatusSchema = z.enum(['pass', 'warning', 'fail']);
export type LogoCheckStatus = z.infer<typeof LogoCheckStatusSchema>;

export const LogoReadinessSchema = z.enum(['ready', 'ready_with_warnings', 'not_ready']);
export type LogoReadiness = z.infer<typeof LogoReadinessSchema>;

export const LogoCheckLifecycleSchema = z.enum(['processing', 'completed', 'failed']);
export type LogoCheckLifecycle = z.infer<typeof LogoCheckLifecycleSchema>;

export const LogoCheckSeveritySchema = z.enum(['critical', 'high', 'medium', 'low']);
export type LogoCheckSeverity = z.infer<typeof LogoCheckSeveritySchema>;

/** Shared normalized result shape for every Complete Logo Check test module. */
export const LogoTestResultSchema = z.object({
  testType: z.string().min(1),
  overallStatus: LogoCheckStatusSchema,
  items: z.array(z.object({
    name: z.string().min(1),
    status: LogoCheckStatusSchema,
    severity: LogoCheckSeveritySchema,
    issue: z.string().nullable(),
    recommendation: z.string().nullable(),
  }).strict()).min(1),
}).strict();
export type LogoTestResult = z.infer<typeof LogoTestResultSchema>;

const EvidenceResultSchema = z.object({
  label: z.string().min(1).max(80),
  status: LogoCheckStatusSchema,
  severity: LogoCheckSeveritySchema.nullable(),
  affected_variants: z.array(z.string().max(80)).max(20).default([]),
  issue_summary: z.string().max(500).nullable().default(null),
  recommendation: z.string().max(500).nullable().default(null),
});

export const LogoCheckTestResultSchema = z.object({
  test_type: LogoCheckTestTypeSchema,
  execution_state: z.enum(['pending', 'completed', 'skipped']),
  status: LogoCheckStatusSchema.nullable(),
  severity: LogoCheckSeveritySchema.nullable(),
  affected_variants: z.array(z.string().max(80)).max(40).default([]),
  issue_summary: z.string().max(1000).nullable().default(null),
  recommendation: z.string().max(1000).nullable().default(null),
  evidence: z.array(EvidenceResultSchema).max(40).default([]),
  engine: z.enum(['deterministic', 'vision', 'hybrid']).nullable().default(null),
  evaluated_at: z.string().datetime().nullable().default(null),
}).superRefine((result, ctx) => {
  const isComplete = result.execution_state === 'completed';
  if (isComplete && (result.status === null || result.severity === null)) {
    ctx.addIssue({ code: 'custom', message: 'Completed tests require status and severity.' });
  }
  if (result.execution_state !== 'completed' && (result.status !== null || result.severity !== null)) {
    ctx.addIssue({ code: 'custom', message: 'Pending or skipped tests cannot carry a final status.' });
  }
});
export type LogoCheckTestResult = z.infer<typeof LogoCheckTestResultSchema>;

export const LogoCheckSummarySchema = z.object({
  readiness: LogoReadinessSchema,
  passed_count: z.number().int().nonnegative(),
  warning_count: z.number().int().nonnegative(),
  critical_count: z.number().int().nonnegative(),
});
export type LogoCheckSummary = z.infer<typeof LogoCheckSummarySchema>;

export const LogoCheckReportSchema = z.object({
  id: z.string().min(1).max(80),
  user_id: z.string().max(80).nullable(),
  anonymous_id: z.string().max(120).nullable(),
  original_file_key: z.string().min(1).max(500),
  brand_name: z.string().max(100).nullable(),
  lifecycle_status: LogoCheckLifecycleSchema,
  readiness: LogoReadinessSchema.nullable(),
  created_at: z.string().datetime(),
  completed_at: z.string().datetime().nullable(),
  tests: z.array(LogoCheckTestResultSchema).length(LOGO_CHECK_TEST_TYPES.length),
  summary: LogoCheckSummarySchema.nullable(),
}).superRefine((report, ctx) => {
  if (!report.user_id && !report.anonymous_id) {
    ctx.addIssue({ code: 'custom', path: ['user_id'], message: 'A user_id or anonymous_id is required.' });
  }
  const seen = new Set<string>();
  for (const [index, test] of report.tests.entries()) {
    if (seen.has(test.test_type)) {
      ctx.addIssue({ code: 'custom', path: ['tests', index, 'test_type'], message: 'Duplicate test type.' });
    }
    seen.add(test.test_type);
  }
  if (report.tests.length === LOGO_CHECK_TEST_TYPES.length && seen.size !== LOGO_CHECK_TEST_TYPES.length) {
    ctx.addIssue({ code: 'custom', path: ['tests'], message: 'All eight test types must be present exactly once.' });
  }

  if (report.lifecycle_status === 'completed') {
    if (!report.readiness || !report.summary || !report.completed_at) {
      ctx.addIssue({ code: 'custom', message: 'Completed reports require readiness, summary, and completed_at.' });
    }
    if (report.tests.some((test) => test.execution_state === 'pending')) {
      ctx.addIssue({ code: 'custom', path: ['tests'], message: 'All tests must be completed or explicitly skipped before the report is finalized.' });
    }
  } else if (report.readiness !== null || report.summary !== null || report.completed_at !== null) {
    ctx.addIssue({ code: 'custom', message: 'Unfinished reports cannot have final readiness fields.' });
  }
});
export type LogoCheckReport = z.infer<typeof LogoCheckReportSchema>;

export function createPendingTestResults(): LogoCheckTestResult[] {
  return LOGO_CHECK_TEST_TYPES.map((test_type) => ({
    test_type,
    execution_state: 'pending',
    status: null,
    severity: null,
    affected_variants: [],
    issue_summary: null,
    recommendation: null,
    evidence: [],
    engine: null,
    evaluated_at: null,
  }));
}
