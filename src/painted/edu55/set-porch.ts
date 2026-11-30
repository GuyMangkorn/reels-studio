import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {paintFigureAt} from '../kit/figure-at';
import {gestureHand} from '../kit/hand-gestures';
import {LANDMARKS, forwardFor, specHand} from '../kit/hand-place';
import type {Hand3DArm} from '../kit/hand3d';
import {macroSkeleton, type HandMacro} from '../kit/hands';
import type {Painter, Pt} from '../kit/painter';
import {add3, scale3, type V3} from '../kit/space';
import {camPoint, camPoly, camUnit, type YCam} from '../kit/ycam';
import {BANK, BANK_TONE, BANK_WIDE, PEE_LEGS, bankLanyard, circle3, filler, lens, paintBag, xq, yq, zq} from './cast55';

// EDU-EP55-SHORT SET-PORCH (Film W3.1 look pass, 30 Nov 2026; EDU-EP55-BRIEF-R1 "House space Oᴴ", LF-PORCH = B01-SH01 frame 0).
// Look-defining prototype in its production owner module; Boss hardens it at W5.2. Space Oᴴ: origin on the porch floor at the centre of
// the front door's threshold, outside face; +x right seen from the street, +y up, +z toward the street; yaw 0 looks toward -z.
// Paint order: sky, across-street house, street, yard wall, yard, porch roof soffit, facade, door, porch floor and props, Bank, key ring,
// key. The five-finger RIGHT hand is a Three.js layer over the plate (`porchKeyHand`, kit `Hands3D`).

export const PORCH_PAL = {sky: '#f3c98e', skyLow: '#f7ddb0', far: '#e9d6b8', farShade: '#c9ad8c', street: '#8d8478', yard: '#b9ab98', yardWall: '#d8c9ae',
  soffit: '#a98e74', wall: '#e8d7b6', wallShade: '#c7ad8c', door: '#1f6a6a', doorShade: '#165252', doorPanel: '#247676', frame: '#efe9dc',
  tile: '#b8643f', tileDark: '#9c5233', grout: '#8a4a30', sun: '#ffd79a', brass: '#d9a531', brassHi: '#ffe9a6', brassShade: '#8f6a1c'};
export type PorchPal = typeof PORCH_PAL;
/** TH-PORCH-C: a lower, stronger sun (more glint on the brass, warmer tiles). */
export const PORCH_PAL_GLINT: PorchPal = {...PORCH_PAL, sun: '#ffc874', sky: '#f2b878', wall: '#e4cca4', brassHi: '#fff6cf'};

/** CAM-KEY at frame 0 as built (LF55-01): BOARD-R1 pos (0.70, 0.90, 0.12), yaw -110, pitch 4, f 560, hy 1000 cut Bank's head at the frame
 *  top (the card's head is larger than the scratch projection); f 520 and hy 1080 keep the whole head in frame and the knees below the band. */
export const CAM_KEY_0 = lens(0.7, 0.9, 0.12, -110, 4, 520, 1080);
export const BANK_DOOR: V3 = [0.22, 0, 0.38];
/** LF55-06: B01-SH01 only, Bank 0.08 m left and 0.08 m back of BANK-DOOR so the RIGHT elbow can sit at the waist side with the forearm
 *  out to the key (shoulder to pinch about 0.30 m); he shuffles onto BANK-DOOR by B01-SH02 (pee dance). */
export const BANK_KEY: V3 = [0.14, 0, 0.46];
const TURN = (24 * Math.PI) / 180;
export const BANK_DOOR_FACING: [number, number] = [Math.sin(TURN), -Math.cos(TURN)];
/**
 * LF-PORCH r2 (LF55-06, viewer check look r1: the key arm crossed the chest). From CAM-KEY on the street side of Bank, his RIGHT shoulder
 * is screen left of his chest and the lock screen right, so the right arm had to cross the chest in the picture. CAM-KEY-R from the door
 * face on the hinge side of him looks out past the lock toward the street: the lock is screen left, his RIGHT (far) shoulder is screen
 * left of his chest, the key arm runs outward from it, and his LEFT arm hangs on the near side with the bag in full view.
 * Bank (BANK_KEY) turns 20 deg from -z toward -x (toward this lens, about 45 deg three-quarter front, <= 55: DF-20261128-quarter-far-jacket-detached);
 * the lock is then about 35 deg to his right, inside a right-hand reach (shoulder to pinch about 0.30 m < 0.52).
 */
