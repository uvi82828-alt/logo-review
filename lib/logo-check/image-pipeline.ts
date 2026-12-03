import { buildTestResult } from './readiness';
import {
  createPendingTestResults,
  type LogoCheckTestResult,
  type LogoCheckTestType,
} from './types';
import {
  BACKGROUND_SURFACES,
  buildBackgroundReadinessResult,
  FIXED_BACKGROUND_MESSAGE,
} from './background-readiness';
import {
  analyzeAlphaPadding,
  grayscalePixels,
  hasTransparentCanvasBackground,
  solidColorPixels,
  prepareTransparentPixels,
  type AssetPaddingMetrics,
  type BackgroundPreparationKind,
} from './pixels';
import { SMALL_SIZE_TEST_SIZES, type LogoSmallSize } from './small-size';
import { segmentForeground } from './foreground-segmentation';

export const LOGO_CHECK_MAX_FILE_BYTES = 5 * 1024 * 1024;
export const LOGO_CHECK_MAX_SOURCE_PIXELS = 40_000_000;
export const LOGO_CHECK_WORKING_MAX_DIMENSION = 2048;
export const LOGO_LOW_RESOLUTION_WIDTH = 180;
export const LOGO_LOW_RESOLUTION_HEIGHT = 60;

export const LOGO_CHECK_VARIANT_IDS = [
  'size_128', 'size_64', 'size_32', 'size_16',
  'background_white', 'background_dark', 'background_light_neutral', 'background_mid_gray',
  'grayscale', 'black_only', 'white_only',
  'avatar_circle', 'avatar_square', 'avatar_rounded_square',
  'header_desktop', 'header_mobile',
] as const;
export type LogoCheckVariantId = (typeof LOGO_CHECK_VARIANT_IDS)[number];

export interface LogoFileMetadata {
  original_filename: string;
  mime_type: 'image/png' | 'image/jpeg' | 'image/webp' | 'image/svg+xml';
  file_size: number;
  width: number;
  height: number;
  has_transparency: boolean;
  is_vector: boolean;
  working_width: number;
  working_height: number;
}

export interface PreparedLogoAsset {
  originalUrl: string;
  preparedUrl: string;
  transparency: 'original' | 'generated' | 'none';
  backgroundRemovalConfidence: number;
  backgroundRemovalStatus: BackgroundPreparationKind;
  candidateUrl: string | null;
  preparationMethod: 'original' | 'local_flood_fill' | 'foreground_model' | 'review' | 'manual';
}

export interface BackgroundRemovalEditorSource {
  originalPixels: Uint8ClampedArray;
  autoMask: Uint8ClampedArray;
  backgroundColor: { r: number; g: number; b: number } | null;
  width: number;
  height: number;
}

export interface LogoImagePreprocessing {
  metadata: LogoFileMetadata;
  original_preview: string;
  prepared_asset: PreparedLogoAsset;
  original_small_size_variants: Record<`size_${LogoSmallSize}`, string>;
  small_size_blobs: Record<LogoSmallSize, Blob>;
  asset_padding: AssetPaddingMetrics | null;
  variants: Record<LogoCheckVariantId, string>;
  initial_test_results: LogoCheckTestResult[];
  background_removal_source: BackgroundRemovalEditorSource;
}

const BACKGROUNDS = BACKGROUND_SURFACES.map(({ variantId, hex }) => ({ id: variantId, color: hex }));

