import {figHands3D, paintMirrorSide, type Fig} from '../lift-world';
import {CAM, camLine, HANDS, labelsAt, mixHand, PAPER, rangeOf, seg, TEE, TEE_M, TO_MIRROR, type ShotFn} from '../shots54';

// B01-SH02 (Boss W5.2 hard, BOARD-R2): CAM-MIRROR-CLOSE from behind the glass, (0.22, 1.58, -1.05) -> (0.22, 1.58, -1.00), f 1150, hy 700.
// Tee front at TEE-M, RIGHT five-finger `relaxed` hand slides crown -> temple local 0-14 (`new: hair-stroke`), smug. Doors closed, IND 2.
const R = rangeOf('B01-SH02');
// R1 G2c: the hand is the three.js hand (`three`), the arm one outline with a round elbow (Tee's `armShade.join` in lift-world.ts).
export const shot: ShotFn = (f) => {
  const c = camLine(CAM.CLOSE0, CAM.CLOSE1, f, 0, 24);
  const tee: Fig = {def: TEE, at: TEE_M, facing: TO_MIRROR, face: f >= 16 ? 'happy' : 'smug', seed: 54100, tee: {watch: true}, mid: {r: mixHand(HANDS.crown, HANDS.temple, seg(f, 0, 14))}, three: true};
  return {paper: PAPER, ...labelsAt(R.start + f), paint: (p) => paintMirrorSide(p, c, {floor: '2', doors: 0, tee}), hands3d: {cam: c, arms: figHands3D(c, tee)}};
};
