import {paintMirrorSide} from '../lift-world';
import {camLine, labelsAt, lens, PAPER, rangeOf, seg, TEE_M, type ShotFn} from '../shots54';
import {teeHair} from './B01-SH01';

// B04-SH02 (boss-apply W5.2 easy, BOARD-R2): CAM-MIRROR-MED variant; Tee at TEE-M combing into the lens (P04 + comb, as B04-SH01); the
// doors close on the floor-9 landing local 3-27.
const R = rangeOf('B04-SH02');
// board camera x -0.10, yaw 180 -> 182: the end frame cut Tee's face at the left edge, so x -0.02 and yaw held at 180
const A = lens(-0.02, 1.4, -1.05, 180, 6, 820, 880), B = lens(-0.02, 1.4, -1.0, 180, 6, 820, 880);
export const shot: ShotFn = (f) => ({paper: PAPER, ...labelsAt(R.start + f), paint: (p) => paintMirrorSide(p, camLine(A, B, f, 0, 27),
  {floor: '9', doors: 1 - seg(f, 3, 27), landing: '9',
    // numeral near the door's centre line, so it stays until the leaves meet (acceptance); B54-03 keeps -0.55 for the other shots
    numeral: [-0.07, 1.75, 2.449], tee: teeHair({at: TEE_M, face: 'happy', tee: {watch: true, comb: true}})})});
