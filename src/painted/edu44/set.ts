import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {paintCanCrate, paintContestTray, paintPineappleSlice, paintSaltSaucer} from '../kit/fair-props';
import {paintPineapple} from '../kit/groceries';
import {mixColor, tintPainter, type Painter, type Pt} from '../kit/painter';
import {paintPrizeScooter, type ScooterOpts} from '../kit/scooter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {paintBox, paintSorted, qx, qy, qz, wFill, wInk, wWash, type Item} from '../kit/world';

// SET-FAIR-TENT (EDU-EP44-SHORT A01, Boss W3.1, 23 Nov 2026; EDU-EP44-BRIEF-R1 set plan). A provincial fair contest tent at about 16:00, in
// world metres on the kit yaw camera: origin on the ground at the centre of the contest table's front edge, +x right from the FRONT camera, +y up,
// +z toward the audience. A finished set stays in its episode (ENV-P01); the props it uses are kit modules (fair-props.ts, scooter.ts).
// Sun from behind the FRONT camera and to its left, travel (+0.35, -0.50, -0.79): shadows fall back and to screen right (SUN_SHADOW per metre
// of height). Canopy glow pink on heads (figures tint toward GLOW in the looks). Every lived-in prop has a contact shadow (UT12, UT12a).

export const C = {
  dirt: '#c8a77c', dirtDark: '#a98a62', grass: '#9da866', tarp: '#4f7fb2', tarpDark: '#3e6898', red: '#c8402e', redShade: '#a8352a', white: '#efe6da',
  whiteShade: '#e3cdbf', mint: '#b9dcc5', mintShade: '#9cc4ad', haze: '#f4e2c0', sky: '#f6d6a2', pole: '#d9d6cf', ink: '#3a2a20', carpet: '#a8302a',
  sun: '#f9d48a', glow: '#f2b4a0', stool: '#c9302c', orange: '#e8742c',
};
export const SUN_SHADOW = {dx: 0.35 / 0.5, dz: -0.79 / 0.5};
export const TABLE = {x0: -1.3, x1: 1.3, z0: -0.75, z1: 0, top: 0.75};
export const TRAY_LEK: V3 = [-0.6, 0.75, -0.4];
export const TRAY_YAI: V3 = [0.6, 0.75, -0.4];
export const SEAT_LEK: V3 = [-0.6, 0, -1.05];
export const SEAT_YAI: V3 = [0.6, 0, -1.05];
export const MC_AT: V3 = [1.65, 0, -0.1];
export const SCOOTER_AT: V3 = [-1.2, 0.15, -2.85];
export const CRATE_AT: V3 = [1.0, 0.8, -2.1];
export const SAUCER_TABLE: V3 = [0.85, 0.75, -0.3];
export const HERO_SLICE: V3 = [-0.55, 0.805, -0.22];

const roofY = (x: number) => 2.4 + 0.9 * (1 - Math.min(1, Math.abs(x) / 3));
const shadowQuad = (x0: number, x1: number, z0: number, z1: number, h: number): V3[] => {
  const dx = SUN_SHADOW.dx * h, dz = SUN_SHADOW.dz * h;
  return [[x0, 0.003, z1], [x1, 0.003, z1], [x1 + dx, 0.003, z1 + dz], [x1 + dx, 0.003, z0 + dz], [x0 + dx, 0.003, z0 + dz], [x0, 0.003, z0]];
};
const disc = (c: YCam, ctr: V3, r: number, n = 16): Pt[] => {
  const q = Array.from({length: n}, (_, i) => camPoint(c, [ctr[0] + r * Math.cos((i / n) * 2 * Math.PI), ctr[1], ctr[2] + r * Math.sin((i / n) * 2 * Math.PI)]));
  return q.every(Boolean) ? (q as Pt[]) : [];
};
const cylinder = (p: Painter, c: YCam, seed: number, base: V3, r: number, h: number, color: string, top?: string) => {
  const b = disc(c, base, r), t = disc(c, [base[0], base[1] + h, base[2]], r);
  if (b.length < 3 || t.length < 3) return;
  const all = [...b, ...t], xs = all.map((q) => q[0]);
  const left = Math.min(...xs), right = Math.max(...xs);
  const ql = (pts: Pt[], x: number) => pts.reduce((m, q) => (Math.abs(q[0] - x) < Math.abs(m[0] - x) ? q : m), pts[0]);
  const body: Pt[] = [ql(t, left), ql(t, right), ql(b, right), ...b.filter((q) => q[1] >= camPoint(c, base)![1]).sort((u, v) => v[0] - u[0]), ql(b, left)];
  hardFill(p, seed, color, body);
  hardFill(p, seed + 1, top ?? mixColor(color, '#ffffff', 0.2), t);
  inkLine(p, seed + 2, t, {weight: 0.5, color: mixColor(color, C.ink, 0.6)});
};
/** Red plastic stool (seat 0.45, top 0.32 across), seen from any FRONT camera. */
export const paintStool = (p: Painter, c: YCam, seed: number, at: V3, h = 0.45) => {
  wWash(p, c, seed, '#3b3226', 55, shadowQuad(at[0] - 0.16, at[0] + 0.16, at[2] - 0.16, at[2] + 0.16, h * 0.4), 0.2, 0.3);
  cylinder(p, c, seed + 1, at, 0.15, h, C.stool, '#d8443a');
};

