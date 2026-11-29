import {test} from 'node:test';
import assert from 'node:assert/strict';
import {PEOPLE} from '../src/painted/kit/people';
import {PLATES} from '../src/painted/kit/plates';
import {dress} from '../src/painted/kit/wardrobe';
import type {Painter} from '../src/painted/kit/painter';
import * as LAPK from '../src/painted/kit/seated-lap-edu51';
import * as FET from '../src/painted/kit/sofa-fetal-edu51';
import * as PR from '../src/painted/kit/props-edu51';
import * as J from '../src/painted/edu51/jay';
import * as S from '../src/painted/edu51/sofa51';
import {contact} from '../src/painted/edu51/set';
import {paintLap3D} from '../src/painted/edu51/lap3d';
import {camOf} from '../src/painted/edu51/shot51';
import {edu51Shots} from '../src/painted/shots/edu51';

// EDU-EP51 kit intake (KIT-P01, W8.4, 29 Nov 2026): no new person, outfit or animal. The seated lap legs, the curl, the props and the
// SEAT_ARMS presets are copies of the delivered episode code; each must make the same brush calls as the episode's own functions.

/** A painter that records every call and property write. */
const record = (run: (p: Painter) => void): string => {
  const log: string[] = [];
  const make = (path: string): any => new Proxy(function () {}, {
    get: (_t, k) => (typeof k === 'symbol' || k === 'then' ? undefined : k === 'alpha' ? 1 : k === 'frame' || k === 't' ? 0 : make(`${path}.${k}`)),
    set: (_t, k, v) => { log.push(`${path}.${String(k)}=${JSON.stringify(v)}`); return true; },
    apply: (_t, _this, args) => { log.push(`${path}(${JSON.stringify(args)})`); return make(`${path}()`); },
  });
  run(make('p') as Painter);
  return log.join('\n');
};
const same = (a: (p: Painter) => void, b: (p: Painter) => void, label: string) => {
  const x = record(a);
  assert.ok(x.length > 200, `${label}: nothing painted`);
  assert.equal(record(b), x, label);
};

const base = dress(PEOPLE['man-spiky'], 'home-lounge');
const jay = {...base, outfit: {...base.outfit, pants: LAPK.SOFA_PANTS_ESPRESSO}};
const cam = camOf({pivot: [0.2, 0.7, -0.2], r: 2.4, yaw: -8, eye: 1.1, f: 2100, pitch: -6});
const HIP: [number, number, number] = [0.30, 0.45, -0.35];

test('EDU-EP51 intake: the lead is man-spiky in home-lounge with espresso trousers; arm presets unchanged', () => {
  assert.deepEqual(jay, J.JAY);
  assert.equal(LAPK.LAP_REF_HEIGHT, J.JAY.height);
  assert.deepEqual(LAPK.SEAT_ARMS, J.SEAT_ARMS);
});

test('EDU-EP51 intake: flat and 3D lap legs make the episode brush calls', () => {
  for (const o of [{}, {kneesIn: 1, lift: 0.04}, {kneeUp: 0.05, feetIn: 1, keepLen: true, swing: 0}]) {
    same((p) => void J.paintLap(p, cam, J.JAY, HIP, o), (p) => void LAPK.paintLap(p, cam, jay, HIP, {...o, solid: true}), 'solid legs');
    same((p) => { paintLap3D(p, cam, J.JAY, HIP, o); J.LAP_PX.on = false; }, (p) => void LAPK.paintLap3D(p, cam, jay, HIP, o), '3D legs');
  }
  for (const [i, def] of J.VIEWERS.entries()) {
    const o = i === 2 ? {skirt: 0.7} : {};
    same((p) => void J.paintLap(p, cam, def, HIP, o), (p) => void LAPK.paintLap(p, cam, def, HIP, o), `viewer ${i}`);
  }
});

test('EDU-EP51 intake: the seated figure matches paintSeated, with both leg painters', () => {
  const arms = J.SEAT_ARMS.phoneBowl;
  for (const legs3d of [true, false]) {
    same((p) => void J.paintSeated(p, cam, {hip: HIP, feetZ: 0, face: 'neutral', arms, lap: {}, legs3d}),
      (p) => void LAPK.paintSeatedLap(p, cam, {def: jay, hip: HIP, face: 'neutral', arms, legs3d, solid: true}), `legs3d ${legs3d}`);
  }
});

test('EDU-EP51 intake: sofa-fetal matches', () => {
  for (const o of [{}, {rise: 0.01, shake: 3, squash: 0.94}]) same((p) => void J.paintSofaFetal(p, cam, o), (p) => void FET.paintSofaFetal(p, cam, jay, o), 'fetal');
});

test('EDU-EP51 intake: bowl, steam, phone and spill props match', () => {
  const a = {lHand: [600, 1100], head: [540, 700], chin: 780, headTop: 560} as never;
  const draw = (M: {paintBowlR: typeof S.paintBowlR; paintSteam: typeof S.paintSteam; paintFloorBowl: typeof S.paintFloorBowl; paintSlurp: typeof S.paintSlurp; paintSpillFlight: typeof S.paintSpillFlight;
    paintSplosh: typeof S.paintSplosh; paintChopstick: typeof S.paintChopstick; paintPhoneHeld: typeof J.paintPhoneHeld; paintPhoneDown: typeof J.paintPhoneDown; contact: typeof contact}) => (p: Painter) => {
    M.paintBowlR(p, 500, 1000, 90, 30, 70, 1, {full: true, rot: 0.2});
    M.paintSteam(p, 500, 1000, 600, {t: 1.3, shiver: 1, frame: 4});
    M.paintFloorBowl(p, cam, [-0.14, 0, 0.2], {rot: 0.1});
    M.paintSlurp(p, a, 600);
    M.paintSpillFlight(p, [400, 900], [600, 1200], 0.5, 600);
    M.paintSplosh(p, [600, 1200], 0.4, 600);
    M.paintChopstick(p, 500, 500, 1, 600, 3);
    M.paintPhoneHeld(p, [300, 1100], 600, 0.3);
    M.paintPhoneDown(p, cam, [-0.36, 0.46, -0.1]);
    M.contact(p, cam, 9, [0, 0.004, 0], 0.1);
  };
  same(draw({...S, paintPhoneHeld: J.paintPhoneHeld, paintPhoneDown: J.paintPhoneDown, contact}), draw(PR), 'props');
});

test('EDU-EP51 intake: the sets are plates of registered shots', () => {
  const mine = PLATES.filter((p) => p.id.startsWith('PL-EDU-51-'));
  assert.equal(mine.length, 3);
  for (const p of mine) assert.ok(edu51Shots.some((s) => s.id === p.shot), p.id);
});
