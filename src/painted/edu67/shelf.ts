import {hardFill, inkLine, washAt} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camPoly, camSpace, camUnit, YCAM_NEAR, type YCam} from '../kit/ycam';
import {hull, qy, qz, wFill, wInk, wWash} from '../kit/world';
import {paintShoe, shoePt, type Shoe} from './macro';
import {rec} from './measure';

// INSERT-SHELF (Oʰ), EDU-EP67 VD67-07 (Boss W3.1, 4 Dec 2026): a dark walnut shelf, toe-forward soft clogs and slides in plain colours (no
// holes-and-strap clog shape, no logo) from x -2.40 to -0.18 every 0.16 m, the last a mint clog like Bank's, one white sneaker at x 0, a small
// US flag pin at x 0.20. Origin at the shelf's front edge under the sneaker, +x right, +y up, +z toward the camera. No number, no text.

export const SHELF = {wall: '#3a2a22', wallLit: '#6a4c38', top: '#5a3a26', topLit: '#7d5538', edge: '#3e2718'};
const COLOURS = ['#f08a6e', '#2f4a7a', '#8cc4e8', '#a8d860', '#9a9ea4', '#f4a6c0'];
const MINT = '#8fd8c0';

/** One slide sandal: a soft footbed and one broad strap over the instep, toe-forward (+z). */
const paintSlide = (p: Painter, c: YCam, x: number, color: string, seed: number) => {
  const s: Shoe = {kind: 'clog', heel: [x, 0, -0.3], yaw: Math.PI}, us = Array.from({length: 21}, (_, i) => i / 20), P = (v: V3) => camPoint(c, v);
  const pick = (vs: V3[]) => vs.map(P).filter((q): q is Pt => !!q);
  const sh = pick(us.flatMap((u) => [shoePt(s, u, -1.2, 0.0005), shoePt(s, u, 1.2, 0.0005)]));
  if (sh.length > 2) washAt(p, seed, '#120a06', 120, hull(sh), 0.2, 0.2);
  const bed = pick(us.flatMap((u) => [shoePt(s, u, -1, 0), shoePt(s, u, 1, 0), shoePt(s, u, -1, 0.028), shoePt(s, u, 1, 0.028)]));
  if (bed.length > 2) { const H = hull(bed); hardFill(p, seed + 1, mixColor(color, '#ffffff', 0.15), H); inkLine(p, seed + 2, H, {color: mixColor(color, '#000000', 0.5), weight: 0.9, curve: 0.1}); }
  const strap = pick([0.42, 0.5, 0.58, 0.66, 0.74].flatMap((u) => [-1.05, -0.6, 0, 0.6, 1.05].map((v) => shoePt(s, u, v, 0.028 + 0.042 * Math.cos(v * 1.2)))));
  if (strap.length > 2) { const H = hull(strap); hardFill(p, seed + 3, color, H); inkLine(p, seed + 4, H, {color: mixColor(color, '#000000', 0.5), weight: 0.9, curve: 0.1}); }
};

/** The flag pin on its stand at x: base disc, thin pole, a small US flag (stripes and a blue canton with white dots; no text). Every piece is cut at the near plane (camPoly, pole clipped by depth), so the pin paints whenever any of it is in view and drops out piece by piece only behind the lens. */
const paintFlagPin = (p: Painter, c: YCam, x: number) => {
  const near = c.near ?? YCAM_NEAR, Z = -0.12, poly = (pts: V3[], seed: number, color: string) => { const q = camPoly(c, pts); if (q.length > 2) hardFill(p, seed, color, q); };
  const u = camUnit(c, [x, 0.05, Z]);
  const base = camPoint(c, [x, 0.006, Z]);
  if (base) hardFill(p, 67990, '#b08a3c', [[base[0] - 0.02 * u, base[1]], [base[0] + 0.02 * u, base[1]], [base[0] + 0.016 * u, base[1] - 0.008 * u], [base[0] - 0.016 * u, base[1] - 0.008 * u]]);
  // pole: clip the segment base-top at the near plane by depth
  const A: V3 = [x, 0.006, Z], B: V3 = [x, 0.13, Z], dA = camSpace(c, A).d, dB = camSpace(c, B).d;
  if (dA >= near || dB >= near) {
    const t0 = dA >= near ? 0 : (near - dA) / (dB - dA), t1 = dB >= near ? 1 : (near - dA) / (dB - dA), L = (t: number): V3 => [x, A[1] + (B[1] - A[1]) * t, Z];
    const P0 = camPoint(c, L(t0)), P1 = camPoint(c, L(t1));
    if (P0 && P1) inkLine(p, 67991, [P0, P1], {closed: false, color: '#c9a85a', weight: 0.004 * u / 2});
  }
  const fw = 0.06, fh = 0.038, W = (a: number, b: number): V3 => [x + 0.002 + a * fw, 0.128 - b * fh, Z];
  const quad = (a0: number, a1: number, b0: number, b1: number): V3[] => [W(a0, b0), W(a1, b0), W(a1, b1), W(a0, b1)];
  poly(quad(0, 1, 0, 1), 67992, '#f4f1ea');
  for (let k = 0; k < 7; k++) poly(quad(0, 1, (2 * k) / 13, (2 * k + 1) / 13), 67993 + k, '#c8323c');
  poly(quad(0, 0.42, 0, 7 / 13), 68001, '#2c3e7a');
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const q = camPoint(c, W(0.08 + i * 0.13, 0.12 + j * 0.25)); if (q) hardFill(p, 68002 + i * 2 + j, '#ffffff', [[q[0] - 1.5, q[1]], [q[0], q[1] - 1.5], [q[0] + 1.5, q[1]], [q[0], q[1] + 1.5]]); }
  const o = camPoly(c, quad(0, 1, 0, 1));
  if (o.length > 2) inkLine(p, 68010, o, {color: '#5a4a3a', weight: 0.6});
};

