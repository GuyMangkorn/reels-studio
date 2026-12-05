import {type Painter} from '../kit/painter';
import type {V3} from '../kit/space';
import {type YCam} from '../kit/ycam';
import {filler, mix} from './cast63';

// EDU-EP63-SHORT SET-THIGH (Film W3.1 look pass, 5 Dec 2026; EDU-EP63-BRIEF-R1 "SET-THIGH (Oᵀ, cartoon inside-view)", VD63-10; LF-THIGH =
// B04-SH04). Plainly a cartoon: muscle as bundles of rope, not anatomy (research limit 5): no scan look, no blood, no labels. Cartoon set
// metres; origin at the centre of the hero bundle's axis; +x right, +y up, +z toward the lens. Bundles run along a line rising 20 deg to screen
// right. Planes far -> near: pink tissue wash (z -3.0), two soft background bundles (z -1.2, radius 0.25), three midground bundles (radius
// 0.20, axes through y -0.45, 0 hero, +0.45), the subject layer (frayed threads, crew, cart), a dark soft bundle edge across the lower left (z +0.8).

export const THIGH_PAL = {paper: '#f6dcd6', tissue: '#f2b9b0', tissueBlob: '#eaa39c', rope: '#c4573f', ropeHi: '#e08a6a', ropeShade: '#9a3f2f', cord: '#a8442f',
  sheath: '#f3e3c6', sheathLine: '#c9aa82', puff: '#e2606a', glow: '#ff9f9a', thread: '#d9765a', tape: '#fbf3df', near: '#7a2f2a', bgRope: '#d98a78'};

const A = (20 * Math.PI) / 180, DIR: V3 = [Math.cos(A), Math.sin(A), 0], NRM: V3 = [-Math.sin(A), Math.cos(A), 0];
const at = (c: V3, s: number, n: number): V3 => [c[0] + DIR[0] * s + NRM[0] * n, c[1] + DIR[1] * s + NRM[1] * n, c[2]];
/** Point on the top surface line of the bundle through `axisY` (at x = 0) with radius `r`, at horizontal position x (the crew road). */
export const bundleTopY = (axisY: number, r: number, x: number) => axisY + r / Math.cos(A) + Math.tan(A) * x;

/** Pop order of the nine fray threads for `frayN` (Boss H4, 5 Dec 2026): the first five spread along the span (B04-SH02's end state), the
 *  next four fill the gaps (B04-SH03's four frays), so each step adds one visible thread. */
export const FRAY_ORDER = [1, 4, 7, 2, 6, 0, 3, 5, 8] as const;
export type BundleOpts = {axisY: number; z: number; r: number; color?: string; soft?: boolean; fray?: number; puff?: number; tape?: number; seed: number; len?: number;
  /** per-thread fray (Boss H4): threads loose = frayN (0..9, fractional = the next thread popping), in `FRAY_ORDER`; overrides `fray` */ frayN?: number;
  /** glow multiplier on the puff glow only (a slow pulse; colour stays on `puff`), default 1 */ glow?: number;
  /** thread line weight (px) for a close lens (the B04-SH03 bubble): cream-pink threads over a dark under-stroke so each loose thread reads;
   *  absent = the 2.2 px thread line as before */ threadW?: number};

/** One rope bundle as a ribbon at depth z: body, highlight and shade bands, cords along it, cream sheath bands every 0.30 m; optional fray
 *  (0..1, threads popping loose from the top edge round s 0.1..0.5), puff (0..1: warmer pink-red and a soft glow) and taped patches (count). */