export async function detectActualMimeType(file: File): Promise<LogoFileMetadata['mime_type'] | null> {
  const head = new Uint8Array(await file.slice(0, 512).arrayBuffer());
  const startsWith = (bytes: number[]) => bytes.every((byte, index) => head[index] === byte);
  let detected: LogoFileMetadata['mime_type'] | null = null;
  if (startsWith([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) detected = 'image/png';
  else if (startsWith([0xff, 0xd8, 0xff])) detected = 'image/jpeg';
  else if (startsWith([0x52, 0x49, 0x46, 0x46]) && head[8] === 0x57 && head[9] === 0x45 && head[10] === 0x42 && head[11] === 0x50) detected = 'image/webp';
  else {
    const text = new TextDecoder().decode(head).replace(/^\uFEFF/, '').trimStart();
    if (text.startsWith('<') && /<svg(?:\s|>)/i.test(text)) detected = 'image/svg+xml';
  }
  const mime = detected;
  if (!mime || !['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'].includes(mime)) {
    throw new Error('Unsupported file. Use a PNG, JPG, WebP, or SVG logo.');
  }
  return mime;
}

async function getSupportedMimeType(file: File): Promise<LogoFileMetadata['mime_type']> {
  const mime = await detectActualMimeType(file);
  if (!mime) throw new Error('Unsupported file. Use a PNG, JPG, WebP, or SVG logo.');
  return mime;
}

function loadImage(file: File): Promise<{ image: HTMLImageElement; objectUrl: string }> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => resolve({ image, objectUrl });
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Invalid image.'));
    };
    image.src = objectUrl;
  });
}

function newCanvas(width: number, height: number): { canvas: HTMLCanvasElement; context: CanvasRenderingContext2D } {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('Image processing is not available in this browser.');
  return { canvas, context };
}

function drawContained(
  context: CanvasRenderingContext2D,
  source: CanvasImageSource,
  sourceWidth: number,
  sourceHeight: number,
  targetWidth: number,
  targetHeight: number,
  paddingRatio = 0.08,
): void {
  const availableWidth = targetWidth * (1 - paddingRatio * 2);
  const availableHeight = targetHeight * (1 - paddingRatio * 2);
  const scale = Math.min(availableWidth / sourceWidth, availableHeight / sourceHeight);
  const width = Math.max(1, sourceWidth * scale);
  const height = Math.max(1, sourceHeight * scale);
  context.drawImage(source, (targetWidth - width) / 2, (targetHeight - height) / 2, width, height);
}

function canvasPngBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('Could not export a resized logo as PNG.'));
        return;
      }
      resolve(blob);
    }, 'image/png');
  });
}

function canvasDataUrl(
  width: number,
  height: number,
  draw: (context: CanvasRenderingContext2D) => void,
): string {
  const { canvas, context } = newCanvas(width, height);
  draw(context);
  return canvas.toDataURL('image/png');
}

function alphaMaskFromPixels(pixels: Uint8ClampedArray): Uint8ClampedArray {
  const mask = new Uint8ClampedArray(pixels.length / 4);
  for (let pixel = 0; pixel < mask.length; pixel += 1) mask[pixel] = pixels[pixel * 4 + 3];
  return mask;
}

function coloredPixelCanvas(
  width: number,
  height: number,
  pixels: Uint8ClampedArray,
): HTMLCanvasElement {
  const { canvas, context } = newCanvas(width, height);
  const imageData = context.createImageData(width, height);
  imageData.data.set(pixels);
  context.putImageData(imageData, 0, 0);
  return canvas;
}

