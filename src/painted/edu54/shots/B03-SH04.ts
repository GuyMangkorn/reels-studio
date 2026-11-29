import {figHands3D, paintMirrorSide, type Fig} from '../lift-world';
import {camLine, HANDS, labelsAt, lens, mixHand, mixV, PAPER, rangeOf, seg, talkOpen, TEE, TEE_NUN2, TEE_WALL, TO_MIRROR, type ShotFn} from '../shots54';
import {nunAt} from './B03-SH02';

// B03-SH04 (Boss W5.2 hard, BOARD-R2): CAM-MIRROR-TWO closer (0.10, 1.25, -1.05) -> (0.10, 1.25, -0.98), f 950, hy 720 -> 700. Nun
// deadpan into the lens; Tee's comb hand sinks local 4-30, then he slides to TEE-WALL local 30-50, keeping the front
// card to the end (FX54-07: the in-shot switch to profile dropped his arm; B03-SH05 shows him in profile, cut-on-turn). IND 7 -> 8 (8) -> 9
// (20); doors open on the floor-9 landing local 28-52.
const R = rangeOf('B03-SH04');
const A = lens(0.1, 1.25, -1.05, 180, 3, 950, 720), B = lens(0.1, 1.25, -0.98, 180, 3, 950, 700);
export const shot: ShotFn = (f) => {
  const c = camLine(A, B, f, 0, 71);
  const tee: Fig = {def: TEE, at: mixV(TEE_NUN2, TEE_WALL, seg(f, 30, 50)), facing: TO_MIRROR, face: 'surprised', seed: 54100, tee: {watch: true, comb: true},
    mid: {r: mixHand(HANDS.comb, {...HANDS.comb, w: [0.06, -0.42, 0.18]}, seg(f, 4, 30))}, three: true};
  return {paper: PAPER, ...labelsAt(R.start + f), paint: (p) => paintMirrorSide(p, c, {floor: f < 8 ? '7' : f < 20 ? '8' : '9', doors: seg(f, 28, 52), landing: '9',
    tee, nun: nunAt(0, {face: 'neutral', faceState: {mouth: 'smile', open: talkOpen(f, [[2, 22], [33, 68]])}})}), hands3d: {cam: c, arms: figHands3D(c, tee)}};
};
