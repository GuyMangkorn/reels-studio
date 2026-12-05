import type {ExpressionId} from '../../kit/expressions';
import {armBones} from '../../kit/cast';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {shoulderWorld} from '../../kit/interact-3d';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {figLog, filler, lens, MILD, xq} from '../cast62';
import {armTo, paintClimber, type Gait} from '../climb62';
import {IMAGINED_MASK, paintMask62} from '../grade62';
import {floorShadow, legsAt, paintCarton} from '../pose62';
import {MALL_PAL, paintMall} from '../set-mall';
import {camLine, easeIO, easeOut, mix, mixV, seg, type Pic62} from '../shots62';

// EDU-EP62-SHORT B04-SH07 (Boss W5.2 batch C, 5 Dec 2026; EDU-EP62-BOARD-R4): "เหมือนยกกล่องที่นึกว่าหนัก… แต่กล่องเปล่า", [1324, 1404), 80 f.
// Imagined grade on the landing by the phone-case shop (VD62-13, D6): `paintMask62(IMAGINED_MASK)` after the set and the shop, before Mild and
// the box, so both stay in full colour past the oval (the box at the top of its flight). CAM-BOX (-0.60, 1.05, 1.00) -> (-0.60, 1.10, 1.00),
// yaw -90, pitch 0 -> 4, f 850, hy 900, ease in-out local 45-70. MILD-BOX feet (-2.60, 0, 1.00 +- 0.15) facing +x (the lens; her RIGHT is +z,
// screen left). Squat on 3D legs (`legsAt`, thigh = shin kept): pelvis 0.45 m down and 0.12 m back, knees out round the box (pole out 0.85),
// torso pitched forward 0.70 rad (`forwardLean`; front view: the kit reads it as crouch compression), both mitten hands flat on the box's side
// faces near its front corners (C-04: (-2.18, 0.26, 1 +- 0.345), not "under the bottom edges at 0.05": the kit arm (0.50 m) reaches 0.47 m from the squat shoulder).
// Breath in local 26-40 (torso up 0.05 rad, pelvis +0.015). Heave on "แต่" local 51: the box (0.60 x 0.45 x 0.45, open flaps, `paintCarton`)
// flies to (-2.55, 2.30, 1.00) over 51-59 (ease-out) with a 120 deg roll, then out of the top of the frame over 59-69; Mild rises 51-57, her
// RIGHT foot steps back to (-2.85, 0, 1.12) over 53-61, both arms up after the box; face worried (strain, mouth clench) -> surprised at 52;
// blinks at 65 and 72. The phone-case shop is episode set dressing painted here on the left wall (x -3.98): no words, pictogram cases only.
export const FRAMES = 80;
const G0 = 1324, FACE: [number, number] = [1, 0];
// F2-07: lens eye +0.20 m (1.05 -> 1.25, 1.10 -> 1.30), same target (pitch -5.7 and -1.7 = atan(0.2 m / 2.0 m to her) would keep the picture as it was; a further -1.2 deg = -6.9 / -2.9 lifts her 18 px, chin 1064 -> 1046) and f, so the squat chin clears y 1060
export const camAt = (l: number): YCam => camLine(lens(-0.6, 1.25, 1.0, -90, -6.9, 850, 900), lens(-0.6, 1.3, 1.0, -90, -2.9, 850, 900), l, 45, 70, easeIO);
const R0: V3 = [-2.62, 0.06, 1.15], L0: V3 = [-2.62, 0.06, 0.85], R1: V3 = [-2.87, 0.06, 1.12];
const BOX: V3 = [-2.25, 0, 1.0], BOX_SIZE: V3 = [0.45, 0.45, 0.6], HEAVE = 51;
const HAND_R: V3 = [-2.18, 0.26, 1.345], HAND_L: V3 = [-2.18, 0.26, 0.655];
const [B1, B2] = armBones(MILD);

