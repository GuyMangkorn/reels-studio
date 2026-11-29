import {paintOts} from '../lift-world';
import {armBetween, CAM, camLine, labelsAt, PAPER, rangeOf, seg, talkOpen, type ShotFn} from '../shots54';
import {teeHair} from './B01-SH01';

// B01-SH04 (Boss W5.2 hard, BOARD-R2): the frame-0 vantage (CAM-OTS push as B01-SH01, local 0-81). Face angry 0-3 -> surprised 3-30 ->
// smug; RIGHT hand rises P01 -> P04 local 36-50 (kit two-bone solve on the eased hand between the two poses), so local 81 = frame 0.
const R = rangeOf('B01-SH04');
export const shot: ShotFn = (f) => ({paper: PAPER, ...labelsAt(R.start + f), paint: (p) => paintOts(p, camLine(CAM.OTS0, CAM.OTS1, f, 0, 81), {floor: '3', doors: 0,
  tee: armBetween(teeHair({face: f < 3 ? 'angry' : f < 30 ? 'surprised' : 'smug', faceState: {open: talkOpen(f, [[3, 75]])}}), 'P01', 'P04', seg(f, 36, 50))})});
