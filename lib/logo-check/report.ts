import { aggregateLogoReadiness } from './readiness';
import {
  createPendingTestResults,
  LogoCheckReportSchema,
  type LogoCheckReport,
  type LogoCheckTestResult,
} from './types';

export function createLogoCheckDraft(input: {
  id: string;
  user_id?: string | null;
  anonymous_id?: string | null;
  original_file_key: string;
  brand_name?: string | null;
  created_at?: string;
}): LogoCheckReport {
  return LogoCheckReportSchema.parse({
    id: input.id,
    user_id: input.user_id ?? null,
    anonymous_id: input.anonymous_id ?? null,
    original_file_key: input.original_file_key,
    brand_name: input.brand_name?.trim() || null,
    lifecycle_status: 'processing',
    readiness: null,
    created_at: input.created_at ?? new Date().toISOString(),
    completed_at: null,
    tests: createPendingTestResults(),
    summary: null,
  });
}

export function finalizeLogoCheckReport(
  draft: LogoCheckReport,
  tests: LogoCheckTestResult[],
  completedAt = new Date().toISOString(),
): LogoCheckReport {
  if (draft.lifecycle_status !== 'processing') throw new Error('Only a processing logo check can be finalized.');
  const summary = aggregateLogoReadiness(tests);
  return LogoCheckReportSchema.parse({
    ...draft,
    lifecycle_status: 'completed',
    readiness: summary.readiness,
    completed_at: completedAt,
    tests,
    summary,
  });
}

export function failLogoCheckReport(draft: LogoCheckReport): LogoCheckReport {
  if (draft.lifecycle_status !== 'processing') throw new Error('Only a processing logo check can be failed.');
  return LogoCheckReportSchema.parse({
    ...draft,
    lifecycle_status: 'failed',
    readiness: null,
    completed_at: null,
    summary: null,
  });
}