/** Box centre-bottom, roll (rad, in the picture plane) and tumble at `l`. */
const boxAt = (l: number) => {
  if (l < HEAVE) return {at: BOX, roll: 0, tumble: 0, flap: 1.3};
  const a = seg(l, HEAVE, 59, easeOut), b = seg(l, 59, 69, (t) => t * t);
  const at: V3 = l < 59 ? mixV(BOX, [-2.55, 2.3, 1.0], a) : mixV([-2.55, 2.3, 1.0], [-2.62, 4.4, 1.0], b);
  return {at, roll: ((120 * Math.PI) / 180) * seg(l, HEAVE, 69, easeOut), tumble: 0.5 * seg(l, HEAVE, 69), flap: 1.3 - 0.6 * seg(l, HEAVE, 56)};
};

/** Mild's body at `l`: pelvis, legs, torso pitch, hand targets. */
const bodyAt = (l: number) => {
  const rise = seg(l, HEAVE, 57, easeOut), breath = seg(l, 26, 40) * (1 - seg(l, 44, 50));
  const step = seg(l, 53, 61), lift = Math.sin(Math.PI * step) * 0.07;
  const ankR = mixV(R0, R1, step), ankRl: V3 = [ankR[0], ankR[1] + lift, ankR[2]];
  // pelvis: squat (0.45 down, 0.12 back) -> standing over the feet (hip height - 0.03), moving back with the stepping foot
  const stand: V3 = [mix(-2.62, -2.74, step) - 0.0, 0.6875 - 0.03, mix(1.0, 0.985, step)];
  const squat: V3 = [-2.74, 0.6875 - 0.45 + 0.015 * breath, 1.0];
  const hip = mixV(squat, stand, rise);
  const out = 0.85 * (1 - rise);
  const L = legsAt(hip, {ankle: ankRl, pole: [0.55, 0, out], shadow: step === 0 || step === 1}, {ankle: L0, pole: [0.55, 0, -out]}, FACE);
  // 0.70 max: from 0.72 the kit switches to its hunched 3D torso, which places the pelvis at `at` + 0.54 (a standing hip) and drew her torso inside the box (c4)
  const lean = mix(0.7 - 0.05 * breath, 0.05, rise) - 0.1 * seg(l, 53, 62) * (1 - seg(l, 66, 76));
  return {hip, L, lean, rise, step};
};

