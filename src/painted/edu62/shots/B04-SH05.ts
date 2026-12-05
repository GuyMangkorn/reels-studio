import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Painter} from '../../kit/painter';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {autoLayer, paintAutoGait} from '../auto';
import {figLog, lens, MILD} from '../cast62';
import {armTo, levelPt, paintClimber, standGait, STOP62, swingHand, type ClimberOpts} from '../climb62';
import {MALL_PAL, paintMall, railGrip, signWords} from '../set-mall';
import {camLine, type Pic62} from '../shots62';

// EDU-EP62-SHORT B04-SH05 (Boss W5.2 batch A, 5 Dec 2026; EDU-EP62-BOARD-R4): "ต่อให้รู้ว่ามันหยุด ตัวก็ยังเซอยู่ดี", [1126, 1200), 74 f.
// The quiet frame (VD62-11). CAM-PROFILE-CU (1.45, 1.20, -1.05) -> (1.35, 1.20, -1.05), yaw -90, pitch 0, f 900, hy 780, slow ease push
// local 0-73. MILD-INC1 (0.25, 0.235, -1.00) facing -z (screen right), P39, standing 3D legs with flip-flops, torso lean 0.40 held with a
// +-0.02 sway (plus kit body `lean` 0.15: forwardLean alone read about 5 deg on the 3D legs, open item A-07) (one slow cycle per 60 f); RIGHT fist on the rail at z -1.15 (near arm: the lens is on her right); LEFT arm forward-down for
// balance (far arm, open); face worried, mouth closed, eyes down on incline step 2. AUTO's outline (layer at OUTLINE_ALPHA 0.25, board 0.35) = the same pose and gait,
// copied each frame (offset 0), tinted flip-flops (K0-06), hat and whistle, halo at half strength (dimmer than B04-SH03). Lens raised 1.20 -> 1.45 m
// with pitch 0 -> -8 (open item A-04): at rail height the near rail sloping up crossed her mouth and chin (a3); from 1.45 m it passes at her
// waist where her RIGHT fist holds it. Near rail painted after her, near glass before her (`deferNear: 'rail'`).
export const FRAMES = 74;
const G0 = 1126;
const FACE_UP: [number, number] = [0, -1];
export const camAt = (l: number): YCam => camLine(lens(1.45, 1.45, -1.05, -90, -8, 900, 780), lens(1.35, 1.45, -1.05, -90, -8, 900, 780), l, 0, 73);
const mildStand = standGait(levelPt(STOP62, 1, 0.35), levelPt(STOP62, 1, 0.15), FACE_UP);
/** board 0.35; at 0.35 the tinted copy over her whole body washed her out (a3), so 0.25 (open item A-04) */
export const OUTLINE_ALPHA = 0.25;

export const shot = (local: number): Pic62 => {
  const c = camAt(local), lean = 0.4 + 0.02 * Math.sin((2 * Math.PI * local) / 60);
  const pose: ClimberOpts = {gait: mildStand, facing: FACE_UP, global: G0 + local, pose: 'P39', face: 'worried', forwardLean: lean,
    faceState: {look: [0.25, 1], mouth: 'flat'},
    // the kraft bag hangs on her LEFT (far) hip, behind her body from this lens; drawn by the kit card it sat on her chest over the near
    // RIGHT arm with the lean (a4), so it is left out here (open item A-08)
    bag: false,
    // both arms through `armTo` (kit `reachR` hung the near arm behind her in the B04-SH04 profile, a2)
    fig: {lean: 0.15, rArm: armTo(c, MILD, mildStand.at, FACE_UP, 'r', {to: railGrip(-1.15, 1, 0.035), hand: {fist: mittenThumbSide('right', 'back')}}, lean),
      lArm: armTo(c, MILD, mildStand.at, FACE_UP, 'l', {...swingHand(MILD, mildStand.at, FACE_UP, 'l', 0.55, 0.1, lean), hand: {open: mittenThumbSide('left', 'back')}}, lean)}};
  const frame = (p: Painter, auto: boolean) => {
    const m = paintMall(p, {cam: c, deferNear: 'rail'});
    const M = paintClimber(p, c, pose);
    if (auto) paintAutoGait(p, c, {...pose, face: 'worried', seed: 62800, flipFlops: true, whistleAt: 'chest', haloStrength: 0.5});
    m.nearRail?.();
    return M;
  };
  return {paper: MALL_PAL.paper, label: true, signs: signWords(c), layer: autoLayer((p) => frame(p, true), OUTLINE_ALPHA),
    paint: (p) => {
      const M = frame(p, false), step2 = camPoint(c, [0.25, 0.47, -1.6]);
      return {mild: figLog(M.anchors, camUnit(c, [0.25, 1.3, -1.0])), step2: step2?.map(Math.round), lean100: Math.round(lean * 100)};
    }};
};
