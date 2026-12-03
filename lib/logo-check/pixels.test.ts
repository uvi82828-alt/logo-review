import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeAlphaPadding, grayscalePixels, prepareTransparentPixels, solidColorPixels } from './pixels';

test('computes transparent bounds and normalized padding from alpha pixels', () => {
  const pixels = new Uint8ClampedArray(4 * 4 * 4);
  for (const [x, y] of [[1, 1], [2, 1], [1, 2], [2, 2]]) pixels[(y * 4 + x) * 4 + 3] = 255;
  const result = analyzeAlphaPadding(pixels, 4, 4);
  assert.deepEqual(result?.bounds, { left: 1, top: 1, right: 2, bottom: 2, visible_width: 2, visible_height: 2 });
  assert.deepEqual(result?.padding_px, { top: 1, right: 1, bottom: 1, left: 1 });
  assert.equal(result?.visible_width_ratio, 0.5);
  assert.equal(result?.visible_height_ratio, 0.5);
});

test('returns null for a fully transparent canvas and rejects malformed buffers', () => {
  assert.equal(analyzeAlphaPadding(new Uint8ClampedArray(4 * 3 * 2), 3, 2), null);
  assert.throws(() => analyzeAlphaPadding(new Uint8ClampedArray(8), 3, 2), /buffer length/);
  assert.throws(() => analyzeAlphaPadding(new Uint8ClampedArray(4), 1, 1, 256), /threshold/);
});

test('grayscale uses luminance and preserves alpha', () => {
  const source = new Uint8ClampedArray([255, 0, 0, 128, 20, 40, 60, 0]);
  const result = grayscalePixels(source);
  assert.deepEqual([...result], [54, 54, 54, 128, 37, 37, 37, 0]);
  assert.deepEqual([...source], [255, 0, 0, 128, 20, 40, 60, 0]);
});

test('solid one-color renditions preserve source alpha', () => {
  const source = new Uint8ClampedArray([10, 20, 30, 0, 50, 60, 70, 200]);
  assert.deepEqual([...solidColorPixels(source, 'black')], [0, 0, 0, 0, 0, 0, 0, 200]);
  assert.deepEqual([...solidColorPixels(source, 'white')], [255, 255, 255, 0, 255, 255, 255, 200]);
});

test('removes only edge-connected background and preserves an internal white logo detail', () => {
  const width = 7;
  const height = 7;
  const pixels = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < pixels.length; i += 4) {
    pixels[i] = 255;
    pixels[i + 1] = 255;
    pixels[i + 2] = 255;
    pixels[i + 3] = 255;
  }
  for (let y = 2; y <= 4; y += 1) {
    for (let x = 2; x <= 4; x += 1) {
      const index = (y * width + x) * 4;
      pixels[index] = 0;
      pixels[index + 1] = 0;
      pixels[index + 2] = 0;
    }
  }
  const center = (3 * width + 3) * 4;
  pixels[center] = 255;
  pixels[center + 1] = 255;
  pixels[center + 2] = 255;

  const result = prepareTransparentPixels(pixels, width, height, { has_alpha: false });
  assert.equal(result.kind, 'generated');
  assert.equal(result.pixels[3], 0, 'outer background should become transparent');
  assert.equal(result.pixels[center + 3], 255, 'internal white detail must remain opaque');
});

test('marks inconsistent edge colors for review instead of guessing a background', () => {
  const pixels = new Uint8ClampedArray(4 * 4 * 4).fill(255);
  for (let i = 0; i < pixels.length; i += 4) pixels[i + 2] = i % 8 === 0 ? 0 : 255;
  const result = prepareTransparentPixels(pixels, 4, 4, { has_alpha: false });
  assert.equal(result.kind, 'model_required');
  assert.equal(result.candidate_pixels, null);
});