export const CAM_KEY_R0 = lens(-0.54, 0.95, 0.14, 104, 4, 700, 1000);
/** EDU-EP55-BOARD-R3 (Film design pass after Boss K0, 30 Nov 2026): the kit knock-knees did not read in the r2 hook (frame ended
 *  0.15 m below the knees, 45 deg three-quarter compressed the X into crossed shins). Same lens position, lowered 0.15 m to hip height,
 *  level, wider (f 700 -> 620), hy 1080: hair to shoes in frame, knees just under the caption band, feet and floor gap visible.
 *  Bank turns 52 deg (was 20) toward -x: 13 deg from this lens, near front (tried 36 deg = 29 deg: the X still read as a stride, still
 *  out/edu55/looks/k1); the lock is then about 80 deg to his right, eyes on it. Stills: out/edu55/looks/k4/LF-PORCH.png; the r2 lens is CAM_KEY_R0 above. */
export const CAM_KEY_R = lens(-0.54, 0.80, 0.14, 104, 0, 620, 1080);
const TURN_R = (-52 * Math.PI) / 180;
export const BANK_KEY_FACING: [number, number] = [Math.sin(TURN_R), -Math.cos(TURN_R)];
/** Key tip at the plate beside the keyhole (scrapes, never enters). */
export const KEY_TIP: V3 = [0.4, 1.05, 0.05];
const KEY_LEN = 0.075; // r2: the brief's big brass key (r1 0.055)

/** Bank's RIGHT hand pinching the key bow: thumb up, back of the hand toward +x (the lens side), fingers toward the door (-z). */
export const porchKeyHand = (jitter = 0): KeyHand => keyHandAt([KEY_TIP[0], KEY_TIP[1] + jitter, KEY_TIP[2]]);
export type KeyHand = {hand: HandMacro; arm: Hand3DArm; pinch: V3; tip: V3};
/** The same pinch with the key tip at any point (W5.2 P1: the B01-SH05 skids). `elbow` only aims the hand-only arm. */
export const keyHandAt = (tip: V3, elbow: V3 = [0.43, 0.9, 0.36], off: V3 = [0.012, 0.004, KEY_LEN]): KeyHand => {
  const pinch: V3 = add3(tip, off);
  const o = forwardFor('right', [0, 1, 0], [1, 0, 0.2]);
  const hand = specHand({gesture: 'pinch', side: 'right', ...o, base: 55200, tone: BANK_TONE, put: {landmark: LANDMARKS.pinch, at: pinch}});
  return {hand, pinch, tip, arm: {hand, elbow, handOnly: true, sleeve: '#f2f0ea'}};
};
void gestureHand; void macroSkeleton;

export type PorchLook = {cam: YCam; pal?: PorchPal; draft?: boolean; seed?: number; /** fix 2: plate and keyhole scale about the keyhole (B01-SH01) */ lockScale?: number; /** r2 staging: CAM-KEY-R facing, episode pee legs, wide eyes, bag */ r2?: boolean};
export type PorchAnchors = {face: Pt; headTop: number; keyHand: Pt | null; keyhole: Pt | null; knees: Pt | null; bankTop: number};

/** SET-PORCH without Bank (W5.2, Boss P1): sky to porch tiles through any camera; shots paint Bank, the bag and the keys over it. The
 *  lock plate gets its two screws and the scrape marks round the keyhole (seen only near: CAM-LOCK-XCU). */
