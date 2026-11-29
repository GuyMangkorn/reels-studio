import {paintOts} from '../lift-world';
import {CAM, camLine, labelsAt, PAPER, rangeOf, seg, type ShotFn} from '../shots54';
import {teeHair} from './B01-SH01';

// B03-SH01 (boss-apply W5.2 easy, BOARD-R2): CAM-OTS (= B01-SH01). Tee at TEE-M, P09, head turned 20 deg to his left; the doors open in
// the mirror local 64-88 on the floor-5 landing (water dispenser).
const R = rangeOf('B03-SH01');
export const shot: ShotFn = (f) => ({paper: PAPER, ...labelsAt(R.start + f), paint: (p) => paintOts(p, camLine(CAM.OTS0, CAM.OTS1, f, 0, 114),
  {floor: '5', doors: seg(f, 64, 88), landing: '5', tee: teeHair({pose: 'P09', face: 'smug', faceState: {look: [0.6, 0]}, fig: {headYaw: -0.35}})})});
