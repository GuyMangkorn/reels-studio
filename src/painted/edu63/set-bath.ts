import {ell, hardFill, INK, inkLine, washAt} from '../kit/draw';
import {type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camPoly, camUnit, type YCam} from '../kit/ycam';
import {bodyFrame, type CastDef, type FigAnchors} from '../kit/cast';
import {filler, PAL63, PONG_SLEEP, ring, xq, yq, zq} from './cast63';

// EDU-EP63-SHORT SET-BATH (Film W3.1 look pass, 5 Dec 2026; EDU-EP63-BRIEF-R1 "SET-BATH (Oᴮ)", VD63-04; LF-BATH = B01-SH01 frame 0).
// Pong's tiny condo bathroom at dawn. Origin on the floor under the front edge of the toilet seat ring, toilet centre line; +x right as
// seen from the door, +y up, +z toward the door (z +1.10, the cut-away wall). Room x -0.60..+0.60, back wall z -0.70, ceiling 2.40.
// The toilet is built in world metres from the recognition cues of zcpaint/toilet.ts (seat ring, lid up, tank with a lid slab, chrome
// button): the brightest, cleanest white in frame (UT02). No words anywhere.

export const BATH_PAL = {paper: '#dfe6ea', tile: '#a9d6d2', tileLine: '#8fbdb9', paint: '#d9e2e4', floor: '#d6d9d8', floorLine: '#b4b9b8', ceil: '#e9eef0',
  white: '#fbfbf8', whiteShade: '#dfe4e6', whiteDeep: '#c4ccd0', chrome: '#b9c4ca', chromeDark: '#7d8a92', window: '#eef4f8', windowGlow: '#cfe0ec',
  water: '#bfd8e2', towel: '#e09a5a', bucket: '#3f86d1', slipper: '#e2533f', roll: '#f4f1ea', shaker: '#2f2f35', cup: '#f2b636', mirror: '#e4edf1'};

/** Grip points (BRIEF-R1 SET-BATH): Pong's RIGHT hand on the basin rim, LEFT on the towel rail. */
export const BATH_GRIP = {sink: [-0.32, 0.82, 0.25] as V3, rail: [0.52, 1.1, -0.1] as V3};
/** Seat top height (m) and the seat ring's centre / half axes in x and z. */
export const SEAT = {y: 0.4, cz: -0.22, rx: 0.23, rz: 0.22};
/** LF63-02: cartoon "throne" toilet: the tank and the raised lid 1.35x wider and taller than a real one so they show round Pong's crouched body
 *  from the door lens; the seat height (0.40) and the seat front (z 0) are unchanged, so the hover gap of B01-SH02 keeps its numbers. */
const TK = {hw: 0.27, top: 0.92, lidY: 0.92, lidRx: 0.26, lidRy: 0.44};

export type BathAnchors = {seatFront: Pt | null; lidTop: Pt | null; cisternTop: Pt | null; window: [Pt, Pt] | null};

