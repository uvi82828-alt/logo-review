import { z } from 'zod';
import { BACKGROUND_CONTACT_SHEET_DIMENSIONS } from './background-readiness-ai';

export const MAX_BACKGROUND_CONTACT_SHEET_LENGTH = 1_600_000;

export const BackgroundContactSheetRequestSchema = z.object({
  contact_sheet: z.string()
    .max(MAX_BACKGROUND_CONTACT_SHEET_LENGTH)
    .regex(/^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/, 'A base64 PNG contact sheet is required.'),
}).strict();

export type BackgroundContactSheetRequest = z.infer<typeof BackgroundContactSheetRequestSchema>;

export function hasExpectedPngDimensions(dataUrl: string): boolean {
  try {
    const base64 = dataUrl.slice('data:image/png;base64,'.length);
    const binary = atob(base64);
    if (binary.length < 24) return false;
    const signature = [137, 80, 78, 71, 13, 10, 26, 10];
    if (signature.some((value, index) => binary.charCodeAt(index) !== value)) return false;

    const readUint32 = (offset: number) => (
      (binary.charCodeAt(offset) * 0x1000000)
      + (binary.charCodeAt(offset + 1) << 16)
      + (binary.charCodeAt(offset + 2) << 8)
      + binary.charCodeAt(offset + 3)
    );
    return readUint32(16) === BACKGROUND_CONTACT_SHEET_DIMENSIONS.width
      && readUint32(20) === BACKGROUND_CONTACT_SHEET_DIMENSIONS.height;
  } catch {
    return false;
  }
}

export function parseBackgroundContactSheetRequest(value: unknown): BackgroundContactSheetRequest | null {
  const parsed = BackgroundContactSheetRequestSchema.safeParse(value);
  if (!parsed.success || !hasExpectedPngDimensions(parsed.data.contact_sheet)) return null;
  return parsed.data;
}
