import type {Painter} from '../../kit/painter';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {V3} from '../../kit/space';
import {mikeStandItem} from '../figs';
import {rec} from '../measure';
import {trackV} from '../motions';
import {defineEp57Plate, camAt, span, type CamMark} from '../plate';
import {paintRingSet} from '../set';

// B01-SH04 [230, 322) "ฝั่งซ้าย ไมค์ ตัวเท่าตู้เย็น": CAM-RED-LOW linear push; Mike STANDS (feet behind the table) and flexes both arms in P22 flex_biceps (fists at head height,
// elbows out), beaming; the 1.95 m cooler beside him, its top within 25 px of his head top (the gag). Arms rise L 0–14 from hanging into the flex, hold to L 91. Red flood 0.25.
const ID = 'B01-SH04';
const A: CamMark = [-1.05, 1.0, 2.2, -8, 900, 1000, 6], B: CamMark = [-1.05, 1.0, 1.95, -8, 900, 1000, 6];
export const cam = (L: number) => camAt(A, B, span(L, 0, 91));
const R_DOWN: V3 = [-1.0, 1.0, -0.8], L_DOWN: V3 = [-0.5, 1.0, -0.8], R_FLEX: V3 = [-1.14, 1.64, -0.9], L_FLEX: V3 = [-0.36, 1.64, -0.9];
export const paint = (p: Painter, L: number) => {
  const c = cam(L), t = trackV;
  const rA = t([[0, R_DOWN], [14, R_FLEX]], L), lA = t([[0, L_DOWN], [14, L_FLEX]], L);
  const items = [mikeStandItem(ID, {face: 'laugh', faceState: {mouth: 'grin', eyes: 'dot', look: [0, 0]}, tint: {to: '#ff6a4a', u: 0.1},
    rArm: {to: rA, via: [-1.27, 1.38, -0.92], fist: mittenThumbSide('right', 'back')}, lArm: {to: lA, via: [-0.23, 1.38, -0.92], fist: mittenThumbSide('left', 'back')}})];
  paintRingSet(p, c, {extra: items, red: 0.25, crowd: false, water: {level: 0.9, t: L}, rec: (kv) => rec(ID, kv)});
};
export default defineEp57Plate(ID, {paper: '#27235a', paint});
