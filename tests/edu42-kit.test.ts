import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync, readFileSync} from 'node:fs';
import type {Brush} from '../src/painted/BrushCanvas';
import {makePainter, type Painter} from '../src/painted/kit/painter';
import type {YCam} from '../src/painted/kit/ycam';
import {PEOPLE} from '../src/painted/kit/people';
import {OUTFIT_IDS, dress} from '../src/painted/kit/wardrobe';
import {OUTFIT_EDU42_IDS, WARDROBE_EDU42, WARDROBE_EDU42_INFO, dressEdu42} from '../src/painted/kit/wardrobe-edu42';
import {MID_ACTIONS, MID_POLE, bodyFor, placeMidHand} from '../src/painted/kit/mid-hands';
import {PLATES} from '../src/painted/kit/plates';
import * as KF from '../src/painted/kit/faces-edu42';
import * as KP from '../src/painted/kit/props-edu42';
import * as KS from '../src/painted/kit/set-edu42';
import * as KD from '../src/painted/kit/door-edu42';
import * as KU from '../src/painted/kit/situp-edu42';
import * as EF from '../src/painted/edu42/faces';
import * as EP from '../src/painted/edu42/props';
import * as ES from '../src/painted/edu42/looks';
import * as ED from '../src/painted/edu42/door';
import * as EU from '../src/painted/edu42/situp';

// EDU-EP42 kit intake (KIT-P01, W8.4, 24 Nov 2026): the kit copies (wardrobe-edu42.ts, faces-edu42.ts, props-edu42.ts, set-edu42.ts, door-edu42.ts,
// situp-edu42.ts) paint and return exactly what the delivered episode code does, so a later episode that casts `woman-tied + teal-fleece`, a
// `pucker`, a pour or the tent set gets the approved EP42 picture. The episode files stay unchanged (their pinned scene keys stand).
const recorder = () => {
  const log: string[] = [];
  const brush = new Proxy({}, {get: (_t, name) => (...args: unknown[]) => { log.push(`${String(name)}${JSON.stringify(args)}`); }}) as Brush;
  return {brush, log};
};
const paint = (fn: (p: Painter) => unknown) => {
  const r = recorder();
  const out = fn(makePainter(r.brush, {t: 0.4, frame: 12}));
  return r.log.join('\n') + (out === undefined ? '' : `\n=> ${JSON.stringify(out)}`);
};
const DEG = Math.PI / 180;
const tent: YCam = {x: 0.45, y: 0.95, z: -0.02, yaw: -90 * DEG, pitch: -30 * DEG, f: 1250, hy: 700, cx: 0};
const door: YCam = {x: 0.1, y: 0.55, z: 0.85, yaw: 0, pitch: 0, f: 1000, hy: 780, cx: 0};
const foot: YCam = {x: 0.65, y: 0.62, z: 0.25, yaw: -90 * DEG, pitch: -15 * DEG, f: 1000, hy: 700, cx: 0};
const same = (label: string, k: (p: Painter) => unknown, e: (p: Painter) => unknown) => {
  const a = paint(e);
  assert.ok(a.length > 50, `${label}: the episode function paints marks`);
  assert.equal(paint(k), a, label);
};

test('teal-fleece: Fah on woman-tied, filed beside WARDROBE', () => {
  for (const id of OUTFIT_EDU42_IDS) {
    assert.ok(WARDROBE_EDU42[id] && WARDROBE_EDU42_INFO[id].description.length > 40, id);
    assert.ok(!(OUTFIT_IDS as readonly string[]).includes(id), `${id} does not shadow WARDROBE`);
  }
  const fah = dressEdu42(PEOPLE['woman-tied'], 'teal-fleece');
  assert.deepEqual(JSON.parse(JSON.stringify(fah.outfit)), JSON.parse(JSON.stringify(ES.FAH.outfit)));
  assert.equal(fah.head, PEOPLE['woman-tied'].head);
  assert.equal(dress(PEOPLE['woman-tied'], 'hoodie').head, fah.head);
});

test('faces: puff cheeks, breath hold, pucker, tufts and nose wrinkle', () => {
  const head: [number, number] = [540, 700];
  same('puff', (p) => KF.paintPuffCheeks(p, 11, '#b07a52', head, 780, 200, 0.8), (p) => EF.paintPuffCheeks(p, 11, '#b07a52', head, 780, 200, 0.8));
  same('hold', (p) => KF.paintBreathHold(p, 12, '#b07a52', head, 780, 200, 1, 0.6), (p) => EF.paintBreathHold(p, 12, '#b07a52', head, 780, 200, 1, 0.6));
  same('pucker', (p) => KF.paintPuckerProfile(p, 13, '#b07a52', head, 200, 1, 1), (p) => EF.paintPuckerProfile(p, 13, '#b07a52', head, 200, 1, 1));
  same('tufts', (p) => KF.paintTuftsHair(p, 14, '#1c1410', head, 600, 200), (p) => EF.paintTuftsHair(p, 14, '#1c1410', head, 600, 200));
  same('wrinkle', (p) => KF.paintNoseWrinkle(p, 15, '#b07a52', head, 200, 1, 0, true), (p) => EF.paintNoseWrinkle(p, 15, '#b07a52', head, 200, 1, 0, true));
});

