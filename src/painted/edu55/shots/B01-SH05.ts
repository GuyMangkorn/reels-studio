import {HAND_GESTURES, handFacing} from '../../kit/hand-gestures';
import {LANDMARKS, placeBy, specHand} from '../../kit/hand-place';
import type {Hand3DArm} from '../../kit/hand3d';
import {macroSkeleton} from '../../kit/hands';
import type {Painter, Pt} from '../../kit/painter';
import {add3, type V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {keyRing, keyRingVec, ringLoop} from '../key-ring';
import {BANK_TONE} from '../cast55';
import {CAM_LOCK_XCU_0, CAM_LOCK_XCU_1, KEYHOLE, PORCH_PAL_GLINT, paintPorchSet} from '../set-porch';
import {camLine, easeIO, mixV, type Pic55} from '../shots55';

// EDU-EP55-SHORT B01-SH05 (Boss W5.2 P1, 30 Nov 2026; EDU-EP55-BOARD-R3): "แต่มาแพ้รูกุญแจบ้านตัวเอง", [249, 305), 56 f. CAM-LOCK-XCU
// (lens 0.17 m from the plate, near 0.05), ease in-out local 0..55. The brass plate and keyhole huge; the key tip skids round the hole and
// touches the plate three times (local 6, 20, 35: left, right, above), each with a 3-frame approach and a 2-frame recoil 0.01 m off the
// plate, never in the hole. Five-finger RIGHT key pinch (`hookHand`) with the wrist in frame and the forearm and sleeve entering from the
// right edge (three.js arm, Bank's body is behind the lens); the 13-key ring (`key-ring.ts`, D2) hangs small behind the hand and jangles.
export const FRAMES = 56;
export const camAt = (local: number): YCam => camLine(CAM_LOCK_XCU_0, CAM_LOCK_XCU_1, local, 0, FRAMES - 1);
/** Plate face z (lock plate at z 0.014..0.015) + the blade's half thickness: the tip touches here. */
const TOUCH = 0.018, OFF = 0.012;
const MISSES: [number, V3][] = [[6, [0.364, 1.07, TOUCH]], [20, [0.397, 1.042, TOUCH]], [35, [0.381, 1.088, TOUCH]]];
const WAY: [number, V3][] = [[0, [0.37, 1.062, 0.04]]];
for (const [h, m] of MISSES) WAY.push([h - 3, add3(m, [0, 0, OFF])], [h, m], [h + 2, add3(m, [0, 0, 0.01])]);
WAY.push([55, [0.372, 1.078, 0.035]]);
/** Key tip (world) at a local frame: eased between the waypoints. */
export const tipAt = (local: number): V3 => {
  for (let i = 0; i < WAY.length - 1; i++) {
    const [f0, a] = WAY[i], [f1, b] = WAY[i + 1];
    if (local <= f1) return mixV(a, b, easeIO((local - f0) / (f1 - f0)));
  }
  return WAY[WAY.length - 1][1];
};
/** Pinch from the key tip: a short key running toward his side (+x), so the whole hand and wrist fit the frame at this lens. */
const PINCH_OFF: V3 = [0.046, 0.004, 0.01];
/** Fix pass 1 (F02): the key pinch. Fingers point at the door and a little down and away (the wrist stays inside the frame, the forearm
 *  comes down from the upper right), the thumb on top pressing the key bow against the curled index, the other three fingers curled. A right
 *  hand with the thumb up and the forearm from screen right shows its thumb edge, not its back, at any lens on this side of the door. */
export const hookHand = (tip: V3) => {
  const pinch = add3(tip, PINCH_OFF);
  const base = specHand({gesture: 'pinch', side: 'right', forward: [-0.75, -0.2, -0.6], back: [0, 1, -0.3], base: 55200, size: 1, tone: BANK_TONE, put: {landmark: LANDMARKS.pinch, at: pinch}});
  const fist = HAND_GESTURES.fist.fingers;
  const hand = placeBy({...base, fingers: {...base.fingers, middle: fist.middle, ring: fist.ring, little: fist.little}}, LANDMARKS.pinch, pinch);
  return {hand, pinch};
};

export const shot = (local: number): Pic55 => {
  const c = camAt(local), tip = tipAt(local), prev = tipAt(Math.max(0, local - 1));
  const {hand, pinch} = hookHand(tip);
  const elbow = add3(hand.wrist, [0.2, 0.0, 0.06]);
  const arm: Hand3DArm = {hand, elbow, sleeve: '#f2f0ea', cuff: 0.02};
  const u = camUnit(c, tip);
  // the key in the pinch: round bow under the thumb, a thin shaft with teeth underneath, pointed tip toward the hole
  const q = camPoint(c, pinch, 0.05)!, t = camPoint(c, tip, 0.05)!, L = Math.hypot(t[0] - q[0], t[1] - q[1]) || 1;
  const ax: Pt = [(t[0] - q[0]) / L, (t[1] - q[1]) / L], dn: Pt = ax[0] < 0 ? [ax[1], -ax[0]] : [-ax[1], ax[0]];
  const K = (along: number, down: number): Pt => [q[0] + ax[0] * along + dn[0] * down, q[1] + ax[1] * along + dn[1] * down];
  const w = 0.0024 * u, d = 0.0052 * u;
  // the thumb pad laid over the shaft, so the key comes out from under the thumb instead of lying on top of the hand
  const sk = macroSkeleton(hand), th = sk.fingers.thumb, ta = camPoint(c, th.joints[2], 0.05)!, tb = camPoint(c, th.joints[3], 0.05)!, tr = th.radii[3] * u * 1.05;
  const th0 = Math.atan2(tb[1] - ta[1], tb[0] - ta[0]), cap = (o: Pt, a0: number, rr: number): Pt[] => Array.from({length: 9}, (_, i) => { const a = a0 + (i / 8) * Math.PI; return [o[0] + Math.cos(a) * rr, o[1] + Math.sin(a) * rr] as Pt; });
  const thumbPad: Pt[] = [...cap(tb, th0 - Math.PI / 2, tr), ...cap(ta, th0 + Math.PI / 2, tr * 1.15)];
  const blade: Pt[] = [K(0, -w), K(L - w, -w), K(L, 0), K(L - w, w), K(0.88 * L, d), K(0.83 * L, w), K(0.77 * L, w), K(0.72 * L, d * 1.15), K(0.66 * L, w), K(0.6 * L, w), K(0.55 * L, d), K(0.49 * L, w), K(0, w)];
  const vel = Math.hypot(tip[0] - prev[0], tip[1] - prev[1], tip[2] - prev[2]);
  // the bunch hangs behind and below the hand (drawn under the 3D layer), small enough not to compete with the pinch
  const ring = keyRing({centre: add3(pinch, [0.012, -0.026, -0.008]), normal: [c.x - pinch[0], 0, c.z - pinch[2]], swing: 0.25 * Math.sin(local * 0.45) + 6 * vel, lag: 1, scale: 0.55, r: 0.01, fan: 0.9});
  const keys = keyRingVec(c, ring, {w: 3});
  // the bow round the pinch, drawn under the hand so the thumb presses on it
  const disc = (r: number): Pt[] => Array.from({length: 20}, (_, i) => { const o = K(-0.006 * u, 0); return [o[0] + r * Math.cos((i / 20) * Math.PI * 2), o[1] + r * Math.sin((i / 20) * Math.PI * 2)] as Pt; });
  const all = keys.flatMap((m) => m.pts);
  return {
    paper: PORCH_PAL_GLINT.sky, label: true,
    hands3d: {cam: c, arms: [arm], ink: 0.0009},
    vec: [{pts: ringLoop(c, ring), stroke: '#8f6a1c', w: Math.max(3, 0.003 * u), closed: false, under: true}, ...keys.map((m) => ({...m, under: true})),
      {pts: disc(0.011 * u), fill: '#d9a531', stroke: '#4a3510', w: 4, under: true}, {pts: disc(0.0035 * u), fill: '#2a1d10', under: true},
      {pts: blade, fill: '#e8b93e', stroke: '#4a3510', w: 4}, {pts: [K(0.14 * L, -w * 0.3), K(0.9 * L, -w * 0.3)], stroke: '#ffe9a6', w: 5, closed: false},
      {pts: thumbPad, fill: BANK_TONE.skin, stroke: '#2a1710', w: 4}],
    log: {keyhole: camPoint(c, KEYHOLE, 0.05), tip: camPoint(c, tip, 0.05), wrist: camPoint(c, hand.wrist, 0.05), cuff: camPoint(c, add3(hand.wrist, [0.004, 0, 0.0012]), 0.05), thumb: handFacing(c, hand),
      ringW: Math.round(Math.max(...all.map((v) => v[0])) - Math.min(...all.map((v) => v[0]))),
      plateTop: camPoint(c, [0.38, 1.12, 0.015], 0.05), plateBot: camPoint(c, [0.38, 0.92, 0.015], 0.05)},
    paint: (p: Painter) => { paintPorchSet(p, {cam: c, pal: PORCH_PAL_GLINT}); return {}; },
  };
};
