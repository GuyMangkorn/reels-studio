import {test} from 'node:test';
import assert from 'node:assert/strict';
import {surface, texSpan, texWallWithHole, type SurfaceKind} from '../src/kit/cards/sets/surfaces';
import {PIXEL_FONT_CHARS, pixelText, pixelTextWidth} from '../src/kit/cards/sets/screen-text';
import {cardAnchors, cardToMetres} from '../src/kit/cards/kit/card';
import {castCard} from '../src/kit/cards/kit/cast';

// Shared additions for MGF-EP04 (Boss, 19 Nov 2026): surface textures (UT12), pixel screen text (DEP04), reach pose (DEP08).
const KINDS: SurfaceKind[] = ['plaster', 'paint', 'wood-floor', 'linoleum', 'carpet', 'clapboard', 'brick', 'asphalt', 'concrete', 'grass', 'shingle', 'door-panel', 'tile', 'lawn-snow', 'laminate'];
const size = (url: string) => { const m = decodeURIComponent(url).match(/width="(\d+)" height="(\d+)"/)!; return [+m[1], +m[2]]; };

test('surface textures: every kind draws, memoised, seeded, capped at 2048 px, aspect of the face', () => {
  for (const k of KINDS) {
    const a = surface(k, [4, 2.5], {color: '#a89a80', seed: 3});
    assert.ok(a.startsWith('data:image/svg+xml'), k);
    assert.equal(surface(k, [4, 2.5], {color: '#a89a80', seed: 3}), a, `${k} memoised`);
    assert.notEqual(surface(k, [4, 2.5], {color: '#a89a80', seed: 4}), a, `${k} seed changes it`);
    const [w, h] = size(a);
    assert.ok(Math.abs(w / h - 4 / 2.5) < 0.02, `${k} aspect`);
  }
  const [w, h] = size(surface('asphalt', [80, 7], {color: '#333333'}));
  assert.ok(Math.max(w, h) <= 2048 && w > h);
});

test('texSpan draws the widest face and texWallWithHole drops empty pieces', () => {
  const wall = texSpan('w', [0, 4], [0, 2.5], [0, 0.1], 'plaster', {color: '#ccbbaa'});
  assert.deepEqual(wall.size, [4, 2.5, 0.1]);
  assert.ok(Math.abs(size(wall.tex!)[0] / size(wall.tex!)[1] - 1.6) < 0.02);
  const floor = texSpan('f', [0, 3], [-0.1, 0], [0, 2], 'wood-floor', {color: '#aa8866'});
  assert.ok(Math.abs(size(floor.tex!)[0] / size(floor.tex!)[1] - 1.5) < 0.02);
  const door = texWallWithHole('d', 'x', [-2, 2], 2.5, 0, 0.1, [-0.5, 0.5], [0, 2.1], 'plaster', {color: '#ccbbaa'});
  assert.deepEqual(door.map((s) => s.name), ['d-a', 'd-b', 'd-d']);
});

test('pixel font: full printable set used by the episode, widths, unknown glyphs draw blank', () => {
  for (const ch of 'this is a test Christ Lutheran Church Dennis President Properties A:\\ 1 object') assert.ok(PIXEL_FONT_CHARS.includes(ch), ch);
  assert.equal(pixelTextWidth('ab', 2), (2 * 6 - 1) * 2);
  assert.equal(pixelText(' ', 0, 0, 1, '#000'), '');
  assert.equal(pixelText('é', 0, 0, 1, '#000'), '');
  const path = pixelText('I', 0, 0, 1, '#000');
  assert.equal((path.match(/h1\.00/g) ?? []).length, 11, 'I = 11 lit pixels');
});

test('reach pose (DEP08): the back view puts the mitten screen-left at about shoulder height', () => {
  const back = cardAnchors(castCard('daughter-2000s, reach, neutral, back')), front = cardAnchors(castCard('daughter-2000s, reach, neutral, front'));
  const [bx, by] = cardToMetres(back.hands[0] as [number, number]), [fx] = cardToMetres(front.hands[1] as [number, number]);
  assert.ok(bx < -0.33 && bx > -0.42, `back hand x ${bx}`);
  assert.ok(by > 0.9 && by < 1.05, `back hand y ${by}`);
  assert.ok(fx > 0.33, `front hand x ${fx}`);
});
