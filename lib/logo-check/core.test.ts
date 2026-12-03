import test from 'node:test';
import assert from 'node:assert/strict';
import { aggregateLogoReadiness, buildTestResult } from './readiness';
import { prepareTransparentPixels, medianColor, colorDistance, removeConnectedColorRegion, restoreEnclosedForeground, smartRemoveAlpha } from './pixels';
import { createLogoCheckDraft, finalizeLogoCheckReport } from './report';
import {
  LOGO_CHECK_TEST_TYPES,
  LogoCheckTestResultSchema,
  createPendingTestResults,
  type LogoCheckTestResult,
  type LogoCheckTestType,
  type LogoCheckStatus,
  type LogoCheckSeverity,
} from './types';

function makeTest(
  test_type: LogoCheckTestType,
  status: LogoCheckStatus,
  severity: LogoCheckSeverity,
): LogoCheckTestResult {
  return buildTestResult({
    test_type,
    engine: 'deterministic',
    evaluated_at: '2026-09-24T12:00:00.000Z',
    evidence: [{
      label: 'primary evidence',
      status,
      severity,
      affected_variants: [],
      issue_summary: status === 'pass' ? null : 'Issue found.',
      recommendation: status === 'pass' ? null : 'Review the affected asset.',
    }],
  });
}

function allPassTests(): LogoCheckTestResult[] {
  return LOGO_CHECK_TEST_TYPES.map((test_type) => makeTest(test_type, 'pass', 'low'));
}

test('defines exactly eight unique check types and starts them as pending', () => {
  const tests = createPendingTestResults();
  assert.equal(tests.length, 8);
  assert.equal(new Set(tests.map((result) => result.test_type)).size, 8);
  assert.ok(tests.every((result) => result.execution_state === 'pending' && result.status === null));
});

test('validates a completed test result and rejects a completed result without status', () => {
  const valid = makeTest('small_size', 'warning', 'medium');
  assert.equal(LogoCheckTestResultSchema.parse(valid).status, 'warning');
  assert.throws(() => LogoCheckTestResultSchema.parse({ ...valid, status: null }));
});

test('aggregates eight clean tests to Ready', () => {
  assert.deepEqual(aggregateLogoReadiness(allPassTests()), {
    readiness: 'ready', passed_count: 8, warning_count: 0, critical_count: 0,
  });
});

test('aggregates non-critical warnings without blocking launch', () => {
  const tests = allPassTests();
  tests[0] = makeTest('small_size', 'warning', 'medium');
  assert.deepEqual(aggregateLogoReadiness(tests), {
    readiness: 'ready_with_warnings', passed_count: 7, warning_count: 1, critical_count: 0,
  });
});

test('a critical finding produces Not Ready; non-critical fail remains a warning', () => {
  const critical = allPassTests();
  critical[2] = makeTest('monochrome', 'fail', 'critical');
  assert.equal(aggregateLogoReadiness(critical).readiness, 'not_ready');
  assert.equal(aggregateLogoReadiness(critical).critical_count, 1);

  const nonCritical = allPassTests();
  nonCritical[3] = makeTest('social_avatar', 'fail', 'high');
  assert.equal(aggregateLogoReadiness(nonCritical).readiness, 'ready_with_warnings');
  assert.equal(aggregateLogoReadiness(nonCritical).warning_count, 1);
});

test('counts evidence rows independently, so summaries may exceed eight checks', () => {
  const tests = allPassTests();
  tests[0] = buildTestResult({
    test_type: 'small_size',
    engine: 'vision',
    evaluated_at: '2026-09-24T12:00:00.000Z',
    evidence: [128, 64, 32, 16].map((size, index) => ({
      label: `${size}px`,
      status: index === 3 ? 'warning' : 'pass',
      severity: index === 3 ? 'medium' : 'low',
      affected_variants: [`${size}px`],
      issue_summary: index === 3 ? 'Details soften at 16px.' : null,
      recommendation: index === 3 ? 'Prepare a compact mark.' : null,
    })),
  });
  assert.deepEqual(aggregateLogoReadiness(tests), {
    readiness: 'ready_with_warnings', passed_count: 10, warning_count: 1, critical_count: 0,
  });
});

test('readiness refuses missing, duplicate, or pending checks', () => {
  const tests = allPassTests();
  assert.throws(() => aggregateLogoReadiness(tests.slice(0, 7)), /exactly 8/);
  assert.throws(() => aggregateLogoReadiness([...tests.slice(0, 7), tests[0]]), /unique/);
  const pending = [...tests];
  pending[1] = createPendingTestResults()[1];
  assert.throws(() => aggregateLogoReadiness(pending), /completed or explicitly skipped/);
});

test('creates and finalizes a report with one row for every test type', () => {
  const draft = createLogoCheckDraft({
    id: 'check_test_001',
    anonymous_id: 'anon_test_001',
    original_file_key: 'logo-checks/anon_test_001/original.png',
    brand_name: 'NovaFlow',
    created_at: '2026-09-24T12:00:00.000Z',
  });
  assert.equal(draft.lifecycle_status, 'processing');
  const final = finalizeLogoCheckReport(draft, allPassTests(), '2026-09-24T12:01:00.000Z');
  assert.equal(final.lifecycle_status, 'completed');
  assert.equal(final.readiness, 'ready');
  assert.equal(final.tests.length, 8);
  assert.equal(final.completed_at, '2026-09-24T12:01:00.000Z');
});

