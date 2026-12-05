import {mittenThumbSide} from '../../kit/hand-gestures';
import {shoulderWorld} from '../../kit/interact-3d';
import {armBones} from '../../kit/cast';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {MILD, figLog, lens, paintMild} from '../cast62';
import {MALL_PAL, paintMall, railGrip, signWords} from '../set-mall';
import {camLine, facingDeg, mixP, seg, talkOpen, type Pic62} from '../shots62';

// EDU-EP62-SHORT B02-SH02 (Boss W5.2 M1, 4 Dec 2026; EDU-EP62-BOARD-R3): MILD "บันไดเสีย… ไม่ใช่ขาฉัน!", [464, 537), 73 f. CAM-LANDING-3Q
// (x -0.60 -> -0.55, yaw 25 -> 18), ease in-out local 0-72. MILD-STEP1, body facing the lens turned 20 deg toward the flight (world yaw 225);
// RIGHT hand leaves the rail local 0-10 into the P41 point up the flight (aimed on screen at the top of the flight, finger); LEFT fist on the hip (P09 one side,
// from local 0: open item M1-06); face happy, talk on L06 (f467-530 = local 3-66), brows up and eyes up the flight from local 31.
export const FRAMES = 73;
const G0 = 464;
const CAM_A = lens(-0.6, 1.4, 1.6, 25, 0, 1050, 820), CAM_B = lens(-0.55, 1.4, 1.5, 18, 0, 1050, 820);
export const camAt = (local: number): YCam => camLine(CAM_A, CAM_B, local, 0, FRAMES - 1);
const AT: V3 = [0.25, 0, -0.2], FACING = facingDeg(225), AIM_TOP: V3 = [0, 4.0, -7.6];
const [B1, B2] = armBones(MILD);
const SH = shoulderWorld(MILD, AT, FACING, 'r');

export const shot = (local: number): Pic62 => {
  const c = camAt(local), open = talkOpen(local, [[3, 66]], 0.6, 0.15), up = local >= 31;
  const go = seg(local, 0, 10);
  return {
    paper: MALL_PAL.paper, label: true, signs: signWords(c),
    paint: (p: Painter) => {
      paintMall(p, {cam: c});
      const u = camUnit(c, AT), sh = camPoint(c, SH)!, top = camPoint(c, AIM_TOP, 0.05) ?? [120, 520];
      // the point is aimed on screen at the top of the flight (a world aim up the flight foreshortens to a raised fist from this lens, v1)
      const dx = top[0] - sh[0], dy = top[1] - sh[1], dl = Math.hypot(dx, dy), L = 0.95 * (B1 + B2) * u, pt: [number, number] = [sh[0] + (dx / dl) * L, sh[1] + (dy / dl) * L];
      const rp = mixP(camPoint(c, railGrip(-0.3))!, pt, go);
      const a = paintMild(p, c, {global: G0 + local, at: AT, facing: FACING, pose: 'P09', face: 'happy',
        faceState: {...(up ? {brow: 'up', look: [-0.5, -0.4]} : {look: [0, 0]}), ...(open !== undefined ? {mouth: 'talk', open} : {})},
        fig: {rArm: {to: rp, exact: true, finger: go > 0.6, fist: mittenThumbSide('right', 'back')}}});
      return {mild: figLog(a, u), point: pt.map(Math.round), top: top.map(Math.round)};
    },
  };
};