export const paintBundle = (p: Painter, c: YCam, o: BundleOpts) => {
  const P = THIGH_PAL, {f, w, ink} = filler(p, c, o.seed), L = o.len ?? 4.4, C: V3 = [0, o.axisY, o.z], r = o.r;
  const col = o.color ?? mix(P.rope, P.puff, Math.min(1, 1.3 * (o.puff ?? 0)));
  if (o.puff) w(1, P.glow, (40 + 40 * o.puff) * (o.glow ?? 1), [at(C, -L / 2, r * 1.9), at(C, L / 2, r * 1.9), at(C, L / 2, -r * 1.9), at(C, -L / 2, -r * 1.9)], 0.6, 0.1);
  const body = [at(C, -L / 2, r), at(C, L / 2, r), at(C, L / 2, -r), at(C, -L / 2, -r)];
  if (o.soft) { w(2, col, 75, body, 0.5, 0.1); return; }
  f(2, col, body);
  f(3, mix(P.ropeHi, '#f2a0a0', 0.6 * (o.puff ?? 0)), [at(C, -L / 2, r * 0.82), at(C, L / 2, r * 0.82), at(C, L / 2, r * 0.42), at(C, -L / 2, r * 0.42)]);
  f(4, P.ropeShade, [at(C, -L / 2, -r * 0.6), at(C, L / 2, -r * 0.6), at(C, L / 2, -r), at(C, -L / 2, -r)]);
  // rope read (v3 read as striped planks): three faint strand lines and diagonal twist lines across the bundle every 0.08 m in the visible span
  for (let i = 0; i < 3; i++) { const n = (-0.5 + i * 0.5) * r; ink(10 + i, [at(C, -L / 2, n), at(C, L / 2, n)], {color: P.cord, weight: 1.1}); }
  for (let k = 0; k < 44; k++) { const s = -1.7 + k * 0.08; ink(14 + k, [at(C, s, -r * 0.95), at(C, s + 0.05, -r * 0.3), at(C, s + 0.07, r * 0.3), at(C, s + 0.12, r * 0.95)], {color: P.cord, weight: 1.7}); }
  for (let k = 0; k * 0.3 <= L; k++) {
    const s = -L / 2 + 0.15 + k * 0.3, band = [at(C, s - 0.02, r * 1.02), at(C, s + 0.02, r * 1.02), at(C, s + 0.035, 0), at(C, s + 0.02, -r * 1.02), at(C, s - 0.02, -r * 1.02), at(C, s - 0.005, 0)];
    f(140 + k, P.sheath, band);
    ink(160 + k, [at(C, s - 0.02, r * 1.02), at(C, s - 0.005, 0), at(C, s - 0.02, -r * 1.02)], {color: P.sheathLine, weight: 1.2});
  }
  ink(180, [at(C, -L / 2, r), at(C, L / 2, r)], {color: P.ropeShade, weight: 2.2});
  ink(181, [at(C, -L / 2, -r), at(C, L / 2, -r)], {color: '#6e2a20', weight: 2.4});
  const fr = o.fray ?? 0, rank = (i: number) => FRAY_ORDER.indexOf(i as (typeof FRAY_ORDER)[number]);
  const amt = (i: number) => o.frayN === undefined ? fr : (() => { const k = Math.min(1, Math.max(0, o.frayN - rank(i))); return 1 - (1 - k) ** 2; })();
  if (fr > 0 || (o.frayN ?? 0) > 0) for (let i = 0; i < 9; i++) {
    if (amt(i) <= 0) continue;
    const s = 0.08 + i * 0.05, lift = (0.05 + 0.07 * ((i * 7) % 3) / 2) * amt(i), base = at(C, s, r * 0.98), tip = at(C, s + 0.03 * ((i % 2) * 2 - 1), r + lift), curl = at(C, s + 0.05, r + lift * 0.7);
    if (o.threadW) { ink(230 + i, [base, tip, curl], {color: '#6e2a20', weight: o.threadW + 2.5}); ink(190 + i, [base, tip, curl], {color: '#f6cdb8', weight: o.threadW}); }
    else ink(190 + i, [base, tip, curl], {color: P.thread, weight: 2.2});
  }
  for (let t = 0; t < (o.tape ?? 0); t++) {
    const s = 0.12 + t * 0.14;
    f(210 + t, P.tape, [at(C, s - 0.04, r * 1.05), at(C, s + 0.04, r * 1.05), at(C, s + 0.04, r * 0.55), at(C, s - 0.04, r * 0.55)]);
    ink(215 + t, [at(C, s - 0.04, r * 1.05), at(C, s + 0.04, r * 1.05), at(C, s + 0.04, r * 0.55), at(C, s - 0.04, r * 0.55), at(C, s - 0.04, r * 1.05)], {color: '#c9b893', weight: 1.2});
  }
};

