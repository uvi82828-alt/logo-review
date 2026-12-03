import { BACKGROUND_AI_SURFACES, BACKGROUND_CONTACT_SHEET_DIMENSIONS, type BackgroundAiName } from './background-readiness-ai';
import type { BackgroundVariantId } from './background-readiness';

const PREVIEW_WIDTH = 480;
const PREVIEW_HEIGHT = 240;
const LABEL_HEIGHT = 30;
const CELL_HEIGHT = LABEL_HEIGHT + PREVIEW_HEIGHT;
const OUTER_PADDING = 16;
const GRID_GAP = 16;
const FOOTER_HEIGHT = 28;
const SHEET_WIDTH = BACKGROUND_CONTACT_SHEET_DIMENSIONS.width;
const SHEET_HEIGHT = BACKGROUND_CONTACT_SHEET_DIMENSIONS.height;

const LABELS: Record<BackgroundAiName | 'original', string> = {
  original: 'Original',
  white: 'White preview',
  light_neutral: 'Light Neutral preview',
  mid_gray: 'Mid Gray preview',
  dark: 'Dark preview',
};

function loadImage(source: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Could not prepare the background contact sheet.'));
    image.src = source;
  });
}

function drawTransparencyChecker(context: CanvasRenderingContext2D, x: number, y: number) {
  const checkerSize = 16;
  for (let row = 0; row < PREVIEW_HEIGHT; row += checkerSize) {
    for (let column = 0; column < PREVIEW_WIDTH; column += checkerSize) {
      context.fillStyle = ((row / checkerSize + column / checkerSize) % 2 === 0) ? '#FFFFFF' : '#ECEBE8';
      context.fillRect(x + column, y + row, checkerSize, checkerSize);
    }
  }
}

/** Build a single, labeled model input from the real source and four generated preview assets. */
export async function createBackgroundContactSheet(
  original: string,
  variants: Record<BackgroundVariantId, string>,
): Promise<string> {
  const sources = [original, ...BACKGROUND_AI_SURFACES.map((surface) => variants[surface.variantId])];
  const images = await Promise.all(sources.map(loadImage));
  const canvas = document.createElement('canvas');
  canvas.width = SHEET_WIDTH;
  canvas.height = SHEET_HEIGHT;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas is unavailable; the background contact sheet could not be generated.');

  context.fillStyle = '#F4F2ED';
  context.fillRect(0, 0, SHEET_WIDTH, SHEET_HEIGHT);
  context.textBaseline = 'middle';
  context.font = '600 13px Arial, sans-serif';
  context.imageSmoothingEnabled = true;

  images.forEach((image, index) => {
    const isOriginal = index === 0;
    const surface = isOriginal ? null : BACKGROUND_AI_SURFACES[index - 1];
    const label = isOriginal ? LABELS.original : LABELS[surface!.background];
    const column = index % 2;
    const row = Math.floor(index / 2);
    const x = OUTER_PADDING + column * (PREVIEW_WIDTH + GRID_GAP);
    const y = OUTER_PADDING + row * (CELL_HEIGHT + GRID_GAP);
    const previewY = y + LABEL_HEIGHT;

    context.fillStyle = '#FFFFFF';
    context.fillRect(x, y, PREVIEW_WIDTH, CELL_HEIGHT);
    context.strokeStyle = '#D8D4CB';
    context.lineWidth = 1;
    context.strokeRect(x + 0.5, y + 0.5, PREVIEW_WIDTH - 1, CELL_HEIGHT - 1);
    context.fillStyle = '#27272A';
    context.fillText(label, x + 12, y + LABEL_HEIGHT / 2);

    if (isOriginal) {
      drawTransparencyChecker(context, x, previewY);
      const scale = Math.min(PREVIEW_WIDTH / image.naturalWidth, PREVIEW_HEIGHT / image.naturalHeight);
      const fittedWidth = image.naturalWidth * scale;
      const fittedHeight = image.naturalHeight * scale;
      context.drawImage(
        image,
        x + (PREVIEW_WIDTH - fittedWidth) / 2,
        previewY + (PREVIEW_HEIGHT - fittedHeight) / 2,
        fittedWidth,
        fittedHeight,
      );
    } else {
      context.drawImage(image, x, previewY, PREVIEW_WIDTH, PREVIEW_HEIGHT);
    }
  });

  context.fillStyle = '#71717A';
  context.font = '11px Arial, sans-serif';
  context.fillText('Original artwork and the four locally generated background previews', OUTER_PADDING, SHEET_HEIGHT - FOOTER_HEIGHT / 2);

  const dataUrl = canvas.toDataURL('image/png');
  if (!dataUrl.startsWith('data:image/png;base64,')) {
    throw new Error('The background contact sheet could not be exported as PNG.');
  }
  if (dataUrl.length > 1_600_000) {
    throw new Error('The generated background contact sheet is too large to analyze.');
  }
  return dataUrl;
}
