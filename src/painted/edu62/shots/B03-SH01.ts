import type {Painter} from '../../kit/painter';
import {viewAtCam} from '../../kit/figure-at';
import {camUnit, type YCam} from '../../kit/ycam';
import {RESEARCHER, VOLUNTEER, armRatio, figLog, lens} from '../cast62';
import {clipTo, counterTo, FACE_X, flatSteps, labGait, paintResearcher, paintVolunteer, sledAt, walkArm} from '../cast-lab62';
import {LAB_PAL, paintLab} from '../set-lab';
import {camLine, mix, seg, type Pic62} from '../shots62';
import type {V3} from '../../kit/space';

// EDU-EP62-SHORT B03-SH01 (Boss W5.2 batch L, 5 Dec 2026; EDU-EP62-BOARD-R4): "นักวิจัยให้คนเดินบนแท่นเลื่อนในห้องแล็บ", [537, 617), 80 f.
// CAM-LAB-WIDE (0.60, 1.25, 3.40) -> (1.40, 1.25, 3.30), yaw 0 -> -4, pitch -3, f 1000, hy 820, truck ease in-out local 0-79.
// VOLUNTEER walks +x from feet x -1.20 (four steps of 0.30 m, footfalls local 11, 21, 31, 41, 0.9 m/s, arms swinging opposite), the RIGHT
// foot lands on the sled at local 41 ("แท่นเลื่อน", f578); the sled starts at local 38 (ramp to 1.0 m/s over 12 f) and carries him while he
// keeps walking (sled-frame steps 0.15 m, local 51, 61, 71), body x about 1.7 at local 79; light forward lean 0.06 -> 0.09. RESEARCHER at
// (-1.05, 0, -1.20) (board -1.30, BL-06) facing +x: RIGHT fist clipboard at 1.1 m, LEFT fist tally counter at the waist (LF62-11), watching him. No text.
export const FRAMES = 80;
const G0 = 537, SLED0 = 38, P = 10;
// F2-04 (Film fixlist round 2): lens truck x -0.60 from the boarded value (0.60 -> 0.00, 1.40 -> 0.80), same yaw, pitch, f: the volunteer clears the left edge at local 0
const CAM_A = lens(0.0, 1.25, 3.4, 0, -3, 1000, 820), CAM_B = lens(0.8, 1.25, 3.3, -4, -3, 1000, 820);
export const camAt = (local: number): YCam => camLine(CAM_A, CAM_B, local, 0, FRAMES - 1);
const STEPS = flatSteps([['l', 11, -0.75], ['r', 21, -0.45], ['l', 31, -0.15], ['r', 41, 0.14, true], ['l', 51, 0.3, true], ['r', 61, 0.45, true], ['l', 71, 0.6, true]], P, 0);
const START = {r: [-1.05, 0.15, 0] as V3, l: [-1.35, 0.15, 0] as V3};
// BL-06: researcher x -1.30 -> -1.05 (at -1.30 she stood inside the control box's footprint, x -1.65..-1.15, and the rocker was 0.12 m from
// her shoulder); she now stands at the box's right side, the rocker behind her LEFT hand (B03-SH03).
const RES_AT: V3 = [-1.05, 0, -1.2];

export const shot = (local: number): Pic62 => {
  const c = camAt(local), s = sledAt(local, SLED0), g = labGait(STEPS, START, local, s), lean = mix(0.06, 0.09, seg(local, 41, 52));
  return {
    paper: LAB_PAL.paper, label: true,
    paint: (p: Painter) => {
      paintLab(p, {cam: c, sled: s, figures: false, streaks: s > 0.02});
      const R = paintResearcher(p, c, {at: RES_AT, global: G0 + local, rTo: clipTo(RES_AT), lTo: counterTo(RES_AT), look: [0.5, 0]});
      const V = paintVolunteer(p, c, {gait: g, global: G0 + local, lean, face: 'neutral', reachR: walkArm(g, 'r', lean), reachL: walkArm(g, 'l', lean), look: [0.4, 0]});
      const u = camUnit(c, [g.at[0], 1.0, g.at[2]]), ur = camUnit(c, [RES_AT[0], 1.0, RES_AT[2]]);
      // planted foot against what carries it (sled frame for a foot on the sled, world for the platform): constant between landings
      const rel = (k: 'r' | 'l') => V.swing[k] < 0 ? Math.round((V.feet[k][0] - (V.feet[k][0] > s - 0.02 ? s : 0)) * 1000) : null;
      return {vol: {...figLog(V.anchors, u), arm: armRatio(V.anchors, u, VOLUNTEER)}, res: {...figLog(R.anchors, ur), arm: armRatio(R.anchors, ur, RESEARCHER)},
        sledMm: Math.round(s * 1000), atXmm: Math.round(g.at[0] * 1000), footMm: {r: rel('r'), l: rel('l')}, view: viewAtCam(c, {at: g.at, facing: FACE_X})};
    },
  };
};