export const paintPorchSet = (p: Painter, o: Pick<PorchLook, 'cam' | 'pal' | 'draft' | 'seed' | 'lockScale'>) => {
  const c = o.cam, P = o.pal ?? PORCH_PAL, S = (o.seed ?? 0) + 55000, {f, w, ink} = filler(p, c, S);
  // sky behind everything (screen space), warm late afternoon
  hardFill(p, S + 1, P.sky, [[-50, -50], [1130, -50], [1130, 1970], [-50, 1970]]);
  washAt(p, S + 2, P.skyLow, 120, [[-50, 700], [1130, 700], [1130, 1300], [-50, 1300]], 0.4, 0.2);
  // across the street (z 13): house fronts, low wall, frangipani
  f(10, P.far, zq(13, -14, 8, 0, 3.6));
  f(11, P.farShade, zq(12.98, -14, 8, 0, 1.0));
  for (let k = 0; k < 5; k++) f(12 + k, '#b9a184', zq(12.97, -12 + k * 4, -11 + k * 4, 1.4, 2.4));
  w(18, '#6f8a4e', 200, circle3([-3.2, 3.2, 12.9], 1.4, 'z', 18, 1.0));
  w(19, '#f4efe2', 160, circle3([-3.0, 3.4, 12.85], 0.5, 'z', 12, 0.35));
  // street and the across-street uncle's pots (story extra, no line; tiny at this lens)
  f(20, P.street, yq(-0.15, -14, 8, 5.0, 13));
  f(21, '#a59c90', yq(-0.149, -14, 8, 11.8, 12.2));
  // yard wall with a low steel gate (z 5)
  f(25, P.yardWall, zq(5.0, -6, 6, -0.15, 1.0));
  f(26, '#bda98a', zq(4.98, -6, 6, 0.9, 1.0));
  for (let k = 0; k < 9; k++) f(27 + k * 0.1, '#5b5a57', zq(4.97, -1.0 + k * 0.25, -0.97 + k * 0.25, -0.15, 0.95));
  // yard (concrete, z 2..5) with the low sun on it
  f(30, P.yard, yq(-0.15, -6, 6, 2.0, 5.0));
  w(31, P.sun, 120, yq(-0.149, -6, 6, 2.2, 4.9), 0.3, 0.2);
  // porch roof soffit (y 2.7) and its edge beam
  f(40, P.soffit, yq(2.7, -2.4, 2.4, 0, 2.05));
  f(41, '#8c7560', zq(2.05, -2.4, 2.4, 2.55, 2.7));
  // facade (z 0) in the roof shade at the top, sun below; electricity meter box and wall lamp (off)
  f(50, P.wall, zq(0, -2.2, 2.2, 0, 2.7));
  w(51, P.wallShade, 150, zq(0.001, -2.2, 2.2, 1.9, 2.7), 0.3, 0.2);
  if (!o.draft) for (let k = 0; k < 6; k++) w(52 + k, '#cdb592', 60, zq(0.002, -2.0 + k * 0.6, -1.7 + k * 0.6, 0.05, 0.35 + (k % 3) * 0.12), 0.4, 0.5);
  f(60, '#9a9a94', zq(0.03, -1.75, -1.45, 1.55, 1.9));
  ink(61, zq(0.031, -1.75, -1.45, 1.55, 1.9), {weight: 1.1, closed: true, color: '#4a4740'});
  f(62, '#3b3a36', zq(0.05, -0.8, -0.7, 2.02, 2.2));
  w(63, '#f4ead2', 200, circle3([-0.75, 2.14, 0.09], 0.06, 'z', 12));
  // shoe rack with sandals and office shoes, potted plant (contact shadows on the tiles)
  w(70, '#5a3a26', 90, yq(0.002, -1.7, -0.75, 0.05, 0.55), 0.25, 0.2);
  f(71, '#6b4a33', xq(-0.85, 0.1, 0.4, 0, 0.6));
  f(72, '#7d5a3f', zq(0.4, -1.65, -0.85, 0, 0.6));
  f(73, '#5d3f2b', zq(0.401, -1.6, -0.9, 0.28, 0.31));
  f(74, '#2b2724', zq(0.41, -1.55, -1.3, 0.31, 0.38));
  f(75, '#3c6f8f', zq(0.41, -1.2, -0.95, 0.02, 0.07));
  w(76, '#4c3a2a', 90, yq(0.002, -2.1, -1.5, 0.15, 0.65), 0.25, 0.2);
  f(77, '#a85a35', [[-1.95, 0, 0.3], [-1.65, 0, 0.3], [-1.6, 0.35, 0.3], [-2.0, 0.35, 0.3]]);
  w(78, '#4f7a3c', 220, circle3([-1.8, 0.62, 0.4], 0.32, 'z', 16, 0.3));
  w(79, '#678f4a', 180, circle3([-1.72, 0.7, 0.42], 0.18, 'z', 12, 0.18));
  // a second pot on the tiles at the door's screen-right side (fix pass 1, F16: the porch reads as outdoors)
  w(66, '#4c3a2a', 90, yq(0.002, 0.8, 1.28, 0.2, 0.55), 0.25, 0.2);
  f(67, '#a85a35', [[0.9, 0, 0.36], [1.16, 0, 0.36], [1.2, 0.3, 0.36], [0.86, 0.3, 0.36]]);
  f(68, '#8f4a2c', zq(0.361, 0.845, 1.215, 0.27, 0.31));
  w(69, '#4f7a3c', 225, circle3([1.03, 0.47, 0.38], 0.19, 'z', 16, 0.2), 0.15, 0.2);
  w(64, '#678f4a', 200, circle3([1.07, 0.55, 0.39], 0.12, 'z', 12, 0.13), 0.15, 0.2);
  w(65, '#4f7a3c', 220, circle3([0.95, 0.57, 0.4], 0.09, 'z', 12, 0.11), 0.15, 0.2);
  // the front door (teal, two raised panels) in its off-white frame, lock plate, keyhole and knob (the hero object)
  f(80, P.frame, zq(0.004, -0.53, 0.53, 0, 2.18));
  f(81, P.door, zq(0.008, -0.45, 0.45, 0, 2.1));
  w(82, P.doorShade, 120, zq(0.009, -0.45, 0.45, 1.85, 2.1), 0.2, 0.1);
  for (const [k, [y0, y1]] of ([[0.2, 0.9], [1.15, 1.95]] as const).entries()) {
    f(83 + k * 2, P.doorPanel, zq(0.012, -0.33, 0.27, y0, y1));
    ink(84 + k * 2, zq(0.013, -0.33, 0.27, y0, y1), {weight: 1.1, closed: true, color: '#0f3a3a'});
  }
  ink(88, zq(0.009, -0.45, 0.45, 0, 2.1), {weight: 1.4, closed: true, color: '#0f3a3a'});
  // fix 2 (B01-SH01 hook): `lockScale` enlarges the plate and keyhole about the keyhole (0.38, 1.05) so they read at figure scale; 1 = as built
  const ls = o.lockScale ?? 1, L = (x: number, y: number): [number, number] => [0.38 + (x - 0.38) * ls, 1.05 + (y - 1.05) * ls];
  const zqL = (Z: number, x0: number, x1: number, y0: number, y1: number) => { const [a0, b0] = L(x0, y0), [a1, b1] = L(x1, y1); return zq(Z, a0, a1, b0, b1); };
  const plate = zqL(0.014, 0.35, 0.41, 0.92, 1.12);
  f(90, P.brassShade, plate.map(([x, y, z]) => [x + 0.004, y - 0.004, z] as V3));
  f(91, P.brass, plate);
  f(92, P.brassHi, zqL(0.015, 0.355, 0.37, 0.94, 1.1));
  ink(93, plate, {weight: 1.2 * ls, closed: true, color: '#4a3510'});
  f(94, '#1a1410', ([[0.375, 1.06], [0.385, 1.06], [0.383, 1.035], [0.377, 1.035]] as const).map(([x, y]) => [...L(x, y), 0.016] as V3));
  f(95, '#1a1410', circle3([0.38, L(0.38, 1.062)[1], 0.016], 0.007 * ls, 'z', 10));
  const knob = circle3([0.38, 0.95, 0.04], 0.032, 'x', 18);
  f(96, P.brassShade, circle3([0.38, 0.945, 0.03], 0.034, 'z', 18));
  f(97, P.brass, knob);
  w(98, P.brassHi, 230, circle3([0.385, 0.965, 0.05], 0.012, 'x', 10), 0.1, 0.1);
  // porch tiles (z 0..2.05), sun band across them from the street side, grout lines
  f(100, P.tile, yq(0, -2.4, 2.4, 0, 2.05));
  w(101, P.sun, 140, [[-2.4, 0.001, 0.9], [2.4, 0.001, 0.5], [2.4, 0.001, 2.05], [-2.4, 0.001, 2.05]], 0.3, 0.2);
  w(102, P.tileDark, 110, yq(0.001, -2.4, 2.4, 0, 0.35), 0.3, 0.2);
  for (let k = 1; k < 7; k++) ink(110 + k, [[-2.4, 0.002, k * 0.3], [2.4, 0.002, k * 0.3]], {weight: 0.9, color: P.grout});
  for (let k = -7; k <= 7; k++) ink(130 + k, [[k * 0.3, 0.002, 0], [k * 0.3, 0.002, 2.05]], {weight: 0.9, color: P.grout});
  // P1: plate screws and scrape marks (tiny at figure distance)
  for (const [k, y] of [0.935, 1.105].entries()) { f(140 + k, P.brassShade, circle3([0.38, y, 0.0155], 0.0045, 'z', 10)); ink(142 + k, [[0.377, y - 0.003, 0.016], [0.383, y + 0.003, 0.016]], {weight: 1, color: '#4a3510'}); }
  for (let k = 0; k < 7; k++) { const a0 = k * 0.9 + 0.4, r0 = 0.012 + (k % 3) * 0.004; ink(150 + k, [[0.38 + r0 * Math.cos(a0), 1.05 + r0 * Math.sin(a0), 0.0158], [0.38 + (r0 + 0.008) * Math.cos(a0 + 0.25), 1.05 + (r0 + 0.008) * Math.sin(a0 + 0.25), 0.0158]], {weight: 0.9, color: '#a07a24'}); }
};