export type TentOpts = {
  /** Figures and shot props, depth-sorted with the set's own items. */
  extra?: Item[];
  /** Slice counts per stack (VD44-04 race clock); default five full stacks each. */
  lekCounts?: number[]; yaiCounts?: number[];
  /** Hero slice standing on Lek's tray (B01-SH01 only). */
  heroSlice?: boolean;
  /** Salt saucer on the table (before "เริ่ม!"); false when Yai holds it. */
  saucerOnTable?: boolean;
  scooter?: ScooterOpts | false;
  /** The crate of cans on its stand (CL05). */
  crate?: boolean;
  /** Sun on the trays and stacks (default 1; the hook keeps them a value step under the hero slice). */
  trayLit?: number;
  /** Lek's stacks (and tray) shaded toward `to` by `u`: a value step darker and softer than the hero slice, same geometry (LF-HOOK). */
  stackSoft?: {to: string; u: number};
  rec?: (kv: Record<string, number | string>) => void;
};

/** Background: sky haze, far Ferris wheel, the fair lane (stalls, bulbs, balloons) seen through the open back. */
const paintFairLane = (p: Painter, c: YCam, S: number) => {
  wFill(p, c, S, C.sky, qz(-40, -60, 60, 0, 40));
  wWash(p, c, S + 1, '#fbe9c8', 90, qz(-39.9, -60, 60, 0, 6), 0.4, 0.3);
  // Ferris wheel silhouette at z -30
  const wc: V3 = [5, 10, -30], R = 8;
  const rim = Array.from({length: 28}, (_, i): V3 => [wc[0] + R * Math.cos((i / 28) * 2 * Math.PI), wc[1] + R * Math.sin((i / 28) * 2 * Math.PI), wc[2]]);
  wInk(p, c, S + 2, rim, {color: '#d9b28a', weight: 1.4, closed: true});
  for (let i = 0; i < 8; i++) wInk(p, c, S + 3 + i, [wc, rim[(i * 28) / 8 | 0]], {color: '#dcb994', weight: 0.8});
  wInk(p, c, S + 12, [[wc[0] - 2.5, 0, wc[2]], wc, [wc[0] + 2.5, 0, wc[2]]], {color: '#d4ab82', weight: 1.2});
  for (let i = 0; i < 10; i++) { const q = camPoint(c, rim[(i * 28) / 10 | 0]); if (q) hardFill(p, S + 14 + i, '#d6a67a', ell(q[0], q[1], 0.5 * camUnit(c, wc), 0.4 * camUnit(c, wc), 8)); }
  // fair lane ground and the stalls (two depth layers), string bulbs, balloon seller
  wFill(p, c, S + 30, mixColor(C.dirt, C.haze, 0.35), qy(0, -40, 40, -40, -3.4));
  const stalls: [number, number, string][] = [[-7, -12, '#e05a4a'], [-3.5, -12.5, '#f0b33a'], [0.5, -12, '#5aa0d8'], [4, -12.5, '#e86a9a'], [7.5, -12, '#7cbf5a'], [-5.5, -8.5, '#f08a3a'], [2.5, -8.5, '#d8483a'], [6, -8.8, '#f0c84a']];
  stalls.forEach(([x, z, aw], i) => {
    const far = z < -10, body = mixColor('#d8c4a0', C.haze, far ? 0.55 : 0.3);
    wFill(p, c, S + 40 + i * 6, body, qz(z, x - 1.4, x + 1.4, 0, 2.0));
    wFill(p, c, S + 41 + i * 6, mixColor(aw, C.haze, far ? 0.5 : 0.25), [[x - 1.6, 2.4, z + 0.6], [x + 1.6, 2.4, z + 0.6], [x + 1.4, 2.0, z + 0.9], [x - 1.4, 2.0, z + 0.9]]);
    wFill(p, c, S + 42 + i * 6, mixColor('#7a5a3a', C.haze, far ? 0.6 : 0.35), qz(z + 0.01, x - 1.2, x + 1.2, 0.9, 1.0));
  });
  for (let i = 0; i < 26; i++) { const x = -9 + i * 0.7, y = 2.9 - 0.25 * Math.sin((i % 6) / 6 * Math.PI), q = camPoint(c, [x, y, -7.5]); if (q) hardFill(p, S + 100 + i, '#fff2b0', ell(q[0], q[1], 0.07 * camUnit(c, [x, y, -7.5]), 0.07 * camUnit(c, [x, y, -7.5]), 8)); }
  const bs: V3 = [-2.0, 2.4, -6.5];
  ['#e8504a', '#f0c040', '#5ab0e0', '#e870a8', '#7cc860'].forEach((col, i) => {
    const b: V3 = [bs[0] + (i - 2) * 0.22, bs[1] + (i % 2) * 0.25, bs[2]], q = camPoint(c, b), s = camPoint(c, [bs[0], 1.2, bs[2]]);
    if (q && s) { inkLine(p, S + 130 + i, [s, q], {closed: false, weight: 0.4, color: '#b8a080'}); hardFill(p, S + 140 + i, mixColor(col, C.haze, 0.25), ell(q[0], q[1], 0.13 * camUnit(c, b), 0.16 * camUnit(c, b), 10)); }
  });
};

