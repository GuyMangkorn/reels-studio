import type {Painter} from '../../kit/painter';
import {camPoint} from '../../kit/ycam';
import {bankRightShoe, macroCam, paintMacro} from '../cast-items';
import {sparkle} from '../figs67';
import {shoePt} from '../macro';
import {defineEp67Plate, sAt, span, track} from '../plate';

// B02-SH02 [397, 429) "วันอังคาร วิ้ง…": the same macro, the sneaker gleams (`new: sneaker-shine-macro`), a starburst on the toe f 16 -> 28.
const ID = 'B02-SH02';
export const paint = (p: Painter, L: number) => {
  const s = sAt(6.0, L), c = macroCam(s, 0.05 * (L / 31)), sh = {...bankRightShoe(s, track([[4, 0], [10, 0.03], [16, 0]], L)), shine: 1};
  paintMacro(p, c, s, sh, {extra: [{at: [0.4, sh.heel[1], sh.heel[2] - 0.3], bias: -1, draw: (q) => {
    const t = camPoint(c, shoePt(sh, 0.9, -0.2, 0.06));
    if (t) sparkle(q, t, 80, span(L, 15, 28), 67930);
  }}]});
};
export default defineEp67Plate(ID, {paper: '#8e949a', paint});