export const paintBath = (p: Painter, c: YCam, o: {S?: number} = {}): BathAnchors => {
  const P = BATH_PAL, S = o.S ?? 63000, {f, w, ink} = filler(p, c, S);
  /** Profile lens (yaw within 37 deg of +-90): the toilet's lid and pedestal are drawn as side silhouettes (K0-8). */
  const profile = Math.abs(Math.sin(c.yaw)) > 0.8;
  // ---- shell: back wall, side walls (tiles to 1.50 m, paint above), floor tiles ----
  f(1, P.ceil, yq(2.4, -0.6, 0.6, -0.7, 1.1));
  f(2, P.paint, zq(-0.7, -0.6, 0.6, 1.5, 2.4));
  f(3, P.tile, zq(-0.7, -0.6, 0.6, 0, 1.5));
  for (const [k, X, s] of [[0, -0.6, 1], [1, 0.6, -1]] as const) {
    f(4 + k, P.paint, xq(X, -0.7, 1.1, 1.5, 2.4));
    f(6 + k, P.tile, xq(X, -0.7, 1.1, 0, 1.5));
    for (let i = 0; i <= 9; i++) ink(10 + k * 20 + i, [[X + s * 0.001, 0, -0.7 + i * 0.2], [X + s * 0.001, 1.5, -0.7 + i * 0.2]], {color: P.tileLine, weight: 1.1});
    for (let j = 1; j <= 7; j++) ink(60 + k * 10 + j, [[X + s * 0.001, j * 0.2, -0.7], [X + s * 0.001, j * 0.2, 1.1]], {color: P.tileLine, weight: 1.1});
  }
  for (let i = 1; i < 6; i++) ink(90 + i, [[-0.6 + i * 0.2, 0, -0.699], [-0.6 + i * 0.2, 1.5, -0.699]], {color: P.tileLine, weight: 1.1});
  for (let j = 1; j <= 7; j++) ink(100 + j, [[-0.6, j * 0.2, -0.699], [0.6, j * 0.2, -0.699]], {color: P.tileLine, weight: 1.1});
  ink(108, [[-0.6, 1.5, -0.699], [0.6, 1.5, -0.699]], {color: '#7fa9a5', weight: 1.6});
  f(110, P.floor, yq(0, -0.6, 0.6, -0.7, 1.1));
  for (let i = 1; i < 4; i++) ink(111 + i, [[-0.6 + i * 0.3, 0.001, -0.7], [-0.6 + i * 0.3, 0.001, 1.1]], {color: P.floorLine, weight: 1.2});
  for (let j = 1; j < 6; j++) ink(116 + j, [[-0.6, 0.001, -0.7 + j * 0.3], [0.6, 0.001, -0.7 + j * 0.3]], {color: P.floorLine, weight: 1.2});
  w(125, '#ffffff', 22, yq(0.002, -0.35, 0.35, -0.2, 0.7), 0.4, 0.1); // damp sheen
  // ---- frosted window (back wall above the cistern) and its cold light ----
  f(130, '#c3ccd1', zq(-0.698, -0.23, 0.28, 1.62, 1.98));
  f(131, P.window, zq(-0.697, -0.2, 0.25, 1.65, 1.95));
  ink(132, [[0.025, 1.65, -0.696], [0.025, 1.95, -0.696]], {color: '#c3ccd1', weight: 2});
  w(133, P.windowGlow, 30, [[-0.2, 1.65, -0.69], [0.25, 1.65, -0.69], [0.45, 0.3, 0.3], [-0.45, 0.3, 0.3]], 0.5, 0.1);
  // ---- left wall: toilet roll, mirror cabinet, basin (rim 0.82) with tap, trap, shaker and toothbrush cup ----
  f(140, P.roll, xq(-0.585, -0.36, -0.24, 0.62, 0.74));
  f(141, P.chromeDark, xq(-0.59, -0.38, -0.22, 0.74, 0.76));
  f(145, '#c9d3d8', xq(-0.598, 0.18, 0.62, 1.18, 1.82));
  f(146, P.mirror, xq(-0.596, 0.21, 0.59, 1.21, 1.79));
  w(147, '#ffffff', 50, xq(-0.595, 0.3, 0.42, 1.3, 1.7), 0.3, 0.1);
  f(150, P.chromeDark, xq(-0.598, 0.35, 0.45, 0.2, 0.64)); // trap down the wall
  f(151, P.chrome, [[-0.42, 0.62, 0.38], [-0.37, 0.62, 0.38], [-0.37, 0.45, 0.38], [-0.42, 0.45, 0.38]]);
  f(152, P.whiteDeep, yq(0.62, -0.6, -0.18, 0.2, 0.6)); // underside
  f(153, P.whiteShade, xq(-0.18, 0.2, 0.6, 0.62, 0.82));
  f(154, P.white, zq(0.6, -0.6, -0.18, 0.62, 0.82));
  f(155, P.white, yq(0.82, -0.6, -0.18, 0.2, 0.6));
  f(156, P.water, yq(0.821, -0.52, -0.26, 0.28, 0.52));
  ink(157, [...yq(0.82, -0.6, -0.18, 0.2, 0.6), [-0.6, 0.82, 0.2]], {color: '#8e9aa0', weight: 1.6});
  ink(158, [[-0.18, 0.62, 0.6], [-0.18, 0.82, 0.6], [-0.6, 0.82, 0.6]], {color: '#8e9aa0', weight: 1.6});
  f(159, P.chrome, [[-0.57, 0.82, 0.38], [-0.5, 0.82, 0.38], [-0.5, 0.95, 0.38], [-0.44, 0.95, 0.38], [-0.44, 0.92, 0.38], [-0.57, 0.92, 0.38]]); // tap
  // LF63-03: shaker moved to the wall side of the basin (it sat behind Pong's RIGHT fist)
  f(160, P.shaker, zq(0.45, -0.58, -0.5, 0.82, 0.98));
  f(161, '#d84a3a', zq(0.451, -0.58, -0.5, 0.94, 0.98));
  f(162, P.cup, zq(0.3, -0.56, -0.48, 0.82, 0.92));
  ink(163, [[-0.52, 0.9, 0.3], [-0.54, 1.02, 0.3]], {color: '#2f8ad1', weight: 2.4});
  // ---- right wall: towel rail at 1.10 with a short faded-orange towel, bidet spray hose ----
  f(170, P.towel, [[0.575, 1.1, -0.32], [0.575, 1.1, -0.02], [0.575, 0.9, -0.03], [0.575, 0.88, -0.31]]);
  f(171, '#c47d42', [[0.575, 0.94, -0.32], [0.575, 0.94, -0.02], [0.575, 0.9, -0.03], [0.575, 0.88, -0.31]]);
  f(172, P.chrome, [[0.56, 1.12, -0.45], [0.56, 1.12, 0.05], [0.56, 1.09, 0.05], [0.56, 1.09, -0.45]]);
  ink(177, [[0.56, 1.105, -0.45], [0.56, 1.105, 0.05]], {color: '#5f6b72', weight: 3.2}); // LF63-08: dark edge so the chrome rail reads on the aqua tiles (r1: the grip read as a fist in the air)
  f(173, P.chromeDark, xq(0.595, -0.48, -0.44, 1.06, 1.14)); f(174, P.chromeDark, xq(0.595, 0.03, 0.07, 1.06, 1.14));
  f(175, P.chrome, xq(0.59, -0.28, -0.22, 0.55, 0.66));
  // the spray hose stays out of the profile lenses: at seat height it hung in B01-SH02's hover gap like a thread from his bottom (H1 v2)
  if (!profile) ink(176, [[0.585, 0.56, -0.25], [0.57, 0.3, -0.24], [0.57, 0.22, -0.18], [0.59, 0.35, -0.2]], {color: '#9aa6ac', weight: 2.2});
  // ---- profile lenses only: the door wall (z +1.10, cut away in the front lenses) with the door and its lever handle, where B03-SH01's
  //      rope is knotted (motion63 ROPE_HANDLE (0.02, 1.00, 1.06)); H1, 5 Dec 2026 (K0 drew the rope ending in the air) ----
  if (profile) {
    f(180, P.paint, zq(1.1, -0.6, 0.6, 1.5, 2.4));
    f(181, P.tile, zq(1.1, -0.6, 0.6, 0, 1.5));
    f(182, '#e8e2d6', zq(1.098, -0.42, 0.34, 0, 2.02));
    ink(183, [[-0.42, 0, 1.097], [-0.42, 2.02, 1.097], [0.34, 2.02, 1.097], [0.34, 0, 1.097]], {color: '#b3ab9c', weight: 2});
    f(184, P.chromeDark, zq(1.095, -0.005, 0.045, 0.97, 1.03)); // rose
    f(185, P.chrome, [[0.03, 1.012, 1.06], [-0.1, 1.012, 1.06], [-0.1, 0.988, 1.06], [0.03, 0.988, 1.06]]); // lever toward the hinge side
    ink(186, [[0.03, 1.012, 1.06], [-0.1, 1.012, 1.06], [-0.1, 0.988, 1.06], [0.03, 0.988, 1.06]], {color: P.chromeDark, weight: 1.4, closed: true});
  }
  // ---- toilet: cistern, lid up against it, bowl and pedestal, seat ring ----
  const T = P;
  f(200, T.whiteShade, xq(TK.hw, -0.7, -0.52, 0.4, TK.top));
  f(201, T.whiteShade, xq(-TK.hw, -0.7, -0.52, 0.4, TK.top));
  f(202, T.white, zq(-0.52, -TK.hw, TK.hw, 0.4, TK.top));
  f(203, T.white, yq(TK.top + 0.02, -TK.hw - 0.015, TK.hw + 0.015, -0.71, -0.5));
  f(204, T.whiteShade, zq(-0.5, -TK.hw - 0.015, TK.hw + 0.015, TK.top - 0.01, TK.top + 0.02));
  const btn = ring([0, TK.top + 0.022, -0.6], [1, 0, 0], [0, 0, 1], 0.035, 0.035, 14);
  f(205, T.chrome, btn); ink(206, [...btn, btn[0]], {color: T.chromeDark, weight: 1.2});
  // lid: an oval plate leaning back on the cistern (tilted 12 deg from vertical)
  const lidC: V3 = [0, TK.lidY, -0.47], up: V3 = [0, Math.cos(0.21), -Math.sin(0.21)];
  let lidTopW: V3 = [0, lidC[1] + up[1] * TK.lidRy, lidC[2] + up[2] * TK.lidRy];
  if (!profile) {
    const lid = ring(lidC, [1, 0, 0], up, TK.lidRx, TK.lidRy, 28);
    f(210, T.whiteShade, lid.map(([x, y, z]) => [x, y, z - 0.015] as V3));
    f(211, T.white, lid);
    ink(212, [...lid, lid[0]], {color: '#9aa4aa', weight: 1.8});
    const lidIn = ring(lidC, [1, 0, 0], up, TK.lidRx * 0.7, TK.lidRy * 0.76, 24);
    w(213, T.whiteShade, 45, lidIn, 0.2, 0.1);
    // pedestal (floor -> bowl) and bowl front, as a front silhouette plane at z -0.05 and a side wash
    const ped: V3[] = [[-0.12, 0, -0.18], [0.12, 0, -0.18], [0.13, 0.12, -0.12], [0.2, 0.3, -0.05], [0.22, 0.38, -0.02], [-0.22, 0.38, -0.02], [-0.2, 0.3, -0.05], [-0.13, 0.12, -0.12]];
    f(220, T.white, ped);
    w(221, T.whiteDeep, 55, [[0.06, 0, -0.18], [0.12, 0, -0.18], [0.13, 0.12, -0.12], [0.2, 0.3, -0.05], [0.22, 0.38, -0.02], [0.14, 0.38, -0.02], [0.1, 0.2, -0.1]], 0.2, 0.1);
    ink(222, [...ped, ped[0]], {color: '#9aa4aa', weight: 1.8});
  } else {
    // K0-8 (K0 conflict pass, Film, 5 Dec 2026): in a profile lens the front-view plate and pedestal plane go edge-on (a stripe off the top
    // edge and a shard under the seat). Draw them as solid side silhouettes in the toilet's centre plane (x 0) instead: the raised lid as a
    // 0.04 m board hinged at the seat back (z -0.44, y 0.415) leaning 12 deg back onto the tank front edge, top at y 1.35 (the front lid's
    // top), its shaded rim on the near (front) face; then the bowl and pedestal as one side silhouette under the seat.
    const S12 = Math.sin(0.21), C12 = Math.cos(0.21), H: [number, number] = [-0.44, 0.415], L = (1.35 - H[1]) / C12, th = 0.04;
    const at = (s: number, n: number): V3 => [0, H[1] + s * C12 + n * S12, H[0] - s * S12 + n * C12];
    const cap = Array.from({length: 7}, (_, i) => { const a = Math.PI * (i / 6); return at(L + (th / 2) * Math.sin(a), th / 2 - (th / 2) * Math.cos(a)); });
    const board: V3[] = [at(0, 0), ...cap, at(0, th)];
    f(210, T.white, board);
    f(211, T.whiteDeep, [at(0.02, th * 0.62), at(L - 0.01, th * 0.62), at(L - 0.01, th), at(0.02, th)]); // shaded rim on the near face
    ink(212, [...board, board[0]], {color: '#9aa4aa', weight: 1.8});
    lidTopW = at(L + th / 2, th / 2);
    // bowl and pedestal side silhouette (z, y): rim under the seat front (z 0) curving into the pedestal, foot z -0.42..-0.09, back up to the tank
    const side: [number, number][] = [[0.0, 0.37], [0.012, 0.31], [-0.015, 0.24], [-0.07, 0.17], [-0.11, 0.1], [-0.115, 0.03], [-0.09, 0], [-0.42, 0], [-0.41, 0.03], [-0.39, 0.1],
      [-0.43, 0.22], [-0.49, 0.31], [-0.52, 0.4], [-0.44, 0.37]];
    const sil = side.map(([z, y]) => [0, y, z] as V3);
    f(220, T.white, sil);
    w(221, T.whiteDeep, 55, [[0, 0, -0.42], [0, 0, -0.3], [0, 0.12, -0.33], [0, 0.26, -0.44], [0, 0.36, -0.5], [0, 0.31, -0.49], [0, 0.22, -0.43], [0, 0.1, -0.39]], 0.2, 0.1);
    ink(222, [...sil, sil[0]], {color: '#9aa4aa', weight: 1.8});
  }
  // seat ring (top y 0.40) with the bowl opening and water inside
  const outer = ring([0, SEAT.y, SEAT.cz], [1, 0, 0], [0, 0, 1], SEAT.rx, SEAT.rz, 32), inner = ring([0, SEAT.y + 0.002, SEAT.cz - 0.01], [1, 0, 0], [0, 0, 1], 0.14, 0.15, 28);
  f(230, T.whiteShade, outer.map(([x, y, z]) => [x, y - 0.03, z] as V3));
  f(231, T.white, outer);
  f(232, T.water, inner);
  w(233, '#8fb6c6', 50, ring([0, SEAT.y + 0.003, SEAT.cz - 0.03], [1, 0, 0], [0, 0, 1], 0.07, 0.08, 20), 0.2, 0.1);
  ink(234, [...outer, outer[0]], {color: '#9aa4aa', weight: 1.6});
  ink(235, [...inner, inner[0]], {color: '#9aa4aa', weight: 1.2});
  // cool specular line on the seat rim and the lid
  const spec = ring([0, SEAT.y + 0.004, SEAT.cz], [1, 0, 0], [0, 0, 1], SEAT.rx * 0.9, SEAT.rz * 0.92, 32).slice(18, 27);
  ink(236, spec, {color: '#ffffff', weight: 2.4});
  // ---- floor props: blue bucket with a dipper, rubber slippers by the door ----
  // LF63-03: bucket moved back from z 0.55 to 0.25 and made smaller (it was the biggest shape in the right foreground)
  const bk = ring([0.44, 0.26, 0.25], [1, 0, 0], [0, 0, 1], 0.11, 0.11, 20);
  const bkB = camPoly(c, ring([0.44, 0, 0.25], [1, 0, 0], [0, 0, 1], 0.095, 0.095, 20)), bkT = camPoly(c, bk);
  if (bkB.length > 2 && bkT.length > 2) {
    const xs = bkT.map((q) => q[0]), l = Math.min(...xs), r = Math.max(...xs), yb = Math.max(...bkB.map((q) => q[1])), yt = (Math.min(...bkT.map((q) => q[1])) + Math.max(...bkT.map((q) => q[1]))) / 2;
    hardFill(p, S + 240, P.bucket, [[l, yt], [r, yt], [r - 0.12 * (r - l), yb], [l + 0.12 * (r - l), yb]]);
    hardFill(p, S + 241, '#2a5f9c', bkT);
    inkLine(p, S + 242, bkT, {closed: true, weight: 1.6, color: '#1d3f6a', curve: 0.3});
    f(243, '#e5c43a', [[0.4, 0.27, 0.2], [0.47, 0.27, 0.2], [0.54, 0.4, 0.18], [0.52, 0.42, 0.18]]);
  }
  f(250, P.slipper, yq(0.012, 0.2, 0.28, 0.82, 1.06)); f(251, P.slipper, yq(0.012, 0.33, 0.41, 0.84, 1.08));
  return {seatFront: camPoint(c, [0, SEAT.y, SEAT.cz + SEAT.rz]), lidTop: camPoint(c, lidTopW), cisternTop: camPoint(c, [0, TK.top + 0.02, -0.52]),
    window: ((a, b) => (a && b ? [a, b] : null))(camPoint(c, [-0.2, 1.95, -0.7]), camPoint(c, [0.25, 1.65, -0.7]))};
};

