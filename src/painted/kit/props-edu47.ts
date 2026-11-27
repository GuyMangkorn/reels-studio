import {ell, hardFill, inkLine, washAt} from './draw';
import {hash} from './hash';
import {mixColor, type Painter, type Pt} from './painter';
import type {V3} from './space';
import {camPoint, camUnit, type YCam} from './ycam';
import {flatCircle, hull, wFill, wInk} from './world';

// Props filed from EDU-EP47-SHORT (KIT-P01, W8.4, 27 Nov 2026): red-wine goblet, oak tar barrel, puddle splash and linen-wrapped mummy bundle.
// Verbatim copies of src/painted/edu47/set.ts and set-b.ts; the episode keeps its own code (pinned scenes). World metres, kit ycam.

const C = {ink: '#2a1d16', wood: '#6e5137', tar: '#14110e', powder: '#9a6a3c'};
export type Light = 'morning' | 'dusk';
const W = (c: YCam, v: V3): Pt => camPoint(c, v) ?? [-9999, -9999];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

/** Upright cylinder (jar, candle, mortar, barrel) as hull + top ellipse; `top` colour for the lid or contents. */
const cyl = (p: Painter, c: YCam, seed: number, base: V3, r: number, h: number, color: string, o: {top?: string; r1?: number; ink?: boolean} = {}) => {
  const b = flatCircle(c, base, r, 18), t = flatCircle(c, add(base, [0, h, 0]), o.r1 ?? r, 18);
  if (b.length < 3 || t.length < 3) return;
  const body = hull([...b, ...t]);
  hardFill(p, seed, color, body);
  hardFill(p, seed + 1, o.top ?? mixColor(color, '#ffffff', 0.15), t);
  if (o.ink !== false) inkLine(p, seed + 2, body, {weight: 0.6, color: mixColor(color, C.ink, 0.65)});
};