const paintCanopy = (p: Painter, c: YCam, S: number) => {
  // underside of the striped canopy: 12 stripes 0.5 m wide running front to back, a pitched roof (peak 3.3 along x = 0, eaves 2.4)
  for (let i = 0; i < 12; i++) {
    const x0 = -3 + i * 0.5, x1 = x0 + 0.5, red = i % 2 === 0;
    const col = red ? mixColor(C.red, C.redShade, 0.35) : mixColor(C.white, C.glow, 0.35);
    wFill(p, c, S + i * 3, col, [[x0, roofY(x0), 0.8], [x1, roofY(x1), 0.8], [x1, roofY(x1), -3.4], [x0, roofY(x0), -3.4]]);
    if (!red) wWash(p, c, S + i * 3 + 1, '#fff0e0', 60, [[x0, roofY(x0) - 0.01, 0.8], [x1, roofY(x1) - 0.01, 0.8], [x1, roofY(x1) - 0.01, -1.4], [x0, roofY(x0) - 0.01, -1.4]], 0.3, 0.3);
  }
  // valance (scalloped) along the front and back eaves
  for (const z of [0.8, -3.4]) {
    for (let i = 0; i < 12; i++) {
      const x0 = -3 + i * 0.5, n = 6;
      const pts: V3[] = [[x0, 2.4, z], [x0 + 0.5, 2.4, z]];
      for (let k = n; k >= 0; k--) { const xx = x0 + (k / n) * 0.5; pts.push([xx, 2.2 - 0.06 * Math.sin((k / n) * Math.PI), z]); }
      wFill(p, c, S + 60 + i + (z > 0 ? 0 : 20), i % 2 ? C.white : C.red, pts);
    }
    wInk(p, c, S + 100 + (z > 0 ? 0 : 1), [[-3, 2.4, z], [3, 2.4, z]], {color: C.redShade, weight: 0.8});
  }
};