/** Profile lenses only (H1, 5 Dec 2026): the basin (rim 0.82, x -0.60..-0.18, z 0.20..0.60) sits between a yaw-90 camera and the toilet, so
 *  shots repaint it after the figure as the near occluder (BOARD-R3 B03-SH01 "the basin is the soft near occluder"; B01-SH02 depth pattern 3).
 *  Same seeds as `paintBath`, so the marks are identical. The front lenses keep it under the figure (LF-BATH, his RIGHT fist on the rim). */
export const paintBathNear = (p: Painter, c: YCam, o: {S?: number} = {}) => {
  if (Math.abs(Math.sin(c.yaw)) <= 0.8) return;
  const P = BATH_PAL, S = o.S ?? 63000, {f, ink} = filler(p, c, S);
  f(150, P.chromeDark, xq(-0.598, 0.35, 0.45, 0.2, 0.64));
  f(151, P.chrome, [[-0.42, 0.62, 0.38], [-0.37, 0.62, 0.38], [-0.37, 0.45, 0.38], [-0.42, 0.45, 0.38]]);
  f(152, P.whiteDeep, yq(0.62, -0.6, -0.18, 0.2, 0.6));
  f(153, P.whiteShade, xq(-0.18, 0.2, 0.6, 0.62, 0.82));
  f(154, P.white, zq(0.6, -0.6, -0.18, 0.62, 0.82));
  f(155, P.white, yq(0.82, -0.6, -0.18, 0.2, 0.6));
  f(156, P.water, yq(0.821, -0.52, -0.26, 0.28, 0.52));
  ink(157, [...yq(0.82, -0.6, -0.18, 0.2, 0.6), [-0.6, 0.82, 0.2]], {color: '#8e9aa0', weight: 1.6});
  ink(158, [[-0.18, 0.62, 0.6], [-0.18, 0.82, 0.6], [-0.6, 0.82, 0.6]], {color: '#8e9aa0', weight: 1.6});
  f(159, P.chrome, [[-0.57, 0.82, 0.38], [-0.5, 0.82, 0.38], [-0.5, 0.95, 0.38], [-0.44, 0.95, 0.38], [-0.44, 0.92, 0.38], [-0.57, 0.92, 0.38]]);
  f(160, P.shaker, zq(0.45, -0.58, -0.5, 0.82, 0.98));
  f(161, '#d84a3a', zq(0.451, -0.58, -0.5, 0.94, 0.98));
  f(162, P.cup, zq(0.3, -0.56, -0.48, 0.82, 0.92));
  // the toothbrush (ink 163) stays in the base layer: repainted here it ran up through his rope fists in B03-SH01 (H1 v3)
};

