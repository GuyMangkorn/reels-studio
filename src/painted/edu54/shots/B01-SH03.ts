import type {MidHand} from '../../kit/mid-hands';
import {figHands3D, paintMirrorSide, type Fig} from '../lift-world';
import {bump, CAM, camLine, HANDS, labelsAt, nudge, PAPER, rangeOf, talkOpen, TEE, TEE_D, TO_MIRROR, type ShotFn} from '../shots54';

// B01-SH03 (Boss W5.2 hard, BOARD-R2): CAM-MIRROR-MED (0.12, 1.40, -1.05) yaw 180 -> (0.12, 1.40, -0.98) yaw 183, pitch 6, f 820, hy 880.
// Tee front at TEE-D (decision B54-01), `new: watch-tap`: LEFT fist across the chest with the watch, RIGHT index taps it at local 11 and
// 43; scowls up (eyes up) at the indicator, `2` -> `3` at local 43; COP `9` lit.
const R = rangeOf('B01-SH03');
/** The watch-tap pair at tap strength `k` (0 = finger 0.035 m off the watch, 1 = on it). Shared with B04-SH04. */
export const tapHands = (k: number): {l: MidHand; r: MidHand} => ({l: HANDS.watchL, r: nudge(HANDS.tapR, [0.025 * (1 - k), 0.01 * (1 - k), 0.02 * (1 - k)])});
export const teeTap = (f: number, extra: Partial<Fig> = {}): Fig => ({def: TEE, at: TEE_D, facing: TO_MIRROR, face: 'angry', seed: 54100, tee: {watch: true},
  faceState: {look: [0.25, -1], open: talkOpen(f, [[3, 61]])}, mid: tapHands(Math.max(bump(f, 11, 3), bump(f, 43, 3))), three: true, ...extra});
export const shot: ShotFn = (f) => {
  const c = camLine(CAM.MED0, CAM.MED1, f, 0, 66), tee = teeTap(f);
  return {paper: PAPER, ...labelsAt(R.start + f), paint: (p) => paintMirrorSide(p, c, {floor: f < 43 ? '2' : '3', doors: 0, tee}), hands3d: {cam: c, arms: figHands3D(c, tee)}};
};
