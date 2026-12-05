import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {figLog, lens, paintMild} from '../cast62';
import {MALL_PAL, paintMall, railGrip, signWords} from '../set-mall';
import {bump, camLine, mixV, seg, talkOpen, type Pic62} from '../shots62';

// EDU-EP62-SHORT B01-SH06 (Boss W5.2 M1, 4 Dec 2026; EDU-EP62-BOARD-R3): MILD "ตัวนี้ดับแท้ ๆ!", [268, 314), 46 f. CAM-UPFLIGHT from a few
// steps up the flight looking down (x 0.90 -> 0.85, yaw -159 -> -165, pitch -18), ease in-out local 0-45. MILD-STEP1 facing -z (toward the
// lens): RIGHT fist on the RIGHT rail at z -0.30 (the near rail and glass painted after her, `deferNear: 'all'`); RIGHT knee comes up local 8-15
// (`legKick` hip 70, knee 95: above the near rail line, M1-05) and stamps flat at local 16 (first "แท้"); LEFT index jabs down at the step 0.4 m ahead of her feet on local 22 (second "แท้")
// and holds; face angry, talk on L04 b (f271-307 = local 3-39), eyes on the step.
export const FRAMES = 46;
const G0 = 268;
// BOARD-R4 M1-05: CAM-UPFLIGHT inside the rails, so the near RIGHT rail and glass stay left of her and the knee lift and stamp show
const CAM_A = lens(0, 1.9, -1.9, 172, -18, 1000, 820), CAM_B = lens(0.02, 1.85, -1.75, 170, -18, 1000, 820);
export const camAt = (local: number): YCam => camLine(CAM_A, CAM_B, local, 0, FRAMES - 1);
const AT: V3 = [0.25, 0, -0.2], GRIP: V3 = railGrip(-0.3);
const HANG: V3 = [0.06, 0.66, -0.16], POINT: V3 = [-0.12, 0.82, -0.46];

export const shot = (local: number): Pic62 => {
  const c = camAt(local), open = talkOpen(local, [[3, 39]], 0.6, 0.15);
  // foot: up local 8-15 (ease in-out), down hard at 16; a small dip of the hips on the stamp
  const lift = local < 8 ? 0 : local < 15 ? seg(local, 8, 15) : local < 16 ? 1 - (local - 15) : 0;
  const jab = seg(local, 18, 22) + 0.15 * bump(local, 23, 2);
  return {
    paper: MALL_PAL.paper, label: true, signs: signWords(c),
    paint: (p: Painter) => {
      const m = paintMall(p, {cam: c, deferNear: 'all'});
      const u = camUnit(c, AT), rp = camPoint(c, GRIP)!, lp = camPoint(c, mixV(HANG, POINT, Math.min(1, jab)))!;
      const a = paintMild(p, c, {global: G0 + local, at: AT, facing: [0, -1], pose: 'P01', face: 'angry',
        faceState: {look: [0, 0.5], ...(open !== undefined ? {mouth: 'shout', open} : {})},
        fig: {legKick: {r: {hip: 70 * lift, knee: 95 * lift}}, rArm: {to: rp, exact: true, fist: mittenThumbSide('right', 'back')},
          lArm: {to: lp, exact: true, finger: jab > 0.5, ...(jab > 0.5 ? {fist: mittenThumbSide('left', 'back')} : {open: mittenThumbSide('left', 'back')})}}});
      m.nearRail?.();
      return {mild: figLog(a, u), grip: rp.map(Math.round), lift: Math.round(lift * 100) / 100};
    },
  };
};
