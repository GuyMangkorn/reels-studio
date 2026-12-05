import {type Painter} from '../kit/painter';
import type {V3} from '../kit/space';
import {type YCam} from '../kit/ycam';
import {filler, xq, yq, zq} from './cast63';

// EDU-EP63-SHORT SET-STAIRS (Film W3.1 look pass, 5 Dec 2026; EDU-EP63-BRIEF-R1 "SET-STAIRS (Oˢ)", VD63-08; LF-STAIRS = B03-SH02 mid). The condo
// fire stair seen from across the void. Origin at the top step's nosing on the landing edge, flight centre; +x down the flight (horizontal),
// +y up, +z toward the cut-away near side. Riser 0.17, tread 0.27 (estimated), width z -0.55..+0.55; tread k (1..12) top at y -0.17k from
// x 0.27(k-1) to 0.27k; top landing y 0 for x < 0; bottom landing y -2.04 from x 2.97. Nosing line y = -0.63x. The near side is cut away
// except a 0.25 m concrete upstand above the nosing line (hides feet and step contact) and one black steel rail on posts. Pictogram only.

export const STAIR_PAL = {paper: '#e3ebe2', wall: '#cfe2c8', dado: '#9fbf98', scuff: '#8aa585', tread: '#a9a9a6', treadTop: '#bdbdb9', riser: '#929390', nosing: '#f2c230',
  upstand: '#7f8483', upstandTop: '#9a9f9d', rail: '#1d1f22', post: '#2a2d30', window: '#fff6d8', windowFrame: '#8f9a8c', tube: '#f4fbff', signGreen: '#2f9a5a', ceil: '#dfe8dc'};

export const RISER = 0.17, TREAD = 0.27;
/** Nosing height (m) above the origin at horizontal x (the line through every nosing; the top landing is 0, the bottom landing -2.04). */
export const nosingY = (x: number) => (x <= 0 ? 0 : x >= 2.97 ? -2.04 : -RISER * Math.ceil(x / TREAD));
/** Ground point of tread k (centre of its top), at depth z. */
export const treadAt = (k: number, z: number): V3 => [TREAD * (k - 0.5), -RISER * k, z];
/** The straight line the near upstand and rail are drawn on (`paintStairsNear`): (0, 0) -> (2.97, -2.04), level on the landings. */
export const nearLineY = (x: number) => (x <= 0 ? 0 : x >= 2.97 ? -2.04 : (-2.04 * x) / 2.97);
/** Centre of the drawn rail bar (z +0.60) at horizontal x (Boss H3: `railAt` below keeps the look pass's -0.63 slope for its consumers). */
export const railDrawnAt = (x: number): V3 => [x, nearLineY(x) + 0.9, 0.6];
/** Near rail (z +0.60) at horizontal x: 0.90 m above the nosing line. */
export const railAt = (x: number): V3 => [x, -0.63 * x + 0.9, 0.6];

/** Options for a lens on the flight axis (B03-SH03 CAM-STAIRS-UP, Boss H3 5 Dec 2026): `x0` starts the long wall, dado, landing and near
 *  geometry at that x (anything nearer is off-frame for that lens; `camPoly` closes every polyline, so a rail or dado line running behind the
 *  lens drew a spurious V and near-plane slivers); `endWall` paints the stairwell's end wall at x 4.6 behind the bottom landing (the lens looks
 *  down the flight at it). Absent = the set as before (look frames, side and low lenses). */
