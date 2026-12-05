import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {figLog, lens, paintMild} from '../cast62';
import {MALL_PAL, paintMall, railGrip, signWords} from '../set-mall';
import {camLine, easeOut, type Pic62} from '../shots62';

// EDU-EP62-SHORT B01-SH04 (Boss W5.2 M1, 4 Dec 2026; EDU-EP62-BOARD-R3): "ไม่มีใครผลักหรอก… บันไดนิ่งสนิท", [142, 222), 80 f. Deadpan wide
// (CL02 plant). CAM-FLIGHT-LOW3Q (z 2.60 -> 2.47), ease-out local 0-46 to a stop on "บันไดนิ่งสนิท", held 46-79. Mild back view at MILD-STEP1
// sways forward and back about the ankles two cycles (local 0-36, 36-72, forward at 9 and 45; lean +-0.09 rad, the feet stay planted), still
// from 72; RIGHT fist on the RIGHT rail at z -0.35, LEFT arm out to the side at shoulder height. Nothing else moves.
export const FRAMES = 80;
const G0 = 142;
const CAM_A = lens(-0.9, 0.6, 2.6, 10, 14, 1000, 880), CAM_B = lens(-0.88, 0.6, 2.47, 10, 14, 1000, 880);
export const camAt = (local: number): YCam => camLine(CAM_A, CAM_B, local, 0, 46, easeOut);
const AT: V3 = [0.25, 0, -0.2], GRIP: V3 = railGrip(-0.35), OUT: V3 = [-0.3, 1.32, -0.26];
/** Sway: lean in radians, + = forward (up the flight). */
export const swayAt = (local: number) => (local < 72 ? 0.09 * Math.sin((2 * Math.PI * local) / 36) : 0);

export const shot = (local: number): Pic62 => {
  const c = camAt(local), lean = swayAt(local);
  return {
    paper: MALL_PAL.paper, label: true, signs: signWords(c),
    paint: (p: Painter) => {
      paintMall(p, {cam: c});
      const u = camUnit(c, AT), rp = camPoint(c, GRIP)!, lp = camPoint(c, [OUT[0], OUT[1] - 0.03 * Math.sin((2 * Math.PI * local) / 36), OUT[2]])!;
      const a = paintMild(p, c, {global: G0 + local, at: AT, facing: [0, -1], pose: 'P01', face: 'worried',
        fig: {lean, rArm: {to: rp, exact: true, fist: mittenThumbSide('right', 'back')}, lArm: {to: lp, exact: true, open: mittenThumbSide('left', 'back')}}});
      return {mild: figLog(a, u), grip: rp.map(Math.round), lean: Math.round(lean * 100) / 100};
    },
  };
};
