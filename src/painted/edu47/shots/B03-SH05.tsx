import {LF_BALL_CAM, lfBall} from '../looks-b';
import {easeOut, keyed, lerp, shot47} from '../shot47';

// B03-SH05 (Boss W5.2, 26 Nov 2026; BOARD-R5): BALL push from LF-BALL (+0.35, 1.45, +2.10) -> (+0.30, 1.45, +1.93), ease-out. Purse up at f0;
// proud lift of purse and chin f28-40; the lady leans back (lean toward screen right, away from him: +0.04 -> +0.16 rad, f30-50; AN08 fix,
// the look had her leaning in); gentleman's eyebrows up from f40; proud laugh after f68. Skirt wash follows the camera (looks-b).
const ID = 'B03-SH05';
export const shot = shot47(ID, '#3a2616', (p, f) => {
  const e = easeOut(f / 74), c = {...LF_BALL_CAM, x: lerp(0.35, 0.3, e), z: lerp(2.1, 1.93, e)};
  lfBall(c, {lift: keyed(f, [[28, 0], [40, 0.04]]), ladyLean: keyed(f, [[30, 0.04], [50, 0.16]]), gentFace: f >= 40 ? 'surprised' : 'worried', countFace: f >= 68 ? 'laugh' : 'smug'}).paint(p);
});
