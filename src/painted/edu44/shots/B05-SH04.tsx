import {fanTongue} from '../../kit/fair-motions';
import {paintCanCrate} from '../../kit/fair-props';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Painter} from '../../kit/painter';
import {paintPrizeScooter, rideScooter, riderDef, SCOOTER} from '../../kit/scooter';
import type {V3} from '../../kit/space';
import type {YCam} from '../../kit/ycam';
import {TONGUE_FACES} from '../../kit/tongue-out';
import {fig, LEK, W, YAI} from '../looks';
import {rec} from '../measure';
import {camMove, defineEp44Plate, span} from '../plate';
import {C} from '../set';
import {tent} from '../cast44';

// B05-SH04 [1568, 1752) "มอไซค์เป็นของยาย…" + hold (A06 ride motion, T5): Lek stands behind the table at screen right hugging the can crate,
// tongue out (A03), one tired fan flap with his RIGHT hand L 78–90 (A04 single stroke); behind him Yai rides the prize scooter (`rideScooter`,
// `riderDef(YAI)`, crown in the basket, bow still on the seat): rest L 0–5, then constant acceleration 0.202 m/s² along +x on the riser,
// x(L) = −1.20 + 0.101·((L − 6)/30)², wheels turn by distance / 0.22, a tiny nod L 30–40, the front wheel drops off the riser end (x 1.60)
// with one gentle bounce, out of frame right by L 165 (F1733).
// Staging change against SCENE-R1: the crate base sits at 0.93 m (top 1.17 m, Lek's chin ≈ 1.20 m) instead of its centre at 1.20 m, so the
// back wall does not cover the chin and the tongue; Lek's mittens hold its side walls (outside them, so the crate does not hide the hands).
const ID = 'B05-SH04';
export const cam = camMove([-0.85, 1.18, 0.85, 0, 1300, 600], [-0.88, 1.18, 0.7, 0, 1300, 600], 184);
const LEK_AT: V3 = [-0.6, 0, -1.05];
const CRATE: V3 = [-0.6, 0.93, -0.85];
const RISER_END = 1.6, RISER_Y = 0.15, Z = -2.85;

/** Scooter ground point x on the timed path (SCENE-R1 B05-SH04). */
export const scooterX = (L: number) => -1.2 + 0.101 * (Math.max(0, L - 6) / 30) ** 2;
/** Ground y: on the riser until the front wheel passes its end, then the front drops 0.15 m (the body dips by half) with one small rebound. */
export const scooterY = (L: number) => {
  const front = scooterX(L) + SCOOTER.wheelBase / 2;
  if (front < RISER_END) return RISER_Y;
  // frame where the front wheel crossed the end
  let l0 = 6; while (scooterX(l0) + SCOOTER.wheelBase / 2 < RISER_END) l0 += 0.05;
  const u = L - l0, drop = 0.075 * Math.min(1, u / 2.5), rebound = u > 2.5 && u < 6.5 ? 0.018 * Math.sin((Math.PI * (u - 2.5)) / 4) : 0;
  return RISER_Y - drop + rebound;
};

export const paint = (p: Painter, L: number) => {
  const c = cam(L);
  // Lek: standing hug, crate at the chest; RIGHT hand (screen left) leaves the crate for one flap at the mouth
  const side = (k: number): V3 => [CRATE[0] + k * 0.23, CRATE[1] + 0.12, CRATE[2] + 0.09];
  const fan = fanTongue({mouth: [-0.6, 1.29, -1.05], forward: [0, 0, 1], side: [-1, 0, 0], first: 84, last: 84, rest: side(-1), blend: 6, gap: 0.13, aside: 0.15}, L);
  const rHand = fan.hand, rElbow: V3 = fan.on > 0.01 ? [fan.elbow[0] * fan.on + -0.8 * (1 - fan.on), fan.elbow[1] * fan.on + 1.08 * (1 - fan.on), fan.elbow[2] * fan.on + -1.0 * (1 - fan.on)] : [-0.8, 1.08, -1.0];
  const lek = {at: [LEK_AT[0], 0, LEK_AT[2] + 0.01] as V3, draw: (q: Painter, cc: YCam) => {
    fig(q, cc, LEK, {at: LEK_AT, view: 'front', pose: 'P26', face: 'sad', faceState: {...TONGUE_FACES.lek, look: [0, 0], tears: 0}, t: 0, seed: 4640, tint: {to: C.glow, u: 0.05},
      fig: {rArm: {to: W(cc, rHand), via: W(cc, rElbow), exact: true, ...(fan.on > 0.5 ? {open: mittenThumbSide('right', 'back')} : {fist: mittenThumbSide('right', 'back')})},
        lArm: {to: W(cc, side(1)), via: W(cc, [-0.4, 1.08, -1.0]), exact: true, fist: mittenThumbSide('left', 'back')}}},
    ID, 'lek', {cut: [-0.6, 0.75, -0.75], tongue: 'lek'});
  }};
  const crate = {at: [CRATE[0], 0, CRATE[2] + 0.17] as V3, draw: (q: Painter, cc: YCam) => { paintCanCrate(q, cc, 4645, CRATE); }};
  // Yai on the scooter
  const x = scooterX(L), at: V3 = [x, scooterY(L), Z], wheel = (x + 1.2) / SCOOTER.wheelR;
  const nod = L >= 30 && L <= 40 ? 0.07 * Math.sin(Math.PI * span(L, 30, 40)) : 0;
  const ride = {at: [x, 0, Z] as V3, draw: (q: Painter, cc: YCam) => {
    const m = paintPrizeScooter(q, cc, 4650, at, {prize: true, basket: 'crown', wheel});
    const o = rideScooter(cc, YAI, at, 1, {face: 'happy', faceState: {mouth: 'smile', open: 0.1}, seed: 4660, fig: {nod: [0, nod]}});
    if (o) fig(q, cc, riderDef(YAI), o, ID, 'yai', {held: o.held});
    const g = cc && W(cc, [x, at[1], Z]), r = W(cc, [x - SCOOTER.len / 2, at[1] + 0.5, Z]);
    rec(ID, {'scooter ground x': Math.round(g[0]), 'scooter rear x': Math.round(r[0]), 'scooter m x': x.toFixed(3), ...(m ? {'scooter mirror top y': m.top} : {})});
  }};
  tent(p, c, ID, [lek, crate, ride], {scooter: false, crate: false, saucerOnTable: false, lekCounts: [0, 0, 0, 0, 1], yaiCounts: [0, 0, 0, 0, 0]});
};
export default defineEp44Plate(ID, {paper: C.sky, paint});
