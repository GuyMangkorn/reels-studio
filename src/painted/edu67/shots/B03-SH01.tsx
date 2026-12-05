import type {Painter} from '../../kit/painter';
import {camPoint} from '../../kit/ycam';
import {rec} from '../measure';
import {camAt, defineEp67Plate, PLATE_SET, type CamMark} from '../plate';
import {nlY, paintEscSet, STEP_PITCH} from '../set';

// B03-SH01 [558, 670) SEC-A "ขั้นมันเลื่อน ผนังมันนิ่ง": face-on to the right skirt from inside the step area, an empty escalator, fixed
// camera (arc yaw 90 -> 84 linear f 0 -> 111), the sun off. A red dot on one step's right tread end passes the tracked screw head at f 80
// (on "ผนัง"): the dot step's phase is solved from the screw's screen x at f 80 (event owner: step phase). Screws every 0.60 m, >= 3 px.
const ID = 'B03-SH01';
const DY = 0.01; // screw row 0.06 m above the nose line (was 0.22: dot-to-screw gap ~690 px)
// camera z -7.26 -> -7.03: at the written z the tracked screw sat at x 729 at f 80 (sheet: shift z if outside x 250-300)
const A: CamMark = [0.05, 3.626, -7.03, 90, -20, 900, 760], B: CamMark = [0.05, 3.626, -7.03, 84, -20, 900, 760];
export const cam = (L: number) => camAt(A, B, L / 111, {near: 0.05});
const zOf = (s: number) => -1.2 - 0.866 * s;
/** The dot sits 0.2 m behind its step nose on the tread end (set.ts `dot`). Screw heads at z = k 0.6 on the skirt, 0.22 m above the nose line. */
const dotPt = (sn: number): [number, number, number] => { const z = zOf(sn) - 0.06; return [0.48, 0.5 * sn, z]; };
const solve = () => {
  const c = cam(80);
  // tracked screw: nearest screen x 270 at f 80
  let best = {z: 0, x: 1e9};
  for (let k = 0; k >= -20; k--) {
    const z = k * 0.6, q = camPoint(c, [0.503, nlY(z) + DY, z]);
    if (q && Math.abs(q[0] - 270) < Math.abs(best.x - 270)) best = {z, x: q[0]};
  }
  // dot nose s at f 80 whose dot has the screw's screen x (bisection along the incline)
  let lo = 0, hi = 12;
  for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2, q = camPoint(c, dotPt(m)); if (!q) { lo = m; continue; } if (q[0] > best.x) lo = m; else hi = m; }
  return {screwZ: best.z, screwX: best.x, sn80: (lo + hi) / 2};
};
export const SOL = solve();
export const paint = (p: Painter, L: number) => {
  const c = cam(L), sn = SOL.sn80 + (L - 80) / 60, phase = ((sn % STEP_PITCH) + STEP_PITCH) % STEP_PITCH;
  paintEscSet(p, c, {phase, railShift: sn, cleat: 0.03, ...PLATE_SET, sunOp: 0, rightOnly: true, sMin: 4, sMax: 9, dot: sn, hall: false, screwPx: 8, screwDy: DY, dotPx: 30, dotX: 0.48, dotBack: 0.06});
  const q = camPoint(c, dotPt(sn)), sc = camPoint(c, [0.503, nlY(SOL.screwZ) + DY, SOL.screwZ]);
  if (q && sc) rec(ID, {[`f${L} dot x,y`]: `${Math.round(q[0])},${Math.round(q[1])}`, [`f${L} screw x,y`]: `${Math.round(sc[0])},${Math.round(sc[1])}`, 'tracked screw z': SOL.screwZ});
};
export default defineEp67Plate(ID, {paper: '#9aa0a6', paint});
