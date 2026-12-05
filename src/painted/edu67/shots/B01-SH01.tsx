import type {Painter} from '../../kit/painter';
import {bankRightShoe, macroCam, paintMacro} from '../cast-items';
import {defineEp67Plate, sAt, scrub} from '../plate';

// B01-SH01 [0, 38) frame 0: the white sneaker grinding on the yellow brush. CAM-MACRO rides from s 1.00, push 0.07 m linear f 0 -> 37;
// scrub z = 0.04 sin(2 pi f / 15) (D6). f 0 = LF67-MACRO v6 exactly (s 1.00, no push, no scrub).
const ID = 'B01-SH01';
export const paint = (p: Painter, L: number) => {
  const s = sAt(1.0, L), c = macroCam(s, 0.07 * (L / 37));
  paintMacro(p, c, s, bankRightShoe(s, scrub(L, 0.04)));
};
export default defineEp67Plate(ID, {paper: '#8e949a', paint});
