export interface AlphaBounds {
  left: number;
  top: number;
  right: number;
  bottom: number;
  visible_width: number;
  visible_height: number;
}

export interface AssetPaddingMetrics {
  bounds: AlphaBounds;
  padding_px: { top: number; right: number; bottom: number; left: number };
  padding_ratio: { top: number; right: number; bottom: number; left: number };
  visible_width_ratio: number;
  visible_height_ratio: number;
}

/**
 * The local flood-fill is deliberately not allowed to guess in ambiguous cases.
 * `model_required` is a routing decision, not another confidence bucket to tune.
 */
export type BackgroundPreparationKind = 'transparent' | 'generated' | 'model_required' | 'review';

export interface BackgroundPreparationResult {
  kind: BackgroundPreparationKind;
  confidence: number;
  probable_background: { r: number; g: number; b: number } | null;
  pixels: Uint8ClampedArray;
  candidate_pixels: Uint8ClampedArray | null;
  diagnostics?: {
    border_uniformity: number;
    background_coverage: number;
    foreground_integrity: number;
    protected_detail_ratio: number;
    edge_contact: number;
    transparent_ratio: number;
  };
}

export interface RgbColor { r: number; g: number; b: number }

export type SmartRemoveSensitivity = 'low' | 'medium' | 'high';

export const SMART_REMOVE_THRESHOLDS: Record<SmartRemoveSensitivity, { solid: number; feather: number }> = {
  low: { solid: 15, feather: 30 },
  medium: { solid: 30, feather: 50 },
  high: { solid: 50, feather: 75 },
};

export function smartRemoveAlpha(
  rgba: Uint8ClampedArray,
  pixelIndex: number,
  currentAlpha: number,
  background: RgbColor,
  sensitivity: SmartRemoveSensitivity = 'medium',
): number {
  const offset = pixelIndex * 4;
  const originalAlpha = rgba[offset + 3];
  const distance = colorDistance(
    rgba[offset], rgba[offset + 1], rgba[offset + 2],
    background.r, background.g, background.b,
  );
  const { solid, feather } = SMART_REMOVE_THRESHOLDS[sensitivity];
  if (distance <= solid) return 0;
  if (distance < feather) {
    const factor = (distance - solid) / (feather - solid);
    const featheredAlpha = Math.round(originalAlpha * factor);
    return Math.min(255, Math.max(currentAlpha, featheredAlpha));
  }
  // A pixel far from the detected background is treated as foreground. Use
  // the original alpha as the protection floor so Remove cannot erase a logo
  // merely because the automatic mask previously under-segmented it.
  return Math.max(currentAlpha, originalAlpha);
}

function assertPixelBuffer(rgba: Uint8ClampedArray, width: number, height: number): void {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1) {
    throw new RangeError('Image dimensions must be positive integers.');
  }
  if (rgba.length !== width * height * 4) {
    throw new RangeError('RGBA buffer length does not match its dimensions.');
  }
}

export function colorDistance(r1: number, g1: number, b1: number, r2: number, g2: number, b2: number): number {
  return Math.sqrt((r1 - r2) ** 2 + (g1 - g2) ** 2 + (b1 - b2) ** 2);
}

