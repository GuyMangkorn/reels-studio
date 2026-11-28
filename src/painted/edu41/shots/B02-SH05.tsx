import {insertShot} from '../insert41';
import {easeInOut, keyed, lerp, span} from '../shot41';

// B02-SH05 (Boss W5.2 easy batch, 28 Nov 2026; BOARD-R2): the wrong guess. Picture stage 1.00 -> 1.25 about the dial (470, 560) 0-40
// (ease-in-out), back to 1.00 over 44-64, hold. Branches dim 0-6. Needle: 0 = up, -60 = the mouth lamp, +60 = the forehead lamp: to the mouth
// 4-12, hesitates, wobbles ±25° over 17-40 (f716 "เดามั่ว"), swings to the forehead 40-47; lands local 47 (f746), the lamp lights 47-50, the
// forehead glow and S star bloom 47-53. Nothing lit joins the palate to the forehead; the frost stays with no pain mark.
const needle = (f: number) => {
  if (f < 17) return keyed(f, [[4, 0], [12, -60], [17, -55]]);
  if (f < 40) return lerp(-55, 0, span(f, 17, 40)) + 25 * Math.sin(((f - 17) / 11.5) * Math.PI * 2) * Math.min(1, (f - 17) / 4);
  return lerp(0, 60, easeInOut(span(f, 40, 47)));
};
export const shot = insertShot('B02-SH05', (f) => ({
  cam: [f <= 44 ? lerp(1, 1.25, easeInOut(f / 40)) : lerp(1.25, 1, easeInOut(span(f, 44, 64))), 470, 560],
  state: {frost: 1, branches: 1, trunk: 1, dim: span(f, 0, 6), dial: f >= 47 ? 'forehead' : 'rest', needle: needle(f), lit: span(f, 47, 50), glow: easeInOut(span(f, 47, 53))},
}));