test('samples border colors with a median and uses Euclidean RGB distance', () => {
  assert.deepEqual(medianColor([{ r: 255, g: 255, b: 255 }, { r: 254, g: 254, b: 254 }, { r: 252, g: 253, b: 252 }]), { r: 254, g: 254, b: 254 });
  assert.equal(Math.round(colorDistance(255, 255, 255, 248, 249, 248)), 12);
});

test('smart remove deletes background-like pixels, feathers halos, and protects dark logo pixels', () => {
  const pixels = new Uint8ClampedArray([
    255, 255, 255, 255, // white background
    244, 244, 244, 255, // light gray halo
    6, 71, 168, 255, // deep blue logo
    0, 0, 0, 255, // black text
  ]);
  const background = { r: 255, g: 255, b: 255 };
  assert.equal(smartRemoveAlpha(pixels, 0, 255, background, 'medium'), 0);
  assert.ok(smartRemoveAlpha(pixels, 1, 255, background, 'medium') < 255);
  assert.equal(smartRemoveAlpha(pixels, 2, 255, background, 'medium'), 255);
  assert.equal(smartRemoveAlpha(pixels, 3, 255, background, 'medium'), 255);
  assert.equal(smartRemoveAlpha(pixels, 2, 0, background, 'medium'), 255);
});

test('restores opaque artwork inside an enclosed transparent mask hole', () => {
  const width = 5;
  const height = 5;
  const original = new Uint8ClampedArray(width * height * 4).fill(255);
  const center = (2 * width + 2) * 4;
  original[center + 3] = 255;
  const mask = new Uint8ClampedArray(width * height).fill(255);
  mask[2 * width + 2] = 0;
  assert.equal(restoreEnclosedForeground(original, mask, width, height)[2 * width + 2], 255);
  const edgeMask = new Uint8ClampedArray(width * height).fill(255);
  edgeMask[0] = 0;
  assert.equal(restoreEnclosedForeground(original, edgeMask, width, height)[0], 0);
});

test('remove area deletes only the clicked connected color region', () => {
  const width = 7;
  const height = 5;
  const pixels = new Uint8ClampedArray(width * height * 4).fill(255);
  const set = (x: number, y: number, r: number, g: number, b: number) => {
    const index = (y * width + x) * 4;
    pixels[index] = r; pixels[index + 1] = g; pixels[index + 2] = b; pixels[index + 3] = 255;
  };
  for (const [x, y] of [[2, 1], [3, 1], [2, 2], [3, 2]]) set(x, y, 240, 240, 240);
  set(5, 2, 250, 250, 250);
  const mask = new Uint8ClampedArray(width * height).fill(255);
  const next = removeConnectedColorRegion(pixels, mask, width, height, 1 * width + 2, 12);
  assert.equal(next[1 * width + 2], 0);
  assert.equal(next[2 * width + 3], 0);
  assert.equal(next[2 * width + 5], 255);
});


test('edge-connected removal deletes outside white but preserves internal white artwork', () => {
  const width = 9;
  const height = 9;
  const pixels = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < pixels.length; i += 4) { pixels[i] = 255; pixels[i + 1] = 255; pixels[i + 2] = 255; pixels[i + 3] = 255; }
  for (let y = 2; y <= 6; y += 1) for (let x = 2; x <= 6; x += 1) {
    const i = (y * width + x) * 4; pixels[i] = 20; pixels[i + 1] = 90; pixels[i + 2] = 180;
  }
  const internalWhite = (4 * width + 4) * 4;
  pixels[internalWhite] = 255; pixels[internalWhite + 1] = 255; pixels[internalWhite + 2] = 255;
  const result = prepareTransparentPixels(pixels, width, height, { has_alpha: false });
  assert.equal(result.kind, 'generated');
  assert.equal(result.pixels[3], 0);
  assert.equal(result.pixels[internalWhite + 3], 255);
  assert.ok((result.diagnostics?.transparent_ratio ?? 0) > 0);
});

test('does not feather into a non-mask foreground edge pixel', () => {
  const width = 7;
  const height = 7;
  const pixels = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < pixels.length; i += 4) { pixels[i] = 255; pixels[i + 1] = 255; pixels[i + 2] = 255; pixels[i + 3] = 255; }
  // 233 is outside the 32-point flood threshold but inside the old 44-point feather range.
  const edge = (3 * width + 2) * 4;
  pixels[edge] = 233; pixels[edge + 1] = 233; pixels[edge + 2] = 233;
  const result = prepareTransparentPixels(pixels, width, height, { has_alpha: false });
  assert.equal(result.pixels[edge + 3], 255);
  assert.equal(result.diagnostics?.protected_detail_ratio, 1);
});
test('skipped inapplicable tests do not count as passes or warnings', () => {
  const tests = allPassTests();
  tests[6] = {
    test_type: 'safe_area_padding',
    execution_state: 'skipped',
    status: null,
    severity: null,
    affected_variants: [],
    issue_summary: 'No alpha channel is available.',
    recommendation: null,
    evidence: [],
    engine: 'deterministic',
    evaluated_at: '2026-09-24T12:00:00.000Z',
  };
  assert.deepEqual(aggregateLogoReadiness(tests), {
    readiness: 'ready', passed_count: 7, warning_count: 0, critical_count: 0,
  });
});
