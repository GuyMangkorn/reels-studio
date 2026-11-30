import {armBones} from '../../kit/cast';
import {hardFill, ell, washAt} from '../../kit/draw';
import {paintFigureAt} from '../../kit/figure-at';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {elbowIK} from '../../kit/hand-place';
import type {Painter} from '../../kit/painter';
import {add3, type V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {BANK, bankLanyard, lens} from '../cast55';
import {BAG_FLOOR, KEYHOLE, PORCH_PAL_GLINT, facingDeg, paintBagAt, paintPorchSet} from '../set-porch';
import {camLine, clamp01, hashU, headT, mix, seg, type Pic55} from '../shots55';
import {fistKeyVec, paintDoorLeaf, paintFigureRing} from '../street55';

// EDU-EP55-SHORT B02-SH03 (Boss W5.2 P2, 30 Nov 2026; EDU-EP55-BOARD-R3): "ฝรั่งเรียก อาการกุญแจเสียบประตู", [553, 644), 91 f. CAM-SIDE, ease
// in-out local 0..71, held 72..90. Bank at BANK-PROFILE (0.30, 0, 0.42) facing -z, square to the door: profile facing screen right, his RIGHT
// (near) arm straight out to the key, LEFT arm hangs, slight hunch. Legs: the kit knock is front/three-quarter only and the profile legs
// cannot lift a heel, so the bounce is the block's fallback, a body dip (kit `crouch`, about 0.01 m) every 8 f with straight legs, until
// local 72; frozen after it with a 1 px tremble. Key tip approaches the plate local 3..61 and enters 0.015 m at local 62..63 (the blade is
// drawn only to the plate face, so it reads as in the hole); stays. From local 72 the set goes to cream #f1e8d6 at 85 % over 10 f (shot
// grade); the door leaf, the lock and Bank stay fully painted, with a soft lighter spot on him. Head seed S + 502 (rig head blinks 20..23,
// in the VO pause).
export const FRAMES = 91;
const G0 = 553, S = 56300, FREEZE = 72;
const CAM0 = lens(2.20, 1.20, 0.30, -90, 0, 1000, 900), CAM1 = lens(2.05, 1.20, 0.30, -87, 0, 1000, 900);
export const camAt = (local: number): YCam => camLine(CAM0, CAM1, Math.min(local, 71), 0, 71);
export const BANK_PROFILE: V3 = [0.30, 0, 0.42];
const FACING = facingDeg(0);
/** Key tip: 0.04 m off the plate face at local 3, on it at 61, 0.015 m in at 63 (2 f), then stays. */
export const tipAt = (local: number): V3 => {
  const z = local < 62 ? mix(0.056, 0.017, seg(local, 3, 61)) : mix(0.017, 0.002, seg(local, 62, 64));
  return [KEYHOLE[0], KEYHOLE[1], z];
};

export const shot = (local: number): Pic55 => {
  const c = camAt(local), L = Math.min(local, FREEZE);
  const s = Math.sin(Math.PI * 3.75 * (L + 4) / 30), dip = Math.abs(s);
  const tremble = local > FREEZE ? 0.0012 * hashU(local, 31) : 0;
  const at: V3 = [BANK_PROFILE[0], 0, BANK_PROFILE[2] + tremble];
  const tip = tipAt(local), fist = add3(tip, [0.004, 0.004, 0.075]);
  const sh: V3 = [at[0] + 0.18, 1.38 - 0.01 * dip, at[2] - 0.03], [ub, lb] = armBones(BANK);
  const elbow = elbowIK(sh, fist, [1, -1, 0.4], ub, lb);
  const rTo = camPoint(c, fist, 0.05), rVia = camPoint(c, elbow, 0.05);
  const grade = seg(local, FREEZE, FREEZE + 9, clamp01);
  const len = (a: V3, q: V3) => Math.hypot(a[0] - q[0], a[1] - q[1], a[2] - q[2]);
  const drawTip: V3 = [tip[0], tip[1], Math.max(tip[2], 0.017)];
  return {
    paper: PORCH_PAL_GLINT.sky, label: true,
    vec: fistKeyVec(c, fist, drawTip, 0.75),
    log: {keyhole: camPoint(c, KEYHOLE, 0.05), tip: camPoint(c, tip, 0.05), feet: camPoint(c, at, 0.05), grade: +grade.toFixed(2), reach: +len(sh, fist).toFixed(3),
      armRatio: [+(len(sh, elbow) / ub).toFixed(3), +(len(elbow, fist) / lb).toFixed(3)]},
    paint: (p: Painter) => {
      paintPorchSet(p, {cam: c, pal: PORCH_PAL_GLINT});
      paintBagAt(p, c, BAG_FLOOR, -1.35, S + 850);
      if (grade > 0) {
        // picture-stage grade: the set to cream, the door leaf and lock repainted at full, a soft spot behind him
        hardFill(p.layer(0.85 * grade, S + 900), S + 901, '#f1e8d6', [[-60, -60], [1140, -60], [1140, 1980], [-60, 1980]]);
        const g = camPoint(c, add3(at, [0, 0.95, 0]), 0.05), u = camUnit(c, at);
        if (g) washAt(p, S + 940, '#fffaf0', Math.round(150 * grade), ell(g[0], g[1], 0.55 * u, 0.95 * u, 24), 0.5, 0.1);
        paintDoorLeaf(p.layer(grade, S + 920), c, PORCH_PAL_GLINT);
      }
      const a = paintFigureAt(p, c, BANK, {at, facing: FACING, pose: 'P01', face: 'scared',
        faceState: {sweat: true, eyes: 'wide', mouth: 'clench', look: [0.6, 0.1]},
        t: headT(G0 + local), seed: S + 502, pitchCue: false, shadow: {op: 70},
        fig: {crouch: 0.03 * dip, bend: 0.06, rise: 0.02,
          ...(rTo ? {rArm: {to: rTo, ...(rVia ? {via: rVia} : {}), exact: true, fist: mittenThumbSide('right', 'back')}} : {})},
        held: (q, an, uu) => bankLanyard(q, an, uu)});
      paintFigureRing(p, c, add3(fist, [0.004, -0.03, 0.006]), local, S + 600, local > FREEZE ? 0.15 : 1);
      return {bank: a};
    },
  };
};