test('props: enamel mug, thermos, pour, blue cup, toothbrush, towel, sparkle', () => {
  const b: [number, number, number] = [0.1, 0.1, 0.1];
  same('mug', (p) => KP.paintMug(p, foot, 21, b, [0, 1, 0], 0.6, true), (p) => EP.paintMug(p, foot, 21, b, [0, 1, 0], 0.6, true));
  same('thermos', (p) => KP.paintThermosHeld(p, foot, 22, b, [0, 1, 0.2], true), (p) => EP.paintThermosHeld(p, foot, 22, b, [0, 1, 0.2], true));
  same('pour', (p) => KP.paintPour(p, 23, [300, 400], [320, 600], 14, [0, 1], 5), (p) => EP.paintPour(p, 23, [300, 400], [320, 600], 14, [0, 1], 5));
  same('cup', (p) => KP.paintCupPx(p, 24, [500, 800], 300), (p) => EP.paintCupPx(p, 24, [500, 800], 300));
  same('brush', (p) => KP.paintToothbrushPx(p, 25, [500, 800], 300), (p) => EP.paintToothbrushPx(p, 25, [500, 800], 300));
  same('towel', (p) => KP.paintTowelPx(p, 26, [500, 700], [540, 640], 300), (p) => EP.paintTowelPx(p, 26, [500, 700], [540, 640], 300));
  same('sparkle', (p) => KP.paintSparkle(p, 27, [500, 700], 60, 5, 9), (p) => EP.paintSparkle(p, 27, [500, 700], 60, 5, 9));
  assert.deepEqual(KP.MUG, EP.MUG);
});

test('set: tent, bags, thermos, smoke, wisp, lips, mouth insert, two-shot and the four look frames', () => {
  same('inside', (p) => KS.paintTentInside(p, tent), (p) => ES.paintTentInside(p, tent));
  same('outside', (p) => KS.paintTentOutside(p, tent), (p) => ES.paintTentOutside(p, tent));
  same('bag', (p) => KS.paintBag(p, tent, 31, -0.7, 0.7, 0.4, 0.5, 0.3, KS.C.ohmBag, KS.C.ohmBagShade, 0.1), (p) => ES.paintBag(p, tent, 31, -0.7, 0.7, 0.4, 0.5, 0.3, ES.C.ohmBag, ES.C.ohmBagShade, 0.1));
  same('thermos', (p) => KS.paintThermos(p, tent, 32, [0.3, 0, 0.2]), (p) => ES.paintThermos(p, tent, 32, [0.3, 0, 0.2]));
  same('smoke', (p) => KS.paintSmoke(p, 33, [300, 500], [700, 560], 30, 160, 80, 0.5, 0.9), (p) => ES.paintSmoke(p, 33, [300, 500], [700, 560], 30, 160, 80, 0.5, 0.9));
  same('wisp', (p) => KS.paintWisp(p, 34, [300, 500], [700, 560], 20, 90, 60, 0.5, 0.9), (p) => ES.paintWisp(p, 34, [300, 500], [700, 560], 20, 90, 60, 0.5, 0.9));
  same('lips', (p) => KS.paintLips(p, 0.5, 0.4), (p) => ES.paintLips(p, 0.5, 0.4));
  for (const o of [{}, {f: 20, beat: 1, party: 0.5, puffs: [[600, 800, 40, 0.8]] as [number, number, number, number][]}, {maid: false, egg: [0, 0.8] as [number, number]}])
    same(`mouth ${JSON.stringify(o)}`, (p) => KS.paintMouthInsert(p, o), (p) => ES.paintMouthInsert(p, o));
  const two = {t: 0.4, ohm: {face: 'whisper' as const, pucker: 1, dz: -0.14}, fah: {face: 'asleep' as const, hold: 0.8, tear: 0.5}, wisp: {k: 1, reach: 0.6, style: 'cloud' as const, from: 'pucker' as const}};
  same('two-shot', (p) => KS.paintTwoShot(p, KS.LF_TENT_CAM, two), (p) => ES.paintTwoShot(p, ES.LF_TENT_CAM, two));
  assert.deepEqual(Object.keys(KS.LOOK_DEFS), Object.keys(ES.LOOK_DEFS));
  for (const [id, def] of Object.entries(ES.LOOK_DEFS)) same(`look ${id}`, (p) => KS.LOOK_DEFS[id]().paint(p), (p) => def().paint(p));
  assert.deepEqual(KS.OHM, ES.OHM);
  assert.deepEqual(JSON.parse(JSON.stringify(KS.FAH)), JSON.parse(JSON.stringify(ES.FAH)));
});

