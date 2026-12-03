import {
  BACKGROUND_SURFACES,
  buildBackgroundReadinessResult,
} from './background-readiness';
import {
  analyzeAlphaPadding,
  grayscalePixels,
  solidColorPixels,
  type AssetPaddingMetrics,
} from './pixels';
import { SMALL_SIZE_TEST_SIZES, type LogoSmallSize } from './small-size';
import { buildPaddingTestResult } from './image-pipeline';
import type {
  LogoCheckVariantId,
  LogoImagePreprocessing,
} from './image-pipeline';
import type { LogoCheckTestResult } from './types';

export interface MaskEditResult {
  result: LogoImagePreprocessing;
  pixels: Uint8ClampedArray;
}

function canvas(width: number, height: number): { canvas: HTMLCanvasElement; context: CanvasRenderingContext2D } {
  const output = document.createElement('canvas');
  output.width = width;
  output.height = height;
  const context = output.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('Canvas is not available in this browser.');
  return { canvas: output, context };
}

function drawContained(context: CanvasRenderingContext2D, source: CanvasImageSource, sourceWidth: number, sourceHeight: number, targetWidth: number, targetHeight: number, paddingRatio = 0.08): void {
  const scale = Math.min((targetWidth * (1 - paddingRatio * 2)) / sourceWidth, (targetHeight * (1 - paddingRatio * 2)) / sourceHeight);
  const width = Math.max(1, sourceWidth * scale);
  const height = Math.max(1, sourceHeight * scale);
  context.drawImage(source, (targetWidth - width) / 2, (targetHeight - height) / 2, width, height);
}

function pixelsCanvas(width: number, height: number, pixels: Uint8ClampedArray): HTMLCanvasElement {
  const output = canvas(width, height);
  const imageData = output.context.createImageData(width, height);
  imageData.data.set(pixels);
  output.context.putImageData(imageData, 0, 0);
  return output.canvas;
}

function dataUrl(width: number, height: number, draw: (context: CanvasRenderingContext2D) => void): string {
  const output = canvas(width, height);
  draw(output.context);
  return output.canvas.toDataURL('image/png');
}

function applyMask(originalPixels: Uint8ClampedArray, mask: Uint8ClampedArray): Uint8ClampedArray {
  if (originalPixels.length !== mask.length * 4) throw new Error('Edited mask dimensions do not match the original image.');
  const output = new Uint8ClampedArray(originalPixels);
  for (let pixel = 0; pixel < mask.length; pixel += 1) output[pixel * 4 + 3] = mask[pixel];
  return output;
}

function buildVariants(preparedCanvas: HTMLCanvasElement, width: number, height: number): Record<LogoCheckVariantId, string> {
  const variants = {} as Record<LogoCheckVariantId, string>;
  for (const size of SMALL_SIZE_TEST_SIZES) {
    variants[`size_${size}` as `size_${LogoSmallSize}`] = dataUrl(size, size, (context) => drawContained(context, preparedCanvas, width, height, size, size, 0));
  }
  for (const background of BACKGROUND_SURFACES) {
    variants[background.variantId] = dataUrl(480, 240, (context) => {
      context.fillStyle = background.hex;
      context.fillRect(0, 0, 480, 240);
      drawContained(context, preparedCanvas, width, height, 480, 240, 0.1);
    });
  }
  const sourceContext = preparedCanvas.getContext('2d', { willReadFrequently: true });
  if (!sourceContext) throw new Error('Could not read prepared canvas.');
  const sourcePixels = sourceContext.getImageData(0, 0, width, height).data;
  const grayscale = pixelsCanvas(width, height, grayscalePixels(sourcePixels));
  const black = pixelsCanvas(width, height, solidColorPixels(sourcePixels, 'black'));
  const white = pixelsCanvas(width, height, solidColorPixels(sourcePixels, 'white'));
  for (const [id, source] of [['grayscale', grayscale], ['black_only', black], ['white_only', white]] as const) {
    variants[id] = dataUrl(320, 240, (context) => drawContained(context, source, width, height, 320, 240, 0.1));
  }
  for (const spec of [
    { id: 'avatar_circle', shape: 'circle' },
    { id: 'avatar_square', shape: 'square' },
    { id: 'avatar_rounded_square', shape: 'rounded' },
  ] as const) {
    variants[spec.id] = dataUrl(256, 256, (context) => {
      if (spec.shape === 'circle') {
        context.beginPath(); context.arc(128, 128, 128, 0, Math.PI * 2); context.clip();
      } else if (spec.shape === 'rounded') {
        context.beginPath(); context.roundRect(0, 0, 256, 256, 44); context.clip();
      }
      drawContained(context, preparedCanvas, width, height, 256, 256, 0.16);
    });
  }
  variants.header_desktop = dataUrl(600, 96, (context) => {
    context.fillStyle = '#FFFFFF'; context.fillRect(0, 0, 600, 96);
    const scale = Math.min(40 / height, 520 / width);
    context.drawImage(preparedCanvas, (600 - width * scale) / 2, (96 - height * scale) / 2, width * scale, height * scale);
  });
  variants.header_mobile = dataUrl(390, 56, (context) => {
    context.fillStyle = '#FFFFFF'; context.fillRect(0, 0, 390, 56);
    const scale = Math.min(28 / height, 330 / width);
    context.drawImage(preparedCanvas, (390 - width * scale) / 2, (56 - height * scale) / 2, width * scale, height * scale);
  });
  return variants;
}

export function applyEditedBackgroundMask(result: LogoImagePreprocessing, editedMask: Uint8ClampedArray): MaskEditResult {
  const source = result.background_removal_source;
  const pixels = applyMask(source.originalPixels, editedMask);
  const preparedCanvas = pixelsCanvas(source.width, source.height, pixels);
  const padding: AssetPaddingMetrics | null = analyzeAlphaPadding(pixels, source.width, source.height);
  if (!padding) throw new Error('The edited mask removed all visible logo artwork.');
  const initial_test_results: LogoCheckTestResult[] = result.initial_test_results.map((test) => {
    if (test.test_type === 'background_readiness') return buildBackgroundReadinessResult(pixels, source.width, source.height, 'image/png');
    if (test.test_type === 'safe_area_padding') return buildPaddingTestResult(padding);
    return test;
  });
  return {
    pixels,
    result: {
      ...result,
      prepared_asset: {
        ...result.prepared_asset,
        preparedUrl: preparedCanvas.toDataURL('image/png'),
        transparency: 'generated',
        backgroundRemovalStatus: 'generated',
        backgroundRemovalConfidence: 1,
        candidateUrl: null,
        preparationMethod: 'manual',
      },
      variants: buildVariants(preparedCanvas, source.width, source.height),
      asset_padding: padding,
      initial_test_results,
      background_removal_source: {
        ...source,
        // Keep Original RGB immutable, but make a later edit session start from
        // the currently applied Prepared mask rather than the old auto mask.
        autoMask: new Uint8ClampedArray(editedMask),
      },
    },
  };
}
