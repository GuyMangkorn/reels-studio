import {paintFigureAt} from '../../kit/figure-at';
import {openEyesT} from '../../kit/mid-hands';
import type {V3} from '../../kit/space';
import {C, KONG} from '../cast49';
import {paintForestBack, paintForestFront} from '../set-forest';
import {alongRight, easeInOut, easeOut, lerp, lin, orbit, shot49, walkPhase} from '../shot49';

// B02-SH01 (Boss W5.2 hard; BOARD-R2; 87 f; LF02 M fixes): Kong struts in from frame left, chest out, phone in his pocket, never looks at
// a map. A real walk cycle (kit walk, profile right) that brakes to his rest mark by f62, then he turns square to the lens front-right with
// the smug look (f64-70). The camera tracks beside him (arc 24 -> 32). Ground and pine texture come from the shared set (UT12).
// Casting: man-spiky, walk-in-from-left -> P01, smug.
export const REST: V3 = [-1.15, 0, 1.25];
export const camAt = (f: number) => {
  const u = easeInOut(lin(f, 0, 86));
  return orbit([lerp(-1.75, -1.2, u), 0, lerp(1.25, 1.2, u)], lerp(24, 32, u), lerp(3.2, 2.9, u), 1.3, 1050, 740);
};
/** Metres still to go to the rest mark: cruise at 1.25 m/s, then brake over the last 0.6 m. */
export const toGo = (f: number) => 2.4 * (1 - easeOut(lin(f, 0, 62)) ** 1.0);
export const shot = shot49('B02-SH01', C.skyTop, (p, f) => {
  const c = camAt(f), t = 7.97 + f / 30, left = toGo(f), walking = f < 63;
  paintForestBack(p, c, {t});
  // the ribbon tree stays out of this shot: it is first named in B02-SH03
  const at = alongRight(camAt(62), REST, -left);
  paintFigureAt(p, c, KONG, walking ? {
    at, view: 'right', pose: 'P01', face: 'smug', faceState: {look: [0, 0.05]}, t: openEyesT(KONG.seed),
    shadow: {color: '#1a2228', op: 80}, fig: {walk: walkPhase(2.4 - left, KONG.height), stride: lerp(1, 0.35, lin(f, 50, 62)), lean: -0.02},
  } : {
    at, view: 'front', pose: 'P01', face: 'smug', faceState: {look: [0.55, 0.1]}, t: openEyesT(KONG.seed),
    shadow: {color: '#1a2228', op: 80}, fig: {quarter: 'right', quarterDeg: lerp(70, 40, easeOut(lin(f, 63, 70))), headCock: -4},
  });
  paintForestFront(p, c, {t});
});