/** Plaid boxers bunched round both ankles seen in profile (home-sleep; the side twin of cast63 `paintAnkleBoxers`): `d` +1 facing screen right. */
export const paintAnkleBoxersSide = (p: Painter, a: FigAnchors, u: number, d: 1 | -1, seed: number) => {
  const [fx, fy] = a.feet, x0 = fx - d * 0.11 * u, x1 = fx + d * 0.1 * u, y0 = fy - 0.17 * u, y1 = fy - 0.06 * u;
  const band: Pt[] = [[x0, y0 + 0.012 * u], [(x0 + x1) / 2, y0 - 0.008 * u], [x1, y0 + 0.01 * u], [x1 + d * 0.014 * u, y1], [(x0 + x1) / 2, y1 + 0.016 * u], [x0 - d * 0.012 * u, y1 - 0.004 * u]];
  hardFill(p, seed, PAL63.boxerRed, band);
  for (let i = 1; i < 4; i++) { const x = x0 + ((x1 - x0) * i) / 4; hardFill(p, seed + 2 + i, PAL63.boxerNavy, [[x - 0.011 * u, y0 + 0.004 * u], [x + 0.011 * u, y0 + 0.004 * u], [x + 0.011 * u, y1], [x - 0.011 * u, y1]]); }
  inkLine(p, seed + 10, [[x0, (y0 + y1) / 2], [x1, (y0 + y1) / 2]], {weight: Math.max(1, 0.008 * u), color: PAL63.boxerCream, curve: 0});
  inkLine(p, seed + 11, [[x0 + d * 0.05 * u, y0 + 0.02 * u], [x0 + d * 0.08 * u, y1 - 0.02 * u]], {weight: Math.max(1, 0.006 * u), color: '#6e2620', curve: 0.3});
  inkLine(p, seed + 13, band, {closed: true, weight: Math.max(1.2, 0.007 * u), color: '#3a2420', curve: 0.25});
};

