import type {Painter} from '../../kit/painter';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {bank, rubLegs, strapArm} from '../cast-items';
import {add} from '../figs67';
import {camAt, defineEp67Plate, groundAt, PLATE_SET, rideState, sAt, scrub, span, syllableOpen, type CamMark} from '../plate';
import {paintEscSet} from '../set';

// B01-SH05 [272, 319) BANK "ลุง! ผมต้องวิ้ง": CAM-BANK-FRONT rides from s_ref 6.43 + push 0.15 m linear f 0 -> 46. `new: point-up` on the
// brush-rub (D6): LEFT arm up-slope 60 deg above level past the camera, full at f 9, held; RIGHT fist on the strap; scrub continues; talk.
const ID = 'B01-SH05';
const M: CamMark = [0.1, 4.62, -8.52, 180, -6, 900, 820];
export const paint = (p: Painter, L: number) => {
  const s = sAt(6.43, L), c = camAt(M, M, 0, {push: 0.15 * (L / 46), ride: L / 60}), at = groundAt(s, 0.2), k = span(L, 0, 9);
  // LEFT shoulder about (-0.17, 1.22, 0): hand 0.52 m out at 60 deg up, up-slope (-z) and to his left (-x, screen right)
  const lArm = {to: add(at, [-0.2 - 0.1 * k, 0.72 + 0.95 * k, -0.02 - 0.22 * k]), via: add(at, [-0.24 - 0.02 * k, 0.98 + 0.46 * k, 0.0 - 0.1 * k]), open: mittenThumbSide('left', 'back')};
  paintEscSet(p, c, {...rideState(s), cleat: 0.05, ...PLATE_SET, items: [bank(ID, at, {legs: rubLegs(scrub(L, 0.02)), strapHold: true, rArm: strapArm(at), lArm,
    face: 'smug', faceState: {mouth: 'talk', open: syllableOpen(L / 30, 6701), look: [0, -0.6]}})]});
};
export default defineEp67Plate(ID, {paper: '#c9c6bd', paint});
