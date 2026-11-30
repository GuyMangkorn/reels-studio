import {armBones} from '../../kit/cast';
import {shoulderAnchors} from '../../kit/poses';
import {paintFigureAt} from '../../kit/figure-at';
import {handFacing} from '../../kit/hand-gestures';
import {LANDMARKS, elbowIK, specHand} from '../../kit/hand-place';
import type {Hand3DArm} from '../../kit/hand3d';
import type {Painter} from '../../kit/painter';
import {add3, type V3} from '../../kit/space';
import {camPoint, type YCam} from '../../kit/ycam';
import {macroSkeleton} from '../../kit/hands';
import {BANK, BANK_TONE, bankLanyard} from '../cast55';
import {RING_R, keyRing, keyRingVec, ringLoop} from '../key-ring';
import {peeBounce} from '../pee-dance';
import {BANK_KEYS, CAM_KEYS_0, CAM_KEYS_1, PORCH_PAL_GLINT, paintPorchSet} from '../set-porch';
import {camLine, headT, mixV, seg, talkOpen, type Pic55} from '../shots55';

// EDU-EP55-SHORT B01-SH06 (Boss W5.2 P1, 30 Nov 2026; EDU-EP55-BOARD-R3): BANK "เข้าสิ เข้าสิ… ดอกไหนเนี่ย!", [305, 410), 105 f. CAM-KEYS
// front close (0.9 m), ease in-out local 0..104. Bank at (0.22, 0, 0.45) facing +z (`front`), knock-knees bouncing (hip bob only, legs out of
// frame). The RIGHT hand lifts the 13-key ring (`key-ring.ts`, D2) from 1.10 m to the pinch at (0.10, 1.40, 0.62) over local 0..6; the keys
// swing +-12 deg decaying and are shaken again at local 56. LEFT index on the lower-right key from below, flicking every 10 f (local 10..50). Eyes dart
// key to key (targets change at local 8, 18, 28, 38, 48); whisper flap on "เข้าสิ เข้าสิ…" then the wail on "ดอกไหนเนี่ย!" (local 56: head drops
// back, mouth wide). Both hands five-finger `Hands3D`; the painted arms end at the wrists (`exact`, `noHand`).
export const FRAMES = 105;
const G0 = 305;
/** Rig head blinks on seed + 1; 56202 has no blink in local 0..104 (measure-p2 --blink). */
const HEAD_SEED = 56201;
const BOUNCE = peeBounce();
export const camAt = (local: number): YCam => camLine(CAM_KEYS_0, CAM_KEYS_1, local, 0, FRAMES - 1);
/** Fix 2 (viewer check draft r1: "a gold tassel at his mouth, a tangle of thin arms"): one hand only. The LEFT hand lifts the ring to eye
 *  height on screen right of his face (clear of the face and the caption band), the 13 keys fanned wide below it so each bow and toothed
 *  blade shows on its own; the RIGHT arm hangs at his side (the rig's mitten). His eyes dart over the keys. */
const UP: V3 = [0.5, 1.47, 0.72];
const PINCH_LOW: V3 = [0.36, 1.08, 0.56];
const LOOKS = [0.45, 0.7, 0.55, 0.8, 0.5, 0.65];
const RING_SCALE_SH06 = 1.5;

export const handsAt = (local: number) => {
  const pinch = mixV(PINCH_LOW, UP, seg(local, 0, 6));
  const l = specHand({gesture: 'pinch', side: 'left', forward: [-0.92, 0.25, -0.1], back: [0, 0.1, 1], base: 55880, tone: BANK_TONE, put: {landmark: LANDMARKS.pinch, at: add3(pinch, [0.02, -0.004, 0])}});
  return {pinch, l};
};

const boxOf = (v: {pts: [number, number][]}[]) => { const x = v.flatMap((m) => m.pts.map((p) => p[0])), y = v.flatMap((m) => m.pts.map((p) => p[1])); return [Math.min(...x), Math.max(...x), Math.min(...y), Math.max(...y)].map(Math.round); };

export const shot = (local: number): Pic55 => {
  const c = camAt(local), {pinch, l} = handsAt(local);
  const b = BOUNCE((G0 + local) / 30, {} as never).body!;
  const d0 = local, d1 = local - 56;
  // a smaller swing than P1 (0.21) so the fanned keys stay apart; shaken again on the wail
  const swing = 0.1 * Math.exp(-d0 / 18) * Math.sin(d0 * 0.85) + (d1 >= 0 ? 0.12 * Math.exp(-d1 / 18) * Math.sin(d1 * 0.85) : 0);
  const r0 = RING_R * 1.9;
  const ring = keyRing({centre: add3(pinch, [0, -r0, 0]), normal: [c.x - pinch[0], 0, c.z - pinch[2]], swing, lag: 1, fan: 2.9, scale: RING_SCALE_SH06, r: r0, spread: 1});
  // LEFT elbow two-bone on the cast's bones from the card's shoulder, low and out to his left, the forearm rising to the ring
  const [ub, lb] = armBones(BANK), sh = shoulderAnchors(BANK);
  const lS: V3 = add3(BANK_KEYS, [sh.l[0], sh.l[1], 0]);
  const lEl = elbowIK(lS, l.wrist, [0.7, -1, -0.05], ub, lb);
  const arms: Hand3DArm[] = [{hand: l, elbow: lEl, handOnly: true}];
  const lTo = camPoint(c, l.wrist, 0.05), lVia = camPoint(c, lEl, 0.05);
  const len = (a: V3, q: V3) => Math.hypot(a[0] - q[0], a[1] - q[1], a[2] - q[2]);
  const wail = local >= 56, back = seg(local, 54, 60) * (1 - 0.4 * seg(local, 90, 104));
  const look = LOOKS[Math.min(5, Math.max(0, Math.floor((local - 8) / 10) + 1))];
  const open = wail ? talkOpen(local, [[56, 99]], 0.95, 0.7) : talkOpen(local, [[3, 54]], 0.3, 0.08);
  const keys = keyRingVec(c, ring, {w: 3});
  return {
    paper: PORCH_PAL_GLINT.sky, label: true,
    hands3d: {cam: c, arms, ink: 0.0012},
    vec: [{pts: ringLoop(c, ring), stroke: '#8f6a1c', w: 5, closed: false, under: true}, ...keys],
    log: {thumbL: handFacing(c, l), ring: camPoint(c, ring.centre, 0.05), ringBox: boxOf(keys), palmL: camPoint(c, macroSkeleton(l).palmCentre, 0.05),
      armRatio: [len(lS, lEl) / ub, len(lEl, l.wrist) / lb].map((x) => +x.toFixed(3))},
    paint: (p: Painter) => {
      paintPorchSet(p, {cam: c, pal: PORCH_PAL_GLINT});
      const a = paintFigureAt(p, c, BANK, {at: BANK_KEYS, view: 'front', pose: 'P01', face: 'terrified',
        faceState: {sweat: true, look: wail ? [0.5, 0.05] : [look, 0.15], ...(open !== undefined ? {mouth: wail ? 'shout' : 'talk', open} : {})},
        t: headT(G0 + local), seed: HEAD_SEED, pitchCue: false, shadow: {op: 70},
        fig: {...b, nod: [0, -0.07 * back], ...(lTo ? {lArm: {to: lTo, ...(lVia ? {via: lVia} : {}), exact: true, noHand: true}} : {})},
        held: (q, an, uu) => bankLanyard(q, an, uu)});
      return {bank: a};
    },
  };
};
