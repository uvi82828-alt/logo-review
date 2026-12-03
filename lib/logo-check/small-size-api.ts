import { z } from 'zod';
import { SMALL_SIZE_CONTACT_SHEET_DIMENSIONS } from './small-size-contact-sheet';

export const MAX_SMALL_SIZE_CONTACT_SHEET_LENGTH = 1_600_000;
export const SmallSizeContactSheetRequestSchema = z.object({
  contact_sheet: z.string()
    .max(MAX_SMALL_SIZE_CONTACT_SHEET_LENGTH)
    .regex(/^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/, 'A base64 PNG contact sheet is required.'),
}).strict();
export type SmallSizeContactSheetRequest = z.infer<typeof SmallSizeContactSheetRequestSchema>;

const PNG_DATA_URL_PREFIX = 'data:image/png;base64,';
const PNG_SIGNATURE = [137, 80, 78, 71, 13, 10, 26, 10];

function readUint32(bytes: string, offset: number): number {
  return bytes.charCodeAt(offset) * 0x1000000
    + (bytes.charCodeAt(offset + 1) << 16)
    + (bytes.charCodeAt(offset + 2) << 8)
    + bytes.charCodeAt(offset + 3);
}

/** Validate PNG framing and canonical canvas dimensions before sending bytes to the vision provider. */
export function hasExpectedSmallSizePng(dataUrl: string): boolean {
  if (!dataUrl.startsWith(PNG_DATA_URL_PREFIX)) return false;
  try {
    const bytes = atob(dataUrl.slice(PNG_DATA_URL_PREFIX.length));
    if (bytes.length < 57 || PNG_SIGNATURE.some((value, index) => bytes.charCodeAt(index) !== value)) return false;
    if (readUint32(bytes, 8) !== 13 || bytes.slice(12, 16) !== 'IHDR') return false;
    if (readUint32(bytes, 16) !== SMALL_SIZE_CONTACT_SHEET_DIMENSIONS.width
      || readUint32(bytes, 20) !== SMALL_SIZE_CONTACT_SHEET_DIMENSIONS.height) return false;

    let offset = 8;
    let hasImageData = false;
    let hasEnd = false;
    while (offset + 12 <= bytes.length) {
      const chunkLength = readUint32(bytes, offset);
      const chunkType = bytes.slice(offset + 4, offset + 8);
      const chunkEnd = offset + 12 + chunkLength;
      if (chunkEnd > bytes.length) return false;
      if (offset === 8 && (chunkType !== 'IHDR' || chunkLength !== 13)) return false;
      if (chunkType === 'IDAT' && chunkLength > 0) hasImageData = true;
      offset = chunkEnd;
      if (chunkType === 'IEND') {
        if (chunkLength !== 0 || offset !== bytes.length) return false;
        hasEnd = true;
        break;
      }
    }
    return hasImageData && hasEnd;
  } catch {
    return false;
  }
}

export function parseSmallSizeContactSheetRequest(value: unknown): SmallSizeContactSheetRequest | null {
  const parsed = SmallSizeContactSheetRequestSchema.safeParse(value);
  if (!parsed.success || !hasExpectedSmallSizePng(parsed.data.contact_sheet)) return null;
  return parsed.data;
}
