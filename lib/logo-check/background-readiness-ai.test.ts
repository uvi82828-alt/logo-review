import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BackgroundAiSchemaError,
  BackgroundReadinessAiResultSchema,
  BackgroundStatusInputSchema,
  buildBackgroundReadinessAiResult,
  computeBackgroundOverallStatus,
  parseBackgroundModelContent,
  type BackgroundModelOutput,
  type BackgroundStatusInput,
} from './background-readiness-ai';

const NAMES = ['white', 'light_neutral', 'mid_gray', 'dark'] as const;
type Status = 'pass' | 'warning' | 'fail';

function output(statuses: readonly Status[], overall: Status = 'pass'): BackgroundModelOutput {
  return {
    overall_status: overall,
    backgrounds: NAMES.map((background, index) => ({
      background,
      status: statuses[index],
      issue: statuses[index] === 'pass' ? null : `A visible detail loses separation on ${background}.`,
    })),
    summary: 'The mark is clearer on light than dark surfaces.',
    recommendation: 'Prepare a reversed light-color variant for dark surfaces if needed.',
    confidence: 0.94,
    reversed_version_recommended: false,
  };
}

const localPass: BackgroundStatusInput = NAMES.map((background) => ({ background, status: 'pass' }));

function jsonOutput(statuses: readonly Status[], overall: Status = 'pass') {
  return JSON.stringify(output(statuses, overall));
}

test('all surfaces passing yields PASS even when the model aggregate says FAIL', () => {
  const parsed = parseBackgroundModelContent(jsonOutput(['pass', 'pass', 'pass', 'pass'], 'fail'));
  const result = buildBackgroundReadinessAiResult(parsed, localPass);
  assert.equal(result.overall_status, 'pass');
  assert.deepEqual(result.backgrounds.map(({ status }) => status), ['pass', 'pass', 'pass', 'pass']);
});

test('one light/dark surface failure remains an overall WARNING when the other family works', () => {
  const parsed = parseBackgroundModelContent(jsonOutput(['pass', 'pass', 'warning', 'fail']));
  const result = buildBackgroundReadinessAiResult(parsed, localPass);
  assert.equal(result.overall_status, 'warning');
  assert.equal(result.backgrounds[3].status, 'fail');
  assert.equal(result.reversed_version_recommended, true);
});

test('FAIL is reserved for both background families lacking a passing surface', () => {
  const parsed = parseBackgroundModelContent(jsonOutput(['fail', 'fail', 'fail', 'fail']));
  const result = buildBackgroundReadinessAiResult(parsed, localPass);
  assert.equal(result.overall_status, 'fail');
  assert.equal(result.reversed_version_recommended, false);
  assert.equal(computeBackgroundOverallStatus(result.backgrounds), 'fail');
});

test('local review signals are advisory and a passing visual model confirms PASS', () => {
  const aiOutput = parseBackgroundModelContent(jsonOutput(['pass', 'pass', 'pass', 'pass']));
  const local = BackgroundStatusInputSchema.parse([
    { background: 'white', status: 'pass' },
    { background: 'light_neutral', status: 'pass' },
    { background: 'mid_gray', status: 'review' },
    { background: 'dark', status: 'review' },
  ]);
  const result = buildBackgroundReadinessAiResult(aiOutput, local);
  assert.deepEqual(result.backgrounds.map(({ status }) => status), ['pass', 'pass', 'pass', 'pass']);
  assert.equal(result.overall_status, 'pass');
  assert.equal(result.reversed_version_recommended, false);
});

test('a surface-specific warning is preserved while both light and dark groups remain usable', () => {
  const result = buildBackgroundReadinessAiResult(
    parseBackgroundModelContent(jsonOutput(['pass', 'warning', 'pass', 'pass'])),
    localPass,
  );
  assert.equal(result.overall_status, 'warning');
  assert.deepEqual(result.backgrounds.map(({ status }) => status), ['pass', 'warning', 'pass', 'pass']);
});

test('strict model schema rejects reordered findings and out-of-scope content', () => {
  const reordered = JSON.parse(jsonOutput(['pass', 'pass', 'pass', 'pass'])) as { backgrounds: Array<{ background: string }> };
  [reordered.backgrounds[0], reordered.backgrounds[1]] = [reordered.backgrounds[1], reordered.backgrounds[0]];
  assert.throws(() => parseBackgroundModelContent(JSON.stringify(reordered)), BackgroundAiSchemaError);

  const outOfScope = output(['pass', 'pass', 'pass', 'pass']);
  outOfScope.recommendation = 'Choose the color combination that best fits the brand strategy.';
  assert.throws(() => parseBackgroundModelContent(JSON.stringify(outOfScope)), BackgroundAiSchemaError);
});

test('strict result schema verifies the program-computed overall status', () => {
  const valid = buildBackgroundReadinessAiResult(
    parseBackgroundModelContent(jsonOutput(['pass', 'pass', 'warning', 'fail'])),
    localPass,
  );
  assert.equal(BackgroundReadinessAiResultSchema.parse(valid).overall_status, 'warning');
  assert.throws(() => BackgroundReadinessAiResultSchema.parse({ ...valid, overall_status: 'fail' }));
});

test('local status request requires exactly the four canonical backgrounds in order', () => {
  assert.equal(BackgroundStatusInputSchema.safeParse(localPass).success, true);
  assert.equal(BackgroundStatusInputSchema.safeParse([...localPass].reverse()).success, false);
});
