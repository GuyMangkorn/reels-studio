import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {autoLayer, paintAutoGait} from '../auto';
import {AUTO_ALPHA, figLog, lens, MILD} from '../cast62';
import {gaitAt, paintClimber, paintClimberFeet, standGait, swingHand, type FootStep, type Gait} from '../climb62';
import {MALL_PAL, paintMall, railGrip, signWords} from '../set-mall';
import {camLine, mix, seg, type Pic62} from '../shots62';

// EDU-EP62-SHORT B04-SH02 (Boss W5.2 batch A, 5 Dec 2026; EDU-EP62-BOARD-R4): "ขาเลยเข้าโหมดออโต้", [892, 945), 53 f.
// CAM-UPFLIGHT inside the rails as B01-SH06 after BOARD-R4 M1-05 (open item A-02): (0.00, 1.90, -1.90) -> (0.02, 1.88, -1.80), yaw 172 -> 168,
// pitch -18, f 900, hy 820, ease in-out local 0-52 (the RIGHT rail and glass painted after the figures, `deferNear: 'all'`). MILD on MILD-STEP1 (0.25, 0, -0.20) facing -z, front
// three-quarter, standing 3D legs with flip-flops (CL01): RIGHT fist on the rail at z -0.30, LEFT open hand on her chest, worried, eyes on
// AUTO from local 29. AUTO (layer, `new: AUTO`, front three-quarter: it faces up the flight, toward this lens): overlaps her local 0-28 in her
// own arm pose, steps out onto flat step 2 (RIGHT foot lift 29 -> land 34, LEFT 33 -> 39, end ground (-0.15, 0, -0.70), board x 0.15, so its head clears Mild's face: open item A-03) with both arms pumping
// once, then bounces 0.03 m at 3 Hz from local 39 and grins at the lens with a head cock local 40-48 (open item A-01); tinted flip-flops
// (K0-06), whistle on its chest. Layer opacity 0.45 -> AUTO_ALPHA over local 0-39 (it separates from her).
export const FRAMES = 53;
const G0 = 892;
const FACE_UP: [number, number] = [0, -1];
export const camAt = (l: number): YCam => camLine(lens(0, 1.9, -1.9, 172, -18, 900, 820), lens(0.02, 1.88, -1.8, 168, -18, 900, 820), l, 0, 52);
const MILD_R: V3 = [0.35, 0, -0.2], MILD_L: V3 = [0.15, 0, -0.2];
const mildStand = standGait(MILD_R, MILD_L, FACE_UP);
const GRIP = railGrip(-0.3, 1, 0.035), CHEST: V3 = [0.2, 1.02, -0.33];
const steps: FootStep[] = [{side: 'r', lift: 29, land: 34, at: [-0.05, 0, -0.7], clear: 0.12}, {side: 'l', lift: 33, land: 39, at: [-0.25, 0, -0.7], clear: 0.12}];
const bounce = (l: number) => (l < 39 ? 0 : 0.03 * Math.abs(Math.sin((Math.PI * (l - 39)) / 10)));

export const shot = (local: number): Pic62 => {
  const c = camAt(local), gA: Gait = gaitAt(steps, {r: MILD_R, l: MILD_L}, local, {facing: FACE_UP, ramp: 3});
  const cv: V3 = [0, bounce(local), 0], atA: V3 = [gA.at[0], gA.at[1] + cv[1], gA.at[2]];
  const pump = local >= 29 && local < 39 ? Math.sin((Math.PI * (local - 29)) / 10) : 0, eager = seg(local, 29, 36);
  const follow = seg(local, 27, 33), glance = seg(local, 40, 43) * (1 - seg(local, 46, 49));
  const mildArms = {reachR: {to: GRIP, hand: {fist: mittenThumbSide('right', 'back')}}, reachL: {to: CHEST, pole: [-0.4, -0.8, 0.3] as V3, hand: {open: mittenThumbSide('left', 'back')}}};
  const frame = (p: Painter, auto: boolean) => {
    const m = paintMall(p, {cam: c, deferNear: 'all'});
    const M = paintClimber(p, c, {gait: mildStand, facing: FACE_UP, global: G0 + local, pose: 'P01', face: 'worried',
      faceState: {look: [mix(0.15, 0.5, follow), mix(0.1, 0.25, follow)]}, ...mildArms});
    // AUTO is nearer the lens than Mild once it steps out, and on her while overlapped: painted after her in both cases
    if (auto) paintAutoGait(p, c, {gait: gA, carry: cv, facing: FACE_UP, global: G0 + local, pose: 'P01', face: 'happy', seed: 62800, flipFlops: true, whistleAt: 'chest',
      forwardLean: 0.08 * eager, faceState: {look: [mix(0, -0.1, glance), mix(0, -0.35, glance)]}, fig: {headCock: 8 * glance},
      ...(local < 29 ? mildArms : {reachR: swingHand(MILD, atA, FACE_UP, 'r', -0.9 * pump + 0.15 * eager, 0.8 * eager, 0.08), reachL: swingHand(MILD, atA, FACE_UP, 'l', 0.9 * pump + 0.15 * eager, 0.8 * eager, 0.08)})});
    // while AUTO still overlaps her feet, her red flip-flops are repainted over it (CL01, as the B04-SH01 GHOST mask, K0-06)
    if (auto && local < 34) paintClimberFeet(p, c, {gait: mildStand, facing: FACE_UP});
    m.nearRail?.();
    return M;
  };
  return {paper: MALL_PAL.paper, label: true, signs: signWords(c), layer: autoLayer((p) => frame(p, true), mix(0.45, AUTO_ALPHA, seg(local, 0, 39))),
    paint: (p) => {
      const M = frame(p, false);
      return {mild: figLog(M.anchors, camUnit(c, [0.25, 1.1, -0.2])), autoGround: camPoint(c, atA)?.map(Math.round), autoHead: camPoint(c, [atA[0], atA[1] + 1.35, atA[2]])?.map(Math.round)};
    }};
};
