import {handFacing} from '../kit/hand-gestures';
import {frameOf, type Frame3} from '../kit/hand-props';
import {LANDMARKS, norm3, specHand, toneFromSkin} from '../kit/hand-place';
import {macroSkeleton, type HandMacro} from '../kit/hands';
import {add3, scale3, type V3} from '../kit/space';
import type {YCam} from '../kit/ycam';
import {BEAM, DOCTOR} from './cast48';

// EDU-EP48 five-finger close-shot hands (Boss W3.1, 27 Nov 2026; hand-drawing section 4: close shot 1-1.5 m and nearer = Hands3D). React-free:
// the looks use the wrists and elbows for the painted arms (`Arm.exact`, `noHand`), look.tsx lays the meshes over the canvas.
// - BEAM writing (B02-SH01): RIGHT `hold-pen` (the POV `write` orientation: Beam faces -z like the POV viewer), pen tip on the paper; LEFT
//   `relaxed` flat on the paper, back up, fingers toward his right and forward.
// - DOCTOR forceps (B04-SH05): RIGHT `pinch` on the forceps shank, fingers up, back of the hand to the lens.

const add = (a: V3, b: V3, k = 1): V3 => add3(a, scale3(b, k));
export type Arm48 = {hand: HandMacro; elbow: V3; sleeve: string};

/** Beam's writing hand: the pen tip lands on `tip` (world, on the paper). Returns the hand, the pen frame and the elbow. */
export const beamWrite = (tip: V3, elbow: V3) => {
  const tone = toneFromSkin(BEAM.head.skin, '#f4f1ea'), spec = {gesture: 'hold-pen' as const, side: 'right' as const, forward: [-0.35, -0.55, -1] as V3, back: [0.35, 1, 0.1] as V3, size: 0.95, tone, base: 4800};
  const solve = (wrist: V3) => {
    const h = specHand({...spec, wrist}), sk = macroSkeleton(h), pinch = LANDMARKS.pinch(sk);
    const y = norm3(add3(add3(scale3(sk.forward, -0.6), scale3(sk.normal, 0.55)), [0.55, 0, 0]));
    const pen = frameOf(add(pinch, y, 0.012), y, sk.toThumb), at = add(pen.o, pen.y, -0.088);
    return {h, pen, at};
  };
  const first = solve([0, 0, 0]), wrist = add([0, 0, 0], [tip[0] - first.at[0], tip[1] - first.at[1], tip[2] - first.at[2]]);
  const s = solve(wrist);
  return {arm: {hand: s.h, elbow, sleeve: BEAM.head.skin} as Arm48, pen: s.pen as Frame3, wrist, tip: s.at};
};
/** Beam's LEFT hand flat on the paper (palm down), wrist at `wrist`. */
export const beamRest = (wrist: V3, elbow: V3): Arm48 => ({hand: specHand({gesture: 'stop', side: 'left', forward: [0.45, -0.04, -0.88], back: [0.0, 1, 0.05], wrist, size: 0.95, tone: toneFromSkin(BEAM.head.skin, '#f4f1ea'), base: 5040}), elbow, sleeve: BEAM.head.skin});

/** Doctor's RIGHT pinch on the forceps shank at `grip` (world): fingers up, back of the hand toward +z (the lens). */
export const doctorForceps = (grip: V3, elbow: V3): {arm: Arm48; wrist: V3} => {
  const hand = specHand({gesture: 'pinch', side: 'right', forward: [0.15, 1, 0.05], back: [0.1, 0.05, 1], put: {landmark: LANDMARKS.pinch, at: grip}, size: 1.05, tone: toneFromSkin(DOCTOR.head.skin, '#f2f0ea'), base: 5280});
  return {arm: {hand, elbow, sleeve: '#f2f0ea'}, wrist: hand.wrist};
};

export const facing = (c: YCam, h: HandMacro) => handFacing(c, h);
