import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {hash} from '../kit/hash';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {hull, paintBox, qx, qy, qz, wFill, wWash, wp} from '../kit/world';

// EDU-EP34 Space Y, the side yard (Film, W3 group 2 LF03, 2026-11-21; EDU-EP34-BRIEF-R1.1 VD34-03, set plan "Space Y"), the same world as
// Space H: grass strip z -3.0..-4.2, x -1.0..+3.0 (painted wider so no edge shows), the cream garden wall z -4.2..-4.35, top 1.6 with a moss
// line at 0.15 and a coping, the frangipani beyond the wall at (+2.3, 0, -5.2), the neighbour's house beyond, the house wall z -3.0 with W0.
// Sun from the upper left beyond the wall (afternoon): the wall's yard face is in soft shade with a lit coping, the grass sunlit past the
// wall's shadow band. Thai cues: a glazed water jar (โอ่ง), pot plants, stepping stones.

export const Y = {
  sky: '#cfe0e6', skyLow: '#efe6cf', roof: '#b2654a', roofDark: '#8a4c38', nWall: '#bccbd0', wall: '#e3d8bf', wallShade: '#cfc3a7', coping: '#f1e8d2',
  moss: '#7c8b55', grass: '#8fb05a', grassDark: '#6f9046', grassLit: '#b2c972', stone: '#cfc8b8', jar: '#7a4a2c', leaf: '#4f7d3e', leafLit: '#79a352',
  bloom: '#f7f1e2', bloomCore: '#f2c94c', bark: '#8a7a68', houseWall: '#ece2cc',
} as const;

/** The frangipani beyond the wall (moved from the plan's (+2.3, 0, -5.2) into B02-SH03's view; crown 2.2-3.0 m). */
export const FRANGIPANI: V3 = [0.6, 0, -5.0];
/** Frangipani: grey forked branches and leaf clusters with white-and-yellow blooms. */
const frangipani = (p: Painter, c: YCam, at: V3, t: number) => {
  const br: [V3, V3][] = ([[[0, 0, 0], [0, 1.9, 0]], [[0, 1.9, 0], [-0.55, 2.6, 0.1]], [[0, 1.9, 0], [0.5, 2.7, -0.1]], [[-0.55, 2.6, 0.1], [-0.9, 3.1, 0.2]], [[-0.55, 2.6, 0.1], [-0.3, 3.2, 0]], [[0.5, 2.7, -0.1], [0.35, 3.3, 0]], [[0.5, 2.7, -0.1], [0.95, 3.15, 0.1]]] as [V3, V3][]).map(([a, b]) => [[a[0], a[1] * 0.9, a[2]], [b[0], b[1] * 0.9, b[2]]] as [V3, V3]);
  br.forEach(([a, b], i) => {
    const q = [camPoint(c, [at[0] + a[0], a[1], at[2] + a[2]]), camPoint(c, [at[0] + b[0], b[1], at[2] + b[2]])];
    if (q[0] && q[1]) inkLine(p, 34700 + i, q as Pt[], {color: Y.bark, weight: Math.max(2, camUnit(c, at) * (i ? 0.05 : 0.09)), closed: false, still: true, curve: 0});
  });
  const tips: V3[] = ([[-0.9, 3.1, 0.2], [-0.3, 3.2, 0], [0.35, 3.3, 0], [0.95, 3.15, 0.1], [-0.6, 2.7, 0.1], [0.55, 2.8, -0.1]] as V3[]).map((v): V3 => [v[0], v[1] * 0.9, v[2]]);
  tips.forEach((tp, i) => {
    const ctr: V3 = [at[0] + tp[0], tp[1], at[2] + tp[2]], g = camPoint(c, ctr);
    if (!g) return;
    const u = camUnit(c, ctr), sw = Math.sin(t * 1.3 + i) * 0.02;
    for (let k = 0; k < 7; k++) {
      const a = k / 7 * 6.283 + sw, L = 0.32 * u, W = 0.09 * u;
      const tip: Pt = [g[0] + Math.cos(a) * L, g[1] - Math.abs(Math.sin(a)) * L * 0.55 - L * 0.1];
      const mid: Pt = [(g[0] + tip[0]) / 2, (g[1] + tip[1]) / 2], nx = -Math.sin(a) * W, ny = Math.cos(a) * W * 0.5;
      hardFill(p, 34720 + i * 10 + k, k % 2 ? Y.leaf : Y.leafLit, [g, [mid[0] + nx, mid[1] + ny], tip, [mid[0] - nx, mid[1] - ny]]);
    }
    for (let k = 0; k < 4; k++) {
      const bx = g[0] + (hash(34790 + i * 4 + k) - 0.5) * 0.22 * u, by = g[1] - 0.05 * u - hash(34791 + i * 4 + k) * 0.08 * u, r = 0.035 * u;
      hardFill(p, 34800 + i * 8 + k * 2, Y.bloom, ell(bx, by, r, r * 0.85, 10));
      hardFill(p, 34801 + i * 8 + k * 2, Y.bloomCore, ell(bx, by, r * 0.35, r * 0.3, 8));
    }
  });
};

