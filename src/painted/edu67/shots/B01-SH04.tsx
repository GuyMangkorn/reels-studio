import type {Painter} from '../../kit/painter';
import {camPoint} from '../../kit/ycam';
import {BANK_DEF, paintBodyOverFeet, sparkle, type Legs} from '../figs67';
import {strapArm} from '../cast-items';
import {shoeBend, shoePt, type Shoe} from '../macro';
import {camAt, defineEp67Plate, groundAt, PLATE_SET, rideState, sAt, span, track, type CamMark} from '../plate';
import {FOOT_BACK, paintEscSet, rider} from '../set';

// B01-SH04 [169, 272) the free shoe-shine machine: CAM-FEET-TOP rides from s_ref 4.45 (arc yaw 180 -> 172 linear f 0 -> 102): the steps hold
// still with the riding camera while the skirt, its screws (>= 3 px) and the yellow brush stream past the still right sneaker (D8). Sparkle on
// "เก็บตังค์" f 86 (10 f); LEFT foot taps: up 0.02 m f 89 -> 92, down f 92 -> 95.
const ID = 'B01-SH04';
const A: CamMark = [0.15, 3.38, -5.5, 180, -62, 900, 700], B: CamMark = [0.15, 3.38, -5.5, 172, -62, 900, 700];
export const paint = (p: Painter, L: number) => {
  const s = sAt(4.45, L), c = camAt(A, B, L / 102, {ride: L / 60, near: 0.05}), r = rider(s, 0.4), l = rider(s, 0.1), at = groundAt(s, 0.2);
  const right: Shoe = {kind: 'sneaker', heel: [0.412, r[1], r[2] + FOOT_BACK], yaw: -0.12};
  const tap = track([[89, 0], [92, 0.02], [95, 0]], L);
  // fix 5 Dec 2026: one leg chain per side from the hips (`paintBodyOverFeet`), the shoes where they were: a foot centre x and dz that put each
  // painted heel on the old heel point (right heel x 0.412, toe in 0.12 rad; left heel x 0.10, toe 0.02 rad)
  const foot = (hx: number, toe: number) => ({x: hx + Math.sin(toe) * FOOT_BACK, dz: FOOT_BACK * (1 - Math.cos(toe)), toe});
  const legs: Legs = {r: foot(0.412, -0.12), l: {...foot(0.1, 0.02), lift: tap}, shoe: 'sneaker', kneeOut: {r: 0.04}};
  const st = strapArm(at);
  paintEscSet(p, c, {...rideState(s), cleat: 0.05, ...PLATE_SET, sMin: s - 2.5, sMax: s + 3, bend: shoeBend(right), brushFine: 0.008,
    items: [{at: [0.2, at[1], at[2]], draw: (q) => {
      paintBodyOverFeet(q, c, BANK_DEF, at, legs, 67047, {rHand: st.to, rElbow: st.via, id: ID});
      const t = camPoint(c, shoePt(right, 0.88, -0.2, 0.06));
      if (t) sparkle(q, t, 60, span(L, 86, 96), 67930);
    }}]});
};
export default defineEp67Plate(ID, {paper: '#c9c6bd', paint});