/** Recover opaque artwork hidden inside an enclosed transparent component. */
export function restoreEnclosedForeground(
  originalPixels: Uint8ClampedArray,
  mask: Uint8ClampedArray,
  width: number,
  height: number,
): Uint8ClampedArray {
  assertPixelBuffer(originalPixels, width, height);
  if (mask.length !== width * height) throw new RangeError('Mask dimensions do not match the image.');
  const next = new Uint8ClampedArray(mask);
  const visited = new Uint8Array(mask.length);
  for (let start = 0; start < mask.length; start += 1) {
    if (visited[start] || mask[start] > 8) continue;
    const component: number[] = [];
    const queue = [start];
    visited[start] = 1;
    let touchesEdge = false;
    for (let cursor = 0; cursor < queue.length; cursor += 1) {
      const pixel = queue[cursor];
      const x = pixel % width;
      const y = Math.floor(pixel / width);
      component.push(pixel);
      if (x === 0 || y === 0 || x === width - 1 || y === height - 1) touchesEdge = true;
      for (const [nx, ny] of [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]]) {
        if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
        const neighbor = ny * width + nx;
        if (!visited[neighbor] && mask[neighbor] <= 8) { visited[neighbor] = 1; queue.push(neighbor); }
      }
    }
    if (!touchesEdge) {
      for (const pixel of component) {
        const alpha = originalPixels[pixel * 4 + 3];
        if (alpha > 8) next[pixel] = alpha;
      }
    }
  }
  return next;
}

/** Remove the connected color region under a manual Remove Area click. */
export function removeConnectedColorRegion(
  rgba: Uint8ClampedArray,
  mask: Uint8ClampedArray,
  width: number,
  height: number,
  startPixel: number,
  threshold: number,
): Uint8ClampedArray {
  assertPixelBuffer(rgba, width, height);
  if (mask.length !== width * height) throw new RangeError('Mask dimensions do not match the image.');
  if (!Number.isInteger(startPixel) || startPixel < 0 || startPixel >= mask.length) throw new RangeError('Start pixel is outside the image.');
  const start = startPixel * 4;
  const target = { r: rgba[start], g: rgba[start + 1], b: rgba[start + 2] };
  const next = new Uint8ClampedArray(mask);
  const visited = new Uint8Array(mask.length);
  const queue = [startPixel];
  visited[startPixel] = 1;
  for (let cursor = 0; cursor < queue.length; cursor += 1) {
    const pixel = queue[cursor];
    const offset = pixel * 4;
    if (rgba[offset + 3] <= 8 || colorDistance(rgba[offset], rgba[offset + 1], rgba[offset + 2], target.r, target.g, target.b) > threshold) continue;
    next[pixel] = 0;
    const x = pixel % width;
    const y = Math.floor(pixel / width);
    for (const [nx, ny] of [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]]) {
      if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
      const neighbor = ny * width + nx;
      if (!visited[neighbor]) { visited[neighbor] = 1; queue.push(neighbor); }
    }
  }
  return next;
}

function pixelColor(rgba: Uint8ClampedArray, index: number): RgbColor {
  return { r: rgba[index], g: rgba[index + 1], b: rgba[index + 2] };
}

export function sampleBorderPixels(rgba: Uint8ClampedArray, width: number, height: number): RgbColor[] {
  assertPixelBuffer(rgba, width, height);
  const samples: RgbColor[] = [];
  const stride = Math.max(1, Math.floor(Math.max(width, height) / 64));
  const add = (x: number, y: number) => {
    const index = (y * width + x) * 4;
    if (rgba[index + 3] > 8) samples.push(pixelColor(rgba, index));
  };
  for (let x = 0; x < width; x += stride) { add(x, 0); add(x, height - 1); }
  for (let y = stride; y < height - 1; y += stride) { add(0, y); add(width - 1, y); }
  add(0, 0); add(width - 1, 0); add(0, height - 1); add(width - 1, height - 1);
  return samples;
}

export function medianColor(samples: RgbColor[]): RgbColor {
  if (samples.length === 0) throw new RangeError('At least one border color sample is required.');
  const median = (values: number[]) => values.sort((a, b) => a - b)[Math.floor(values.length / 2)];
  return { r: median(samples.map((s) => s.r)), g: median(samples.map((s) => s.g)), b: median(samples.map((s) => s.b)) };
}

function alphaStats(rgba: Uint8ClampedArray): { transparentRatio: number; visibleRatio: number } {
  let transparent = 0;
  let visible = 0;
  for (let i = 3; i < rgba.length; i += 4) {
    if (rgba[i] < 250) transparent += 1;
    if (rgba[i] > 8) visible += 1;
  }
  const count = rgba.length / 4;
  return { transparentRatio: transparent / count, visibleRatio: visible / count };
}

