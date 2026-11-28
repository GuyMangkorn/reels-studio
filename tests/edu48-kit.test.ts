import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import type {Brush} from '../src/painted/BrushCanvas';
import {makePainter, type Painter} from '../src/painted/kit/painter';
import type {YCam} from '../src/painted/kit/ycam';
import {PEOPLE} from '../src/painted/kit/people';
import {OUTFIT_IDS} from '../src/painted/kit/wardrobe';
import {OUTFIT_EDU48_IDS, WARDROBE_EDU48_INFO, dressEdu48} from '../src/painted/kit/wardrobe-edu48';
import {PLATES} from '../src/painted/kit/plates';
import * as K from '../src/painted/kit/props-edu48';
import * as EI from '../src/painted/edu48/inserts';
import * as ES from '../src/painted/edu48/set';
import * as EB from '../src/painted/edu48/bay48';
import * as EC from '../src/painted/edu48/cast48';
import {edu48Shots} from '../src/painted/shots/edu48';

// EDU-EP48 kit intake (KIT-P01, W8.4, 28 Nov 2026): the two outfits dress kit people as the episode did, the prop copies (props-edu48.ts)
// paint what the delivered episode code paints, and the six sets are plates. The episode files stay unchanged (pinned scene keys stand).
const paint = (fn: (p: Painter) => unknown) => {
  const log: string[] = [];
  const brush = new Proxy({}, {get: (_t, name) => (...args: unknown[]) => { log.push(`${String(name)}${JSON.stringify(args)}`); }}) as Brush;
  fn(makePainter(brush, {t: 0.4, frame: 12}));
  return log.join('\n');
};
const cam: YCam = {x: 0.2, y: 1.2, z: 2.4, yaw: 0, pitch: 0, f: 1100, hy: 760, cx: 0};
const macro: YCam = {x: 0.095, y: 0.016, z: 0.15, yaw: 0, pitch: 0, f: 3000, hy: 760, cx: 0};
const same = (label: string, k: (p: Painter) => unknown, e: (p: Painter) => unknown) => {
  const a = paint(e);
  assert.ok(a.length > 50, `${label}: the episode function paints marks`);
  assert.equal(paint(k), a, label);
};

test('EDU-EP48 intake: the outfits are described and dress kit people as the episode did (no new person)', () => {
  assert.deepEqual([...OUTFIT_EDU48_IDS], ['student-th-shorts', 'teacher-th']);
  for (const id of OUTFIT_EDU48_IDS) {
    assert.ok(WARDROBE_EDU48_INFO[id].description.length > 40, id);
    assert.ok(!(OUTFIT_IDS as readonly string[]).includes(id), `${id} does not shadow WARDROBE`);
  }
  assert.deepEqual(dressEdu48(EC.BOY_M2, 'student-th-shorts'), EC.BEAM);
  assert.deepEqual({...dressEdu48(PEOPLE['woman-tied'], 'teacher-th'), height: EC.PROCTOR.height}, EC.PROCTOR);
});

test('EDU-EP48 intake: pen, cap and bag copies paint the episode marks', () => {
  for (const chewed of [false, true]) same(`cone cap ${chewed}`, (p) => K.coneCap(p, 10, [300, 400], -0.6, 200, 60, {chewed, ends: 0.34, clipSide: -1}), (p) => EI.coneCap(p, 10, [300, 400], -0.6, 200, 60, {chewed, ends: 0.34, clipSide: -1}));
  same('macro pen', (p) => K.paintMacroPen(p, macro), (p) => EI.paintMacroPen(p, macro));
  same('small pen', (p) => K.paintPenSmall(p, cam, [0, 0.72, 0.1], [0.1, 0.84, 0.15], 0.00355), (p) => EI.paintPenSmall(p, cam, [0, 0.72, 0.1], [0.1, 0.84, 0.15], 0.00355));
  for (const dir of [1, -1] as const) {
    const k = K.capInTeeth(800, {t: 0.3, dir}), e = EC.capInTeeth(800, {t: 0.3, dir});
    assert.equal(k.bite.dy, e.bite.dy);
    assert.equal(k.bite.side, e.bite.side);
    same(`cap in teeth ${dir}`, (p) => k.bite.draw({p, tip: [500, 600], mouth: [480, 600]}), (p) => e.bite.draw({p, tip: [500, 600], mouth: [480, 600]}));
    assert.deepEqual(k.end, e.end);
  }
  for (const cap of [true, false]) same(`zip bag ${cap}`, (p) => K.paintBag(p, cam, [0.1, 1.1, 0.2], {cap}), (p) => EB.paintBag(p, cam, [0.1, 1.1, 0.2], {cap}));
});

