import {figHands3D, paintMirrorSide, type Fig} from '../lift-world';
import {camLine, HANDS, labelsAt, lens, mixHand, mixV, PAPER, rangeOf, seg, talkOpen, TEE, TEE_NUN, TEE_NUN2, TO_MIRROR, type ShotFn} from '../shots54';
import {nunAt} from './B03-SH02';

// B03-SH03 (Boss W5.2 hard, BOARD-R2): CAM-MIRROR-TWO (0.02, 1.22, -1.15) yaw 180 -> (0.02, 1.22, -1.08) yaw 182, pitch 4, f 780, hy 800 -> 790.
// Tee shifts to (-0.36, 0, -0.30) local 3-15 and holds the comb out to Nun (`new: comb-offer`, five-finger grip) from local 10; doors close
// local 4-28; IND 5 -> 6 (36) -> 7 (52).
const R = rangeOf('B03-SH03');
const A = lens(0.02, 1.22, -1.15, 180, 4, 780, 800), B = lens(0.02, 1.22, -1.08, 182, 4, 780, 790);
// R1 FX54-09: `comb-offer` is the three.js `grip` hand (thumb on top, fingers curled round the comb), the comb out of the fist's thumb side.
export const shot: ShotFn = (f) => {
  const c = camLine(A, B, f, 0, 57);
  const tee: Fig = {def: TEE, at: mixV(TEE_NUN, TEE_NUN2, seg(f, 3, 15)), facing: TO_MIRROR, face: 'happy', seed: 54100, tee: {watch: true, comb: f >= 6},
    faceState: {look: [-0.8, 0], open: talkOpen(f, [[0, 55]])}, mid: {r: mixHand({...HANDS.hang, gesture: 'fist'}, HANDS.comb, seg(f, 0, 14))}, three: true};
  return {paper: PAPER, ...labelsAt(R.start + f), paint: (p) => paintMirrorSide(p, c, {floor: f < 36 ? '5' : f < 52 ? '6' : '7', doors: 1 - seg(f, 4, 28), landing: '5',
    tee, nun: nunAt(0, {faceState: {look: [0.7, 0]}})}), hands3d: {cam: c, arms: figHands3D(c, tee)}};
};
