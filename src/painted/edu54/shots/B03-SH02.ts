import {figHands3D, paintMirrorSide, type Fig, type Nun} from '../lift-world';
import {camLine, easeOut, HANDS, labelsAt, lens, mix, NUN, NUN_IN, PAPER, rangeOf, seg, talkOpen, TEE, TEE_NUN, TO_MIRROR, type ShotFn} from '../shots54';

// B03-SH02 (Boss W5.2 hard, BOARD-R2): CAM-MIRROR-MED (0.10, 1.40, -1.05) yaw 180 -> (0.10, 1.40, -0.98) yaw 178, pitch 4, f 820, hy 610.
// Nun rolls in forward from the floor-5 landing (0.15, 0, 1.20) to NUN-IN local 0-38, eased out, hands on the rim grips, wheels turn with
// travel (spin = distance / 0.31); Tee's half face at the right edge, RIGHT hand at his temple.
const R = rangeOf('B03-SH02');
const A = lens(0.1, 1.4, -1.05, 180, 4, 820, 610), B = lens(0.1, 1.4, -0.98, 178, 4, 820, 610);
/** Nun in the chair facing the mirror at ground z `z` (travel from `z0` turns the wheels). Shared with B03-SH03 to SH06. */
export const nunAt = (z: number, extra: Partial<Nun> = {}, z0 = 1.2): Nun => ({def: NUN, seed: 54300, face: 'happy', chair: {at: [NUN_IN[0], 0, z], yaw: 0, spin: (z0 - z) / 0.31}, ...extra});
// 30 Nov 2026: the temple hand is the three.js hand (`figHands3D`, hd-three-render); it was the p5 macro until the legacy painters moved out.
export const shot: ShotFn = (f) => {
  const c = camLine(A, B, f, 0, 50);
  const tee: Fig = {def: TEE, at: TEE_NUN, facing: TO_MIRROR, face: 'smug', seed: 54100, tee: {watch: true}, mid: {r: HANDS.temple}};
  return {paper: PAPER, ...labelsAt(R.start + f), paint: (p) => paintMirrorSide(p, c, {floor: '5', doors: 1, landing: '5',
    tee, nun: nunAt(mix(1.2, NUN_IN[2], seg(f, 0, 38, easeOut)), {faceState: {open: talkOpen(f, [[4, 46]])}})}), hands3d: {cam: c, arms: figHands3D(c, tee)}};
};