export const paintPorch = (p: Painter, o: PorchLook): PorchAnchors => {
  const c = o.cam;
  paintPorchSet(p, o);
  const P = o.pal ?? PORCH_PAL, S = (o.seed ?? 0) + 55000;
  // doormat
  // Bank (pee-dance stand-in), RIGHT arm to the five-finger hand's wrist (Hands3D layer), LEFT arm hangs on the far side
  const kh = porchKeyHand();
  const wrist = camPoint(c, kh.hand.wrist, 0.05);
  const rArm = wrist ? {rArm: {to: wrist, exact: true, noHand: true}} : {};
  let a;
  if (o.r2) {
    // BOARD-R3: with the body turned to 13 deg from this lens the 2D arm solver folded the RIGHT elbow across the chest (the r1 viewer-check
    // fault); `via` puts the elbow out to his right and down toward the waist side (0.04 m right, 0.10 m below the shoulder-wrist midpoint) (shoulder estimated at 0.18 m right, 1.40 m).
    const [fx, fz] = BANK_KEY_FACING, rt: V3 = [-fz, 0, fx], sh = add3(BANK_KEY, add3(scale3(rt, 0.18), [0, 1.4, 0]));
    const elbow = add3(scale3(add3(sh, kh.hand.wrist), 0.5), add3(scale3(rt, 0.04), [0, -0.10, 0]));
    const via = camPoint(c, elbow, 0.05);
    if (wrist && via) Object.assign(rArm, {rArm: {to: wrist, via, exact: true, noHand: true}});
    // r2 (K0, Boss 30 Nov 2026: the kit knock-kneed legs replace the episode stand-in): knees pressed together, feet apart and toed in,
    // a slight forward hunch, shoulders up, wide eyes and raised brows, teeth clenched (strain), eyes on the keyhole (screen left); LEFT
    // hand holds the bag (its P01 arm follows the shoulders the knock moves, `paintFigureAt`).
    a = paintFigureAt(p, c, BANK_WIDE, {at: BANK_KEY, facing: BANK_KEY_FACING, pose: 'P01', face: 'shock', faceState: {brow: 'up', eyes: 'wide', mouth: 'clench', look: [-0.8, 0.05]},
      // t 0.3, not 0: the head seed 55501 blinks at t 0 (kit `blinking`), which is why r1's eyes read closed whatever the eye state
      t: 0.3, seed: S + 500, pitchCue: false, shadow: {op: 70},
      fig: {...PEE_LEGS, lean: -0.07, rise: 0.025, ...rArm}, held: (q, an, uu) => { bankLanyard(q, an, uu); paintBag(q, an.lHand, uu, S + 800); }});
  } else {
    a = paintFigureAt(p, c, BANK, {at: BANK_DOOR, facing: BANK_DOOR_FACING, pose: 'P01', face: 'scared', faceState: {eyes: 'dot', look: [0.5, 0.2]}, t: 0, seed: S + 500, pitchCue: false,
      fig: {...PEE_LEGS, ...rArm}, held: (q, an, u) => bankLanyard(q, an, u)});
  }
  // key ring (new: 20 brass keys) hanging from the bow below the pinch, then the key blade from the pinch to the tip at the plate
  const ringC: V3 = add3(kh.pinch, [0.006, -0.03, 0.01]);
  const rq = camPoint(c, ringC, 0.05);
  if (rq) {
    const nK = o.r2 ? 13 : 9, kl = o.r2 ? 1.35 : 1;
    for (let k = 0; k < nK; k++) {
      const ang = -0.9 + k * (2.07 / nK), r0: V3 = add3(ringC, [0, -0.022 * Math.cos(ang), 0.022 * Math.sin(ang)]);
      const r1: V3 = add3(r0, [0.004 * (k % 3), (-0.05 - 0.006 * (k % 2)) * kl, 0.018 * Math.sin(ang)]);
      const a0 = camPoint(c, r0, 0.05), a1 = camPoint(c, r1, 0.05);
      if (a0 && a1) inkLine(p, S + 600 + k, [a0, a1], {closed: false, weight: o.r2 ? 10 : 7, color: k % 3 ? P.brass : '#c0c4c8', curve: 0});
      if (a1) hardFill(p, S + 620 + k, k % 3 ? P.brass : '#c0c4c8', ell(a1[0], a1[1], o.r2 ? 6 : 4, o.r2 ? 6 : 4, 8));
    }
    const ring = circle3(ringC, 0.022, 'x', 18).map((v) => camPoint(c, v, 0.05)).filter(Boolean) as Pt[];
    inkLine(p, S + 640, ring, {weight: 3.5, color: '#b88f2a', closed: true});
  }
  // the key blade itself is a crisp layer over the 3D hand (`porchKeySvg`); here only the glint where its tip scrapes the plate
  const pt = camPoint(c, kh.tip, 0.05);
  if (pt) {
    // glint where the tip scrapes the plate
    for (let i = 0; i < 4; i++) { const ang = i * Math.PI / 2 + 0.3; inkLine(p, S + 670 + i, [[pt[0] + 6 * Math.cos(ang), pt[1] + 6 * Math.sin(ang)], [pt[0] + 26 * Math.cos(ang), pt[1] + 26 * Math.sin(ang)]], {closed: false, weight: 3, color: '#fff8dc'}); }
  }
  const at = o.r2 ? BANK_KEY : BANK_DOOR, knee = camPoint(c, [at[0], 0.47, at[2]], 0.05);
  return {face: a ? a.head : [0, 0], headTop: a ? a.headTop : 0, keyHand: camPoint(c, kh.pinch, 0.05), keyhole: camPoint(c, [0.38, 1.05, 0.02], 0.05), knees: knee, bankTop: a ? a.top : 0};
};

