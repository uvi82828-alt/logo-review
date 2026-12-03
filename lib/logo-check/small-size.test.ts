import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SMALL_SIZE_TEST_SIZES,
  SmallSizeJsonError,
  SmallSizeSchemaError,
  getMockSmallSizeResult,
  normalizeSmallSizeResult,
  parseSmallSizeModelContent,
} from './small-size';

const TEST_SIZES = [128, 64, 32, 16] as const;

type TestStatus = 'pass' | 'warning' | 'fail';
function modelContent(statuses: readonly TestStatus[]): string {
  return JSON.stringify({
    overall_status: 'pass', // Deliberately misleading: server rules must override this.
    first_problem_size: null,
    sizes: TEST_SIZES.map((size, index) => ({
      size,
      status: statuses[index],
      issue: statuses[index] === 'pass' ? null : `Issue at ${size}px.`,
    })),
    summary: 'The mark remains usable at standard interface sizes.',
    recommendation: 'Prepare a compact icon-only version for favicon use if necessary.',
    confidence: 0.9,
  });
}

test('small-size test stays limited to the four requested sizes in descending order', () => {
  assert.deepEqual(SMALL_SIZE_TEST_SIZES, [128, 64, 32, 16]);
});

test('mock result is clearly deterministic and matches the phase-two sample statuses', () => {
  const result = getMockSmallSizeResult();
  assert.equal(result.overall_status, 'warning');
  assert.equal(result.first_problem_size, 32);
  assert.deepEqual(result.sizes.map(({ size, status }) => [size, status]), [
    [128, 'pass'],
    [64, 'pass'],
    [32, 'warning'],
    [16, 'warning'],
  ]);
  assert.match(result.summary, /32px/);
  assert.match(result.recommendation, /icon-only/i);
  assert.equal(result.sizes[3].severity, 'medium');
});

test('shared generic result normalizes each size into the reusable LogoTestResult contract', () => {
  const parsed = parseSmallSizeModelContent(modelContent(['pass', 'pass', 'warning', 'fail']));
  const result = normalizeSmallSizeResult(parsed);
  assert.equal(result.testType, 'small_size');
  assert.equal(result.overallStatus, 'warning');
  assert.deepEqual(result.items.map(({ name, status, severity }) => [name, status, severity]), [
    ['128px', 'pass', 'low'],
    ['64px', 'pass', 'low'],
    ['32px', 'warning', 'medium'],
    ['16px', 'fail', 'high'],
  ]);
});

test('valid structured output derives WARNING when only 16px fails', () => {
  const result = parseSmallSizeModelContent(modelContent(['pass', 'pass', 'warning', 'fail']));
  assert.equal(result.overall_status, 'warning');
  assert.equal(result.first_problem_size, 32);
  assert.deepEqual(result.sizes.map(({ size }) => size), TEST_SIZES);
});

test('a single-size FAIL stays visible while overall remains WARNING at any tested size', () => {
  for (const index of TEST_SIZES.keys()) {
    const statuses: TestStatus[] = ['pass', 'pass', 'pass', 'pass'];
    statuses[index] = 'fail';
    const result = parseSmallSizeModelContent(modelContent(statuses));
    assert.equal(result.overall_status, 'warning', `A single FAIL at ${TEST_SIZES[index]}px should not fail the overall result.`);
    assert.equal(result.first_problem_size, TEST_SIZES[index]);
    assert.equal(result.sizes[index].status, 'fail');
  }
});

test('multiple size FAILs derive overall FAIL', () => {
  const result = parseSmallSizeModelContent(modelContent(['pass', 'pass', 'fail', 'fail']));
  assert.equal(result.overall_status, 'fail');
  assert.equal(result.first_problem_size, 32);
  assert.deepEqual(result.sizes.slice(2).map(({ status }) => status), ['fail', 'fail']);
});

test('16px-only FAIL remains a per-size FAIL while overall status is WARNING', () => {
  const result = parseSmallSizeModelContent(modelContent(['pass', 'pass', 'pass', 'fail']));
  assert.equal(result.overall_status, 'warning');
  assert.equal(result.first_problem_size, 16);
  assert.equal(result.sizes[3].status, 'fail');
  assert.equal(result.sizes[3].severity, 'high');
  assert.match(result.sizes[3].recommendation ?? '', /simplified favicon/i);
});

test('unreadable 16px wordmark with recognizable symbol recommends an icon-only favicon', () => {
  const output = JSON.parse(modelContent(['pass', 'pass', 'pass', 'warning'])) as {
    sizes: Array<{ size: number; status: TestStatus; issue: string | null }>;
  };
  output.sizes[3].issue = 'The wordmark is unreadable, but the symbol remains recognizable.';
  const result = parseSmallSizeModelContent(JSON.stringify(output));
  assert.equal(result.overall_status, 'warning');
  assert.match(result.sizes[3].recommendation ?? '', /icon-only favicon/i);
});

test('four PASS findings derive overall PASS and no first problem size', () => {
  const result = parseSmallSizeModelContent(modelContent(['pass', 'pass', 'pass', 'pass']));
  assert.equal(result.overall_status, 'pass');
  assert.equal(result.first_problem_size, null);
});

test('invalid JSON is distinguished from structurally invalid model JSON', () => {
  assert.throws(() => parseSmallSizeModelContent('{not json'), SmallSizeJsonError);
  assert.throws(
    () => parseSmallSizeModelContent(JSON.stringify({ sizes: [], summary: 'Missing findings', recommendation: 'Retry.' })),
    SmallSizeSchemaError,
  );
});

test('unexpected properties and reordered sizes are rejected', () => {
  const extraProperty = JSON.parse(modelContent(['pass', 'pass', 'pass', 'pass'])) as Record<string, unknown>;
  extraProperty.unrequested = true;
  assert.throws(() => parseSmallSizeModelContent(JSON.stringify(extraProperty)), SmallSizeSchemaError);

  const reordered = JSON.parse(modelContent(['pass', 'pass', 'pass', 'pass'])) as {
    overall_status: TestStatus;
    first_problem_size: number | null;
    sizes: Array<{ size: number; status: TestStatus; issue: string | null }>;
    summary: string;
    recommendation: string;
    confidence: number;
  };
  [reordered.sizes[0].size, reordered.sizes[1].size] = [reordered.sizes[1].size, reordered.sizes[0].size];
  assert.throws(() => parseSmallSizeModelContent(JSON.stringify(reordered)), SmallSizeSchemaError);
});