/**
 * Remove only background pixels connected to the canvas border.
 *
 * This is intentionally a high-confidence fast path. When the evidence is not
 * safe, callers must route to foreground segmentation instead of changing RGB,
 * flood-fill, feather, or erosion parameters.
 */
export function prepareTransparentPixels(
  rgba: Uint8ClampedArray,
  width: number,
  height: number,
  options: { has_alpha: boolean } = { has_alpha: true },
): BackgroundPreparationResult {
  assertPixelBuffer(rgba, width, height);
  const original = new Uint8ClampedArray(rgba);
  if (options.has_alpha && hasTransparentCanvasBackground(rgba, width, height, 'image/png')) {
    return { kind: 'transparent', confidence: 1, probable_background: null, pixels: original, candidate_pixels: null, diagnostics: { protected_detail_ratio: 1, border_uniformity: 1, background_coverage: 0, foreground_integrity: 1, edge_contact: 1, transparent_ratio: alphaStats(original).transparentRatio } };
  }

  const samples = sampleBorderPixels(rgba, width, height);
  if (samples.length < 4) return { kind: 'review', confidence: 0, probable_background: null, pixels: original, candidate_pixels: null };
  const background = medianColor(samples);
  const distances = samples.map((sample) => colorDistance(sample.r, sample.g, sample.b, background.r, background.g, background.b)).sort((a, b) => a - b);
  const p90 = distances[Math.min(distances.length - 1, Math.floor(distances.length * 0.9))];
  // Frozen fast-path constants. These are not product tuning controls; ambiguous
  // input is routed to the foreground model above the confidence gate.
  const threshold = 32;
  const featherThreshold = 44;
  if (p90 > threshold) return { kind: 'model_required', confidence: 0.2, probable_background: background, pixels: original, candidate_pixels: null, diagnostics: { protected_detail_ratio: 1, border_uniformity: Math.max(0, 1 - p90 / threshold), background_coverage: 0, foreground_integrity: 1, edge_contact: 0, transparent_ratio: 0 } };

  const visited = new Uint8Array(width * height);
  const backgroundPixels: number[] = [];
  const queue: number[] = [];
  const enqueue = (x: number, y: number) => {
    const pixel = y * width + x;
    if (visited[pixel]) return;
    visited[pixel] = 1;
    const index = pixel * 4;
    if (rgba[index + 3] <= 8 || colorDistance(rgba[index], rgba[index + 1], rgba[index + 2], background.r, background.g, background.b) > threshold) return;
    backgroundPixels.push(pixel);
    queue.push(pixel);
  };
  for (let x = 0; x < width; x += 1) { enqueue(x, 0); enqueue(x, height - 1); }
  for (let y = 1; y < height - 1; y += 1) { enqueue(0, y); enqueue(width - 1, y); }
  for (let cursor = 0; cursor < queue.length; cursor += 1) {
    const pixel = queue[cursor]; const x = pixel % width; const y = Math.floor(pixel / width);
    if (x > 0) enqueue(x - 1, y); if (x < width - 1) enqueue(x + 1, y); if (y > 0) enqueue(x, y - 1); if (y < height - 1) enqueue(x, y + 1);
  }

  const prepared = new Uint8ClampedArray(rgba);
  const affected = new Uint8Array(width * height);
  for (const pixel of backgroundPixels) affected[pixel] = 1;

  // Feather only pixels already classified as edge-connected background.
  // Never expand the mask into a neighboring foreground pixel.
  for (const pixel of backgroundPixels) {
    const index = pixel * 4;
    const distance = colorDistance(rgba[index], rgba[index + 1], rgba[index + 2], background.r, background.g, background.b);
    const alphaFactor = Math.max(0, Math.min(1, (distance - 8) / (featherThreshold - 8)));
    prepared[index + 3] = Math.min(prepared[index + 3], Math.round(rgba[index + 3] * alphaFactor));
  }

  // Audit light details that look like the sampled background but are surrounded
  // by non-background artwork. If any such interior detail was erased, the
  // candidate is unsafe and must remain in review rather than being auto-success.
  let protectedDetailCount = 0;
  let preservedProtectedDetailCount = 0;
  const lightVisited = new Uint8Array(width * height);
  const isBackgroundLike = (pixel: number): boolean => {
    const index = pixel * 4;
    return rgba[index + 3] > 8 && colorDistance(rgba[index], rgba[index + 1], rgba[index + 2], background.r, background.g, background.b) <= threshold;
  };
  for (let start = 0; start < width * height; start += 1) {
    if (lightVisited[start] || !isBackgroundLike(start)) continue;
    const component: number[] = [];
    const pending = [start];
    lightVisited[start] = 1;
    let touchesEdge = false;
    for (let cursor = 0; cursor < pending.length; cursor += 1) {
      const pixel = pending[cursor];
      const x = pixel % width;
      const y = Math.floor(pixel / width);
      component.push(pixel);
      if (x === 0 || y === 0 || x === width - 1 || y === height - 1) touchesEdge = true;
      for (const [nx, ny] of [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]]) {
        if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
        const neighbor = ny * width + nx;
        if (!lightVisited[neighbor] && isBackgroundLike(neighbor)) { lightVisited[neighbor] = 1; pending.push(neighbor); }
      }
    }
    if (touchesEdge) continue;
    protectedDetailCount += component.length;
    preservedProtectedDetailCount += component.filter((pixel) => prepared[pixel * 4 + 3] > 8).length;
  }
  const protectedDetailRatio = protectedDetailCount === 0 ? 1 : preservedProtectedDetailCount / protectedDetailCount;

  const removedRatio = backgroundPixels.length / (width * height);
  const stats = alphaStats(prepared);
  const borderCount = Math.max(1, width * 2 + Math.max(0, height - 2) * 2);
  let edgeBackground = 0; let edgeForeground = 0;
  for (let x = 0; x < width; x += 1) { if (affected[x] || affected[(height - 1) * width + x]) edgeBackground += 2; }
  for (let y = 1; y < height - 1; y += 1) { if (affected[y * width] || affected[y * width + width - 1]) edgeBackground += 2; }
  edgeForeground = borderCount - edgeBackground;
  const diagnostics = { border_uniformity: Math.max(0, 1 - p90 / threshold), background_coverage: removedRatio, foreground_integrity: stats.visibleRatio > 0.005 && protectedDetailRatio >= 0.98 ? 1 : 0, protected_detail_ratio: protectedDetailRatio, edge_contact: edgeBackground / borderCount, transparent_ratio: stats.transparentRatio };
  const coverageScore = Math.max(0, Math.min(1, diagnostics.background_coverage / 0.25));
  const confidence = Math.max(0, Math.min(0.99, 0.42 + diagnostics.border_uniformity * 0.25 + diagnostics.edge_contact * 0.15 + coverageScore * 0.08 + diagnostics.foreground_integrity * 0.1 - (edgeForeground / borderCount) * 0.2));
  const validOutput = backgroundPixels.length > 0 && stats.transparentRatio > 0 && stats.visibleRatio > 0.005 && protectedDetailRatio >= 0.98 && removedRatio < 0.995;
  // Ambiguous local output is never auto-promoted. It must go through the model.
  const kind: BackgroundPreparationKind = validOutput && confidence >= 0.78 ? 'generated' : 'model_required';
  return { kind, confidence, probable_background: background, pixels: kind === 'generated' ? prepared : original, candidate_pixels: kind === 'generated' ? null : (validOutput ? prepared : null), diagnostics };
}

