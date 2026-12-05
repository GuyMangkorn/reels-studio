import type {Painter} from '../../kit/painter';
import {bankRightShoe, macroCam, paintMacro} from '../cast-items';
import {defineEp67Plate, easeIn, sAt, span} from '../plate';

// B02-SH03 [429, 487) "วันพุธ เป็นรองเท้ายางนิ่ม ๆ": the same macro with a plain mint soft clog (`new: soft-clog-macro`: closed, no holes,
// no strap, no logo); side bulge grows f 32 -> 40 and holds; push 0.08 m ease-in f 0 -> 57.
const ID = 'B02-SH03';
export const clogAt = (s: number, L: number) => ({...bankRightShoe(s), kind: 'clog' as const, squash: span(L, 32, 40)});
export const paint = (p: Painter, L: number) => {
  const s = sAt(6.0, L), c = macroCam(s, 0.08 * easeIn(L, 0, 57));
  paintMacro(p, c, s, clogAt(s, L));
};
export default defineEp67Plate(ID, {paper: '#8e949a', paint});