export const shot = (local: number): Pic62 => {
  const c = camAt(local), B = bodyAt(local), bx = boxAt(local);
  const g: Gait = {r: B.L.legs[0].ankle, l: B.L.legs[1].ankle, swingR: B.step > 0 && B.step < 1 ? B.step : -1, swingL: -1, hip: B.hip, at: B.L.at, legs: B.L.legs, fwdR: 0, drop: 0};
  // hands: on the box until the heave, then up after it (above the head, a little forward), arms almost straight
  const up = seg(local, HEAVE, 57, easeOut);
  const shR = shoulderWorld(MILD, B.L.at, FACE, 'r', {}, B.lean), shL = shoulderWorld(MILD, B.L.at, FACE, 'l', {}, B.lean);
  const high = (sh: V3, s: number): V3 => [sh[0] + 0.12, sh[1] + 0.92 * (B1 + B2) * 0.95, sh[2] + s * 0.1];
  const tR = local < HEAVE ? HAND_R : mixV(HAND_R, high(shR, 1), up), tL = local < HEAVE ? HAND_L : mixV(HAND_L, high(shL, -1), up);
  const pole = (s: number): V3 => (local < HEAVE ? [-0.2, -0.6, s * 0.8] : [-0.6, -0.4, s * 0.7]);
  const hand = (side: 'right' | 'left') => (local < HEAVE ? {open: mittenThumbSide(side, 'back')} : {open: mittenThumbSide(side, 'palm')});
  const face: ExpressionId = local < 52 ? 'worried' : 'surprised';
  const blink = local === 65 || local === 66 || local === 72 || local === 73;
  const reach = (sh: V3, t: V3) => Math.round((Math.hypot(t[0] - sh[0], t[1] - sh[1], t[2] - sh[2]) / (B1 + B2)) * 100);
  return {
    paper: MALL_PAL.paper, label: true,
    paint: (p: Painter) => {
      paintMall(p, {cam: c, t: (G0 + local) / 30});
      paintShop(p, c);
      paintMask62(p, IMAGINED_MASK);
      // the box's shadow on the floor, fading as it flies
      floorShadow(p, c, [bx.at[0], 0.002, bx.at[2]], 0.36, 0.26, 62880, 70 * (1 - seg(local, HEAVE, 57)));
      const rArm = armTo(c, MILD, B.L.at, FACE, 'r', {to: tR, pole: pole(1), hand: hand('right')}, B.lean);
      const lArm = armTo(c, MILD, B.L.at, FACE, 'l', {to: tL, pole: pole(-1), hand: hand('left')}, B.lean);
      const M = paintClimber(p, c, {gait: g, facing: FACE, global: G0 + local, pose: 'P26', face, forwardLean: B.lean,
        faceState: {...(local < HEAVE ? {mouth: 'clench' as const, look: [0, 0.5] as [number, number]} : {look: [0, -0.8] as [number, number]}), ...(blink ? {eyes: 'shut' as const} : {})},
        fig: {rArm, lArm}});
      const bq = paintCarton(p, c, bx.at, BOX_SIZE, {roll: bx.roll, tumble: bx.tumble, flap: bx.flap});
      const u = camUnit(c, [-2.6, 1.0, 1.0]);
      return {mild: figLog(M.anchors, u), box: bq?.map(Math.round), boxTop: camPoint(c, [bx.at[0], bx.at[1] + 0.45, bx.at[2]])?.map(Math.round),
        reach100: {r: reach(shR, tR), l: reach(shL, tL)}, lean100: Math.round(B.lean * 100), hipY: Math.round(B.hip[1] * 1000),
        bones: B.L.bones.flat().map((v) => Math.round(v * 1000)), knees: B.L.legs.map((q) => camPoint(c, q.knee)?.map(Math.round))};
    },
  };
};

/** The phone-case shop on the landing's left wall (x -3.98, z 0.0-2.4): glass front, teal awning band, a pegboard of cases (no words). */
const paintShop = (p: Painter, c: YCam) => {
  const {f, ink} = filler(p, c, 62860);
  f(0, '#e9dfcc', xq(-3.985, -0.2, 2.6, 0, 2.9));
  f(1, '#2f9c94', xq(-3.98, -0.1, 2.5, 2.45, 2.85));
  f(2, '#fff2d6', xq(-3.975, 0.0, 2.4, 0.15, 2.35));
  f(3, '#d9cbb0', xq(-3.97, 0.25, 2.15, 0.9, 2.2));
  const cols = ['#e2574c', '#f2b134', '#5aa9e6', '#7fc97f', '#c86bd6', '#ff8fab', '#3a3f47'];
  for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) {
    const z = 0.38 + i * 0.29, y = 1.0 + j * 0.3;
    f(10 + i * 4 + j, cols[(i * 3 + j) % cols.length], xq(-3.965, z, z + 0.13, y, y + 0.24));
    f(40 + i * 4 + j, '#2b2b2b', xq(-3.96, z + 0.02, z + 0.05, y + 0.18, y + 0.21));
  }
  // counter with a phone stand
  f(70, '#cdb995', xq(-3.96, 0.3, 2.1, 0.15, 0.85));
  ink(71, [[-3.96, 0.85, 0.3], [-3.96, 0.85, 2.1]], {color: '#8a7a5a', weight: 2});
  for (const z of [0.0, 2.4]) f(72 + (z ? 1 : 0), '#bfb29a', xq(-3.97, z - 0.04, z + 0.04, 0, 2.45));
};
