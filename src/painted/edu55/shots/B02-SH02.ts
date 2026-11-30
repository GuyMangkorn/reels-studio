import {armBones} from '../../kit/cast';
import {paintFigureAt} from '../../kit/figure-at';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {elbowIK} from '../../kit/hand-place';
import type {Painter} from '../../kit/painter';
import {add3, scale3, type V3} from '../../kit/space';
import {camPoint, type YCam} from '../../kit/ycam';
import {BANK_WIDE, bankLanyard, lens} from '../cast55';
import {peeBounce} from '../pee-dance';
import {BANK_KEY, PORCH_PAL_GLINT, facingDeg, frameOf, paintPorchSet} from '../set-porch';
import {camLine, headT, talkOpen, type Pic55} from '../shots55';
import {KEY_OFF, tipAt} from './B02-SH01';

// EDU-EP55-SHORT B02-SH02 (Boss W5.2 P2, 30 Nov 2026; EDU-EP55-BOARD-R3): BANK "มีชื่อด้วย!?", [509, 553), 44 f. CAM-LOCK3Q-CU, the same axis as
// B02-SH01 closer (a cut-in), linear creep local 0..43. Bank as B02-SH01's end: feet BANK_KEY, body at the 62 deg twist, eyes to the lens,
// frozen at B02-SH01's stop pose until local 8, then the bounce restarts from that phase (every 8 f: shoulders jiggle under the frame).
// Head seed S + 501 (the rig head, seed + 1, has no blink in this shot). Indignant: brows up, wide eyes, shout flap on L06 (f512..546 = local 3..37). Arms as B02-SH01's end (key, belly), out of frame.
export const FRAMES = 44;
const G0 = 509, S = 56200;
const BOUNCE = peeBounce({hz: 3.75, dip: 0.02});
const CAM0 = lens(-0.58, 1.52, 0.25, 106, 0, 1100, 740), CAM1 = lens(-0.55, 1.52, 0.27, 106, 0, 1100, 740);
export const camAt = (local: number): YCam => camLine(CAM0, CAM1, local, 0, FRAMES - 1, (t) => t);
const FACING = facingDeg(-62);

export const shot = (local: number): Pic55 => {
  const c = camAt(local), {right, fwd} = frameOf(FACING);
  // B02-SH01 froze at its local 65 (phase 65 + 4); the jiggle resumes from there at local 8
  const b = BOUNCE((69 + Math.max(0, local - 8)) / 30, {} as never).body!;
  const tip = tipAt(98), fist = add3(tip, KEY_OFF);
  const sh = add3(BANK_KEY, add3(scale3(right, 0.18), [0, 1.4, 0])), [ub, lb] = armBones(BANK_WIDE);
  const elbow = elbowIK(sh, fist, add3(scale3(right, 0.4), [0, -1, 0]), ub, lb);
  const belly: V3 = add3(BANK_KEY, add3(add3(scale3(fwd, 0.17), scale3(right, -0.05)), [0, 0.95, 0]));
  const rTo = camPoint(c, fist, 0.05), rVia = camPoint(c, elbow, 0.05), lTo = camPoint(c, belly, 0.05);
  const open = talkOpen(local, [[3, 37]], 0.85, 0.35);
  return {
    paper: PORCH_PAL_GLINT.sky, label: true,
    paint: (p: Painter) => {
      paintPorchSet(p, {cam: c, pal: PORCH_PAL_GLINT});
      const a = paintFigureAt(p, c, BANK_WIDE, {at: BANK_KEY, facing: FACING, pose: 'P01', face: 'shock',
        faceState: {brow: 'up', eyes: 'wide', sweat: true, look: [0.1, 0], ...(open !== undefined ? {mouth: 'shout', open} : {mouth: 'o'})},
        t: headT(G0 + local), seed: S + 501, pitchCue: false, shadow: {op: 70},
        fig: {...b, knock: b.knock, lean: -0.07 + (b.lean ?? 0), rise: 0.025 + (b.rise ?? 0), headCock: 6,
          ...(rTo ? {rArm: {to: rTo, ...(rVia ? {via: rVia} : {}), exact: true, fist: mittenThumbSide('right', 'back')}} : {}),
          ...(lTo ? {lArm: {to: lTo, exact: true, open: mittenThumbSide('left', 'back')}} : {})},
        held: (q, an, uu) => bankLanyard(q, an, uu)});
      return {bank: a};
    },
  };
};