export type StairsOpts = {x0?: number; endWall?: boolean};
/** Back to front: wall (dado, scuffs, slit window, pictogram sign, tube), treads and risers. The near upstand and rail are `paintStairsNear`. */
export const paintStairs = (p: Painter, c: YCam, S = 64500, o: StairsOpts = {}) => {
  const P = STAIR_PAL, {f, w, ink} = filler(p, c, S);
  const X0 = Math.max(-1.2, o.x0 ?? -1.2), X1 = 4.6;
  if (o.endWall) {
    // end wall across the stairwell (x 4.6, z -0.6 .. 3.0: it also closes the void beyond the cut-away near side), dado to 1.0 m above the landing
    f(5, P.wall, xq(X1 + 0.001, -0.6, 3.0, -4.5, 3.2));
    f(6, P.dado, xq(X1, -0.6, 3.0, -2.04, -1.04));
    ink(7, [[X1 - 0.001, -1.04, -0.6], [X1 - 0.001, -1.04, 3.0]], {color: '#7f9f78', weight: 2});
    ink(8, [[X1 - 0.001, -2.04, -0.6], [X1 - 0.001, 3.2, -0.6]], {color: '#9fb59a', weight: 1.4});
  }
  f(1, P.wall, zq(-0.6, X0, X1, -2.2, 3.2));
  // dado band: 1.0 m above the nosing line along the flight, level on the landings
  const dy = (x: number) => (x <= 0 ? 1.0 : x >= 2.97 ? -1.04 : 1.0 - (2.04 * x) / 2.97);
  const dline: V3[] = [[X0, dy(X0), -0.599], ...([0, 2.97] as const).filter((x) => x > X0).map((x): V3 => [x, dy(x), -0.599]), [X1, -1.04, -0.599]];
  f(2, P.dado, [[X0, -2.2, -0.599], ...dline, [X1, -2.2, -0.599]]);
  ink(3, dline.map(([x, y]): V3 => [x, y, -0.598]), {color: '#7f9f78', weight: 2});
  for (let i = 0; i < 5; i++) { const x = 0.3 + i * 0.75, y = -0.63 * x + 0.35 + (i % 2) * 0.2; w(10 + i, P.scuff, 35, zq(-0.597, x, x + 0.22, y, y + 0.05), 0.4, 0.2); }
  // slit window up the flight (warm daylight from -x, high)
  f(20, P.windowFrame, zq(-0.596, -0.02, 0.24, 1.15, 2.55));
  f(21, P.window, zq(-0.595, 0.02, 0.2, 1.19, 2.51));
  w(22, P.window, 28, [[0.2, 2.5, -0.59], [0.2, 1.2, -0.59], [2.4, -0.6, -0.5], [2.4, 1.2, -0.5]], 0.5, 0.1);
  // pictogram floor sign at the top landing: a green square with a white stair and a figure (no digits, no words)
  f(25, P.signGreen, zq(-0.594, -0.62, -0.32, 1.45, 1.75));
  ink(26, [[-0.58, 1.5, -0.593], [-0.5, 1.5, -0.593], [-0.5, 1.56, -0.593], [-0.43, 1.56, -0.593], [-0.43, 1.62, -0.593], [-0.36, 1.62, -0.593]], {color: '#ffffff', weight: 2.2});
  // cool fluorescent tube over the bottom landing
  f(28, P.tube, zq(-0.59, 3.15, 3.85, 0.5, 0.56));
  w(29, '#eaf6ff', 30, zq(-0.589, 2.9, 4.1, -2.0, 0.5), 0.5, 0.1);
  // top and bottom landings, treads with yellow nosing strips, risers (painted top to bottom of the flight)
  if (X0 < 0) f(40, P.treadTop, yq(0, X0, 0, -0.6, 0.6));
  f(41, P.treadTop, yq(-2.04, 2.97, X1, -0.6, 0.6));
  for (let k = 1; k <= 12; k++) {
    const x0 = TREAD * (k - 1), x1 = TREAD * k, y = -RISER * k;
    f(50 + k * 3, P.riser, xq(x0, -0.6, 0.6, y, y + RISER));
    f(51 + k * 3, P.treadTop, yq(y, x0, x1, -0.6, 0.6));
    f(52 + k * 3, P.nosing, yq(y + 0.001, x0, x0 + 0.05, -0.6, 0.6));
  }
  f(95, P.riser, xq(2.97, -0.6, 0.6, -2.04, -1.87));
};

/** LF63-05: the upstand is 0.45 m above the nosing line, not 0.25 (from CAM-STAIRS-SIDE, 0.55 m above the top landing, a 0.25 m upstand
 *  sits below the projected feet of both figures, so every foot showed, v3). Below it the flight's concrete stringer (0.35 m under the
 *  nosing) and the stairwell void in shadow. */
export const UPSTAND_H = 0.45;
/** Near foreground (VD63-08): the concrete upstand above the nosing line at z +0.62, the stringer and the void below, the steel posts and the
 *  near rail at nosing + 0.90. */
export const paintStairsNear = (p: Painter, c: YCam, S = 64800, o: StairsOpts = {}) => {
  const P = STAIR_PAL, {f, ink} = filler(p, c, S), X0 = Math.max(-1.2, o.x0 ?? -1.2), X1 = 4.6, Z = 0.62, H = UPSTAND_H;
  const ny = nearLineY;
  const nose: [number, number][] = [[X0, ny(X0)], ...([0, 2.97] as const).filter((x) => x > X0).map((x): [number, number] => [x, ny(x)]), [X1, -2.04]];
  const line = nose.map(([x, y]) => [x, y + H] as [number, number]), low = nose.map(([x, y]) => [x, y - 0.35] as [number, number]);
  f(0, '#6f8a6c', [...low.map(([x, y]) => [x, y, Z] as V3), [X1, -4.5, Z], [X0, -4.5, Z]]);
  f(1, P.upstand, [...line.map(([x, y]) => [x, y, Z] as V3), ...low.slice().reverse().map(([x, y]) => [x, y, Z] as V3)]);
  f(2, P.upstandTop, [...line.map(([x, y]) => [x, y, Z - 0.12] as V3), ...line.slice().reverse().map(([x, y]) => [x, y, Z] as V3)]);
  ink(3, line.map(([x, y]) => [x, y, Z] as V3), {color: '#5d6261', weight: 2});
  ink(4, low.map(([x, y]) => [x, y, Z] as V3), {color: '#4f5453', weight: 2});
  for (let i = 0; i < 4; i++) { const x = 0.4 + i * 0.8; if (x < X0) continue; ink(5 + i, [[x, -0.63 * x + 0.1, Z + 0.001], [x + 0.25, -0.63 * (x + 0.25) + 0.05, Z + 0.001]], {color: '#737877', weight: 1.4}); }
  for (let i = 0; i < 6; i++) {
    const x = -0.5 + i * 1.0; if (x < X0) continue;
    const yb = (x <= 0 ? 0 : x >= 2.97 ? -2.04 : -0.63 * x) + H, yt = x <= 0 ? 0.9 : x >= 2.97 ? -1.14 : -0.63 * x + 0.9;
    f(10 + i, P.post, zq(0.6, x - 0.018, x + 0.018, yb, yt));
  }
  const rail: [number, number][] = nose.map(([x, y]) => [x, y + 0.9] as [number, number]);
  f(20, P.rail, [...rail.map(([x, y]) => [x, y + 0.025, 0.6] as V3), ...rail.slice().reverse().map(([x, y]) => [x, y - 0.025, 0.6] as V3)]);
  ink(21, rail.map(([x, y]) => [x, y + 0.02, 0.601] as V3), {color: '#5a5e63', weight: 1.4});
};
