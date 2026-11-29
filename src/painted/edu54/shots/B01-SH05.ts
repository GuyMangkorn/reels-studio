import {paintOts, type Fig} from '../lift-world';
import {camLine, labelsAt, lens, PAPER, rangeOf, TEE, TO_MIRROR, TEE_M, type ShotFn} from '../shots54';

// B01-SH05 (Boss R1 FX54-15, EDU-EP54-BOARD-R3 CAM-SIDE-R, decision B54-08): from his RIGHT side (the +x wall is not painted), so the
// comb arm is the near arm. Tee in profile facing the mirror (screen right) at TEE-M, three held poses with 2-frame snaps: P01 chin up
// (0-33), P09 fists on hips (34-67), comb (68-101) with world hand and elbow (`rH`, `rE`, projected through each camera, so the reflection
// draws the arm through its own mirror camera): 68-76 at the front hairline, 77-101 above the near ear. IND 3 -> 4 (30) -> 5 (75).
const R = rangeOf('B01-SH05');
const A = lens(1.8, 1.35, 0, -90, 0, 900, 960), B = lens(1.73, 1.35, -0.03, -88, 0, 900, 960);
const pose = (f: number): Partial<Fig> => {
  if (f < 34) return {pose: 'P01'};
  if (f < 68) return {pose: 'P09'};
  const front = f < 77;
  return front ? {pose: 'P01', rH: [0.34, 1.66, -0.27], rE: [0.44, 1.5, -0.39], tee: {watch: true, comb: true}}
    : {pose: 'P01', rH: [0.34, 1.64, -0.13], rE: [0.48, 1.5, -0.21], tee: {watch: true, comb: true}};
};
export const shot: ShotFn = (f) => ({paper: PAPER, ...labelsAt(R.start + f), paint: (p) => paintOts(p, camLine(A, B, f, 0, 101), {
  floor: f < 30 ? '3' : f < 75 ? '4' : '5', doors: 0,
  tee: {def: TEE, at: TEE_M, facing: TO_MIRROR, face: f < 34 ? 'smug' : f < 68 ? 'happy' : 'smug', seed: 54100, tee: {watch: true}, ...pose(f)}})});
