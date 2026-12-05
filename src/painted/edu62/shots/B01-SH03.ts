import {mittenThumbSide} from '../../kit/hand-gestures';
import type {ExpressionId} from '../../kit/expressions';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {figLog, lens, paintMild} from '../cast62';
import {MALL_PAL, paintMall, railGrip, signWords} from '../set-mall';
import {camLine, easeOut, facingDeg, mixV, seg, talkOpen, type Pic62} from '../shots62';

// EDU-EP62-SHORT B01-SH03 (Boss W5.2 M1, 4 Dec 2026; hand swap rebuilt 5 Dec 2026 to EDU-EP62-BOARD-R4 M1-03): MILD "ว้าย! เมื่อกี้ใครผลักเรา!",
// [77, 142), 65 f, label on from f80. CAM-LANDING-FRONT (z 2.10 -> 1.95, yaw 0 -> -6), ease in-out local 0-64. MILD-STEP1: back to the lens
// on the rail, she turns on the spot toward the rail to face the lens over local 4-12 on "ว้าย" (world yaw 0 -> 90 -> 180, the eight view cues
// back -> back 3/4 -> profile -> front 3/4 -> front). Hand swap: the RIGHT fist holds the RIGHT rail at z -0.30 local 0-9; the LEFT hand
// leaves its hang at local 5 and takes the rail beside it at z -0.18 by local 8 (both on the rail at yaw about 90); the RIGHT lets go at
// local 9 and comes up palm up at chest height (screen left) local 12-18. No arm crosses the chest (AN13). Face scared -> angry on "ใครผลัก"
// (local 34), talk on L02 (f80-135 = local 3-58), eyes past the lens.
export const FRAMES = 65;
const G0 = 77;
const CAM_A = lens(0.35, 1.38, 2.1, 0, 0, 1000, 900), CAM_B = lens(0.35, 1.38, 1.95, -6, 0, 1000, 900);
export const camAt = (local: number): YCam => camLine(CAM_A, CAM_B, local, 0, FRAMES - 1);
const AT: V3 = [0.25, 0, -0.2], R_GRIP: V3 = railGrip(-0.3), L_GRIP: V3 = railGrip(-0.18);
/** RIGHT palm up at chest height after the turn (facing +z, so her RIGHT is -x: screen left). */
const R_PALM: V3 = [-0.14, 1.06, 0.12];
/** LEFT hand hanging beside the hip for body yaw `deg` (kit facing: 0 = -z; her right = [cos, sin]). */
const hangL = (deg: number): V3 => { const a = (deg * Math.PI) / 180; return [AT[0] - 0.2 * Math.cos(a) + 0.03 * Math.sin(a), 0.66, AT[2] - 0.2 * Math.sin(a) - 0.03 * Math.cos(a)]; };

export const shot = (local: number): Pic62 => {
  const c = camAt(local), turn = seg(local, 4, 12), yaw = 180 * turn, facing = facingDeg(yaw);
  const face: ExpressionId = local < 34 ? 'scared' : 'angry', open = talkOpen(local, [[3, 58]], 0.6, 0.15);
  const rOff = seg(local, 9, 16, easeOut), lOn = seg(local, 5, 8);
  return {
    paper: MALL_PAL.paper, label: true, signs: signWords(c),
    paint: (p: Painter) => {
      paintMall(p, {cam: c});
      const u = camUnit(c, AT), rp = camPoint(c, mixV(R_GRIP, R_PALM, rOff))!, lp = camPoint(c, mixV(hangL(yaw), L_GRIP, lOn))!;
      const a = paintMild(p, c, {global: G0 + local, at: AT, facing, pose: 'P01', face,
        faceState: {look: [0.12, 0.05], ...(open !== undefined ? {mouth: 'talk', open} : {})},
        fig: {rArm: local < 10 ? {to: rp, exact: true, fist: mittenThumbSide('right', 'back')} : {to: rp, exact: true, open: mittenThumbSide('right', 'palm')},
          ...(local >= 5 ? {lArm: {to: lp, exact: true, ...(local >= 8 ? {fist: mittenThumbSide('left', 'back')} : {open: mittenThumbSide('left', 'back')})}} : {})}});
      return {mild: figLog(a, u), rHandTo: rp.map(Math.round), lHandTo: lp.map(Math.round), yaw: Math.round(yaw)};
    },
  };
};
