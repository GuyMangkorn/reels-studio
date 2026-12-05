import type {Painter} from '../../kit/painter';
import {bankRightShoe, macroCam, paintMacro} from '../cast-items';
import {defineEp67Plate, sAt, track} from '../plate';

// B02-SH01 [366, 397) "วันจันทร์ ขาว…": the frame-0 macro again (Bank s 6.00 rides), push 0.05 m linear f 0 -> 30; one firm stroke +0.04 m
// along z f 8 -> 14, back f 14 -> 20 (the bend field springs back with it).
const ID = 'B02-SH01';
export const stroke = (L: number) => track([[8, 0], [14, 0.04], [20, 0]], L);
export const paint = (p: Painter, L: number) => {
  const s = sAt(6.0, L), c = macroCam(s, 0.05 * (L / 30));
  paintMacro(p, c, s, bankRightShoe(s, stroke(L)));
};
export default defineEp67Plate(ID, {paper: '#8e949a', paint});
