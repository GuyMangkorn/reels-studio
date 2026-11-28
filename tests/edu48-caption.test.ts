import assert from 'node:assert/strict';
import test from 'node:test';
import {cardRect, type InkLine} from '../src/painted/edu48/caption-geom';

const line = (o: Partial<InkLine> = {}): InkLine => ({advance: 400, left: 200, right: 200, ascent: 60, descent: 20, fontAscent: 80, fontDescent: 30, ...o});
const base = {fontSize: 70, lineHeight: 1.6, bottom: 1344, centerX: 540, glyphWidth: 648, pad: 18};

test('EDU48 caption box is the ink plus padding, centred on the glyphs', () => {
  const r = cardRect([line()], base);
  // line box 112 px, half-leading 1 px, baseline = 1344 - 112 + 1 + 80
  assert.equal(r.sx, 1);
  assert.deepEqual([r.left, r.width, r.top, r.height], [540 - 218, 436, 1313 - 60 - 18, 80 + 36]);
});

test('EDU48 caption box follows lower vowels and a second line', () => {
  const low = cardRect([line({descent: 35})], base);
  assert.equal(low.height, 95 + 36);
  const two = cardRect([line({left: 150, right: 150, advance: 300}), line()], base);
  assert.equal(two.width, 436);
  assert.equal(two.height, 112 + 80 + 36);
});

test('EDU48 caption box shrinks with a card wider than the safe box, never a full-width band', () => {
  const r = cardRect([line({advance: 810, left: 405, right: 405})], base);
  assert.equal(r.sx, 0.8);
  assert.ok(Math.abs(r.width - (648 + 36)) < 1e-9 && r.width < 1080);
  assert.ok(Math.abs(r.height - (80 * 0.8 + 36)) < 1e-9);
  assert.ok(Math.abs(r.top + r.height - 18 - (1344 - (1344 - 1333) * 0.8)) < 1e-9);
});