/** The yard. `fromInside`: only what the window W0 shows (sky, the neighbour's house, wall, tree, grass); from the yard, everything. */
export const paintYard = (p: Painter, c: YCam, o: {t?: number; fromInside?: boolean} = {}) => {
  const t = o.t ?? 0;
  // sky (a far wall), low warm haze
  wFill(p, c, 34600, Y.sky, qz(-12, -14, 14, 0, 12));
  wWash(p, c, 34601, Y.skyLow, 140, qz(-11.9, -14, 14, 0, 3.6), 0.5, 0.2);
  // neighbour's house beyond the wall: cream wall, a window, a terracotta roof
  wFill(p, c, 34602, Y.nWall, qz(-7.5, -4, 6, 0, 4.2));
  wFill(p, c, 34603, Y.roof, [[-4.5, 4.1, -7.4], [6.5, 4.1, -7.4], [6.5, 5.0, -8.6], [-4.5, 5.0, -8.6]]);
  for (let i = 0; i < 12; i++) wFill(p, c, 34604 + i, Y.roofDark, [[-4.5 + i, 4.1, -7.39], [-4.46 + i, 4.1, -7.39], [-4.46 + i, 5.0, -8.6], [-4.5 + i, 5.0, -8.6]]);
  // ground beyond the wall (hidden mostly) and the yard grass
  wFill(p, c, 34618, Y.grassDark, qy(0, -6, 6, -7.5, -4.35));
  frangipani(p, c, FRANGIPANI, t);
  wFill(p, c, 34619, Y.grass, qy(0, -3, 3, -4.2, -3.0));
  // the wall's shadow band on the grass (sun beyond the wall) and lit grass nearer the house
  wWash(p, c, 34620, Y.grassDark, 150, qy(0.001, -3, 3, -4.2, -3.75), 0.4, 0.3);
  wWash(p, c, 34621, Y.grassLit, 110, qy(0.001, -3, 3, -3.55, -3.05), 0.4, 0.4);
  // stepping stones
  [[0.2, -3.45], [0.85, -3.6], [1.75, -3.5], [2.5, -3.62]].forEach(([x, z], i) => {
    const q = wp(c, Array.from({length: 14}, (_, k): V3 => [x + 0.18 * Math.cos(k / 14 * 6.283), 0.004, z + 0.13 * Math.sin(k / 14 * 6.283)]));
    if (q.length >= 3) hardFill(p, 34622 + i, Y.stone, q);
  });
  // fallen frangipani blossoms on the grass
  [[1.45, -3.6], [0.7, -3.85], [1.9, -3.95], [0.35, -3.4], [2.3, -3.3]].forEach(([x, z], i) => {
    const q = camPoint(c, [x, 0.01, z]);
    if (!q) return;
    const r = camUnit(c, [x, 0, z]) * 0.03;
    hardFill(p, 34680 + i * 2, Y.bloom, ell(q[0], q[1], r, r * 0.55, 10));
    hardFill(p, 34681 + i * 2, Y.bloomCore, ell(q[0], q[1], r * 0.35, r * 0.2, 8));
  });
  // grass tufts (only when the camera is near enough to read them)
  if (!o.fromInside) for (let i = 0; i < 90; i++) {
    const x = -2.5 + hash(34630 + i) * 5.5, z = -4.15 + hash(34730 + i) * 1.1, h = 0.04 + hash(34830 + i) * 0.05;
    const a = camPoint(c, [x, 0, z]), b = camPoint(c, [x + (hash(34930 + i) - 0.5) * 0.04, h, z]);
    if (a && b) inkLine(p, 35000 + i, [a, b], {color: i % 3 ? Y.grassDark : Y.grassLit, weight: 1.2, closed: false, still: true, curve: 0});
  }
  // the garden wall: yard face (soft shade), coping (lit), moss line, render stains, a crack
  wFill(p, c, 35100, Y.wallShade, qz(-4.2, -3, 3, 0, 1.6));
  wWash(p, c, 35101, Y.wall, 160, qz(-4.199, -3, 3, 0.9, 1.6), 0.5, 0.4);
  wFill(p, c, 35102, Y.moss, qz(-4.198, -3, 3, 0, 0.15));
  wWash(p, c, 35103, Y.moss, 90, qz(-4.197, -3, 3, 0.12, 0.3), 0.6, 0.6);
  [[-1.8, 0.8, 0.6], [0.5, 1.1, 0.5], [2.1, 0.6, 0.7]].forEach(([x, y, w], i) => wWash(p, c, 35104 + i, mixColor(Y.wallShade, '#8a8064', 0.35), 95, qz(-4.196, x - w / 2, x + w / 2, y - 0.2, y + 0.25), 0.6, 0.6));
  const cr = [[-0.6, 1.6], [-0.55, 1.35], [-0.62, 1.15], [-0.57, 0.95]].map(([x, y]) => camPoint(c, [x, y, -4.195]));
  if (cr.every(Boolean)) inkLine(p, 35108, cr as Pt[], {color: '#a3987c', weight: 0.8, closed: false, still: true, curve: 0.1});
  paintBox(p, c, 35110, {x0: -3, x1: 3, y0: 1.6, y1: 1.66, z0: -4.4, z1: -4.15}, Y.coping, {top: -0.1, front: 0.08, bottom: 0.3});
  // two pots of succulents on the coping (yard detail, UT12)
  if (!o.fromInside) {
    [[0.25, '#b3654a'], [-0.35, '#c9b48a']].forEach(([x, col], i) => {
      const at: V3 = [x as number, 1.66, -4.27];
      const body = [...Array.from({length: 12}, (_, k): V3 => [at[0] + 0.07 * Math.cos(k / 12 * 6.283), 1.66, at[2] + 0.07 * Math.sin(k / 12 * 6.283)]), ...Array.from({length: 12}, (_, k): V3 => [at[0] + 0.09 * Math.cos(k / 12 * 6.283), 1.8, at[2] + 0.09 * Math.sin(k / 12 * 6.283)])].map((v) => camPoint(c, v)).filter((q): q is Pt => !!q);
      if (body.length > 6) hardFill(p, 35180 + i * 6, col as string, hull(body));
      const g = camPoint(c, [at[0], 1.82, at[2]]), u2 = camUnit(c, at);
      if (g) for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k - 2) * 0.45; hardFill(p, 35181 + i * 6 + k, k % 2 ? Y.leaf : Y.leafLit, ell(g[0] + Math.cos(a) * 0.05 * u2, g[1] + Math.sin(a) * 0.06 * u2, 0.035 * u2, 0.022 * u2, 10, a)); }
    });
  }
  // water jar and pot plants by the house wall (only from the yard; from inside W0 they sit below the sill)
  if (!o.fromInside) {
    const jar: V3 = [-0.7, 0, -3.95];
    const ring = (y: number, r: number) => Array.from({length: 20}, (_, i): V3 => [jar[0] + r * Math.cos(i / 20 * 6.283), y, jar[2] + r * Math.sin(i / 20 * 6.283)]);
    const sh = wp(c, ring(0.002, 0.3));
    if (sh.length >= 3) washAt(p, 35120, '#4c5a34', 90, sh, 0.3, 0.2);
    const pts = [...ring(0.02, 0.17), ...ring(0.3, 0.27), ...ring(0.55, 0.15)].map((v) => camPoint(c, v)).filter((q): q is Pt => !!q);
    if (pts.length > 6) { const hl = hull(pts); hardFill(p, 35121, Y.jar, hl); inkLine(p, 35122, hl, {color: '#4a2c1a', weight: 0.8, still: true, curve: 0.1}); }
    const lip = wp(c, ring(0.55, 0.15));
    if (lip.length >= 3) hardFill(p, 35123, '#3d2a1e', lip);
    const gl = [camPoint(c, [jar[0] - 0.12, 0.42, jar[2] + 0.2]), camPoint(c, [jar[0] - 0.16, 0.25, jar[2] + 0.22])];
    if (gl[0] && gl[1]) inkLine(p, 35124, gl as Pt[], {color: '#b98a62', weight: 2, closed: false, still: true, curve: 0.2});
    [[2.75, -3.3, '#b3654a'], [-1.3, -3.25, '#a85d44']].forEach(([x, z, col], i) => {
      const at: V3 = [x as number, 0, z as number];
      const body = [...Array.from({length: 12}, (_, k): V3 => [at[0] + 0.12 * Math.cos(k / 12 * 6.283), 0, at[2] + 0.12 * Math.sin(k / 12 * 6.283)]), ...Array.from({length: 12}, (_, k): V3 => [at[0] + 0.16 * Math.cos(k / 12 * 6.283), 0.24, at[2] + 0.16 * Math.sin(k / 12 * 6.283)])].map((v) => camPoint(c, v)).filter((q): q is Pt => !!q);
      if (body.length > 6) hardFill(p, 35130 + i * 12, col as string, hull(body));
      const g = camPoint(c, [at[0], 0.26, at[2]]);
      if (g) { const u = camUnit(c, at); for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * 0.28; inkLine(p, 35131 + i * 12 + k, [g, [g[0] + Math.cos(a) * 0.3 * u, g[1] + Math.sin(a) * 0.32 * u]], {color: k % 2 ? Y.leaf : Y.leafLit, weight: Math.max(2, u * 0.025), closed: false, still: true, curve: 0.3}); } }
    });
    // house wall (outside face) for wide yard angles
    wFill(p, c, 35160, Y.houseWall, qz(-2.999, -3, 0.4, 0, 2.8));
    wFill(p, c, 35161, Y.houseWall, qz(-2.999, 1.8, 3, 0, 2.8));
    // the side boundary wall on the right
    wFill(p, c, 35162, mixColor(Y.wallShade, '#ffffff', 0.1), qx(3, 0, 1.6, -4.3, -3));
  }
};
