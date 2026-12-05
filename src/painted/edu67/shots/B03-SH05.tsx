import type {Painter} from '../../kit/painter';
import {bank, standLegs, strapArm} from '../cast-items';
import {camAt, defineEp67Plate, groundAt, PLATE_SET, rideState, sAt, type CamMark} from '../plate';
import {paintEscSet} from '../set';

// B03-SH05 [950, 1030) BANK "คู่ที่ผมใส่อยู่เลย!": CAM-BANK-HIGH rides from s_ref 9.40 + push 0.2 m linear f 0 -> 79. Bank P01, feet x 0.10 and
// 0.30 (drifted right again), mint clogs, cuffed jeans (D4), head bowed to his clogs, shock (pale), RIGHT fist on the strap; talk on L10.
const ID = 'B03-SH05';
const M: CamMark = [0.08, 6.65, -11.54, 180, -30, 900, 640];
export const paint = (p: Painter, L: number) => {
  const s = sAt(9.4, L), c = camAt(M, M, 0, {push: 0.2 * (L / 79), ride: L / 60}), at = groundAt(s, 0.2);
  paintEscSet(p, c, {...rideState(s), cleat: 0.05, ...PLATE_SET, items: [bank(ID, at, {legs: standLegs(0.3, 0.1, 'clog', {cuff: true}), strapHold: true, rArm: strapArm(at),
    face: 'shock', faceState: {look: [0, 0.85]}, opts: {tint: {to: '#f2ece6', u: 0.08}}})]});
};
export default defineEp67Plate(ID, {paper: '#c9c6bd', paint});
