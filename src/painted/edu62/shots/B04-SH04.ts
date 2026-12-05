import {mittenThumbSide} from '../../kit/hand-gestures';
import {shoulderWorld} from '../../kit/interact-3d';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {autoLayer, paintAutoGait} from '../auto';
import {figLog, lens, MILD} from '../cast62';
import {armTo, gaitAt, levelPt, paintClimber, standGait, STOP62, swingHand, type FootStep} from '../climb62';
import {MALL_PAL, paintMall, railGrip, signWords} from '../set-mall';
import {camLine, easeIO, mixV, seg, talkOpen, type Pic62} from '../shots62';

// EDU-EP62-SHORT B04-SH04 (Boss W5.2 batch A, 5 Dec 2026; EDU-EP62-BOARD-R4): MILD "มันดับ! ตาฉันเห็นอยู่!", [1041, 1126), 85 f.
// From the K0-MARCH-SPOT proof (k0-proof.ts). CAM-PROFILE-WIDE (2.50, 1.65, -1.40) -> (2.40, 1.65, -1.45), yaw -90 -> -84, pitch -4, f 760,
// hy 900, ease in-out local 0-84. MILD-INC1 (0.25, 0.235, -1.00) facing -z (screen right) on standing 3D legs with flip-flops; RIGHT fist on
// the rail at z -1.15 (the near arm: the lens is on her right, x 2.5, see batch A open item A-03); LEFT index up to 0.08 m in front of her eyes
// local 28-32 ("ตาฉัน", f1073), holds, then down at incline step 2 local 44-48 ("เห็นอยู่"); face angry, shouting on L13 (f1044-1119 = local
// 3-78). AUTO (layer) on incline step 4 (0.00, 0.94, -2.20), marching on the spot every 10 f, profile, tinted flip-flops (K0-06), head cocked
// back toward her with the eyes local 34-60.
export const FRAMES = 85;
const G0 = 1041;
const FACE_UP: [number, number] = [0, -1];
export const camAt = (l: number): YCam => camLine(lens(2.5, 1.65, -1.4, -90, -4, 760, 900), lens(2.4, 1.65, -1.45, -84, -4, 760, 900), l, 0, 84, easeIO);
const spot: FootStep[] = Array.from({length: 9}, (_, k) => {
  const s: 'r' | 'l' = k % 2 ? 'l' : 'r';
  return {side: s, lift: 2 + k * 10, land: 8 + k * 10, at: levelPt(STOP62, 4, s === 'r' ? 0.1 : -0.1), clear: 0.32, march: true};
});
/** On the spot the feet do not move forward, so the pump follows the lifted knee: +1 = RIGHT knee up (LEFT arm forward). */
const spotSwing = (l: number) => { const k = Math.floor((l - 2) / 10), u = (l - 2 - k * 10) / 6; return u >= 0 && u <= 1 ? Math.sin(Math.PI * u) * (k % 2 ? -1 : 1) : 0; };
const spotStart = {r: levelPt(STOP62, 4, 0.1), l: levelPt(STOP62, 4, -0.1)};
const mildStand = standGait(levelPt(STOP62, 1, 0.35), levelPt(STOP62, 1, 0.15), FACE_UP);
// LEFT arm (far arm): rest -> point at her eyes (fist at eye height 0.20 in front of the eyes, elbow down, forearm rising, hand-drawing 8.6) -> point at step 2
const SHL = shoulderWorld(MILD, mildStand.at, FACE_UP, 'l', {}, 0), EYE: V3 = [0.25 - 0.03, SHL[1] + 0.27, -1.0 - 0.06];
const REST = swingHand(MILD, mildStand.at, FACE_UP, 'l', 0, 0.1).to;
const AT_EYES: V3 = [EYE[0] - 0.02, EYE[1] - 0.01, EYE[2] - 0.2];
const STEP2: V3 = [0.25, 0.47, -1.6];
/** The point at the step: the wrist 0.9 x the arm along the shoulder -> step-2 line. */
const AT_STEP: V3 = (() => { const d = [STEP2[0] - SHL[0], STEP2[1] - SHL[1], STEP2[2] - SHL[2]], n = Math.hypot(d[0], d[1], d[2]), L = 0.497 * 0.88; return [SHL[0] + (d[0] / n) * L, SHL[1] + (d[1] / n) * L, SHL[2] + (d[2] / n) * L] as V3; })();

export const shot = (local: number): Pic62 => {
  const c = camAt(local), gA = gaitAt(spot, spotStart, local, {facing: FACE_UP, flex: 0.05});
  const up = seg(local, 28, 32), down = seg(local, 44, 48);
  const lTarget = local < 44 ? mixV(REST, AT_EYES, up) : mixV(AT_EYES, AT_STEP, down);
  const pointing = up > 0.5;
  const open = talkOpen(local, [[3, 79]], 0.6, 0.15);
  const glance = seg(local, 34, 40) * (1 - seg(local, 54, 60));
  const frame = (p: Painter, auto: boolean) => {
    const m = paintMall(p, {cam: c, deferNear: 'rail'});
    if (auto) paintAutoGait(p, c, {gait: gA, facing: FACE_UP, global: G0 + local, forwardLean: 0.12, pose: 'P01', face: 'happy', seed: 62800, backQuarter: false, pitchCue: false,
      flipFlops: true, faceState: {look: [-0.6 * glance, 0]},
      fig: {headCock: -9 * glance, rArm: armTo(c, MILD, gA.at, FACE_UP, 'r', swingHand(MILD, gA.at, FACE_UP, 'r', -spotSwing(local), 0.8, 0.12), 0.12),
        lArm: armTo(c, MILD, gA.at, FACE_UP, 'l', swingHand(MILD, gA.at, FACE_UP, 'l', spotSwing(local), 0.8, 0.12), 0.12)}});
    const lArm = armTo(c, MILD, mildStand.at, FACE_UP, 'l', {to: lTarget, pole: local < 44 ? [0.1, -1, -0.3] : [0.3, -0.6, 0.4],
      hand: pointing ? {fist: mittenThumbSide('left', 'back')} : {open: mittenThumbSide('left', 'back')}});
    const M = paintClimber(p, c, {gait: mildStand, facing: FACE_UP, global: G0 + local, pose: 'P01', face: 'angry',
      faceState: {look: local >= 44 ? [0.4, 0.5] : [0.5, -0.1], ...(open !== undefined ? {mouth: 'shout', open} : {})},
      // RIGHT (near) arm through `armTo` too: kit `reachR` hung it down behind her in this profile (a2)
      fig: {rArm: armTo(c, MILD, mildStand.at, FACE_UP, 'r', {to: railGrip(-1.15, 1, 0.035), hand: {fist: mittenThumbSide('right', 'back')}}), lArm: lArm && {...lArm, finger: pointing}}});
    m.nearRail?.(); // the RIGHT rail is nearer than her (lens x 2.5): painted after her (the proof painted it behind)
    return M;
  };
  return {paper: MALL_PAL.paper, label: true, signs: signWords(c), layer: autoLayer((p) => frame(p, true)),
    paint: (p) => {
      const M = frame(p, false), a = M.anchors, eye = camPoint(c, EYE);
      return {mild: figLog(a, camUnit(c, [0.25, 1.3, -1.0])), eye: eye?.map(Math.round), handToEye: a && eye ? Math.round(Math.hypot(a.lHand[0] - eye[0], a.lHand[1] - eye[1])) : null,
        autoGround: camPoint(c, gA.at)?.map(Math.round), glance: Math.round(glance * 100)};
    }};
};