export function buildFileReadinessResult(metadata: LogoFileMetadata): LogoCheckTestResult {
  const resolutionWarning = !metadata.is_vector
    && (metadata.width < LOGO_LOW_RESOLUTION_WIDTH || metadata.height < LOGO_LOW_RESOLUTION_HEIGHT);
  const format = metadata.mime_type === 'image/svg+xml'
    ? { status: 'pass' as const, issue: null, recommendation: 'Use SVG as the master for logos that must scale across print and digital.' }
    : metadata.mime_type === 'image/png'
      ? { status: 'pass' as const, issue: null, recommendation: metadata.has_transparency ? 'Keep PNG for transparent raster exports and small digital placements.' : 'Use PNG when you need a lossless raster export; provide a transparent version for flexible placement.' }
      : metadata.mime_type === 'image/webp'
        ? { status: 'warning' as const, issue: 'WebP is efficient for web delivery but is not accepted by every print, brand, or production workflow.', recommendation: 'Keep PNG for lossless transparent delivery and SVG for the master asset; use WebP as an additional web export.' }
        : { status: 'warning' as const, issue: 'JPG is a lossy raster format and does not preserve transparency.', recommendation: 'Keep JPG for photographic or lightweight web previews only; export PNG or SVG for the logo master.' };
  const fileSizeWarning = metadata.file_size > 2 * 1024 * 1024;
  const evidence = [
    {
      label: 'Resolution',
      status: resolutionWarning ? 'warning' as const : 'pass' as const,
      severity: resolutionWarning ? 'medium' as const : 'low' as const,
      affected_variants: [],
      issue_summary: resolutionWarning ? `The raster asset is ${metadata.width} × ${metadata.height}px, below the ${LOGO_LOW_RESOLUTION_WIDTH} × ${LOGO_LOW_RESOLUTION_HEIGHT}px baseline for common digital use.` : null,
      recommendation: resolutionWarning ? 'Export a larger raster copy for digital use and keep an SVG or other vector master for production resizing.' : null,
    },
    {
      label: 'File format',
      status: format.status,
      severity: format.status === 'warning' ? 'medium' as const : 'low' as const,
      affected_variants: [],
      issue_summary: format.issue,
      recommendation: format.recommendation,
    },
    {
      label: 'Raster vs vector',
      status: 'pass' as const,
      severity: 'low' as const,
      affected_variants: [],
      issue_summary: metadata.is_vector ? null : 'Raster-only asset detected; this does not prevent digital use or make the upload invalid.',
      recommendation: metadata.is_vector ? 'Vector artwork can be scaled without raster resolution loss.' : 'Keep an SVG or other vector master for future resizing; the uploaded raster remains usable for digital placements.',
    },
    {
      label: 'Transparency',
      status: metadata.has_transparency ? 'pass' as const : 'warning' as const,
      severity: metadata.has_transparency ? 'low' as const : 'medium' as const,
      affected_variants: [],
      issue_summary: metadata.has_transparency ? null : 'The uploaded file has no detectable transparent background.',
      recommendation: metadata.has_transparency ? 'Alpha transparency is available for flexible placement.' : FIXED_BACKGROUND_MESSAGE,
    },
    {
      label: 'File size',
      status: fileSizeWarning ? 'warning' as const : 'pass' as const,
      severity: 'low' as const,
      affected_variants: [],
      issue_summary: fileSizeWarning ? `The file is ${(metadata.file_size / (1024 * 1024)).toFixed(2)} MB, which may be unnecessarily large for routine logo delivery.` : null,
      recommendation: fileSizeWarning ? 'Compress the raster export or provide an SVG master; keep source and delivery files separate.' : 'File size is within the 2 MB delivery guideline.',
    },
  ];
  return buildTestResult({ test_type: 'file_resolution', evidence, engine: 'deterministic' });
}

export function buildPaddingTestResult(padding: AssetPaddingMetrics): LogoCheckTestResult {
  const evidence: Parameters<typeof buildTestResult>[0]['evidence'] = [];
  const sides = padding.padding_ratio;
  const edgeSides = Object.entries(sides).filter(([, ratio]) => ratio < 0.005).map(([side]) => side);
  if (edgeSides.length > 0) {
    evidence.push({
      label: 'Edge clearance',
      status: 'warning',
      severity: 'medium',
      affected_variants: edgeSides,
      issue_summary: `Artwork sits very close to the ${edgeSides.join(', ')} edge${edgeSides.length === 1 ? '' : 's'} of the image.`,
      recommendation: 'Check for clipping and add a small, even safety margin before production.',
    });
  }
  if (padding.visible_width_ratio < 0.4 || padding.visible_height_ratio < 0.4) {
    evidence.push({
      label: 'Excess transparent padding',
      status: 'warning',
      severity: 'medium',
      affected_variants: [],
      issue_summary: `Visible artwork occupies ${Math.round(padding.visible_width_ratio * 100)}% of canvas width and ${Math.round(padding.visible_height_ratio * 100)}% of canvas height.`,
      recommendation: 'Crop excess transparent space to make the asset easier to place and size.',
    });
  }
  if (Math.abs(sides.left - sides.right) > 0.15 || Math.abs(sides.top - sides.bottom) > 0.15) {
    evidence.push({
      label: 'Padding balance',
      status: 'warning',
      severity: 'low',
      affected_variants: [],
      issue_summary: 'Transparent padding differs noticeably between opposite sides of the asset.',
      recommendation: 'Review optical centering and adjust the exported canvas if needed.',
    });
  }
  if (evidence.length === 0) {
    evidence.push({
      label: 'Transparent padding',
      status: 'pass',
      severity: 'low',
      affected_variants: [],
      issue_summary: null,
      recommendation: null,
    });
  }
  return buildTestResult({ test_type: 'safe_area_padding', evidence, engine: 'deterministic' });
}

