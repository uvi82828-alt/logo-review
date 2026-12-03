import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BACKGROUND_SURFACES,
  buildBackgroundReadinessResult,
  FIXED_BACKGROUND_LABEL,
  FIXED_BACKGROUND_MESSAGE,
} from './background-readiness';
import { hasTransparentCanvasBackground } from './pixels';

function transparentCanvas(width: number, height: number): Uint8ClampedArray {
  return new Uint8ClampedArray(width * height * 4);
}

function fillRect(
  rgba: Uint8ClampedArray,
  width: number,
  x: number,
  y: number,
  rectWidth: number,
  rectHeight: number,
  color: readonly [number, number, number],
  alpha = 255,
): void {
  for (let row = y; row < y + rectHeight; row += 1) {
    for (let column = x; column < x + rectWidth; column += 1) {
      const offset = (row * width + column) * 4;
      rgba[offset] = color[0];
      rgba[offset + 1] = color[1];
      rgba[offset + 2] = color[2];
      rgba[offset + 3] = alpha;
    }
  }
}

function statusFor(result: ReturnType<typeof buildBackgroundReadinessResult>, variantId: string) {
  return result.evidence.find((item) => item.affected_variants.includes(variantId))?.status;
}

test('background test uses the four pre-generated surfaces in a fixed order', () => {
  assert.deepEqual(
    BACKGROUND_SURFACES.map(({ variantId }) => variantId),
    ['background_white', 'background_light_neutral', 'background_mid_gray', 'background_dark'],
  );
  assert.deepEqual(
    BACKGROUND_SURFACES.map(({ label, hex }) => [label, hex]),
    [
      ['White', '#FFFFFF'],
      ['Light neutral', '#F4F4F5'],
      ['Mid-gray', '#71717A'],
      ['Dark', '#18181B'],
    ],
  );
});

test('only PNG/SVG with transparent pixels reaching the canvas edge qualify for a full test', () => {
  const transparent = transparentCanvas(20, 20);
  fillRect(transparent, 20, 5, 5, 10, 10, [0, 0, 0]);
  assert.equal(hasTransparentCanvasBackground(transparent, 20, 20, 'image/png'), true);
  assert.equal(hasTransparentCanvasBackground(transparent, 20, 20, 'image/svg+xml'), true);
  assert.equal(hasTransparentCanvasBackground(transparent, 20, 20, 'image/jpeg'), false);

  const opaqueWhite = new Uint8ClampedArray(20 * 20 * 4);
  for (let offset = 0; offset < opaqueWhite.length; offset += 4) {
    opaqueWhite[offset] = 255;
    opaqueWhite[offset + 1] = 255;
    opaqueWhite[offset + 2] = 255;
    opaqueWhite[offset + 3] = 255;
  }
  assert.equal(hasTransparentCanvasBackground(opaqueWhite, 20, 20, 'image/png'), false);

  // Interior transparent counters in a mark are not a transparent canvas background.
  fillRect(opaqueWhite, 20, 8, 8, 2, 2, [0, 0, 0], 0);
  assert.equal(hasTransparentCanvasBackground(opaqueWhite, 20, 20, 'image/png'), false);
});

test('black artwork is visible on light surfaces and fails on a dark surface', () => {
  const blackLogo = transparentCanvas(20, 20);
  fillRect(blackLogo, 20, 5, 5, 10, 10, [0, 0, 0]);
  const result = buildBackgroundReadinessResult(blackLogo, 20, 20, 'image/png');

  assert.equal(result.execution_state, 'completed');
  assert.equal(result.engine, 'deterministic');
  assert.equal(statusFor(result, 'background_white'), 'pass');
  assert.equal(statusFor(result, 'background_light_neutral'), 'pass');
  assert.equal(statusFor(result, 'background_mid_gray'), 'warning');
  assert.equal(statusFor(result, 'background_dark'), 'fail');
  assert.equal(result.evidence.some((item) => item.issue_summary?.includes('contrast')), false);
});

test('a substantial but non-majority low-visibility area produces WARNING', () => {
  const mixedLogo = transparentCanvas(20, 20);
  fillRect(mixedLogo, 20, 5, 5, 10, 3, [0, 0, 0]);
  fillRect(mixedLogo, 20, 5, 8, 10, 7, [255, 255, 255]);
  const result = buildBackgroundReadinessResult(mixedLogo, 20, 20, 'image/png');

  assert.equal(statusFor(result, 'background_dark'), 'warning');
  assert.equal(statusFor(result, 'background_white'), 'fail');
});

test('opaque PNG and JPEG are skipped with the fixed-background notice, never visibility FAIL', () => {
  const opaqueWhite = new Uint8ClampedArray(20 * 20 * 4);
  for (let offset = 0; offset < opaqueWhite.length; offset += 4) {
    opaqueWhite[offset] = 255;
    opaqueWhite[offset + 1] = 255;
    opaqueWhite[offset + 2] = 255;
    opaqueWhite[offset + 3] = 255;
  }
  const opaquePngResult = buildBackgroundReadinessResult(opaqueWhite, 20, 20, 'image/png');
  assert.equal(opaquePngResult.execution_state, 'skipped');
  assert.equal(opaquePngResult.status, null);
  assert.deepEqual(opaquePngResult.evidence, []);
  assert.equal(opaquePngResult.issue_summary, `${FIXED_BACKGROUND_LABEL}.`);
  assert.equal(opaquePngResult.recommendation, FIXED_BACKGROUND_MESSAGE);

  const jpegResult = buildBackgroundReadinessResult(transparentCanvas(20, 20), 20, 20, 'image/jpeg');
  assert.equal(jpegResult.execution_state, 'skipped');
  assert.equal(jpegResult.status, null);
  assert.deepEqual(jpegResult.evidence, []);
});