/** Oak tar barrel (0.60 x 0.85, iron hoops); the open one shows glossy black tar 0.08 m below the rim with a cool sky sheen and a resting brush. */
export const paintBarrel = (p: Painter, c: YCam, seed: number, at: V3, open: boolean, lt: Light, bubble = 0) => {
  const r = 0.3, h = 0.85;
  const wood = lt === 'dusk' ? '#5a3e2a' : C.wood;
  cyl(p, c, seed, at, r * 0.92, h, wood, {r1: r * 0.92, top: open ? '#3a2a1e' : '#6a4c34'});
  // Fix pass (barrels read stiff): the belly bulge, curved staves round the side facing the lens, a shade wash and (dusk) a warm rim.
  const belly = hull([...flatCircle(c, at, r * 0.9, 18), ...flatCircle(c, add(at, [0, h * 0.5, 0]), r, 18), ...flatCircle(c, add(at, [0, h, 0]), r * 0.9, 18)]);
  if (belly.length > 2) { hardFill(p, seed + 20, wood, belly); inkLine(p, seed + 21, belly, {weight: 0.8, color: '#24180f'}); }
  hardFill(p, seed + 22, open ? '#3a2a1e' : '#6a4c34', flatCircle(c, add(at, [0, h, 0]), r * 0.9, 18));
  const toCam = Math.atan2(c.z - at[2], c.x - at[0]);
  for (let i = -3; i <= 3; i++) {
    const a = toCam + i * 0.42, st = [0, 0.25, 0.5, 0.75, 1].map((y): V3 => { const rr = r * (0.9 + 0.1 * Math.sin(Math.PI * y)); return add(at, [Math.cos(a) * rr, h * y, Math.sin(a) * rr]); });
    wInk(p, c, seed + 30 + i, st, {color: mixColor(wood, '#1a120c', 0.45), weight: 0.6});
  }
  const sideL = W(c, add(at, [Math.cos(toCam + 1.3) * r, h * 0.5, Math.sin(toCam + 1.3) * r])), sideR = W(c, add(at, [Math.cos(toCam - 1.3) * r, h * 0.5, Math.sin(toCam - 1.3) * r])), u = camUnit(c, at);
  const shSide = sideL[0] > sideR[0] ? sideL : sideR;
  washAt(p, seed + 40, '#1a120c', 40, ell(shSide[0], shSide[1], 0.12 * u, 0.42 * u, 14), 0.3, 0.3);
  if (lt === 'dusk') { const rimS = sideL[0] < sideR[0] ? sideL : sideR; inkLine(p, seed + 41, [[rimS[0] + 0.02 * u, rimS[1] - 0.4 * u], [rimS[0] - 0.01 * u, rimS[1]], [rimS[0] + 0.02 * u, rimS[1] + 0.4 * u]], {closed: false, weight: 0.012 * u, color: '#e88a4a', curve: 0.6}); }
  const mid = flatCircle(c, add(at, [0, h * 0.5, 0]), r, 20);
  if (mid.length > 2) { const front = mid.filter((q) => q[1] >= W(c, add(at, [0, h * 0.5, 0]))[1]); inkLine(p, seed + 4, front.sort((a, b) => a[0] - b[0]), {closed: false, weight: 0.01 * camUnit(c, at), color: '#5a3a24'}); }
  for (const y of [0.08, 0.3, 0.7, 0.92]) { const q = flatCircle(c, add(at, [0, h * y, 0]), r * (y > 0.2 && y < 0.8 ? 1.0 : 0.94), 20); const ctr = W(c, add(at, [0, h * y, 0])); if (q.length > 2) inkLine(p, seed + 5 + y * 10, q.filter((v) => v[1] >= ctr[1] - 0.5).sort((a, b) => a[0] - b[0]), {closed: false, weight: 0.006 * camUnit(c, at), color: '#2a2624'}); }
  if (!open) return;
  const tar = flatCircle(c, add(at, [0, h - 0.08, 0]), r * 0.86, 20);
  hardFill(p, seed + 7, C.tar, tar);
  const sh = flatCircle(c, add(at, [-0.06, h - 0.079, 0.06]), r * 0.4, 16);
  washAt(p, seed + 8, lt === 'dusk' ? '#8fa3c0' : '#c9d2d8', 45, sh, 0.15, 0.1);
  if (bubble > 0) { const b = W(c, add(at, [0.08, h - 0.07, -0.05])), u = camUnit(c, at); hardFill(p, seed + 9, '#1c1814', ell(b[0], b[1] - 0.01 * u * bubble, 0.035 * u * bubble, 0.025 * u * bubble, 12)); inkLine(p, seed + 10, ell(b[0] - 0.01 * u, b[1] - 0.018 * u * bubble, 0.012 * u, 0.006 * u, 8), {weight: 0.6, color: '#8fa3c0'}); }
  // Tar brush across the rim (not used), lid leaning on the barrel.
  wInk(p, c, seed + 11, [add(at, [-0.32, h + 0.02, 0.05]), add(at, [0.25, h + 0.03, -0.1])], {color: '#3a2a1c', weight: 0.025 * camUnit(c, at)});
  const lid: V3[] = [add(at, [0.36, 0, 0.12]), add(at, [0.36, 0, -0.42]), add(at, [0.3, 0.62, -0.38]), add(at, [0.3, 0.62, 0.08])];
  wFill(p, c, seed + 12, lt === 'dusk' ? '#4e3626' : '#6a4c34', lid);
};