/** Knee tremble added to Pong's crouch/squat in the bath shots (the kit `shiver` on the legs only; BOARD-R3 B01-SH01..SH03): +-0.012 at 8 Hz on
 *  the composition clock `global`, eased in over the first 4 frames of `sinceStart` (frames since the tremble began). Pure in the frame. */
export const kneeTremble = (global: number, sinceStart: number) => 0.012 * Math.sin(2 * Math.PI * 8 * (global / 30)) * Math.min(1, Math.max(0, sinceStart / 4));

/** PONG_SLEEP without the kit skirt, for the profile squats (B01-SH02, B03-SH01): the kit's squat skirt falls from the waist to the near
 *  knee's height (cast.ts squat branch: back hem = min(hipV - 0.06, knee)), which at squat 0.35 is 0.35 m, below the 0.40 seat, so it hid the
 *  hover gap. The tee is painted instead by `paintTeeSquatSide` after the figure. Bare legs (pants = skin) under it. */
export const PONG_SLEEP_SQUAT: CastDef = {...PONG_SLEEP, outfit: {...PONG_SLEEP.outfit, skirt: undefined, skirtHem: undefined, pants: PONG_SLEEP.outfit.pants}};
/** The home-sleep tee below the waist in a profile squat: over the bottom (back hem 0.06 m under the hip, the board's "bottom about hip - 0.06")
 *  and draped on the near thigh to about mid-thigh. `gp` the ground point (px), `u` px per metre, `body` the figure's body fields. Returns the
 *  back-hem point (px), the lowest point of the figure over the seat. */
