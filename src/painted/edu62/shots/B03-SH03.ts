import type {ExpressionId} from '../../kit/expressions';
import {viewAtCam} from '../../kit/figure-at';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {shoulderWorld, type ReachTarget3D} from '../../kit/interact-3d';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {RESEARCHER, VOLUNTEER, armRatio, figLog, lens} from '../cast62';
import {clipTo, counterTo, FACE_X, flatSteps, labGait, mixReach, paintResearcher, paintVolunteer, reachRatio, walkArm} from '../cast-lab62';
import {armBones} from '../../kit/cast';
import {LAB_PAL, paintLab} from '../set-lab';
import {camLine, easeIn, easeOut, mix, mixV, seg, type Pic62} from '../shots62';

// EDU-EP62-SHORT B03-SH03 (Boss W5.2 batch L, 5 Dec 2026; EDU-EP62-BOARD-R4): "ขึ้นแท่นที่หยุด ตัวก็เซไปข้างหน้า", [663, 734), 71 f.
// CAM-LAB-SIDE2 (0.90, 1.20, 3.20) -> (0.90, 1.20, 3.00), yaw -4, pitch 0, f 900, hy 880, push ease-in local 0-40, held to 70. Sled still at x 0.
// RESEARCHER (-1.05, 0, -1.20) (board -1.30, BL-06) facing +x: LEFT fist (holding the counter) thumps the rocker at (-1.40, 1.02, -1.30) on local 2 (switch off,
// green lamp dark from local 3), LEFT thumbs-up in front at shoulder height local 6-14 (P29 on the LEFT), back to the waist by 22; RIGHT
// clipboard throughout. VOLUNTEER from feet x -0.05: LEFT foot onto the still sled at x 0.50 on local 14 ("ที่หยุด"), RIGHT at 1.00 on 26 (board silent; a 0.50 m stride, so the lurch stance reads as P39's);
// the lurch on "เซ" local 37: P39 side body fields (lean 0.06 -> 0.55 by local 40, nod -0.1) on the planted gait legs, LEFT (far, the rail
// side) fist onto the fake handrail ahead of his chest at (1.20, 1.10, -0.65) (board 0.75: hidden behind his hip from this lens, BL-02) local 37-40, RIGHT (near) arm flung back, open; half-recovers to lean 0.42 by
// local 70 (as Mild in B01-SH02, 0.55 -> 0.40). Faces: researcher neutral; volunteer neutral -> surprised (14) -> scared (37).
// Walking line z -0.10 (board z 0): from z 0 the rail is 1.01-1.11 x his arm (0.54 m) away at the lurch; 0.88-0.96 from z -0.10 (BL-02).
export const FRAMES = 71;
const G0 = 663, P = 12, ZV = -0.1, LURCH = 37;
// BL-03: f 900 -> 920 so the volunteer stays >= 480 px on every frame (464 px at local 0 with f 900)
// BL-05: picture shift hy 880 -> 822, cx -30 (no perspective change) so his head at the cut (local 70) sits at about x 604 y 697, Mild's
// head in B03-SH04 (match cut VD62-08; with the board lens it was x 634 y 755)
const CAM_A = {...lens(0.9, 1.2, 3.2, -4, 0, 920, 822), cx: -30}, CAM_B = {...lens(0.9, 1.2, 3.0, -4, 0, 920, 822), cx: -30};
export const camAt = (local: number): YCam => camLine(CAM_A, CAM_B, local, 0, 40, easeIn);
const STEPS = flatSteps([['l', 14, 0.5], ['r', 26, 1.0]], P, ZV);
const START = {r: [0.1, 0.15, ZV] as V3, l: [-0.2, 0.15, ZV] as V3};
const RES_AT: V3 = [-1.05, 0, -1.2], SWITCH: V3 = [-1.4, 1.07, -1.29], RAIL: V3 = [1.2, 1.1, -0.65];
/** The researcher's LEFT wrist: counter at the waist -> switch (local 2) -> thumbs-up at shoulder height (6-14) -> waist (22). */
const THUMB: V3 = [RES_AT[0] + 0.3, 1.2, RES_AT[2] - 0.1];
const resLeft = (l: number): V3 => l < 2 ? mixV(counterTo(RES_AT), SWITCH, seg(l, 0, 2, easeIn)) : l < 4 ? SWITCH : l < 14 ? mixV(SWITCH, THUMB, seg(l, 4, 7))
  : mixV(THUMB, counterTo(RES_AT), seg(l, 14, 22));

