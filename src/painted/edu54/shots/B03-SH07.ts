import {paintCarpark} from '../set-carpark';
import {camLine, easeIn, labelsAt, lens, mix, rangeOf, seg, type ShotFn} from '../shots54';

// B03-SH07 (boss-apply W5.2 easy, BOARD-R2): CAM-CAR. Tee's car jerks 0.05 m back along its axis local 24-27 and bumps the pillar; viewer
// notes M7-M11 are the set's `notes` option. The parking beep is sound only (nothing drawn for it).
const R = rangeOf('B03-SH07');
const A = lens(0.6, 2.45, 2.6, -12, -30, 1000, 1000), B = lens(0.55, 2.4, 2.35, -12, -30, 1000, 1000);
export const shot: ShotFn = (f) => ({paper: '#9a9a96', ...labelsAt(R.start + f), paint: (p) => paintCarpark(p, {cam: camLine(A, B, f, 0, 48),
  notes: {back: mix(-0.05, 0, seg(f, 24, 27, easeIn)), hit: f >= 27 && f < 35 ? 1 - (f - 27) / 8 : 0}})});