/**
 * A transparent background must reach the canvas boundary; alpha holes inside
 * an opaque white artwork/background are not sufficient. JPEG is always treated
 * as fixed-background because its format cannot preserve alpha.
 */
export function hasTransparentCanvasBackground(
  rgba: Uint8ClampedArray,
  width: number,
  height: number,
  mimeType: 'image/png' | 'image/jpeg' | 'image/webp' | 'image/svg+xml',
): boolean {
  assertPixelBuffer(rgba, width, height);
  if (mimeType === 'image/jpeg') return false;

  let transparentEdgePixels = 0;
  let edgePixelCount = 0;
  const sample = (x: number, y: number) => {
    edgePixelCount += 1;
    if (rgba[(y * width + x) * 4 + 3] <= 8) transparentEdgePixels += 1;
  };

  for (let x = 0; x < width; x += 1) {
    sample(x, 0);
    if (height > 1) sample(x, height - 1);
  }
  for (let y = 1; y < height - 1; y += 1) {
    sample(0, y);
    if (width > 1) sample(width - 1, y);
  }

  // Ignore isolated transparent specks; require several clear border pixels
  // before treating the asset as having a transparent canvas background.
  return transparentEdgePixels >= Math.max(4, Math.ceil(edgePixelCount * 0.005));
}

