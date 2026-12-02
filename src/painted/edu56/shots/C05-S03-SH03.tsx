// EDU-EP56-LONG C05-S03-SH03 [12544, 12857), SET03-A, Z5, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C05-S03-SH03.md).
// Boss G11 (30 Nov 2026). L094 "the market": the approved LF56-05 frame (A3 slope + skeleton + scavengers, bubble upper left, Jo small at
// the glass, P12 hands at the mouth, disgusted, A3 near layer) with the R2 truck x 0.00 -> 0.60; the near layer is world-placed (A3
// `paintSlopeFore(..., {c})`) so it moves with the truck; crabs, hagfish and plumes keep moving with `t`.
// Also exports the G11 SET03 plate pieces the batch's other files share (`O3`, `LAMP3`, `LOOK5`, `JO5`, `JO5_LAMP`, `slopeA`, `particles3`).
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import type {YCam} from '../../kit/ycam';
import {bubbleOf, logDisc, paintBubbleBack, paintBubbleFront, paintCup} from '../bubble';
import {figure56, jo, JO_TEE, paintHalo} from '../cast56';
import {paintParticles, paintWater, ZONES} from '../column';
import {paintSlope, paintSlopeFore, SET03_A, SLOPE_BUBBLE, type SlopeOpts} from '../set-slope';
import {easeIO, mix, type Pic56} from '../shots56';

export const Z5 = ZONES.Z5;
/** Bubble centre on the slope (LF56-05) and its lamp. */
export const O3: V3 = SLOPE_BUBBLE;
export const add3 = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const LAMP3: V3 = add3(O3, [0, 1.1, 0]);
export const LOOK5 = bubbleOf('Z5', {lampOn: true, o: O3});
/** Jo under the lamp (tee lamp red, LF56-05 warm tint). */
export const JO5 = jo(JO_TEE.lamp);
export const JO5_LAMP = {tint: {to: '#3a2414', u: 0.1}, shadow: '#3a2a1c'};
/** Jo's LF56-05 mark in the bubble seen from SET03-A. */
export const J_A3: V3 = add3(O3, [-0.2, -0.85, 0.3]);
export const r2 = (n: number) => Math.round(n * 100) / 100;

/** Marine snow and specks in the lamp (LF56-05 values). */
export const particles3 = (p: Painter, c: YCam, t: number, box: [V3, V3] = [[-6, -3, -6], [8, 6, 6]], n = 220) =>
  paintParticles(p, c, Z5, {n, t, rise: 0.25, box, size: 0.02, lit: {at: LAMP3, reach: 6, col: '#efe6d2'}});

/**
 * SET03-A plate in LF56-05 order: water, slope (+ skeleton, scavengers), bubble with Jo (`inside`, omitted = no bubble: C05-S03-SH04's
 * time-lapse; `onSlope` paints on the slope before the bubble), the warm halo over the bones (world-anchored: it slides with the truck), the near layer placed in the world, particles.
 */
export const slopeA = (p: Painter, c: YCam, t: number, log: (o: object) => void, so: SlopeOpts = {}, inside?: (p: Painter) => void, tFore = t,
  onSlope?: (p: Painter) => void) => {
  paintWater(p, Z5);
  paintSlope(p, c, LAMP3, 57500, {t, ...so});
  onSlope?.(p);
  if (inside) {
    logDisc(log, paintBubbleBack(p, c, LOOK5));
    inside(p);
    paintBubbleFront(p, c, LOOK5);
    paintCup(p, c, O3, 0.5, 56300);
  }
  // LF56-05 halo at (1220, 780) for x 0.3: the bones are about 7.2 m from the lens
  paintHalo(p, 59100, [1220 - ((c.x - SET03_A.x) * c.f) / 7.2, 780], 520, '#c8a870', 60, 5, 0.45);
  paintSlopeFore(p, 59000, {c, t: tFore});
  particles3(p, c, t);
};

const N = 313;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET03_A, x: mix(0, 0.6, easeIO(local / (N - 1)))};
  return {paper: Z5.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    slopeA(p, c, t, log, {}, (q) => { figure56(q, c, {def: JO5, at: J_A3, pose: 'P12', face: 'disgusted', t, ...JO5_LAMP}, 57600, log); });
    return {...L, camX: r2(c.x)};
  }};
};