/** The key blade from just past the pinch to the tip, as picture points for a crisp layer over the Three.js hand (close-up foreground
 *  subject: hard flat art, painted-2d art direction). Returns the blade outline and a highlight line. */
export const porchKeySvg = (c: YCam): {blade: Pt[]; hi: [Pt, Pt]; bow: Pt[]} | null => keySvgFor(c, porchKeyHand());
/** `porchKeySvg` for any key hand (W5.2 P1); blade widths scale with the camera's px per metre at the tip (`w0`, `w1` px at the LF lens). */
export const keySvgFor = (c: YCam, kh: KeyHand, scale = 1): {blade: Pt[]; hi: [Pt, Pt]; bow: Pt[]} | null => {
  const from: V3 = add3(kh.pinch, scale3([kh.tip[0] - kh.pinch[0], kh.tip[1] - kh.pinch[1], kh.tip[2] - kh.pinch[2]], 0.18));
  const a = camPoint(c, from, 0.05), b = camPoint(c, kh.tip, 0.05);
  if (!a || !b) return null;
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, w0 = 13 * scale, w1 = 8 * scale;
  const teeth: Pt[] = [0.35, 0.5, 0.65, 0.8].map((t, i) => [a[0] + dx * t + nx * (w0 + (i % 2 ? 9 : 4) * scale), a[1] + dy * t + ny * (w0 + (i % 2 ? 9 : 4) * scale)]);
  const blade: Pt[] = [[a[0] - nx * w0, a[1] - ny * w0], [b[0] - nx * w1, b[1] - ny * w1], [b[0] + dx / L * 6, b[1] + dy / L * 6], [b[0] + nx * w1, b[1] + ny * w1], ...teeth.reverse(), [a[0] + nx * w0, a[1] + ny * w0]];
  return {blade, hi: [[a[0] - nx * 5 * scale, a[1] - ny * 5 * scale], [b[0] - nx * 3 * scale, b[1] - ny * 3 * scale]], bow: blade};
};

