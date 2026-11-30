import {armBones} from '../../kit/cast';
import {paintFigureAt} from '../../kit/figure-at';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {elbowIK} from '../../kit/hand-place';
import type {Painter} from '../../kit/painter';
import {add3, scale3, type V3} from '../../kit/space';
import {camPoint, type YCam} from '../../kit/ycam';
import {BANK_WIDE, bankLanyard, lens} from '../cast55';
import {peeBounce} from '../pee-dance';
import {BAG_FLOOR, BANK_KEY, KEYHOLE, PORCH_PAL_GLINT, facingDeg, frameOf, paintBagAt, paintPorchSet} from '../set-porch';
import {camLine, easeOut, headT, hashU, mix, seg, type Pic55} from '../shots55';
import {fistKeyVec, paintFigureRing} from '../street55';

// EDU-EP55-SHORT B02-SH01 (Boss W5.2 P2, 30 Nov 2026; EDU-EP55-BOARD-R3): "ปวดจนเล็ดตอนไขประตูบ้านเนี่ย มีชื่อจริง ๆ นะ", [410, 509), 99 f.
// CAM-LOCK3Q-R from the hinge side (lock screen left, Bank facing screen left), ease in-out local 0..98, hy 980. Bank at BANK_KEY facing 52 deg
// toward -x (26 deg from this lens), knock-knees bouncing every 8 f (`peeBounce` 3.75 lifts/s, phase +4 f as B01-SH01) until local 65, then
// frozen mid-bounce. Head seed S + 499: the rig head (seed + 1) does not blink in this shot (S + 500 blinked on the snap, local 64..67). RIGHT mitten fist on the key at the plate (two-bone elbow on `armBones`, pole out and down), key swap + 0.02 m jab at
// local 6, 30, 50 (4 f each); LEFT mitten on his lower belly. Snap at local 65: eyes keyhole -> lens over 2 f, body twists on planted feet
// 52 -> 62 deg over 65..71 (eased out, 1-frame overshoot to 63), `headCock` jolt 6 deg over 65..68, held. Bag lies at BAG_FLOOR.
export const FRAMES = 99;
const G0 = 410, S = 56100, STOP = 65;
const BOUNCE = peeBounce({hz: 3.75, dip: 0.02});
const CAM0 = lens(-1.40, 1.30, 0.12, 102, -3, 750, 980), CAM1 = lens(-1.34, 1.30, 0.14, 104, -3, 750, 980);
export const camAt = (local: number): YCam => camLine(CAM0, CAM1, local, 0, FRAMES - 1);
/** World facing angle (deg from -z toward +x): -52 to the snap, then the twist with its overshoot. */
export const twistDeg = (local: number) => (local < STOP ? -52 : local >= 71 ? -62 : mix(-52, -63, seg(local, STOP, 70, easeOut)));
const TRIES = [6, 30, 50];
/** Key tip at the plate: each try lands a little off the keyhole (scrapes), with a 0.02 m jab toward the door over its 4 frames. */
export const tipAt = (local: number): V3 => {
  const n = TRIES.filter((t) => local >= t).length, jab = TRIES.some((t) => local >= t && local < t + 4) ? 0.02 * Math.sin(Math.PI * (local - TRIES.find((t) => local >= t && local < t + 4)!) / 4) : 0;
  return [0.395 + 0.008 * hashU(n, 7), 1.05 + 0.012 * hashU(n, 9), 0.03 - jab];
};
export const KEY_OFF: V3 = [0.012, 0.004, 0.075];

export const bodyAt = (local: number) => {
  const b = BOUNCE((Math.min(local, STOP) + 4) / 30, {} as never).body!;
  const facing = facingDeg(twistDeg(local)), {right, fwd} = frameOf(facing);
  return {b, facing, right, fwd};
};

export const shot = (local: number): Pic55 => {
  const c = camAt(local), {b, facing, right, fwd} = bodyAt(local);
  const tip = tipAt(local), fist = add3(tip, KEY_OFF);
  const sh = add3(BANK_KEY, add3(scale3(right, 0.18), [0, 1.4, 0])), [ub, lb] = armBones(BANK_WIDE);
  const elbow = elbowIK(sh, fist, add3(scale3(right, 0.4), [0, -1, 0]), ub, lb);
  const belly: V3 = add3(BANK_KEY, add3(add3(scale3(fwd, 0.17), scale3(right, -0.05)), [0, 0.95, 0]));
  const rTo = camPoint(c, fist, 0.05), rVia = camPoint(c, elbow, 0.05), lTo = camPoint(c, belly, 0.05);
  const snap = seg(local, STOP, STOP + 2), cock = local < STOP ? 0 : local < 67 ? mix(0, 7, seg(local, STOP, 67)) : local < 68 ? 6.5 : 6;
  const len = (a: V3, q: V3) => Math.hypot(a[0] - q[0], a[1] - q[1], a[2] - q[2]);
  return {
    paper: PORCH_PAL_GLINT.sky, label: true,
    vec: fistKeyVec(c, fist, tip, 0.62),
    log: {facing: twistDeg(local), keyhole: camPoint(c, KEYHOLE, 0.05), knees: camPoint(c, [BANK_KEY[0], 0.36, BANK_KEY[2]], 0.05), feet: camPoint(c, BANK_KEY, 0.05),
      armRatio: [+(len(sh, elbow) / ub).toFixed(3), +(len(elbow, fist) / lb).toFixed(3)], heel: [b.knock?.heel?.r, b.knock?.heel?.l]},
    paint: (p: Painter) => {
      paintPorchSet(p, {cam: c, pal: PORCH_PAL_GLINT});
      const a = paintFigureAt(p, c, BANK_WIDE, {at: BANK_KEY, facing, pose: 'P01', face: local < STOP ? 'worried' : 'surprised',
        faceState: {brow: 'up', eyes: 'wide', mouth: local < STOP ? 'clench' : 'o', sweat: true, look: [mix(-0.8, 0.1, snap), mix(0.05, 0, snap)]},
        t: headT(G0 + local), seed: S + 499, pitchCue: false, shadow: {op: 70},
        fig: {...b, knock: b.knock, lean: -0.07 + (b.lean ?? 0), rise: 0.025 + (b.rise ?? 0), headCock: cock,
          ...(rTo ? {rArm: {to: rTo, ...(rVia ? {via: rVia} : {}), exact: true, fist: mittenThumbSide('right', 'back')}} : {}),
          ...(lTo ? {lArm: {to: lTo, exact: true, open: mittenThumbSide('left', 'back')}} : {})},
        held: (q, an, uu) => bankLanyard(q, an, uu)});
      paintFigureRing(p, c, add3(fist, [0.006, -0.03, 0.01]), local, S + 600, local < STOP ? 1 : 0.3);
      paintBagAt(p, c, BAG_FLOOR, -1.35, S + 850);
      return {bank: a};
    },
  };
};