test('door set and the sit-up in the bag', () => {
  for (const s of [{}, {zip: 0.6, open: 0.3, f: 8, fahBag: 'flat' as const}, {zip: 1, open: 1, fahBag: 'empty' as const}])
    same(`door ${JSON.stringify(s)}`, (p) => KD.paintDoorSet(p, door, s), (p) => ED.paintDoorSet(p, door, s));
  same('door bags', (p) => KD.paintDoorBags(p, door, 41), (p) => ED.paintDoorBags(p, door, 41));
  same('reach hand', (p) => KD.paintReachHand(p, door, 42, 0.5), (p) => ED.paintReachHand(p, door, 42, 0.5));
  same('door light', (p) => KD.paintDoorLight(p, door, 43, 0.5), (p) => ED.paintDoorLight(p, door, 43, 0.5));
  same('foot set', (p) => KU.paintFootSet(p, foot, 44), (p) => EU.paintFootSet(p, foot, 44));
  for (const o of [{face: 'smug' as const, t: 2.4, seed: 5201, cheeks: 1}, {face: 'neutral' as const, t: 1, seed: 5202, glance: 1}])
    same(`sit-up ${JSON.stringify(o)}`, (p) => { const r = KU.paintSitUp(p, foot, o); return r && {head: r.head, headTop: r.headTop, chin: r.chin, headPx: r.headPx}; },
      (p) => { const r = EU.paintSitUp(p, foot, o); return r && {head: r.head, headTop: r.headTop, chin: r.chin, headPx: r.headPx}; });
  same('tufts', (p) => KU.paintTufts(p, 45, [540, 700], 600, 200), (p) => EU.paintTufts(p, 45, [540, 700], 600, 200));
  same('gum cheeks', (p) => KU.paintGumCheeks(p, 46, [540, 700], 780, 200, 0.7), (p) => EU.paintGumCheeks(p, 46, [540, 700], 780, 200, 0.7));
  assert.equal(KU.SIT_HEAD_TOP, EU.SIT_HEAD_TOP);
});

test('fan-nose MID action (35th) and the MidHand pole and scale fields', () => {
  assert.equal(Object.keys(MID_ACTIONS).length, 35);
  const a = MID_ACTIONS['fan-nose'];
  assert.ok(a.l && !('r' in a && a.r) && a.l.pole, 'a LEFT flat palm with its own elbow pole');
  const def = ES.FAH, body = bodyFor(tent, def, [0, 0, 0], 'front');
  const plain = placeMidHand(body, 'left', {...a.l!, pole: undefined}, 0);
  const poled = placeMidHand(body, 'left', a.l!, 0);
  const small = placeMidHand(body, 'left', {...a.l!, scale: 0.8}, 0);
  assert.notDeepEqual(poled.E, plain.E, 'the pole moves the elbow');
  assert.deepEqual(placeMidHand(body, 'left', {...a.l!, pole: MID_POLE}, 0).E, plain.E, 'MID_POLE is the default');
  assert.deepEqual(small.hand.wrist, poled.hand.wrist, 'scale keeps the wrist');
  assert.notDeepEqual(small.hand, poled.hand, 'scale changes the hand size');
});

test('plates: the five EP42 set stills resolve to registered shots; the kit imports no episode', () => {
  const ids = PLATES.filter((p) => p.id.startsWith('PL-EDU-42-'));
  assert.equal(ids.length, 5);
  for (const p of ids) {
    assert.equal(p.palette.length, 5, p.id);
    assert.match(p.shot, /^EDU42-B0\d-SH0\d$/);
  }
  const registry = readFileSync('src/painted/registry.ts', 'utf8');
  assert.ok(registry.includes('edu42Shots'));
  for (const f of readdirSync('src/painted/kit').filter((n) => /edu42/.test(n))) {
    const src = readFileSync(`src/painted/kit/${f}`, 'utf8');
    assert.ok(!/from '\.\.\/(?:edu\d|shots|worldfog|zcpaint)/.test(src.replace(/'\.\.\/BrushCanvas'/g, '')), `${f} imports no episode module`);
  }
});