test('EDU-EP48 intake: furniture copies paint the episode marks', () => {
  for (const chair of [true, 'only', false] as const) same(`desk ${chair}`, (p) => K.paintDesk(p, cam, 100, 0, 0.4, {chair}), (p) => ES.paintDesk(p, cam, 100, 0, 0.4, {chair}));
  same('clock', (p) => K.paintClock(p, cam, [0, 2, -1], 9.5), (p) => ES.paintClock(p, cam, [0, 2, -1], 9.5));
  same('proctor desk', (p) => K.paintProctorDesk(p, cam), (p) => ES.paintProctorDesk(p, cam));
  same('kettle', (p) => K.paintKettle(p, cam, [0.3, 1.0, 0.4]), (p) => ES.paintKettle(p, cam, [0.3, 1.0, 0.4]));
  const feet = {xs: [-0.1, 0.1] as [number, number], y: 0.16, z: 0.4};
  for (const part of ['back', 'front'] as const) same(`wheelchair ${part}`, (p) => K.paintWheelchair(p, cam, 200, [0, 0, 0], part, 0.5, feet), (p) => ES.paintWheelchair(p, cam, 200, [0, 0, 0], part, 0.5, feet));
  assert.deepEqual(K.wheelchairHandles([0, 0, 0]), ES.wheelchairHandles([0, 0, 0]));
});

test('EDU-EP48 intake: the coffee stirrer is the shot painter, line for line', () => {
  // The stirrer is private to its shot file, so the source is compared; the copy only renames the two local helpers.
  const body = (src: string) => src.slice(src.indexOf('const paintStirrer')).split('\n};')[0];
  const shot = body(readFileSync(new URL('../src/painted/edu48/shots/B04-SH02.ts', import.meta.url), 'utf8'));
  const kit = body(readFileSync(new URL('../src/painted/kit/props-edu48.ts', import.meta.url), 'utf8'));
  assert.equal(kit, shot.replace('const P = proj(c), ', 'const P = (q: V3): Pt => W(c, q), ').replaceAll('flat(p, ', 'tFill(p, '));
  assert.ok(paint((p) => K.paintStirrer(p, macro)).length > 50);
});

test('EDU-EP48 intake: the six plates point at registered EDU48 shots', () => {
  const ids = new Set(edu48Shots.map((s) => s.id));
  const mine = PLATES.filter((p) => p.id.startsWith('PL-EDU-48-'));
  assert.deepEqual(mine.map((p) => p.id.slice('PL-EDU-48-'.length)), ['EXAM-HALL', 'HALL-BACK', 'CORRIDOR', 'BAY', 'MACRO-DESK', 'THROAT']);
  for (const p of mine) { assert.ok(ids.has(p.shot), p.shot); assert.equal(p.palette.length, 5); }
});

test('EDU-EP48 intake: kit modules do not import the episode', () => {
  for (const f of ['wardrobe-edu48', 'props-edu48'])
    assert.ok(!/from '\.\.\/edu48/.test(readFileSync(new URL(`../src/painted/kit/${f}.ts`, import.meta.url), 'utf8')), f);
});

test('boy-m2 and girl-m2 are PEOPLE copies of the episode defs (seed excepted: the next free library seeds)', () => {
  for (const [id, def, seed] of [['boy-m2', EC.BOY_M2, 880], ['girl-m2', EC.GIRL_M2, 890]] as const) {
    assert.deepEqual(PEOPLE[id], {...def, seed});
  }
});