const paintPoles = (p: Painter, c: YCam, S: number) => {
  [[-3, 0.8], [3, 0.8], [-3, -3.4], [3, -3.4]].forEach(([x, z], i) => {
    const a = camPoint(c, [x, 0, z]), b = camPoint(c, [x, roofY(x), z]);
    if (a && b) inkLine(p, S + i, [a, b], {closed: false, weight: Math.max(1.2, 0.05 * camUnit(c, [x, 1.2, z]) / 3), color: C.pole});
  });
  // PA horns on the front poles, aimed out
  for (const x of [-3, 3]) {
    const q = camPoint(c, [x, 2.5, 0.8]);
    if (!q) continue;
    const u = camUnit(c, [x, 2.5, 0.8]), sx = x < 0 ? -1 : 1;
    hardFill(p, S + 10 + (sx > 0 ? 1 : 0), '#9aa0a4', [[q[0], q[1] - 0.04 * u], [q[0] + sx * 0.28 * u, q[1] - 0.14 * u], [q[0] + sx * 0.28 * u, q[1] + 0.14 * u], [q[0], q[1] + 0.04 * u]]);
    hardFill(p, S + 12 + (sx > 0 ? 1 : 0), '#6e7478', ell(q[0] + sx * 0.28 * u, q[1], 0.03 * u, 0.14 * u, 10));
  }
  // bunting: sagging strings at 2.2 along both sides and across the front eave, triangles in red, yellow, green, blue
  const flags = ['#d8443a', '#f0c040', '#4f9a52', '#3f7ac0'];
  const string = (a: V3, b: V3, n: number, seed: number) => {
    const pts: V3[] = Array.from({length: n + 1}, (_, i) => { const t = i / n; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - 0.18 * Math.sin(t * Math.PI), a[2] + (b[2] - a[2]) * t]; });
    wInk(p, c, seed, pts, {color: '#6a5a4a', weight: 0.5});
    for (let i = 0; i < n; i++) {
      const m: V3 = [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2 - 0.14, (pts[i][2] + pts[i + 1][2]) / 2];
      const q = [pts[i], pts[i + 1], m].map((w) => camPoint(c, w));
      if (q.every(Boolean)) hardFill(p, seed + 1 + i, flags[i % 4], q as Pt[]);
    }
  };
  string([-2.95, 2.25, 0.8], [-2.95, 2.25, -3.4], 14, S + 20);
  string([2.95, 2.25, 0.8], [2.95, 2.25, -3.4], 14, S + 40);
  string([-3, 2.3, -3.38], [3, 2.3, -3.38], 18, S + 60);
};

/** The banner on the back left pole: a big painted pineapple with bunting, no text (VD44-12). */
const paintBanner = (p: Painter, c: YCam, S: number) => {
  wFill(p, c, S, '#f3ead6', qz(-3.35, -3.55, -2.35, 1.5, 2.3));
  wInk(p, c, S + 1, qz(-3.349, -3.55, -2.35, 1.5, 2.3), {color: '#b08a5a', weight: 0.6, closed: true});
  const q = camPoint(c, [-2.95, 1.83, -3.34]);
  if (q) paintPineapple(p, q, camUnit(c, [-2.95, 1.83, -3.34]) * 0.85, S + 10);
};

