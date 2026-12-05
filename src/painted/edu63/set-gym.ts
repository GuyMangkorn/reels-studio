import {ell, hardFill, inkLine} from '../kit/draw';
import {type Painter} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {filler, ring, xq, yq, zq} from './cast63';

// EDU-EP63-SHORT SET-GYM (Film W3.1 look pass, 5 Dec 2026; EDU-EP63-BRIEF-R1 "SET-GYM (Oᴳ)", VD63-07; LF-GYM = B02-SH03). The condo fitness
// room in morning sun. Origin on the floor midway between the two mats; +x right as seen from the mirror, +y up, +z toward the mirror wall
// (z +2.60, behind every front camera, never painted: the camera is the mirror). Room x -2.50..+2.50, back wall z -3.50 (floor-to-ceiling
// window x -2.0..+2.0 with low sun and condo towers), ceiling 2.70. Pictograms only, no words; the wall clock has ticks, no digits.

export const GYM_PAL = {paper: '#efe9df', wall: '#dcdcd8', wallShade: '#c9c9c4', ceil: '#ecebe6', panel: '#fffdf6', panelEdge: '#cfcdc4', floor: '#2b2c2f',
  floorLine: '#3d3e42', skirting: '#9a9a96', sky: '#ffe6b8', skyHi: '#fff4dc', tower: '#c7c2ba', towerShade: '#b3ada4', mullion: '#55585c',
  matGrey: '#8c9096', matPurple: '#8a5fb5', sun: '#ffd28a', rack: '#3a3d42', steel: '#a9b0b6', cooler: '#e8eef2', water: '#8cc6e8', speaker: '#1f2124',
  cone: '#4a4d52', clock: '#fbfaf5', towel: '#f0a2c0', bottle: '#c9d0d6', treadmill: '#3a3c40'};

export type GymAnchors = {sunDir: number};

