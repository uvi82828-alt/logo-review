import { SMALL_SIZE_TEST_SIZES, type LogoSmallSize } from './small-size';

const CELL_WIDTH = 276;
const CELL_HEIGHT = 312;
const GRID_GAP = 12;
const OUTER_PADDING = 12;
const PREVIEW_SIZE = 240;
const FOOTER_HEIGHT = 28;
export const SMALL_SIZE_CONTACT_SHEET_DIMENSIONS = Object.freeze({
  width: OUTER_PADDING * 2 + CELL_WIDTH * 2 + GRID_GAP,
  height: OUTER_PADDING * 2 + CELL_HEIGHT * 3 + GRID_GAP * 2 + FOOTER_HEIGHT,
});

function loadImage(source: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Could not prepare the small-size contact sheet.'));
    image.src = source;
  });
}

/**
 * Combine the exact 128/64/32/16 PNG derivatives into a single, clearly labeled
 * visual-model input. Each source is nearest-neighbor enlarged only for viewing;
 * its underlying pixels and aspect ratio remain those of the exact-size variant.
 */
export async function createSmallSizeContactSheet(
  original: string,
  variants: Record<`size_${LogoSmallSize}`, string>,
): Promise<string> {
  const images = await Promise.all([original, ...SMALL_SIZE_TEST_SIZES.map((size) =>
    variants[`size_${size}` as `size_${LogoSmallSize}`],
  )].map(loadImage));

  const canvas = document.createElement('canvas');
  canvas.width = SMALL_SIZE_CONTACT_SHEET_DIMENSIONS.width;
  canvas.height = SMALL_SIZE_CONTACT_SHEET_DIMENSIONS.height;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas is unavailable; the small-size contact sheet could not be generated.');

  context.fillStyle = '#F4F2ED';
  context.fillRect(0, 0, SMALL_SIZE_CONTACT_SHEET_DIMENSIONS.width, SMALL_SIZE_CONTACT_SHEET_DIMENSIONS.height);
  context.textBaseline = 'middle';
  context.font = '600 13px Arial, sans-serif';
  context.imageSmoothingEnabled = false;

  images.forEach((image, index) => {
    const size = index === 0 ? null : SMALL_SIZE_TEST_SIZES[index - 1];
    const column = index % 2;
    const row = Math.floor(index / 2);
    const x = OUTER_PADDING + column * (CELL_WIDTH + GRID_GAP);
    const y = OUTER_PADDING + row * (CELL_HEIGHT + GRID_GAP);

    context.fillStyle = '#FFFFFF';
    context.fillRect(x, y, CELL_WIDTH, CELL_HEIGHT);
    context.strokeStyle = '#D8D4CB';
    context.lineWidth = 1;
    context.strokeRect(x + 0.5, y + 0.5, CELL_WIDTH - 1, CELL_HEIGHT - 1);

    context.fillStyle = '#27272A';
    context.fillText(size === null ? 'Original' : `${size}px`, x + 14, y + 20);

    const previewX = x + (CELL_WIDTH - PREVIEW_SIZE) / 2;
    const previewY = y + 38;
    const checkerSize = 12;
    for (let checkerY = 0; checkerY < PREVIEW_SIZE; checkerY += checkerSize) {
      for (let checkerX = 0; checkerX < PREVIEW_SIZE; checkerX += checkerSize) {
        context.fillStyle = ((checkerX / checkerSize + checkerY / checkerSize) % 2 === 0) ? '#FFFFFF' : '#ECEBE8';
        context.fillRect(previewX + checkerX, previewY + checkerY, checkerSize, checkerSize);
      }
    }

    if (size === null) {
      const scale = Math.min(PREVIEW_SIZE / image.naturalWidth, PREVIEW_SIZE / image.naturalHeight);
      const fittedWidth = image.naturalWidth * scale;
      const fittedHeight = image.naturalHeight * scale;
      context.drawImage(
        image,
        previewX + (PREVIEW_SIZE - fittedWidth) / 2,
        previewY + (PREVIEW_SIZE - fittedHeight) / 2,
        fittedWidth,
        fittedHeight,
      );
    } else {
      context.drawImage(image, previewX, previewY, PREVIEW_SIZE, PREVIEW_SIZE);
    }
    context.fillStyle = '#71717A';
    context.font = '11px Arial, sans-serif';
    context.fillText(size === null ? 'Uploaded source · fitted for comparison' : 'Exact-size PNG · pixel enlarged', x + 14, y + CELL_HEIGHT - 16);
    context.font = '600 13px Arial, sans-serif';
  });

  context.fillStyle = '#71717A';
  context.font = '11px Arial, sans-serif';
  context.fillText('Original plus four exact-size PNG variants · pixel enlarged for visual inspection', OUTER_PADDING, SMALL_SIZE_CONTACT_SHEET_DIMENSIONS.height - 12);

  const dataUrl = canvas.toDataURL('image/png');
  if (!dataUrl.startsWith('data:image/png;base64,')) {
    throw new Error('The small-size contact sheet could not be exported as PNG.');
  }
  return dataUrl;
}
