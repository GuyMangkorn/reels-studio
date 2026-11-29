import {paintOts} from '../lift-world';
import {armBetween, CAM, camLine, easeOut, labelsAt, mixV, PAPER, rangeOf, seg, talkOpen, TEE_M, type ShotFn} from '../shots54';
import {teeHair} from './B01-SH01';

// B04-SH01 (Boss W5.2 hard, BOARD-R2): CAM-OTS (= B01-SH01). Tee steps in from (-0.05, 0, -0.16) to TEE-M local 0-10 (walk phase easing
// to a stand), RIGHT hand up P01 -> P04 local 10-20 with the comb in it from local 16; doors open on the floor-9 landing in the mirror.
const R = rangeOf('B04-SH01');
export const shot: ShotFn = (f) => {
  const u = seg(f, 0, 10, easeOut), walk = f < 10 ? {walk: 0.25 + 0.5 * u, stride: 1 - u} : {};
  return {paper: PAPER, ...labelsAt(R.start + f), paint: (p) => paintOts(p, camLine(CAM.OTS0, CAM.OTS1, f, 0, 87), {floor: '9', doors: 1, landing: '9',
    tee: armBetween(teeHair({at: mixV([-0.05, 0, -0.16], TEE_M, u), face: 'happy', fig: walk, faceState: {open: talkOpen(f, [[3, 82]])}, tee: {watch: true, comb: f >= 16}}), 'P01', 'P04', seg(f, 10, 20))})};
};
