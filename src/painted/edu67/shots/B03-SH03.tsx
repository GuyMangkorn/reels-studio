import type {Painter} from '../../kit/painter';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {girl} from '../cast-items';
import {add} from '../figs67';
import {camAt, defineEp67Plate, PLATE_SET, track, type CamMark} from '../plate';
import {GIRL_AT, paintEscSet} from '../set';

// B03-SH03 [776, 822) "พร้อมศักดิ์ศรีของบอส": CAM-GIRL-FRONT push 0.15 m linear f 0 -> 45. The girl deadpan (P01 front, phone in the
// RIGHT hand at the waist), one slow blink on "บอส" (lids close f 26 -> 29, shut f 29 -> 30, open f 30 -> 33). Steps keep moving (D8).
const ID = 'B03-SH03';
const M: CamMark = [-1.05, 7.3, -12.9, -5, -3, 900, 760];
export const paint = (p: Painter, L: number) => {
  const c = camAt(M, M, 0, {push: 0.15 * (L / 45)}), s = 9.0 + L / 60, sq = track([[26, 0], [29, 1], [30, 1], [33, 0]], L);
  const rArm = {to: add(GIRL_AT, [-0.17, 0.92, 0.08]), via: add(GIRL_AT, [-0.2, 0.92, 0.0]), fist: mittenThumbSide('right', 'back')};
  paintEscSet(p, c, {phase: s, railShift: s, cleat: 0.05, ...PLATE_SET, items: [girl(ID, {facing: [0, 1], pose: 'P01', rArm, face: 'neutral', faceState: {squint: sq, look: [0.1, 0.3]}})]});
};
export default defineEp67Plate(ID, {paper: '#c9c6bd', paint});
