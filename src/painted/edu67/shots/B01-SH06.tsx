import type {Painter} from '../../kit/painter';
import {girl, haloItem, lung} from '../cast-items';
import {camAt, defineEp67Plate, ease, PLATE_SET, rideState, sAt, type CamMark} from '../plate';
import {GIRL_AT, paintEscSet} from '../set';

// B01-SH06 [319, 366) "ก่อนเจอน้องเขา!": CAM-STRIPES-UP rides from s_ref 7.35, tilt and zoom up the two yellow stripes, ease in-out f 0 -> 40,
// held on the girl (P10, phone in her RIGHT hand, side-on facing -x) with a sun halo; Lung Chai at his post facing +z (P01).
const ID = 'B01-SH06';
const A: CamMark = [0.05, 4.12, -7.47, 0, -12, 900, 760], B: CamMark = [0.05, 4.57, -8.25, -1.5, 14, 2160, 820]; // end yaw -0.5 -> -1.5: the girl's head sat at x 99 (sheet est. 165)
export const paint = (p: Painter, L: number) => {
  const s = sAt(7.35, L), c = camAt(A, B, ease(L, 0, 40), {ride: L / 60});
  paintEscSet(p, c, {...rideState(s), cleat: 0.05, ...PLATE_SET, items: [haloItem(GIRL_AT, 1.35, 150, 67940), girl(ID), lung(ID, {pose: 'P01', face: 'neutral', faceState: {look: [0, 0.3]}})]});
};
export default defineEp67Plate(ID, {paper: '#c9c6bd', paint});
