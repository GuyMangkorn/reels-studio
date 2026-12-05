import type {Painter} from '../../kit/painter';
import {girl, haloItem} from '../cast-items';
import {camAt, defineEp67Plate, PLATE_SET, rideState, sAt, span, type CamMark} from '../plate';
import {GIRL_AT, paintEscSet} from '../set';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {add} from '../figs67';

// B02-SH06 [536, 558) "…รองเท้าผม!": CAM-GIRL-TELE rides from s_ref 9.00, zoom f 2200 -> 2300 linear. The girl turns: head to the camera
// f 0 -> 6, one view change side -> front at f 6, faces +z by f 10; phone lowered f 2 -> 10 (RIGHT hand to the waist); surprised from f 4.
const ID = 'B02-SH06';
const A: CamMark = [0.1, 6.05, -9.19, -11, 9, 2200, 760], B: CamMark = [0.1, 6.05, -9.19, -11, 9, 2300, 760];
export const paint = (p: Painter, L: number) => {
  const s = sAt(9.0, L), c = camAt(A, B, L / 21, {ride: L / 60}), k = span(L, 2, 10);
  const front = L >= 6;
  const rArm = front ? {to: add(GIRL_AT, [-0.17, 1.12 - 0.2 * k, 0.12 - 0.04 * k]), via: add(GIRL_AT, [-0.2, 0.92, 0.0]), fist: mittenThumbSide('right', 'back')} : undefined;
  paintEscSet(p, c, {...rideState(s), cleat: 0.05, ...PLATE_SET, items: [haloItem(GIRL_AT, 1.35, 260, 67940), girl(ID, front
    ? {facing: [0, 1], pose: 'P01', rArm, face: 'surprised', faceState: {look: [0.15, 0.25]}}
    : {facing: [-1, 0], pose: 'P10', face: L >= 4 ? 'surprised' : 'neutral', fig: {head: 'front'}})]});
};
export default defineEp67Plate(ID, {paper: '#c9c6bd', paint});
