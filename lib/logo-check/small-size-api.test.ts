import test from 'node:test';
import assert from 'node:assert/strict';
import { SMALL_SIZE_CONTACT_SHEET_DIMENSIONS } from './small-size-contact-sheet';
import {
  hasExpectedSmallSizePng,
  MAX_SMALL_SIZE_CONTACT_SHEET_LENGTH,
  parseSmallSizeContactSheetRequest,
} from './small-size-api';

function pngChunk(type: string, data: Buffer): Buffer {
  const chunk = Buffer.alloc(12 + data.length);
  chunk.writeUInt32BE(data.length, 0);
  chunk.write(type, 4, 4, 'ascii');
  data.copy(chunk, 8);
  // CRC bytes are present. The validator checks PNG framing, not image decoding/CRC.
  return chunk;
}

function contactSheetPng(
  width = SMALL_SIZE_CONTACT_SHEET_DIMENSIONS.width,
  height = SMALL_SIZE_CONTACT_SHEET_DIMENSIONS.height,
): string {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const png = Buffer.concat([
    signature,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', Buffer.from([1])),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
  return `data:image/png;base64,${png.toString('base64')}`;
}

test('accepts a PNG contact sheet with the shared canonical dimensions and only contact_sheet input', () => {
  const contactSheet = contactSheetPng();
  assert.deepEqual(SMALL_SIZE_CONTACT_SHEET_DIMENSIONS, { width: 588, height: 1012 });
  assert.equal(hasExpectedSmallSizePng(contactSheet), true);
  assert.deepEqual(parseSmallSizeContactSheetRequest({ contact_sheet: contactSheet }), { contact_sheet: contactSheet });
});

test('rejects invalid image bytes and images with non-canonical dimensions', () => {
  assert.equal(parseSmallSizeContactSheetRequest({ contact_sheet: contactSheetPng(588, 1011) }), null);
  assert.equal(parseSmallSizeContactSheetRequest({ contact_sheet: 'data:image/png;base64,AAAA' }), null);
  assert.equal(parseSmallSizeContactSheetRequest({ contact_sheet: 'data:image/png;base64,***' }), null);
  assert.equal(hasExpectedSmallSizePng(`data:image/png;base64,${Buffer.alloc(64).toString('base64')}`), false);
});

test('rejects truncated PNG chunks, absent image data, and missing IEND', () => {
  const validPng = contactSheetPng();
  const bytes = Buffer.from(validPng.slice('data:image/png;base64,'.length), 'base64');
  assert.equal(hasExpectedSmallSizePng(`data:image/png;base64,${bytes.subarray(0, 40).toString('base64')}`), false);
  const noImageData = Buffer.concat([bytes.subarray(0, 33), pngChunk('IEND', Buffer.alloc(0))]);
  assert.equal(hasExpectedSmallSizePng(`data:image/png;base64,${noImageData.toString('base64')}`), false);
  assert.equal(hasExpectedSmallSizePng(`data:image/png;base64,${bytes.subarray(0, -12).toString('base64')}`), false);
});

test('rejects extra user metadata and malformed/oversized request bodies', () => {
  const contact_sheet = contactSheetPng();
  assert.equal(parseSmallSizeContactSheetRequest({ contact_sheet, original_logo: 'data:image/png;base64,...' }), null);
  assert.equal(parseSmallSizeContactSheetRequest({ contact_sheet: 'not a data URL' }), null);
  const oversized = `data:image/png;base64,${'A'.repeat(MAX_SMALL_SIZE_CONTACT_SHEET_LENGTH)}`;
  assert.equal(parseSmallSizeContactSheetRequest({ contact_sheet: oversized }), null);
  assert.equal(parseSmallSizeContactSheetRequest(null), null);
});