/** The whole inside-view, far to midground. `heroR` 0.20 -> 0.28, `puff` 0..1, `fray` 0..1, `tape` patches. The near edge is `paintThighNear`. */
export const paintThigh = (p: Painter, c: YCam, o: {heroR?: number; puff?: number; fray?: number; frayN?: number; glow?: number; tape?: number; S?: number} = {}) => {
  const P = THIGH_PAL, S = o.S ?? 65000, {f, w} = filler(p, c, S);
  f(1, P.tissue, [[-6, -6, -3], [6, -6, -3], [6, 6, -3], [-6, 6, -3]]);
  for (let i = 0; i < 9; i++) { const x = -2.2 + (i % 3) * 2.1 + (i * 0.37) % 0.6, y = -2.4 + Math.floor(i / 3) * 2.2; w(10 + i, P.tissueBlob, 45, [[x, y, -2.99], [x + 0.9, y + 0.2, -2.99], [x + 1.0, y + 0.9, -2.99], [x + 0.1, y + 1.0, -2.99]], 0.7, 0.1); }
  paintBundle(p, c, {axisY: 1.15, z: -1.2, r: 0.25, color: P.bgRope, soft: true, seed: S + 100});
  paintBundle(p, c, {axisY: -1.25, z: -1.2, r: 0.25, color: P.bgRope, soft: true, seed: S + 130});
  paintBundle(p, c, {axisY: 0.45 + ((o.heroR ?? 0.2) - 0.2), z: 0, r: 0.2, seed: S + 200});
  paintBundle(p, c, {axisY: 0, z: 0.01, r: o.heroR ?? 0.2, puff: o.puff, fray: o.fray, frayN: o.frayN, glow: o.glow, tape: o.tape, seed: S + 400});
  paintBundle(p, c, {axisY: -0.45 - ((o.heroR ?? 0.2) - 0.2), z: 0.02, r: 0.2, seed: S + 600});
};

/** Near foreground: a dark soft bundle edge across the lower-left corner (z +0.8). */
export const paintThighNear = (p: Painter, c: YCam, S = 65900) => {
  const {w} = filler(p, c, S);
  w(1, THIGH_PAL.near, 80, [[-1.6, -1.1, 0.8], [0.2, -1.75, 0.8], [0.2, -2.5, 0.8], [-1.6, -2.5, 0.8]], 0.5, 0.1);
};

/** Throb ring (Boss H4, B04-SH04 "ก็ทำให้เจ็บ"): one soft cream ring spreading from the hero bundle round its taped middle (s 0.2) in the bundle
 *  plane, long along the bundle, and fading; `k` 0..1 the ring's life (0 or 1 draws nothing). Ink only, so it never covers the crew. */
export const paintThrob = (p: Painter, c: YCam, heroR: number, k: number, S = 65950) => {
  if (k <= 0 || k >= 1) return null;
  const {ink} = filler(p, c, S), r = heroR * (1.1 + 1.6 * k), C = at([0, 0, 0.03], 0.2, 0), fade = (1 - k) ** 1.3;
  const ring: V3[] = Array.from({length: 40}, (_, i) => { const t = (i / 40) * Math.PI * 2; return at(C, Math.cos(t) * r * 1.9, Math.sin(t) * r); });
  ink(1, [...ring, ring[0]], {color: '#fff1e6', weight: 1.5 + 7 * fade});
  return {r};
};
