import test from 'node:test';
import assert from 'node:assert/strict';
import { buildFileReadinessResult, buildPaddingTestResult, type LogoFileMetadata } from './image-pipeline';
import { FIXED_BACKGROUND_MESSAGE } from './background-readiness';
import type { AssetPaddingMetrics } from './pixels';

function metadata(overrides: Partial<LogoFileMetadata> = {}): LogoFileMetadata {
  return {
    original_filename: 'mark.png',
    mime_type: 'image/png',
    file_size: 128_000,
    width: 180,
    height: 60,
    has_transparency: true,
    is_vector: false,
    working_width: 180,
    working_height: 60,
    ...overrides,
  };
}

function evidenceFor(input: LogoFileMetadata, label: string) {
  const result = buildFileReadinessResult(input);
  const evidence = result.evidence.find((item) => item.label === label);
  assert.ok(evidence, `Expected ${label} evidence`);
  return evidence;
}

test('warns when raster dimensions are below the common digital-use baseline', () => {
  assert.equal(evidenceFor(metadata({ width: 179, height: 60 }), 'Resolution').status, 'warning');
  assert.equal(evidenceFor(metadata({ width: 180, height: 60 }), 'Resolution').status, 'pass');
  assert.equal(evidenceFor(metadata({ width: 181, height: 61 }), 'Resolution').status, 'pass');
});

test('vector assets remain resolution-independent and recommend keeping vector masters for raster uploads', () => {
  const vectorResult = evidenceFor(metadata({
    mime_type: 'image/svg+xml',
    is_vector: true,
    width: 24,
    height: 24,
  }), 'Resolution');
  assert.equal(vectorResult.status, 'pass');
  assert.equal(vectorResult.recommendation, null);
  const vectorFormat = evidenceFor(metadata({ mime_type: 'image/svg+xml', is_vector: true }), 'File format');
  assert.equal(vectorFormat.status, 'pass');
  assert.equal(vectorFormat.recommendation, 'Use SVG as the master for logos that must scale across print and digital.');

  const rasterResult = evidenceFor(metadata({ width: 181, height: 61 }), 'Raster vs vector');
  assert.equal(rasterResult.status, 'pass');
  assert.equal(rasterResult.recommendation, 'Keep an SVG or other vector master for future resizing; the uploaded raster remains usable for digital placements.');
});

test('marks JPG and opaque PNG/SVG backgrounds as a file-readiness warning', () => {
  const jpg = evidenceFor(metadata({
    mime_type: 'image/jpeg',
    original_filename: 'mark.jpg',
    has_transparency: false,
  }), 'Transparency');
  assert.equal(jpg.status, 'warning');
  assert.equal(jpg.recommendation, FIXED_BACKGROUND_MESSAGE);

  const pngTransparent = evidenceFor(metadata({ has_transparency: true }), 'Transparency');
  assert.equal(pngTransparent.status, 'pass');
  assert.equal(pngTransparent.recommendation, 'Alpha transparency is available for flexible placement.');

  const pngOpaque = evidenceFor(metadata({ has_transparency: false }), 'Transparency');
  assert.equal(pngOpaque.status, 'warning');
  assert.equal(pngOpaque.recommendation, jpg.recommendation);

  const svgOpaque = evidenceFor(metadata({
    mime_type: 'image/svg+xml',
    is_vector: true,
    has_transparency: false,
  }), 'Transparency');
  assert.equal(svgOpaque.status, 'warning');
  assert.equal(svgOpaque.recommendation, jpg.recommendation);
});

test('returns all six File & Asset Readiness measurements without requiring SVG', () => {
  const result = buildFileReadinessResult(metadata({
    mime_type: 'image/jpeg',
    file_size: 3 * 1024 * 1024,
    width: 120,
    height: 40,
    has_transparency: false,
    is_vector: false,
  }));
  assert.deepEqual(result.evidence.map((item) => item.label), [
    'Resolution', 'File format', 'Raster vs vector', 'Transparency', 'File size',
  ]);
  assert.equal(result.evidence.find((item) => item.label === 'Resolution')?.status, 'warning');
  assert.equal(result.evidence.find((item) => item.label === 'File format')?.status, 'warning');
  assert.equal(result.evidence.find((item) => item.label === 'Raster vs vector')?.status, 'pass');
  assert.equal(result.evidence.find((item) => item.label === 'Transparency')?.status, 'warning');
  assert.equal(result.evidence.find((item) => item.label === 'File size')?.status, 'warning');
});

test('recommends cropping excessive transparent padding before production', () => {
  const padding: AssetPaddingMetrics = {
    bounds: { left: 35, top: 35, right: 64, bottom: 64, visible_width: 30, visible_height: 30 },
    padding_px: { top: 35, right: 35, bottom: 35, left: 35 },
    padding_ratio: { top: 0.35, right: 0.35, bottom: 0.35, left: 0.35 },
    visible_width_ratio: 0.3,
    visible_height_ratio: 0.3,
  };
  const result = buildPaddingTestResult(padding);
  const evidence = result.evidence.find((item) => item.label === 'Excess transparent padding');
  assert.equal(evidence?.status, 'warning');
  assert.equal(evidence?.recommendation, 'Crop excess transparent space to make the asset easier to place and size.');
});
