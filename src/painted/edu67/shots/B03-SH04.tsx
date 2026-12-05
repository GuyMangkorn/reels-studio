import type {Painter} from '../../kit/painter';
import {camPoint} from '../../kit/ycam';
import {rec} from '../measure';
import {SHELF_CAM} from '../looks';
import {defineEp67Plate, ease} from '../plate';
import {paintShelf} from '../shelf';

// B03-SH04 [822, 950) the shoe shelf: CAM-SHELF-TRUCK (D5) trucks along +x from x START to 1.00 (the LF67-SHELF end), smoothstep ease-in-out f 0 -> 95,
// held f 95 -> 127 (last frame = LF67-SHELF v6). START is set so the sneaker (x 0) first shows between f 66 and f 85 (sheet check).
const ID = 'B03-SH04';
export const START = -1.0; // measured: -0.6 -> sneaker in at about f 58; -1.9 -> empty shelf at f 0; -1.0 keeps soft shoes at f 0, sneaker in about f 60 (open item)
export const cam = (L: number) => ({...SHELF_CAM, x: START + (1.0 - START) * ease(L, 0, 95)});
export const paint = (p: Painter, L: number) => {
  const c = cam(L);
  paintShelf(p, c, ID);
  const q = camPoint(c, [0, 0.05, -0.2]);
  if (q) rec(ID, {[`f${L} sneaker x,y`]: `${Math.round(q[0])},${Math.round(q[1])}`});
};
export default defineEp67Plate(ID, {paper: '#2a1d17', paint});