export function buildMonochromeTestResult(pixels: Uint8ClampedArray, hasTransparency: boolean): LogoCheckTestResult {
  if (!hasTransparency) {
    return { test_type: 'monochrome', execution_state: 'skipped', status: null, severity: null, affected_variants: [], issue_summary: 'A transparent testing asset is required for the grayscale and one-color test.', recommendation: null, evidence: [], engine: 'deterministic', evaluated_at: new Date().toISOString() };
  }
  const colors = new Set<string>();
  let minLuma = 255; let maxLuma = 0;
  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i + 3] < 8) continue;
    colors.add(`${pixels[i] >> 4},${pixels[i + 1] >> 4},${pixels[i + 2] >> 4}`);
    const luma = 0.299 * pixels[i] + 0.587 * pixels[i + 1] + 0.114 * pixels[i + 2];
    minLuma = Math.min(minLuma, luma); maxLuma = Math.max(maxLuma, luma);
  }
  const colorDependent = colors.size >= 3 && maxLuma - minLuma > 45;
  const evidence = [
    { label: 'Grayscale', status: 'pass' as const, severity: 'low' as const, affected_variants: ['grayscale'], issue_summary: null, recommendation: null },
    { label: 'Solid black', status: colorDependent ? 'warning' as const : 'pass' as const, severity: colorDependent ? 'medium' as const : 'low' as const, affected_variants: ['black_only'], issue_summary: colorDependent ? 'Color layers may merge when every visible pixel is converted to black.' : null, recommendation: colorDependent ? 'Create a dedicated one-color variant using negative space to preserve key details.' : null },
    { label: 'Solid white', status: colorDependent ? 'warning' as const : 'pass' as const, severity: colorDependent ? 'medium' as const : 'low' as const, affected_variants: ['white_only'], issue_summary: colorDependent ? 'Internal contrast may disappear when every visible pixel is converted to white.' : null, recommendation: colorDependent ? 'Create a dedicated knockout version for dark surfaces and engraving.' : null },
  ];
  return buildTestResult({ test_type: 'monochrome', engine: 'deterministic', evidence, recommendation: colorDependent ? 'Create a dedicated one-color version for printing, engraving, and stamps.' : null });
}

function skippedPaddingTest(): LogoCheckTestResult {
  return {
    test_type: 'safe_area_padding',
    execution_state: 'skipped',
    status: null,
    severity: null,
    affected_variants: [],
    issue_summary: 'Precise transparent-padding analysis is not applicable because this asset has no alpha transparency.',
    recommendation: null,
    evidence: [],
    engine: 'deterministic',
    evaluated_at: new Date().toISOString(),
  };
}

/**
 * Decode a local logo once, measure source properties, and generate the shared set
 * of reusable previews used by all eight Complete Logo Check tests.
 * This browser-only preprocessing performs no network requests and does not upload
 * or persist the source image or derived previews.
 */