/** Shallow puddle splash crown at `at` (world), strength k 0..1: droplets and a ring (SP47-5 contact frame). */
export const paintSplash = (p: Painter, c: YCam, seed: number, at: V3, k: number, lt: Light) => {
  if (k <= 0) return;
  const u = camUnit(c, at), g = W(c, at), col = lt === 'dusk' ? '#9fb0c6' : '#d8e0e2';
  // BOARD-R6 (R4-01): drops of mixed size (0.02-0.05 m) thrown on ballistic arcs of different height and reach (no row of equal beads);
  // t runs along each arc as k falls from 1 (contact) to 0 (settled).
  const t = 0.22 + 0.78 * (1 - k);
  for (let i = 0; i < 14; i++) {
    const side = i % 2 ? 1 : -1, reach = (0.15 + 0.55 * hash(seed + i * 3.1)) * side, peak = 0.12 + 0.4 * hash(seed + i * 5.7 + 1), dz = (hash(seed + i * 2.3 + 4) - 0.5) * 0.3;
    const v = W(c, [at[0] + reach * t, at[1] + peak * 4 * t * (1 - t), at[2] + dz * t]), r = (0.01 + 0.015 * hash(seed + i * 7.9 + 2)) * u;
    hardFill(p, seed + i, col, ell(v[0], v[1], r, r * 1.25, 8));
  }
  inkLine(p, seed + 20, ell(g[0], g[1], 0.7 * k * u, 0.12 * k * u, 20), {weight: 0.012 * u, color: col});
};

/** W5.2 goblet / wine glass (B01-SH02 on the counter, B04-SH04 in the toast): foot, stem, bowl rings, red wine to `fill` (0..1 of the bowl),
 *  a brown powder `cloud` (0..1, B01-SH02 swirl) and the brown `grit` at the bottom (B04-SH04). `base` = foot centre, `s` scale (1 = 0.14 m),
 *  `tilt` radians toward screen right about the foot. Glass reads by its lit rim and ink, the wine by colour. */
export const paintGoblet = (p: Painter, c: YCam, seed: number, base: V3, o: {s?: number; fill?: number; cloud?: number; grit?: boolean; tilt?: number; swirl?: number} = {}) => {
  const s = o.s ?? 1, t = o.tilt ?? 0, ct = Math.cos(t), st = Math.sin(t);
  const P = (r: number, y: number): Pt => W(c, [base[0] + (r * ct + y * st) * s, base[1] + (y * ct - r * st) * s, base[2]]);
  const prof: [number, number][] = [[0.035, 0], [0.035, 0.006], [0.007, 0.014], [0.006, 0.07], [0.022, 0.078], [0.038, 0.1], [0.042, 0.14]];
  const u = camUnit(c, base) * s, poly = prof.map(([r, y]) => P(-r, y)).concat(prof.slice().reverse().map(([r, y]) => P(r, y)));
  washAt(p, seed, '#e9f0ee', 70, poly, 0.1, 0.1);
  const fill = o.fill ?? 0;
  if (fill > 0) {
    const y1 = 0.078 + 0.062 * fill, rAt = (y: number) => { for (let i = 1; i < prof.length; i++) if (y <= prof[i][1]) { const [r0, a0] = prof[i - 1], [r1, a1] = prof[i]; return r0 + (r1 - r0) * ((y - a0) / (a1 - a0 || 1)); } return 0.042; };
    const ys = [0.075, 0.085, 0.1, 0.115, 0.13, 0.14].filter((y) => y < y1).concat([y1]);
    const wine: Pt[] = ys.map((y) => P(-rAt(y) * 0.92, y)).concat(ys.slice().reverse().map((y) => P(rAt(y) * 0.92, y)));
    hardFill(p, seed + 1, '#6e1322', wine);
    const top = P(0, y1), rw = rAt(y1) * 0.92 * u;
    hardFill(p, seed + 2, '#8e2232', ell(top[0], top[1], rw, rw * 0.28, 16));
    if (o.grit) { const g = P(0, 0.082); hardFill(p, seed + 3, C.powder, ell(g[0], g[1], 0.016 * u, 0.006 * u, 10)); for (let i = 0; i < 5; i++) hardFill(p, seed + 4 + i, '#5a3a1e', ell(g[0] + (i - 2) * 0.006 * u, g[1] - 0.002 * u * (i % 2), 0.0025 * u, 0.002 * u, 6)); }
    const cl = o.cloud ?? 0;
    if (cl > 0) for (let i = 0; i < 4; i++) {
      const a = (o.swirl ?? 0) * 6.28 + i * 1.57, q = P(Math.cos(a) * 0.018 * cl, 0.09 + 0.012 * i * cl);
      washAt(p, seed + 10 + i, C.powder, 120 * cl, ell(q[0], q[1], (0.012 + 0.008 * cl) * u, (0.008 + 0.006 * cl) * u, 12), 0.3, 0.2);
    }
  }
  inkLine(p, seed + 20, poly, {weight: Math.max(0.8, 0.004 * u), color: '#4a4440'});
  const rim = P(0, 0.14);
  inkLine(p, seed + 21, ell(rim[0], rim[1], 0.042 * u, 0.042 * 0.28 * u, 18), {weight: Math.max(0.8, 0.005 * u), color: '#f6f2e8'});
  inkLine(p, seed + 22, [P(-0.03, 0.1), P(-0.036, 0.13)], {closed: false, weight: Math.max(0.8, 0.004 * u), color: '#ffffff'});
};