/** The shelf plate: wall with two soft spots, walnut top, the row of soft shoes (far to near), the sneaker, the flag pin. */
export const paintShelf = (p: Painter, c: YCam, id: string) => {
  wFill(p, c, 67970, SHELF.wall, qz(-0.42, -4, 2, -0.8, 1.6));
  for (const [sx, k] of [[-0.9, 0], [0.05, 1]] as const) {
    const ctr: V3 = [sx, 0.45, -0.419], pts: V3[] = Array.from({length: 18}, (_, i) => [ctr[0] + 0.55 * Math.cos((i / 18) * 6.283), ctr[1] + 0.5 * Math.sin((i / 18) * 6.283), ctr[2]]);
    wWash(p, c, 67971 + k, SHELF.wallLit, 80, pts, 0.4, 0.2);
    wWash(p, c, 67973 + k, '#8a6448', 50, pts.map((v) => [ctr[0] + (v[0] - ctr[0]) * 0.5, ctr[1] + (v[1] - ctr[1]) * 0.5, ctr[2]] as V3), 0.4, 0.2);
  }
  wFill(p, c, 67975, SHELF.top, qy(0, -4, 2, 0, -0.42));
  for (const [sx, k] of [[-0.9, 0], [0.05, 1]] as const) wWash(p, c, 67976 + k, SHELF.topLit, 150, Array.from({length: 18}, (_, i) => [sx + 0.5 * Math.cos((i / 18) * 6.283), 0.0005, -0.18 + 0.16 * Math.sin((i / 18) * 6.283)] as V3), 0.4, 0.2);
  wFill(p, c, 67978, SHELF.edge, qz(0, -4, 2, -0.05, 0));
  wInk(p, c, 67979, [[-4, 0, 0], [2, 0, 0]], {closed: false, color: '#8a5e3c', weight: 0.8});
  const xs: number[] = [];
  for (let x = -2.4; x <= -0.18 + 1e-6; x += 0.16) xs.push(+x.toFixed(2));
  // far to near from the camera
  const order = [...xs.map((x, i) => ({x, i, kind: x > -0.19 ? 'mint' : i % 3 === 1 ? 'slide' : 'clog'})), {x: 0, i: 99, kind: 'sneaker'}]
    .sort((a, b) => Math.hypot(b.x - c.x, -0.15 - c.z) - Math.hypot(a.x - c.x, -0.15 - c.z));
  for (const o of order) {
    const seed = 68100 + o.i * 60;
    if (o.kind === 'slide') paintSlide(p, c, o.x, COLOURS[o.i % COLOURS.length], seed);
    else if (o.kind === 'sneaker') paintShoe(p, c, {kind: 'sneaker', heel: [0, 0, -0.3], yaw: Math.PI}, {seed, noLeg: true});
    else paintShoe(p, c, {kind: 'clog', heel: [o.x, 0, -0.3], yaw: Math.PI}, {seed, noLeg: true, color: o.kind === 'mint' ? MINT : COLOURS[o.i % COLOURS.length]});
  }
  paintFlagPin(p, c, 0.2);
  const sTop = camPoint(c, [0, 0.096, -0.2]), sBot = camPoint(c, [0, 0, -0.02]), edge = camPoint(c, [0, 0, 0]), lastVis = xs.filter((x) => { const q = camPoint(c, [x, 0.05, -0.15]); return q && q[0] > 0 && q[0] < 1080; }).length;
  if (sTop && sBot && edge) rec(id, {'sneaker top y': Math.round(sTop[1]), 'sneaker toe y': Math.round(sBot[1]), 'shelf edge y at sneaker': Math.round(edge[1]), 'soft shoes in frame (count, not shown)': lastVis});
};