/** Contest table with the mint plastic cover, its legs, the trays and stacks, saucer, hero slice; contact and sun shadows. */
const paintTable = (p: Painter, c: YCam, S: number, o: TentOpts) => {
  const {x0, x1, z0, z1, top} = TABLE;
  wWash(p, c, S, '#3b3226', 60, shadowQuad(x0, x1, z0, z1, 0.75), 0.2, 0.3);
  // under the table: box of whole pineapples, bucket of cut crowns (seen below the hanging cover)
  paintBox(p, c, S + 2, {x0: -1.22, x1: -0.78, y0: 0, y1: 0.3, z0: -0.6, z1: -0.25}, '#b48a58', {}, {ink: true});
  for (let i = 0; i < 3; i++) { const q = camPoint(c, [-1.12 + i * 0.12, 0.34, -0.42]); if (q) paintPineapple(p, q, camUnit(c, [-1.0, 0.34, -0.42]) * 0.55, S + 10 + i * 10); }
  cylinder(p, c, S + 50, [1.0, 0, -0.35], 0.14, 0.28, '#3f7ac0', '#2e5a90');
  for (let i = 0; i < 4; i++) { const q = camPoint(c, [0.92 + i * 0.05, 0.3, -0.35]); if (q) { const u = camUnit(c, [1, 0.3, -0.35]); hardFill(p, S + 55 + i, '#4f8a3c', [[q[0] - 0.02 * u, q[1]], [q[0] + (i - 1.5) * 0.04 * u, q[1] - 0.14 * u], [q[0] + 0.02 * u, q[1]]]); } }
  for (const [lx, lz] of [[x0 + 0.05, z0 + 0.05], [x1 - 0.05, z0 + 0.05], [x0 + 0.05, z1 - 0.05], [x1 - 0.05, z1 - 0.05]]) {
    const a = camPoint(c, [lx, 0, lz]), b = camPoint(c, [lx, top, lz]);
    if (a && b) inkLine(p, S + 70 + lx * 10 + lz, [a, b], {closed: false, weight: 1.0, color: '#8a8e90'});
  }
  wFill(p, c, S + 80, C.mint, qy(top, x0, x1, z0, z1));
  wFill(p, c, S + 81, mixColor(C.mint, C.sun, 0.25), qz(z1 + 0.005, x0, x1, top - 0.25, top));
  wFill(p, c, S + 82, C.mintShade, qx(x1 + 0.005, top - 0.25, top, z0, z1));
  wFill(p, c, S + 83, C.mintShade, qx(x0 - 0.005, top - 0.25, top, z0, z1));
  // the valance's scallop shadow line across the table front and a few plastic folds
  for (let i = 0; i < 6; i++) wWash(p, c, S + 90 + i, C.mintShade, 70, qz(z1 + 0.006, x0 + i * 0.44, x0 + i * 0.44 + 0.05, top - 0.25, top - 0.02), 0.2, 0.3);
  wInk(p, c, S + 99, [[x0, top, z1 + 0.006], [x1, top, z1 + 0.006]], {color: '#7fa894', weight: 0.6});
  const lek = paintContestTray(o.stackSoft ? tintPainter(p, o.stackSoft.to, o.stackSoft.u, {brush: true}) : p, c, S + 200, TRAY_LEK, {counts: o.lekCounts, lit: o.trayLit});
  const yai = paintContestTray(p, c, S + 600, TRAY_YAI, {counts: o.yaiCounts, lit: o.trayLit});
  if (lek) o.rec?.({'Lek tray w px': lek.w, 'Lek tray y': lek.y, 'Lek stack top y': lek.stackTop});
  if (yai) o.rec?.({'Yai tray w px': yai.w, 'Yai tray y': yai.y});
  if (o.saucerOnTable !== false) paintSaltSaucer(p, c, S + 1000, SAUCER_TABLE);
  // paper towel roll at the right end
  cylinder(p, c, S + 1020, [1.15, top, -0.55], 0.055, 0.22, '#f6f3ec');
  if (o.heroSlice) {
    const m = paintPineappleSlice(p, c, S + 1100, HERO_SLICE, {stand: 'edge', lean: 8, juice: true, lit: 1.15});
    if (m) o.rec?.({'hero slice diameter px': Math.round(m.x1 - m.x0), 'hero slice top y': Math.round(m.y0), 'hero slice bottom y': Math.round(m.y1), 'hero slice centre y': Math.round((m.y0 + m.y1) / 2)});
  }
};

