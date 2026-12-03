import {
  LOGO_CHECK_TEST_TYPES,
  LogoCheckTestResultSchema,
  type LogoCheckTestResult,
  type LogoCheckStatus,
  type LogoCheckSummary,
} from './types';

function resultRows(tests: readonly LogoCheckTestResult[]) {
  return tests.filter((test) => test.execution_state !== 'skipped').flatMap((test) => test.evidence.length > 0
    ? test.evidence.map((evidence) => ({ status: evidence.status, severity: evidence.severity }))
    : [{ status: test.status, severity: test.severity }]);
}

/**
 * Aggregate all completed tests into the one user-facing launch decision.
 * Critical failures block launch; non-critical failures remain actionable warnings.
 * Evidence rows are counted individually so a test containing several variants can
 * contribute more than one row to the summary without pretending there are >8 tests.
 */
export function aggregateLogoReadiness(tests: readonly LogoCheckTestResult[]): LogoCheckSummary {
  if (tests.length !== LOGO_CHECK_TEST_TYPES.length) {
    throw new Error(`Expected exactly ${LOGO_CHECK_TEST_TYPES.length} logo-check tests.`);
  }

  const parsed = tests.map((test) => LogoCheckTestResultSchema.parse(test));
  const byType = new Set(parsed.map((test) => test.test_type));
  if (byType.size !== LOGO_CHECK_TEST_TYPES.length || LOGO_CHECK_TEST_TYPES.some((type) => !byType.has(type))) {
    throw new Error('All eight unique logo-check test types are required.');
  }
  if (parsed.some((test) => test.execution_state === 'pending')) {
    throw new Error('Cannot determine readiness until all eight tests are completed or explicitly skipped.');
  }

  const rows = resultRows(parsed);
  if (rows.length === 0) throw new Error('At least one applicable test must be completed.');
  let passed_count = 0;
  let warning_count = 0;
  let critical_count = 0;
  let hasBlockingCritical = false;

  for (const row of rows) {
    if (row.status === 'pass') {
      passed_count += 1;
    } else if (row.severity === 'critical') {
      critical_count += 1;
      hasBlockingCritical = true;
    } else {
      warning_count += 1;
    }
  }

  const readiness = hasBlockingCritical
    ? 'not_ready'
    : warning_count > 0 || critical_count > 0
      ? 'ready_with_warnings'
      : 'ready';

  return { readiness, passed_count, warning_count, critical_count };
}

/** Build a finalized test result from deterministic or AI-generated evidence. */
export function buildTestResult(input: {
  test_type: LogoCheckTestResult['test_type'];
  evidence: LogoCheckTestResult['evidence'];
  engine: NonNullable<LogoCheckTestResult['engine']>;
  evaluated_at?: string;
  recommendation?: string | null;
}): LogoCheckTestResult {
  if (input.evidence.length === 0) throw new Error('A completed test must include at least one evidence result.');

  const status: LogoCheckStatus = input.evidence.some((entry) => entry.status === 'fail')
    ? 'fail'
    : input.evidence.some((entry) => entry.status === 'warning')
      ? 'warning'
      : 'pass';
  const severityOrder = ['low', 'medium', 'high', 'critical'] as const;
  const severity = input.evidence
    .map((entry) => entry.severity)
    .filter((value): value is NonNullable<typeof value> => value !== null)
    .sort((a, b) => severityOrder.indexOf(b) - severityOrder.indexOf(a))[0] ?? 'low';
  const affected_variants = [...new Set(input.evidence.flatMap((entry) => entry.affected_variants))];
  const issue_summary = input.evidence.find((entry) => entry.status !== 'pass' && entry.issue_summary)?.issue_summary ?? null;

  return LogoCheckTestResultSchema.parse({
    test_type: input.test_type,
    execution_state: 'completed',
    status,
    severity,
    affected_variants,
    issue_summary,
    recommendation: input.recommendation ?? input.evidence.find((entry) => entry.recommendation)?.recommendation ?? null,
    evidence: input.evidence,
    engine: input.engine,
    evaluated_at: input.evaluated_at ?? new Date().toISOString(),
  });
}
