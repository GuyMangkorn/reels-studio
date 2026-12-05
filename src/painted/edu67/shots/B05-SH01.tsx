import type {Painter} from '../../kit/painter';
import {bank, standLegs} from '../cast-items';
import {camAt, defineEp67Plate, groundAt, PLATE_SET, rideState, sAt, type CamMark} from '../plate';
import {paintEscSet} from '../set';

// B05-SH01 [1252, 1316) "ตั้งแต่วันนั้น บอสยืนกลางขั้น…": CAM-BANK-FRONT rides from s_ref 6.00 + push 0.2 m. Bank planted dead centre
// (feet x -0.08, +0.08), P03 arms folded, chin up, tired, his own whistle on a red cord, white sneakers, cuffed jeans; both brushes empty.
const ID = 'B05-SH01';
// The written camera (y 4.30) is 0.15 m UNDER the nose line at z -8.90; raised 1.3 m above it, aimed at the same point, lens lengthened
// (value chosen, build notes 03; the B01-SH02 framing family, pitch about -36).
const M: CamMark = [-0.05, 5.75, -8.9, 180, -38, 1150, 800];
export const paint = (p: Painter, L: number) => {
  const s = sAt(6.0, L), c = camAt(M, M, 0, {push: 0.2 * (L / 63), ride: L / 60}), at = groundAt(s, 0.0);
  paintEscSet(p, c, {...rideState(s), cleat: 0.05, ...PLATE_SET, items: [bank(ID, at, {legs: standLegs(0.08, -0.08, 'sneaker'), pose: 'P03', face: 'tired', faceState: {look: [0, -0.2]},
    whistle: {cord: '#c8302a', inMouth: false}})]});
};
export default defineEp67Plate(ID, {paper: '#c9c6bd', paint});