export const paintFairTent = (p: Painter, c: YCam, o: TentOpts = {}) => {
  const S = 60000;
  paintFairLane(p, c, S);
  // ground: packed dirt with worn grass, the blue tarp under the table area
  wFill(p, c, S + 200, C.dirt, qy(0, -12, 12, -3.4, 8));
  [[-2.5, 0.2], [2.4, -1.6], [-1.6, 2.6], [1.8, 3.2]].forEach(([x, z], i) => wWash(p, c, S + 201 + i, C.grass, 70, qy(0.001, x - 0.8, x + 0.8, z - 0.5, z + 0.6), 0.4, 0.5));
  wFill(p, c, S + 210, C.tarp, qy(0.002, -2.0, 2.2, -3.2, 0.6));
  wWash(p, c, S + 211, '#7aa0c8', 60, qy(0.0025, -1.2, 0.8, -0.6, 0.5), 0.3, 0.5);
  wWash(p, c, S + 212, C.tarpDark, 50, qy(0.0025, 0.5, 2.0, -2.8, -1.6), 0.3, 0.5);
  // sun pool under the front eave on the tarp, canopy shade line
  wWash(p, c, S + 213, C.sun, 50, qy(0.003, -3, 3, -0.2, 0.8), 0.3, 0.3);
  paintCanopy(p, c, S + 300);
  paintPoles(p, c, S + 450);
  paintBanner(p, c, S + 550);
  // prize riser (red carpet), canopy shade on it
  paintBox(p, c, S + 600, {x0: -2.6, x1: 1.6, y0: 0, y1: 0.15, z0: -3.2, z1: -2.3}, C.carpet, {top: -0.05}, {ink: true});
  const items: Item[] = [
    {at: SCOOTER_AT, draw: (q, cc) => { if (o.scooter !== false) { const m = paintPrizeScooter(q, cc, S + 700, SCOOTER_AT, {prize: true, ...(o.scooter || {})}); if (m) o.rec?.({'scooter mirror top y': m.top}); } }},
    {at: [1.0, 0, -2.1], draw: (q, cc) => {
      paintBox(q, cc, S + 800, {x0: 0.72, x1: 1.28, y0: 0.76, y1: 0.8, z0: -2.32, z1: -1.88}, '#d8d2c4', {}, {ink: true});
      for (const [lx, lz] of [[0.76, -1.92], [1.24, -1.92], [0.76, -2.28], [1.24, -2.28]]) { const a = camPoint(cc, [lx, 0, lz]), b = camPoint(cc, [lx, 0.76, lz]); if (a && b) inkLine(q, S + 810 + lx * 7 + lz, [a, b], {closed: false, weight: 0.9, color: '#7a7e80'}); }
      wWash(q, cc, S + 820, '#3b3226', 50, shadowQuad(0.72, 1.28, -2.32, -1.88, 0.5), 0.2, 0.3);
      if (o.crate !== false) { const m = paintCanCrate(q, cc, S + 850, CRATE_AT); if (m) o.rec?.({'crate top y': m.top, 'crate w px': m.w}); }
    }},
    {at: [-2.6, 0, -1.4], draw: (q, cc) => { for (let i = 0; i < 4; i++) cylinder(q, cc, S + 1000 + i * 4, [-2.6, i * 0.09, -1.4], 0.16, 0.12, C.stool, '#d8443a'); }},
    {at: [2.4, 0, -1.2], draw: (q, cc) => { paintStool(q, cc, S + 1100, [2.4, 0, -1.2]); paintBox(q, cc, S + 1110, {x0: 2.25, x1: 2.55, y0: 0.45, y1: 0.68, z0: -1.32, z1: -1.08}, '#2a2a2e', {}, {ink: true}); }},
    {at: [1.55, 0, -0.65], draw: (q, cc) => {
      wWash(q, cc, S + 1200, '#3b3226', 55, shadowQuad(1.4, 1.7, -0.8, -0.5, 0.3), 0.2, 0.3);
      cylinder(q, cc, S + 1201, [1.55, 0, -0.65], 0.16, 0.4, C.orange); cylinder(q, cc, S + 1205, [1.55, 0.4, -0.65], 0.165, 0.05, '#f4efe4');
      const sp = camPoint(cc, [1.55, 0.25, -0.49]); if (sp) hardFill(q, S + 1210, '#f4efe4', ell(sp[0], sp[1], 0.02 * camUnit(cc, [1.55, 0.25, -0.49]), 0.02 * camUnit(cc, [1.55, 0.25, -0.49]), 8));
    }},
    {at: SEAT_LEK, draw: (q, cc) => paintStool(q, cc, S + 1300, SEAT_LEK)},
    {at: SEAT_YAI, draw: (q, cc) => paintStool(q, cc, S + 1310, SEAT_YAI)},
    {at: [0, 0, -0.3], draw: (q, cc) => paintTable(q, cc, S + 2000, o)},
    ...(o.extra ?? []),
  ];
  paintSorted(p, c, items);
};
