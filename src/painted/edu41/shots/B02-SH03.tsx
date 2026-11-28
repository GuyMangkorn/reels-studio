import {insertShot} from '../insert41';
import {easeInOut, lerp, span} from '../shot41';

// B02-SH03 (Boss W5.2 easy batch, 28 Nov 2026; BOARD-R2): INSERT-HEAD. Picture stage 1.00 -> 1.18 about the palate (720, 860), ease-in-out
// over 0-78. Frost grows along the underside of the arch from the lips side back over local 42-60 (f566 "เย็นแค่"); three crystals pop at
// local 52, 55, 58 (f576 "เพดานปาก"). Cold only on the palate.
const pop = (f: number, at: number) => (f < at ? 0 : f < at + 3 ? lerp(0.4, 1.35, span(f, at, at + 3)) : lerp(1.35, 1, span(f, at + 3, at + 6)));
export const shot = insertShot('B02-SH03', (f) => ({
  cam: [lerp(1, 1.18, easeInOut(f / 78)), 720, 860],
  state: {frost: f >= 42 ? 1 : 0, frostGrow: easeInOut(span(f, 42, 60)), crystals: [pop(f, 52), pop(f, 55), pop(f, 58)]},
}));