export const paintTeeSquatSide = (p: Painter, gp: Pt, u: number, body: {view: 'right' | 'left'; squat: number; lean?: number}, seed: number): Pt | null => {
  const m = bodyFrame(PONG_SLEEP_SQUAT, body).mode;
  if (!m) return null;
  const d = body.view === 'left' ? -1 : 1, leg = m.legs.find((l) => !l.far) ?? m.legs[0], [hx, hy] = leg.hip, [kx, ky] = leg.knee;
  const mx = hx + 0.55 * (kx - hx), my = hy + 0.55 * (ky - hy);
  const P = ([x, y]: Pt): Pt => [gp[0] + d * x * u, gp[1] - y * u];
  const hem = P([hx - 0.1, hy - 0.06]);
  const pts = ([[hx - 0.115, hy + 0.08], [hx - 0.155, hy + 0.0], [hx - 0.135, hy - 0.045], [hx - 0.1, hy - 0.06], [hx + 0.02, hy - 0.06], [mx, my - 0.055], [mx + 0.01, my + 0.07], [hx + 0.11, hy + 0.1]] as Pt[]).map(P);
  washAt(p, seed, PAL63.sleepNavy, 255, pts, 0.03, 0.03);
  inkLine(p, seed + 1, pts.slice(1, 6), {weight: Math.max(1, 0.0022 * u), color: INK, curve: 0.5}); // the hem and the bottom only, at the rig's line weight
  return hem;
};

/** Soft contact shadow under a ground point (AN10). */
export const contactShadow = (p: Painter, c: YCam, at: V3, rx: number, rz: number, seed: number, op = 22) => {
  const q = camPoint(c, at), u = camUnit(c, at);
  if (q) washAt(p, seed, '#2c3a40', op, ell(q[0], q[1], rx * u, rz * u * 0.35, 18), 0.3, 0.1);
};