// ---------------------------------------------------------------------------------------------------- W5.2 P1 (Boss, 30 Nov 2026)
// EDU-EP55-BOARD-R3 shot blocks B01-SH01..SH06: the cameras (start and end of each line), anchors and the bag off the hand. P2 reads these.
export const CAM_KEY_R1 = lens(-0.52, 0.81, 0.18, 106, 0, 620, 1080);
export const CAM_STREET_0 = lens(0.55, 1.3, 3.2, -5, -3, 1150, 880);
export const CAM_STREET_1 = lens(0.5, 1.3, 2.9, -2, -3, 1150, 880);
export const CAM_PORCH_FRONT_0 = lens(0.3, 1.35, 2.2, -3, -4, 1000, 900);
export const CAM_PORCH_FRONT_1 = lens(0.28, 1.33, 2.0, 2, -4, 1000, 900);
export const CAM_LOCK_XCU_0 = lens(0.3, 1.07, 0.17, 28, 0, 900, 840);
export const CAM_LOCK_XCU_1 = lens(0.31, 1.06, 0.15, 31, 0, 900, 840);
export const CAM_KEYS_0 = lens(0.35, 1.42, 1.35, -4, 0, 1000, 900);
export const CAM_KEYS_1 = lens(0.33, 1.42, 1.25, 0, 0, 1000, 900);
export const KEYHOLE: V3 = [0.38, 1.05, 0.02];
export const BANK_TURN: V3 = [0.22, 0, 0.55];
export const BANK_KEYS: V3 = [0.22, 0, 0.45];
export const BAG_FLOOR: V3 = [-0.05, 0, 0.7];
/** World facing [x, z] turned `deg` from -z toward +x (BANK_DOOR_FACING = 24, BANK_KEY_FACING = -52, facing the street +z = 180). */
export const facingDeg = (deg: number): [number, number] => [Math.sin((deg * Math.PI) / 180), -Math.cos((deg * Math.PI) / 180)];
/** The character's right and forward unit vectors for a facing (y up). */
export const frameOf = (f: [number, number]): {fwd: V3; right: V3} => ({fwd: [f[0], 0, f[1]], right: [-f[1], 0, f[0]]});

/** The supermarket bag off the hand (B01-SH03 drop, then at BAG_FLOOR to the end of the porch): `base` the bottom centre in the world, `tip`
 *  the lean about it (radians, + toward screen right; about 1.35 lies on its side), contact shadow when it is on the floor. */
export const paintBagAt = (p: Painter, c: YCam, base: V3, tip: number, seed = 55850) => {
  const b = camPoint(c, base, 0.05);
  if (!b) return null;
  const u = camUnit(c, base), d = 0.36 * u;
  if (base[1] < 0.02) {
    const sh = camPoly(c, circle3([base[0], 0.002, base[2]], 0.16 + 0.06 * Math.abs(Math.sin(tip)), 'y', 16, 0.1));
    if (sh.length > 2) washAt(p, seed + 40, '#3b2a1e', 90 * (1 - base[1] / 0.02), sh, 0.4, 0.2);
  }
  const hand: Pt = [b[0] - d * Math.sin(tip), b[1] - d * Math.cos(tip)];
  paintBag(p, hand, u, seed, tip);
  return b;
};