/** A linen-wrapped body (BOARD-R6, fix round 4 R4-04: the R4 brown slab with ties read as bread or logs) lying face up along x on a surface at
 *  `base` (centre), head at -x. Side profile and plan width from the board's station table (L 1.65 m, scaled to `len`): a round head knob,
 *  the neck pinch, the chest high point, the shins low, the up-turned feet a second bump. Pale linen `#cdb68e`, shade `#8f7550` on the lower
 *  40 % of the near flank and the head end, stains `#9a7d58`, spiral bandage lines `#a08560` every 0.09 m, an X over the head, outline
 *  `#2a1e14`. No ties, no face, no limbs. `mat`: a woven reed mat `#3e3022` (rim `#5a4a35`) 0.15 m larger on every side, on the ground. */
const BUNDLE_H: [number, number][] = [[0, 0.08], [0.04, 0.17], [0.11, 0.22], [0.19, 0.18], [0.25, 0.11], [0.31, 0.19], [0.45, 0.25], [0.7, 0.22], [0.95, 0.17], [1.2, 0.14], [1.42, 0.1], [1.53, 0.18], [1.58, 0.21], [1.65, 0.08]];
const BUNDLE_W: [number, number][] = [[0, 0.1], [0.05, 0.17], [0.11, 0.2], [0.19, 0.17], [0.25, 0.12], [0.33, 0.42], [0.45, 0.38], [0.7, 0.36], [0.9, 0.34], [1.2, 0.24], [1.42, 0.17], [1.53, 0.19], [1.58, 0.2], [1.65, 0.1]];
const lerpTable = (t: [number, number][], s: number) => {
  for (let i = 1; i < t.length; i++) if (s <= t[i][0]) { const [s0, v0] = t[i - 1], [s1, v1] = t[i]; return v0 + ((v1 - v0) * (s - s0)) / (s1 - s0); }
  return t[t.length - 1][1];
};
export const paintBundle = (p: Painter, c: YCam, seed: number, base: V3, len = 1.65, half = false, mat = false) => {
  const BL = 1.65, k = len / BL, x0 = base[0] - len / 2;
  // Surface point at station s (m from the head end, unscaled table units) and ring angle a (0 = near flank toward the lens, pi/2 = top).
  const S = (s: number, a: number): V3 => { const h = lerpTable(BUNDLE_H, s), w = lerpTable(BUNDLE_W, s) / 2; return [x0 + s * k, base[1] + h * Math.sin(a), base[2] + w * Math.cos(a)]; };
  const P = (s: number, a: number) => W(c, S(s, a));
  if (mat) {
    const m = 0.15, hw = 0.21 + m, q = (d: number): V3[] => [[x0 - m + d, 0.004, base[2] - hw + d], [x0 + len + m - d, 0.004, base[2] - hw + d], [x0 + len + m - d, 0.004, base[2] + hw - d], [x0 - m + d, 0.004, base[2] + hw - d]];
    hardFill(p, seed + 40, '#5a4a35', q(0).map((v) => W(c, v)));
    hardFill(p, seed + 41, '#3e3022', q(0.03).map((v) => W(c, v)));
    for (let i = 1; i < 14; i++) { const x = x0 - m + 0.03 + (i / 14) * (len + 2 * m - 0.06); wInk(p, c, seed + 42 + i, [[x, 0.005, base[2] - hw + 0.03], [x, 0.005, base[2] + hw - 0.03]], {color: mixColor('#3e3022', '#5a4a35', 0.45), weight: 0.6}); }
  }
  // Contact shadow under the body.
  hardFill(p, seed + 30, '#241a10', hull([0.02, 0.4, 0.9, 1.4, 1.63].flatMap((s) => [-1, 1].map((sg) => W(c, [x0 + s * k, base[1] + 0.003, base[2] + sg * (lerpTable(BUNDLE_W, s) / 2 + 0.03)])))));
  const N = 82, st = Array.from({length: N + 1}, (_, i) => (i / N) * BL);
  const secs: Pt[][] = st.map((s) => Array.from({length: 13}, (_, j) => P(s, (j / 12) * Math.PI)));
  for (let i = 0; i < N; i++) hardFill(p, seed, '#cdb68e', hull([...secs[i], ...secs[i + 1]]));
  // Shade: lower 40 % of the near flank, and the head end (the sun is from +x).
  for (let i = 0; i < N; i++) hardFill(p, seed + 1, '#8f7550', hull([P(st[i], 0), P(st[i + 1], 0), P(st[i + 1], 0.62), P(st[i], 0.62)]));
  hardFill(p, seed + 2, '#8f7550', hull([0, 0.02, 0.04, 0.06].flatMap((s) => [0, 0.8, 1.6, 2.4, Math.PI].map((a) => P(s, a)))));
  // Stains: soft patches on the top and flank, in surface coordinates.
  for (const [i, [s, a, ds]] of ([[0.55, 1.2, 0.09], [0.98, 1.7, 0.07], [1.32, 0.95, 0.06]] as [number, number, number][]).entries())
    hardFill(p, seed + 3 + i, mixColor('#cdb68e', '#9a7d58', 0.55), Array.from({length: 12}, (_, j) => { const t = (j / 12) * Math.PI * 2; return P(s + ds * Math.cos(t), a + 0.45 * Math.sin(t)); }));
  // Spiral bandage lines (about 20 deg slant, 0.09 m apart) from the shoulders to the feet; an X over the head knob.
  for (let s0 = 0.29, i = 0; s0 < 1.6; s0 += 0.09, i++) wInk(p, c, seed + 10 + i, Array.from({length: 9}, (_, j) => { const a = (j / 8) * Math.PI; return S(Math.min(1.62, s0 + (a / Math.PI) * 0.16), a); }), {color: '#a08560', weight: 1.2});
  wInk(p, c, seed + 28, Array.from({length: 7}, (_, j) => S(0.03 + (j / 6) * 0.17, 0.25 + (j / 6) * 2.6)), {color: '#a08560', weight: 1.2});
  wInk(p, c, seed + 29, Array.from({length: 7}, (_, j) => S(0.2 - (j / 6) * 0.17, 0.25 + (j / 6) * 2.6)), {color: '#a08560', weight: 1.2});
  const topL = secs.map((r) => r.reduce((m, q) => (q[1] < m[1] ? q : m))), botL = secs.map((r) => r.reduce((m, q) => (q[1] > m[1] ? q : m)));
  inkLine(p, seed + 8, [...topL, ...botL.slice().reverse()], {weight: 2, color: '#2a1e14'});
  if (half) { const f = W(c, add(base, [len / 2 + 0.25, 0.02, 0])), u = camUnit(c, base); hardFill(p, seed + 20, '#d8d0bb', ell(f[0], f[1], 0.18 * u, 0.05 * u, 10)); }
};