const leanAt = (l: number) => l < LURCH ? 0.06 : l < 50 ? mix(0.06, 0.55, seg(l, LURCH, 40, easeOut)) : mix(0.55, 0.42, seg(l, 50, 70));

export const shot = (local: number): Pic62 => {
  const c = camAt(local), g = labGait(STEPS, START, local, 0), lean = leanAt(local), u01 = seg(local, LURCH, 40, easeOut);
  const face: ExpressionId = local < 14 ? 'neutral' : local < LURCH ? 'surprised' : 'scared';
  // LEFT (far, rail side): walk swing -> fist on the fake rail; RIGHT (near): walk swing -> flung back and a little out, open
  const sh = shoulderWorld(VOLUNTEER, g.at, FACE_X, 'r', {}, lean), [b1, b2] = armBones(VOLUNTEER), A = 0.85 * (b1 + b2), th = 1.0;
  const back: ReachTarget3D = {to: [sh[0] - Math.sin(th) * A, sh[1] - Math.cos(th) * A, sh[2] + 0.12], pole: [0.3, -0.9, 0.3], hand: {open: mittenThumbSide('right', 'back')}};
  const rail: ReachTarget3D = {to: RAIL, pole: [-0.2, -0.9, -0.3], hand: {fist: mittenThumbSide('left', 'back')}};
  const reachR = local < LURCH ? walkArm(g, 'r', lean) : mixReach(walkArm(g, 'r', lean), back, u01);
  const reachL = local < LURCH ? walkArm(g, 'l', lean) : mixReach(walkArm(g, 'l', lean), rail, u01, 0.99);
  return {
    paper: LAB_PAL.paper, label: true,
    paint: (p: Painter) => {
      paintLab(p, {cam: c, sled: 0, figures: false, streaks: false, lamp: local < 3, switchOff: local >= 2});
      const R = paintResearcher(p, c, {at: RES_AT, global: G0 + local, rTo: clipTo(RES_AT), lTo: resLeft(local), thumbUp: local >= 6 && local < 16, look: [0.5, 0]});
      // F2-05: eyes open local 37-44: the head clock holds at local 36 (open) so the 4-frame blink cannot fall on the lurch
      const V = paintVolunteer(p, c, {gait: g, global: G0 + (local >= 37 && local <= 44 ? 36 : local), lean, face, reachR, reachL, nod: -0.1 * u01, look: local < LURCH ? [0.4, 0] : [0.3, 0.4]});
      const u = camUnit(c, [g.at[0], 1.0, g.at[2]]), ur = camUnit(c, [RES_AT[0], 1.0, RES_AT[2]]);
      return {vol: {...figLog(V.anchors, u), arm: armRatio(V.anchors, u, VOLUNTEER)}, res: {...figLog(R.anchors, ur), arm: armRatio(R.anchors, ur, RESEARCHER)},
        lean100: Math.round(lean * 100), atXmm: Math.round(g.at[0] * 1000), feet: {r: Math.round(V.feet.r[0] * 1000), l: Math.round(V.feet.l[0] * 1000), sr: V.swing.r < 0, sl: V.swing.l < 0},
        reach100: {rail: 100 * reachRatio(VOLUNTEER, g.at, 'l', RAIL, lean), sw: 100 * reachRatio(RESEARCHER, RES_AT, 'l', SWITCH), up: 100 * reachRatio(RESEARCHER, RES_AT, 'l', THUMB)},
        railPx: camPoint(c, RAIL)?.map(Math.round), view: viewAtCam(c, {at: g.at, facing: FACE_X})};
    },
  };
};