export async function preprocessLogoFile(
  file: File,
  options: { backgroundRemoval?: 'auto' | 'original' | 'force' } = {},
): Promise<LogoImagePreprocessing> {
  if (!(file instanceof File)) throw new TypeError('A browser File object is required.');
  if (file.size <= 0) throw new Error('The selected file is empty.');
  if (file.size > LOGO_CHECK_MAX_FILE_BYTES) throw new Error('File size exceeds the 5MB limit.');
  const mimeType = await getSupportedMimeType(file);
  const isVector = mimeType === 'image/svg+xml';
  // Normalize unreliable picker MIME values before creating the object URL.
  // Browsers may refuse to decode an SVG Blob labelled application/octet-stream
  // even when its .svg extension is valid.
  const imageFile = file.type === mimeType
    ? file
    : new File([await file.arrayBuffer()], file.name, {
        type: mimeType,
        lastModified: file.lastModified,
      });
  const { image, objectUrl } = await loadImage(imageFile);

  try {
    const width = image.naturalWidth;
    const height = image.naturalHeight;
    if (!width || !height) throw new Error('The selected image has invalid dimensions.');
    if (width * height > LOGO_CHECK_MAX_SOURCE_PIXELS) {
      throw new Error('The image dimensions are too large to process safely (maximum 40 megapixels).');
    }

    const scale = Math.min(1, LOGO_CHECK_WORKING_MAX_DIMENSION / Math.max(width, height));
    const workingWidth = Math.max(1, Math.round(width * scale));
    const workingHeight = Math.max(1, Math.round(height * scale));
    const { canvas: sourceCanvas, context: sourceContext } = newCanvas(workingWidth, workingHeight);
    sourceContext.clearRect(0, 0, workingWidth, workingHeight);
    sourceContext.drawImage(image, 0, 0, workingWidth, workingHeight);
    const sourcePixels = sourceContext.getImageData(0, 0, workingWidth, workingHeight).data;
    let backgroundPreparation = prepareTransparentPixels(sourcePixels, workingWidth, workingHeight, {
      has_alpha: hasTransparentCanvasBackground(sourcePixels, workingWidth, workingHeight, mimeType),
    });
    let preparationMethod: PreparedLogoAsset['preparationMethod'] = backgroundPreparation.kind === 'transparent'
      ? 'original'
      : backgroundPreparation.kind === 'generated' ? 'local_flood_fill' : 'review';

    const detectedBackgroundColor = backgroundPreparation.probable_background;
    // Local flood-fill is only a fast path. Ambiguous input or an explicit force
    // request goes to the real foreground segmentation model, not new thresholds.
    if (options.backgroundRemoval === 'force' || backgroundPreparation.kind === 'model_required') {
      const modelResult = await segmentForeground(file);
      if (modelResult.width !== workingWidth || modelResult.height !== workingHeight) {
        throw new Error('Foreground model output dimensions do not match the working image.');
      }
      let transparent = 0;
      let visible = 0;
      for (let index = 3; index < modelResult.pixels.length; index += 4) {
        if (modelResult.pixels[index] < 250) transparent += 1;
        if (modelResult.pixels[index] > 8) visible += 1;
      }
      const pixelCount = modelResult.pixels.length / 4;
      const transparentRatio = transparent / pixelCount;
      const visibleRatio = visible / pixelCount;
      // Structural integrity gate: empty, opaque, or near-total masks remain reviewable.
      const structureIntact = transparentRatio > 0.005 && visibleRatio > 0.005 && visibleRatio < 0.995;
      backgroundPreparation = {
        kind: structureIntact ? 'generated' : 'review',
        confidence: structureIntact ? 0.9 : 0.2,
        probable_background: null,
        pixels: structureIntact ? modelResult.pixels : new Uint8ClampedArray(sourcePixels),
        candidate_pixels: structureIntact ? null : modelResult.pixels,
        diagnostics: {
          protected_detail_ratio: structureIntact ? 1 : 0,
          border_uniformity: 1,
          background_coverage: transparentRatio,
          foreground_integrity: structureIntact ? 1 : 0,
          edge_contact: 1,
          transparent_ratio: transparentRatio,
        },
      };
      preparationMethod = structureIntact ? 'foreground_model' : 'review';
    }

    const candidatePixels = backgroundPreparation.candidate_pixels;
    const preparedPixels = backgroundPreparation.pixels;
    const preparedHasTransparency = preparedPixels.some((_, index) => index % 4 === 3 && preparedPixels[index] < 250);
    const rawPreparationKind: BackgroundPreparationKind = backgroundPreparation.kind;
    // Never report success from the preparation step unless the exported pixel buffer
    // actually contains alpha transparency. This protects the UI from a false success.
    const effectivePreparationKind: BackgroundPreparationKind = rawPreparationKind === 'generated' && !preparedHasTransparency
      ? 'review'
      : rawPreparationKind;
    const preparedCanvas = coloredPixelCanvas(workingWidth, workingHeight, preparedPixels);
    const preparedPreview = preparedCanvas.toDataURL('image/png');
    const candidatePreview = candidatePixels
      ? coloredPixelCanvas(workingWidth, workingHeight, candidatePixels).toDataURL('image/png')
      : null;
    const alphaBounds = analyzeAlphaPadding(preparedPixels, workingWidth, workingHeight);
    if (!alphaBounds) throw new Error('No visible logo artwork was found in the uploaded image.');
    const hasTransparency = hasTransparentCanvasBackground(sourcePixels, workingWidth, workingHeight, mimeType);
    const assetPadding = effectivePreparationKind === 'review' && !hasTransparency ? null : alphaBounds;
    const metadata: LogoFileMetadata = {
      original_filename: file.name.slice(0, 255),
      mime_type: mimeType,
      file_size: file.size,
      width,
      height,
      has_transparency: hasTransparency,
      is_vector: isVector,
      working_width: workingWidth,
      working_height: workingHeight,
    };

    const variants = {} as Record<LogoCheckVariantId, string>;
    const originalSmallSizeVariants = {} as Record<`size_${LogoSmallSize}`, string>;
    const smallSizeBlobs = {} as Record<LogoSmallSize, Blob>;
    for (const size of SMALL_SIZE_TEST_SIZES) {
      const id = `size_${size}` as `size_${LogoSmallSize}`;
      // Small-size testing follows the user's confirmed Testing Asset. The panel
      // selects Original variants for original mode and Prepared variants for
      // prepared mode; both are generated here so switching never reprocesses the file.
      const { canvas: originalCanvas, context: originalContext } = newCanvas(size, size);
      originalContext.clearRect(0, 0, size, size);
      drawContained(originalContext, sourceCanvas, workingWidth, workingHeight, size, size, 0);
      originalSmallSizeVariants[id] = originalCanvas.toDataURL('image/png');
      smallSizeBlobs[size] = await canvasPngBlob(originalCanvas);

      // Keep the prepared variant for checks that require a confirmed prepared asset.
      const { canvas: preparedSizeCanvas, context: preparedSizeContext } = newCanvas(size, size);
      preparedSizeContext.clearRect(0, 0, size, size);
      drawContained(preparedSizeContext, preparedCanvas, workingWidth, workingHeight, size, size, 0);
      variants[id] = preparedSizeCanvas.toDataURL('image/png');
    }

    for (const background of BACKGROUNDS) {
      variants[background.id] = canvasDataUrl(480, 240, (context) => {
        context.fillStyle = background.color;
        context.fillRect(0, 0, 480, 240);
        drawContained(context, preparedCanvas, workingWidth, workingHeight, 480, 240, 0.1);
      });
    }

    const grayscaleCanvas = coloredPixelCanvas(workingWidth, workingHeight, grayscalePixels(preparedPixels));
    const blackCanvas = coloredPixelCanvas(workingWidth, workingHeight, solidColorPixels(preparedPixels, 'black'));
    const whiteCanvas = coloredPixelCanvas(workingWidth, workingHeight, solidColorPixels(preparedPixels, 'white'));
    for (const [id, source] of [['grayscale', grayscaleCanvas], ['black_only', blackCanvas], ['white_only', whiteCanvas]] as const) {
      variants[id] = canvasDataUrl(320, 240, (context) => drawContained(context, source, workingWidth, workingHeight, 320, 240, 0.1));
    }

    const avatarSpecs = [
      { id: 'avatar_circle', shape: 'circle' },
      { id: 'avatar_square', shape: 'square' },
      { id: 'avatar_rounded_square', shape: 'rounded' },
    ] as const;
    for (const spec of avatarSpecs) {
      variants[spec.id] = canvasDataUrl(256, 256, (context) => {
        if (spec.shape === 'circle') {
          context.beginPath();
          context.arc(128, 128, 128, 0, Math.PI * 2);
          context.clip();
        } else if (spec.shape === 'rounded') {
          const radius = 44;
          context.beginPath();
          context.roundRect(0, 0, 256, 256, radius);
          context.clip();
        }
        drawContained(context, preparedCanvas, workingWidth, workingHeight, 256, 256, 0.16);
      });
    }

    variants.header_desktop = canvasDataUrl(600, 96, (context) => {
      context.fillStyle = '#FFFFFF';
      context.fillRect(0, 0, 600, 96);
      const scaleForHeight = 40 / workingHeight;
      const scaleForWidth = 520 / workingWidth;
      const logoWidth = workingWidth * Math.min(scaleForHeight, scaleForWidth);
      const logoHeight = workingHeight * Math.min(scaleForHeight, scaleForWidth);
      context.drawImage(preparedCanvas, (600 - logoWidth) / 2, (96 - logoHeight) / 2, logoWidth, logoHeight);
    });
    variants.header_mobile = canvasDataUrl(390, 56, (context) => {
      context.fillStyle = '#FFFFFF';
      context.fillRect(0, 0, 390, 56);
      const scaleForHeight = 28 / workingHeight;
      const scaleForWidth = 330 / workingWidth;
      const logoWidth = workingWidth * Math.min(scaleForHeight, scaleForWidth);
      const logoHeight = workingHeight * Math.min(scaleForHeight, scaleForWidth);
      context.drawImage(preparedCanvas, (390 - logoWidth) / 2, (56 - logoHeight) / 2, logoWidth, logoHeight);
    });

    const results = createPendingTestResults();
    const resultIndex = new Map<LogoCheckTestType, number>(results.map((result, index) => [result.test_type, index]));
    results[resultIndex.get('file_resolution')!] = buildFileReadinessResult(metadata);
    results[resultIndex.get('background_readiness')!] = buildBackgroundReadinessResult(preparedPixels, workingWidth, workingHeight, 'image/png');
    results[resultIndex.get('monochrome')!] = buildMonochromeTestResult(preparedPixels, preparedHasTransparency);
    results[resultIndex.get('safe_area_padding')!] = assetPadding ? buildPaddingTestResult(assetPadding) : skippedPaddingTest();

    return {
      metadata,
      original_preview: sourceCanvas.toDataURL('image/png'),
      prepared_asset: {
        originalUrl: sourceCanvas.toDataURL('image/png'),
        preparedUrl: preparedPreview,
        transparency: effectivePreparationKind === 'transparent' ? 'original' : (effectivePreparationKind === 'generated' ? 'generated' : 'none'),
        backgroundRemovalConfidence: backgroundPreparation.confidence,
        backgroundRemovalStatus: effectivePreparationKind,
        candidateUrl: candidatePreview,
        preparationMethod: effectivePreparationKind === 'transparent' ? 'original' : effectivePreparationKind === 'generated' ? preparationMethod : 'review',
      },
      original_small_size_variants: originalSmallSizeVariants,
      small_size_blobs: smallSizeBlobs,
      asset_padding: assetPadding,
      variants,
      initial_test_results: results,
      background_removal_source: {
        originalPixels: new Uint8ClampedArray(sourcePixels),
        autoMask: alphaMaskFromPixels(candidatePixels ?? preparedPixels),
        backgroundColor: detectedBackgroundColor,
        width: workingWidth,
        height: workingHeight,
      },
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
