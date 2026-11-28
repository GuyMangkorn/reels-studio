import {paintThroat, THROAT} from '../inserts';
import {easeOut, lerp, lin, shot48} from '../shot48';

// B03-SH03 (Boss W5.2; BOARD-R4): wrong pipe. The food pipe (back) glows pink once f0-18 and fades; the windpipe with the cap glows
// blue-white from f45 and holds; the cap is static; push 1.03 -> 1.08 drifting toward the windpipe.
export const foodAt = (f: number) => Math.min(lin(f, 0, 5), 1 - lin(f, 11, 18));
export const windAt = (f: number) => easeOut(lin(f, 45, 52));
export const shot = shot48('B03-SH03', THROAT.ground, (p, f, sec) => {
  const u = lin(f, 0, 88);
  paintThroat(p, sec, {push: lerp(1.03, 1.08, u), drift: 14 * u, foodGlow: foodAt(f), windGlow: windAt(f), id: 'B03-SH03'});
});
