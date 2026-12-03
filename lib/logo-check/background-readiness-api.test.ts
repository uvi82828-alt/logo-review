import test from 'node:test';
import assert from 'node:assert/strict';
import { BACKGROUND_CONTACT_SHEET_DIMENSIONS } from './background-readiness-ai';
import {
  hasExpectedPngDimensions,
  MAX_BACKGROUND_CONTACT_SHEET_LENGTH,
  parseBackgroundContactSheetRequest,
} from './background-readiness-api';

function pngHeader(width: number = BACKGROUND_CONTACT_SHEET_DIMENSIONS.width, height: number = BACKGROUND_CONTACT_SHEET_DIMENSIONS.height): string {
  const bytes = Buffer.alloc(24);
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]).copy(bytes, 0);
  bytes.writeUInt32BE(width, 16);
  bytes.writeUInt32BE(height, 20);
  return `data:image/png;base64,${bytes.toString('base64')}`;
}

test('API accepts only a correctly shaped contact-sheet request with canonical PNG dimensions', () => {
  const contactSheet = pngHeader();
  assert.equal(hasExpectedPngDimensions(contactSheet), true);
  assert.deepEqual(parseBackgroundContactSheetRequest({ contact_sheet: contactSheet }), { contact_sheet: contactSheet });
});

test('API rejects non-PNG headers, incorrect dimensions, and truncated image data', () => {
  assert.equal(hasExpectedPngDimensions(pngHeader(1008, 901)), false);
  assert.equal(parseBackgroundContactSheetRequest({ contact_sheet: pngHeader(1008, 901) }), null);
  assert.equal(parseBackgroundContactSheetRequest({ contact_sheet: 'data:image/png;base64,AAAA' }), null);
  assert.equal(hasExpectedPngDimensions(`data:image/png;base64,${Buffer.alloc(24).toString('base64')}`), false);
});

test('API rejects extra fields so local pixel data never needs to be sent to the server', () => {
  const result = parseBackgroundContactSheetRequest({
    contact_sheet: pngHeader(),
    local_statuses: [],
  });
  assert.equal(result, null);
});

test('API rejects malformed and oversized contact sheets before the model call', () => {
  assert.equal(parseBackgroundContactSheetRequest({ contact_sheet: 'not a data url' }), null);
  const oversized = `data:image/png;base64,${'A'.repeat(MAX_BACKGROUND_CONTACT_SHEET_LENGTH)}`;
  assert.equal(parseBackgroundContactSheetRequest({ contact_sheet: oversized }), null);
});