/** Find the alpha-visible artwork bounds; pixels with alpha <= threshold are ignored. */
export function analyzeAlphaPadding(
  rgba: Uint8ClampedArray,
  width: number,
  height: number,
  alphaThreshold = 8,
): AssetPaddingMetrics | null {
  assertPixelBuffer(rgba, width, height);
  if (!Number.isInteger(alphaThreshold) || alphaThreshold < 0 || alphaThreshold > 255) {
    throw new RangeError('Alpha threshold must be an integer from 0 to 255.');
  }

  let left = width;
  let top = height;
  let right = -1;
  let bottom = -1;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (rgba[(y * width + x) * 4 + 3] <= alphaThreshold) continue;
      if (x < left) left = x;
      if (x > right) right = x;
      if (y < top) top = y;
      if (y > bottom) bottom = y;
    }
  }

  if (right < left || bottom < top) return null;
  const visibleWidth = right - left + 1;
  const visibleHeight = bottom - top + 1;
  const padding = { top, right: width - 1 - right, bottom: height - 1 - bottom, left };
  return {
    bounds: { left, top, right, bottom, visible_width: visibleWidth, visible_height: visibleHeight },
    padding_px: padding,
    padding_ratio: {
      top: top / height,
      right: (width - 1 - right) / width,
      bottom: (height - 1 - bottom) / height,
      left: left / width,
    },
    visible_width_ratio: visibleWidth / width,
    visible_height_ratio: visibleHeight / height,
  };
}

/** Convert pixels to Rec. 709 grayscale while preserving alpha. */
export function grayscalePixels(rgba: Uint8ClampedArray): Uint8ClampedArray {
  if (rgba.length % 4 !== 0) throw new RangeError('RGBA buffer length must be divisible by four.');
  const output = new Uint8ClampedArray(rgba);
  for (let i = 0; i < output.length; i += 4) {
    const y = Math.round(0.2126 * output[i] + 0.7152 * output[i + 1] + 0.0722 * output[i + 2]);
    output[i] = y;
    output[i + 1] = y;
    output[i + 2] = y;
  }
  return output;
}

/** Recolor non-transparent source pixels without changing their alpha coverage. */
export function solidColorPixels(
  rgba: Uint8ClampedArray,
  color: 'black' | 'white',
): Uint8ClampedArray {
  if (rgba.length % 4 !== 0) throw new RangeError('RGBA buffer length must be divisible by four.');
  const output = new Uint8ClampedArray(rgba);
  const value = color === 'black' ? 0 : 255;
  for (let i = 0; i < output.length; i += 4) {
    output[i] = value;
    output[i + 1] = value;
    output[i + 2] = value;
  }
  return output;
}
