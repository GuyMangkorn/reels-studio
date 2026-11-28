import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import type {Brush} from '../src/painted/BrushCanvas';
import {makePainter, type Painter} from '../src/painted/kit/painter';
import {PEOPLE} from '../src/painted/kit/people';
import type {YCam} from '../src/painted/kit/ycam';
import {OUTFIT_IDS} from '../src/painted/kit/wardrobe';
import {OUTFIT_EDU41_IDS, WARDROBE_EDU41_INFO, dressEdu41} from '../src/painted/kit/wardrobe-edu41';
import {PLATES} from '../src/painted/kit/plates';
import * as KP from '../src/painted/kit/props-edu41';
import * as KF from '../src/painted/kit/faces-edu41';
import * as KM from '../src/painted/kit/mittens-edu41';
import * as KB from '../src/painted/kit/minibus';
import * as KC from '../src/painted/kit/slush-cup';
import * as EC from '../src/painted/edu41/cup41';
import * as EP from '../src/painted/edu41/pao41';
import * as EL from '../src/painted/edu41/looks';
import * as EB from '../src/painted/edu41/bus41';
import * as ES from '../src/painted/edu41/set';
import {edu41Shots} from '../src/painted/shots/edu41';

// EDU-EP41 kit intake (KIT-P01, W8.4, 28 Nov 2026): the kit copies paint what the delivered episode code paints, the two outfits are listed
// and worn by kit people, and the four sets are plates. The episode files stay unchanged.
const paint = (fn: (p: Painter) => unknown) => {
  const log: string[] = [];
  const brush = new Proxy({}, {get: (_t, name) => (...args: unknown[]) => { log.push(`${String(name)}${JSON.stringify(args)}`); }}) as Brush;
  fn(makePainter(brush, {t: 0.4, frame: 12}));
  return log.join('\n');
};
const same = (label: string, k: (p: Painter) => unknown, e: (p: Painter) => unknown) => {
  const a = paint(e);
  assert.ok(a.length > 50, `${label}: the episode function paints marks`);
  assert.equal(paint(k), a, label);
};
const anchors = {head: [540, 600], headTop: 360, chin: 840} as unknown as Parameters<typeof KF.tongueUp>[2];

test('EDU-EP41 intake: cup, hand, face and minibus copies paint the episode marks', () => {
  for (const o of [{}, {lips: [500, 400] as [number, number], tilt: 0.2}]) same('cup2d', (p) => KP.cup2d(p, 10, [500, 900], 2000, 0.6, o), (p) => EP.cup2d(p, 10, [500, 900], 2000, 0.6, o));
  same('crushedCup', (p) => KP.crushedCup(p, 20, [400, 800], 1800), (p) => EL.crushedCup(p, 20, [400, 800], 1800));
  for (const o of [{merged: true}, {fist: true}, {fist: true, point: true, finger: 0.07}, {}])
    same(`mitten ${JSON.stringify(o)}`, (p) => KM.mitten(p, 30, [300, 700], [1, -0.2], 900, 1, o), (p) => EL.mitten(p, 30, [300, 700], [1, -0.2], 900, 1, o));
  same('faceDecals', (p) => KF.faceDecals(p, anchors, {cheeks: true, sweat: true, seed: 40}), (p) => EL.faceDecals(p, anchors, {cheeks: true, sweat: true, seed: 40}));
  same('tongueUp', (p) => KF.tongueUp(p, 50, anchors, 1.5), (p) => EP.tongueUp(p, 50, anchors, 1.5));
  same('painStar', (p) => KF.painStar(p, 60, [100, 100], 80, 1), (p) => EP.painStar(p, 60, [100, 100], 80, 1));
  assert.deepEqual(KF.DEADPAN, EP.DEADPAN);
  const cam: YCam = {x: 0, y: 1.4, z: -8, yaw: Math.PI, pitch: 0, f: 1000, hy: 800, cx: 0};
  for (const door of [0, 1]) same(`minibus door ${door}`, (p) => KB.paintMinibus(p, cam, {front: 3.5, door}), (p) => EB.paintMinibus(p, cam, {front: 3.5, door}));
  same('sticker', (p) => KB.sticker(p, 70, [200, 200], 30), (p) => ES.sticker(p, 70, [200, 200], 30));
  const spec = (m: typeof KC) => m.cupSpec(m.CUP_BIG, [0.5, 0.86, 0], [0, 1, 0.05], [0.5, 1.3, 0.1], {back: [-0.75, -0.05, 0.66], elbow: [-0.1, -0.06, -0.1], crushed: 0.5});
  assert.deepEqual(spec(KC), spec(EC as unknown as typeof KC));
});

test('EDU-EP41 intake: the 3D slush cup meshes are the episode source', () => {
  const body = (f: string) => { const s = readFileSync(new URL(`../src/painted/${f}`, import.meta.url), 'utf8'); return s.slice(s.indexOf('const v3')); };
  assert.equal(body('kit/slush-cup3d.tsx'), body('edu41/hand41.tsx'));
});

test('EDU-EP41 intake: the outfits are described and worn by kit people (no new person)', () => {
  assert.deepEqual([...OUTFIT_EDU41_IDS], ['yai-blouse', 'driver-shirt']);
  for (const [id, who, ep] of [['yai-blouse', 'woman-elder', ES.YAI], ['driver-shirt', 'man-elder', ES.DRIVER]] as const) {
    assert.ok(WARDROBE_EDU41_INFO[id].description.length > 40, id);
    assert.ok(!(OUTFIT_IDS as readonly string[]).includes(id), `${id} does not shadow WARDROBE`);
    const d = dressEdu41(PEOPLE[who], id);
    for (const k of ['shirt', 'sleeve', 'shoes', 'shoulder', 'longSleeves'] as const) assert.equal(d.outfit[k], ep.outfit[k], `${id} ${k}`);
  }
  assert.equal(dressEdu41(PEOPLE['woman-elder'], 'yai-blouse').outfit.pants, PEOPLE['woman-elder'].head.skin);
});

test('EDU-EP41 intake: the four plates point at registered EDU41 shots', () => {
  const ids = new Set(edu41Shots.map((s) => s.id));
  const mine = PLATES.filter((p) => p.id.startsWith('PL-EDU-41-'));
  assert.deepEqual(mine.map((p) => p.id.slice('PL-EDU-41-'.length)), ['BUSSTOP', 'HOT-ROAD', 'MINIBUS-CAB', 'INSERT-HEAD']);
  for (const p of mine) { assert.ok(ids.has(p.shot), p.shot); assert.equal(p.palette.length, 5); }
});

test('EDU-EP41 intake: kit modules do not import the episode', () => {
  for (const f of ['wardrobe-edu41.ts', 'props-edu41.ts', 'faces-edu41.ts', 'mittens-edu41.ts', 'minibus.ts', 'slush-cup.ts', 'slush-cup3d.tsx'])
    assert.ok(!/from '\.\.\/edu41/.test(readFileSync(new URL(`../src/painted/kit/${f}`, import.meta.url), 'utf8')), f);
});