export const paintGym = (p: Painter, c: YCam, o: {S?: number; woofer?: number} = {}): GymAnchors => {
  const P = GYM_PAL, S = o.S ?? 63500, {f, w, ink} = filler(p, c, S);
  // ---- shell: ceiling with panels, back wall window, left and right walls, rubber floor ----
  f(1, P.ceil, yq(2.7, -2.5, 2.5, -3.5, 2.6));
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const x0 = -1.9 + i * 1.5, z0 = -2.9 + j * 1.8;
    f(10 + i * 3 + j, P.panel, yq(2.695, x0, x0 + 0.8, z0, z0 + 0.8));
    ink(20 + i * 3 + j, [...yq(2.694, x0, x0 + 0.8, z0, z0 + 0.8), [x0, 2.694, z0]], {color: P.panelEdge, weight: 1.2});
  }
  // back wall: window x -2..2 floor to ceiling (sky, towers), wall either side
  f(30, P.wall, zq(-3.5, -2.5, 2.5, 0, 2.7));
  f(31, P.sky, zq(-3.499, -2.0, 2.0, 0.05, 2.65));
  w(32, P.skyHi, 70, zq(-3.498, -1.2, 1.4, 0.05, 1.2), 0.5, 0.1);
  for (let i = 0; i < 6; i++) { const x = -1.9 + i * 0.66, h = 0.9 + ((i * 37) % 7) * 0.18; f(40 + i, i % 2 ? P.tower : P.towerShade, zq(-3.497, x, x + 0.5, 0.05, h)); }
  for (let i = 0; i <= 4; i++) f(50 + i, P.mullion, zq(-3.496, -2.02 + i * 1.0, -1.98 + i * 1.0, 0.05, 2.65));
  f(56, P.mullion, zq(-3.496, -2.0, 2.0, 0.05, 0.09));
  // left wall (x -2.50, the background of the side shots)
  f(60, P.wall, xq(-2.5, -3.5, 2.6, 0, 2.7));
  f(61, P.skirting, xq(-2.499, -3.5, 2.6, 0, 0.1));
  f(62, P.wall, xq(2.5, -3.5, 2.6, 0, 2.7));
  f(70, P.floor, yq(0, -2.5, 2.5, -3.5, 2.6));
  for (let i = 1; i < 10; i++) ink(71 + i, [[-2.5 + i * 0.5, 0.001, -3.5], [-2.5 + i * 0.5, 0.001, 2.6]], {color: P.floorLine, weight: 1.2});
  for (let j = 1; j < 13; j++) ink(82 + j, [[-2.5, 0.001, -3.5 + j * 0.5], [2.5, 0.001, -3.5 + j * 0.5]], {color: P.floorLine, weight: 1.2});
  // low sun: warm shaft from the window across the floor and up the left wall
  w(100, P.sun, 32, [[-2.0, 0.002, -3.5], [2.0, 0.002, -3.5], [1.6, 0.002, 1.2], [-1.4, 0.002, 1.8]], 0.5, 0.1);
  w(101, P.sun, 26, xq(-2.498, -3.4, -0.6, 0.1, 1.9), 0.5, 0.1);
  // ---- left-wall props: treadmill, dumbbell rack, speaker on a bench, water cooler, wall clock, rolled mats ----
  f(110, P.treadmill, yq(0.18, -1.95, -1.25, -3.0, -2.0)); f(111, P.treadmill, zq(-2.0, -1.95, -1.25, 0.02, 0.18));
  f(112, P.steel, zq(-3.0, -1.92, -1.88, 0.18, 1.2)); f(113, P.steel, zq(-3.0, -1.32, -1.28, 0.18, 1.2)); f(114, P.treadmill, zq(-3.01, -1.95, -1.25, 1.1, 1.3));
  // dumbbell rack (-2.40, 0, -0.40): two shelves of dumbbells
  f(120, P.rack, xq(-2.3, -0.75, -0.05, 0.0, 0.85));
  f(121, '#4a4e54', yq(0.85, -2.45, -2.3, -0.75, -0.05));
  for (let s = 0; s < 2; s++) for (let i = 0; i < 4; i++) {
    const z = -0.68 + i * 0.17, y = 0.32 + s * 0.38, q = camPoint(c, [-2.28, y, z]), u = camUnit(c, [-2.28, y, z]);
    if (q) { hardFill(p, S + 130 + s * 4 + i, '#1c1d20', ell(q[0], q[1], 0.06 * u, 0.06 * u, 12)); inkLine(p, S + 140 + s * 4 + i, ell(q[0], q[1], 0.06 * u, 0.06 * u, 12), {closed: true, weight: 1, color: P.steel, curve: 0.4}); }
  }
  // speaker on a low bench (-2.20, 0.45, -1.00) with the bouncing woofer
  f(150, '#6b5a48', xq(-2.05, -1.35, -0.7, 0, 0.45));
  f(151, P.speaker, xq(-2.1, -1.25, -0.8, 0.45, 1.25));
  f(152, '#2c2e32', yq(1.25, -2.4, -2.1, -1.25, -0.8));
  const wo = o.woofer ?? 0;
  for (const [k, y, r] of [[0, 0.68, 0.16 + 0.012 * wo], [1, 1.07, 0.07]] as const) {
    const q = camPoly2(c, ring([-2.099, y, -1.025], [0, 0, 1], [0, 1, 0], r, r, 18));
    if (q.length > 2) { hardFill(p, S + 153 + k, P.cone, q); inkLine(p, S + 155 + k, q, {closed: true, weight: 1.4, color: '#0f1012', curve: 0.3}); }
  }
  // water cooler (-2.40, 0, 0.60)
  f(160, P.cooler, xq(-2.25, 0.45, 0.75, 0, 1.0));
  f(161, P.water, xq(-2.27, 0.48, 0.72, 1.0, 1.42));
  w(162, '#ffffff', 50, xq(-2.268, 0.52, 0.58, 1.05, 1.38), 0.2, 0.1);
  f(163, '#4d8fd6', xq(-2.249, 0.55, 0.65, 0.7, 0.78));
  // wall clock (-2.48, 2.00, 0): ticks only, no digits
  const ck = camPoly2(c, ring([-2.48, 2.0, 0], [0, 0, 1], [0, 1, 0], 0.17, 0.17, 24));
  if (ck.length > 2) {
    hardFill(p, S + 170, P.clock, ck); inkLine(p, S + 171, ck, {closed: true, weight: 2.4, color: '#2a2b2e', curve: 0.3});
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; ink(172 + i, [[-2.479, 2.0 + Math.cos(a) * 0.14, Math.sin(a) * 0.14], [-2.479, 2.0 + Math.cos(a) * 0.12, Math.sin(a) * 0.12]], {color: '#2a2b2e', weight: 1.4}); }
    ink(185, [[-2.478, 2.0, 0], [-2.478, 2.09, 0.03]], {color: '#2a2b2e', weight: 2}); ink(186, [[-2.478, 2.0, 0], [-2.478, 1.96, -0.1]], {color: '#2a2b2e', weight: 2});
  }
  // rolled mats stacked in the corner toward the mirror
  for (let i = 0; i < 3; i++) { const q = camPoly2(c, ring([-2.3, 0.1 + i * 0.19, 1.5], [0, 0, 1], [0, 1, 0], 0.1, 0.095, 16)); if (q.length > 2) hardFill(p, S + 190 + i, ['#5f8fb5', '#7aa35a', '#b5655f'][i], q); }
  // ---- mats: Pong's grey (x -0.75..-0.15), Jae Muay's purple (x 0.15..0.75), 1.80 long along z ----
  f(200, P.matGrey, yq(0.006, -0.75, -0.15, -0.9, 0.9));
  f(201, P.matPurple, yq(0.006, 0.15, 0.75, -0.9, 0.9));
  w(202, P.sun, 22, yq(0.007, -0.75, 0.75, -0.9, 0.2), 0.4, 0.1);
  return {sunDir: -1};
};

/** Jae Muay's pink towel and steel water bottle at her mat's front corner (0.75, 0, 0.85): the near foreground of the side setup. */
export const paintGymNear = (p: Painter, c: YCam, S = 63900) => {
  const {f, ink} = filler(p, c, S);
  f(1, GYM_PAL.towel, yq(0.03, 0.55, 0.95, 0.62, 1.05));
  f(2, '#d98aa8', [[0.95, 0.03, 0.62], [0.95, 0.03, 1.05], [0.96, 0.0, 1.05], [0.96, 0.0, 0.62]]);
  ink(3, [[0.6, 0.031, 0.8], [0.9, 0.031, 0.8]], {color: '#c76f92', weight: 1.6});
  f(4, GYM_PAL.bottle, xq(0.78, 0.92, 1.0, 0.0, 0.26));
  f(5, '#6b7278', xq(0.779, 0.93, 0.99, 0.26, 0.3));
};

const camPoly2 = (c: YCam, pts: V3[]) => pts.map((v) => camPoint(c, v)).filter((q): q is [number, number] => !!q);
