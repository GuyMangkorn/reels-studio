import type {Painter} from '../../kit/painter';
import {bank, rubLegs, strapArm} from '../cast-items';
import {camAt, defineEp67Plate, ease, groundAt, PLATE_SET, rideState, sAt, scrub, type CamMark} from '../plate';
import {paintEscSet} from '../set';

// B01-SH02 [38, 81) "ไม่ได้มีไว้ขัดรองเท้า": CAM-CRANE from above the shoes up and back to the high frontal full figure; ease in-out f 0 -> 42,
// rides from s_ref 2.13 (f 42 = ESC_CAM relative to Bank, D1 / LF67-ESC). Bank brush-rub (D6) with cuffed jeans (D4), smug, RIGHT fist on the
// strap, LEFT arm hanging, looks at his right shoe (screen left, down). Scrub +-0.02 m, period 15 f.
const ID = 'B01-SH02';
const A: CamMark = [0.32, 1.87, -3.5, 186, -55, 900, 760], B: CamMark = [0.05, 4.04, -5.38, 180, -36, 1250, 560];
export const cam = (L: number) => camAt(A, B, ease(L, 0, 42), {ride: L / 60});
export const paint = (p: Painter, L: number) => {
  const s = sAt(2.13, L), c = cam(L), at = groundAt(s, 0.2);
  paintEscSet(p, c, {...rideState(s), cleat: 0.05, ...PLATE_SET, items: [bank(ID, at, {legs: rubLegs(scrub(L, 0.02)), strapHold: true, rArm: strapArm(at),
    faceState: {look: [-0.35, 0.5]}, fig: {headCock: -4}})]});
};
export default defineEp67Plate(ID, {paper: '#c9c6bd', paint});
