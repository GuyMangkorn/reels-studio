import {armBones} from '../../kit/cast';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {figLog, lens, MILD, paintMild, RIDER1, RIDER2} from '../cast62';
import {armTo, paintRider, riderAt, riderLevel, RUN62} from '../climb62';
import {shoulderWorld} from '../../kit/interact-3d';
import {MALL_PAL, paintMall, signWords} from '../set-mall';
import {bump, mix, seg, talkOpen, type Pic62} from '../shots62';

// EDU-EP62-SHORT B03-SH05 (Boss W5.2 batch R, 5 Dec 2026; EDU-EP62-BOARD-R4): MILD "ฉันเพิ่งลงจากตัวที่วิ่ง!", [750, 808), 58 f.
// CAM-OTS-RUN (0.60, 1.55, -1.05), yaw 180, pitch -12, hy 820, zoom f 900 -> 980 ease in-out local 0-57. MILD-STEP1 (0.25, 0, -0.25) turned to
// face +z (down to the landing), seen from behind over her LEFT shoulder (lost profile); LEFT arm `new: point-down` at the running flight's top
// comb (0, 0, 4.0) (built as a down-forward point at her left side, R-02), pointing from local 0, the jab on "ที่วิ่ง" local 27-31 and held; face shock, talk on L09 b (f753-801 = local 3-51).
// RIGHT arm: hangs at rest (AN14), not on the rail: facing +z the RIGHT rail (x 0.62) is on her LEFT, 0.55 m across behind her back, and the
// LEFT rail is 0.67 m to her right, both out of reach (open item R-01 for Film). Riders (K0-09) at x -0.25, z 7.5 and 8.7 at local 0, P01
// still, carried by `carryV(RUN62, t)`; t = global / 30 for the RUN flight.
export const FRAMES = 58;
const G0 = 750, tW = (l: number) => (G0 + l) / 30;
const AT: V3 = [0.25, 0, -0.25], FACING: [number, number] = [0, 1], COMB: V3 = [0, 0, 4.0];
const [B1, B2] = armBones(MILD);
export const camAt = (l: number): YCam => lens(0.45, 1.55, -1.05, 180, -12, mix(820, 893, seg(l, 0, 57)), 820);
const RIDERS = [{def: RIDER1, m: riderLevel(RUN62, 7.5, tW(0)), seed: 62700}, {def: RIDER2, m: riderLevel(RUN62, 8.7, tW(0)), seed: 62750}] as const;

export const shot = (local: number): Pic62 => {
  const c = camAt(local), t = tW(local), open = talkOpen(local, [[3, 51]], 0.6, 0.15);
  const reach = 0.9 + 0.04 * (seg(local, 27, 31) - bump(local, 33, 3)); // F2-03: reach 90 % (jab +4 %)
  return {
    paper: MALL_PAL.paper, label: true, signs: signWords(c),
    paint: (p: Painter) => {
      const m = paintMall(p, {cam: c, t, deferRunNear: true});
      // riders far first (they are 8-9 m from the lens, Mild 0.8 m)
      const rd = RIDERS.map((r) => ({...r, at: riderAt(RUN62, r.m, -0.25, t)})).sort((a, b) => b.at[2] - a.at[2])
        .map((r) => ({z: Math.round(r.at[2] * 100) / 100, a: paintRider(p, c, r.def, r.at, G0 + local, r.seed)}));
      m.runNear?.();
      const g = camPoint(c, AT)!, u = camUnit(c, AT);
      // LEFT point (open item R-02): the comb projects about 90 px from her LEFT shoulder, so an aim at it is end-on from this lens; the arm goes
      // down and forward at her left side (3D two-bone arm, `armTo`), hand 0.6 m from the shoulder toward the landing, index on, so it reads "down there"
      const sh = shoulderWorld(MILD, AT, FACING, 'l'), dir = [Math.sin(0.698), 0, Math.cos(0.698)], n = Math.hypot(...dir), L = reach * (B1 + B2); // F2-03: shoulder height, 40 deg outward from +z toward the comb
      const hw: V3 = [sh[0] + (dir[0] / n) * L, sh[1] + (dir[1] / n) * L, sh[2] + (dir[2] / n) * L];
      const la = armTo(c, MILD, AT, FACING, 'l', {to: hw, hand: {fist: mittenThumbSide('left', 'back')}}), lArm = la && {...la, finger: true};
      const cq = camPoint(c, COMB)!, lp = camPoint(c, hw)!;
      const a = paintMild(p, c, {global: G0 + local, at: AT, facing: FACING, pose: 'P01', face: 'shock', backQuarter: false, pitchCue: false,
        faceState: open !== undefined ? {mouth: 'talk', open} : {},
        fig: lArm ? {lArm} : {}});
      return {mild: figLog(a, u), comb: cq.map(Math.round), point: lp.map(Math.round), shoulderPx: camPoint(c, sh)?.map(Math.round), riders: rd.map((r) => ({z: r.z, h: r.a ? Math.round(r.a.bottom - r.a.top) : null, top: r.a ? Math.round(r.a.top) : null}))};
    },
  };
};
