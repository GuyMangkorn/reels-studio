import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import type {Brush} from '../src/painted/BrushCanvas';
import {makePainter, type Painter} from '../src/painted/kit/painter';
import type {YCam} from '../src/painted/kit/ycam';
import {PEOPLE} from '../src/painted/kit/people';
import {OUTFIT_IDS} from '../src/painted/kit/wardrobe';
import {OUTFIT_1600S_IDS, WARDROBE_1600S_INFO, dress1600s} from '../src/painted/kit/wardrobe-1600s';
import {PLATES} from '../src/painted/kit/plates';
import * as K from '../src/painted/kit/props-edu47';
import * as E from '../src/painted/edu47/set';
import * as EB from '../src/painted/edu47/set-b';
import {edu47Shots} from '../src/painted/shots/edu47';

// EDU-EP47 kit intake (KIT-P01, W8.4, 27 Nov 2026): the 1600s outfits are listed and worn by kit people, the prop copies (props-edu47.ts)
// paint what the delivered episode code paints, and the six sets are plates. The episode files stay unchanged (pinned scene keys stand).
const paint = (fn: (p: Painter) => unknown) => {
  const log: string[] = [];
  const brush = new Proxy({}, {get: (_t, name) => (...args: unknown[]) => { log.push(`${String(name)}${JSON.stringify(args)}`); }}) as Brush;
  fn(makePainter(brush, {t: 0.4, frame: 12}));
  return log.join('\n');
};
const cam: YCam = {x: 0.2, y: 1.2, z: 2, yaw: 0, pitch: 0, f: 1100, hy: 760, cx: 0};
const same = (label: string, k: (p: Painter) => unknown, e: (p: Painter) => unknown) => {
  const a = paint(e);
  assert.ok(a.length > 50, `${label}: the episode function paints marks`);
  assert.equal(paint(k), a, label);
};

test('EDU-EP47 intake: the 1600s outfits are described and worn by kit people (no new person)', () => {
  assert.deepEqual([...OUTFIT_1600S_IDS], ['count-1600s', 'physician-1600s', 'gown-1600s']);
  for (const id of OUTFIT_1600S_IDS) {
    assert.ok(WARDROBE_1600S_INFO[id].description.length > 40, id);
    assert.ok(!(OUTFIT_IDS as readonly string[]).includes(id), `${id} does not shadow WARDROBE`);
    assert.equal(dress1600s(PEOPLE['man-parted'], id).height, PEOPLE['man-parted'].height);
  }
});

test('EDU-EP47 intake: prop copies paint the episode marks', () => {
  for (const open of [false, true]) for (const lt of ['morning', 'dusk'] as const)
    same(`barrel ${open} ${lt}`, (p) => K.paintBarrel(p, cam, 10, [0, 0, 0], open, lt, 1), (p) => E.paintBarrel(p, cam, 10, [0, 0, 0], open, lt, 1));
  same('splash', (p) => K.paintSplash(p, cam, 20, [0, 0.01, 0], 0.7, 'morning'), (p) => E.paintSplash(p, cam, 20, [0, 0.01, 0], 0.7, 'morning'));
  const g = {s: 1.3, fill: 0.65, cloud: 0.5, grit: true, tilt: 0.2, swirl: 0.3};
  same('goblet', (p) => K.paintGoblet(p, cam, 30, [0, 0.95, 0], g), (p) => E.paintGoblet(p, cam, 30, [0, 0.95, 0], g));
  same('bundle', (p) => K.paintBundle(p, cam, 40, [0, 0.6, 0], 1.65, true, true), (p) => EB.paintBundle(p, cam, 40, [0, 0.6, 0], 1.65, true, true));
});

test('EDU-EP47 intake: the six plates point at registered EDU47 shots', () => {
  const ids = new Set(edu47Shots.map((s) => s.id));
  const mine = PLATES.filter((p) => p.id.startsWith('PL-EDU-47-'));
  assert.deepEqual(mine.map((p) => p.id.slice('PL-EDU-47-'.length)), ['APOTHECARY', 'QUAY-MORNING', 'QUAY-DUSK', 'DRYING-YARD', 'BALL', 'BOOK']);
  for (const p of mine) { assert.ok(ids.has(p.shot), p.shot); assert.equal(p.palette.length, 5); }
});

test('EDU-EP47 intake: kit modules do not import the episode', () => {
  for (const f of ['wardrobe-1600s', 'props-edu47'])
    assert.ok(!/from '\.\.\/edu47/.test(readFileSync(new URL(`../src/painted/kit/${f}.ts`, import.meta.url), 'utf8')), f);
});
