// Kit intake (KIT-P01, W8.4, 29 Nov 2026) from EDU-EP51-SHORT: noodle bowl (held, tipped, on the floor), steam, slurp strands, the spill in
// flight and landing, a loose chopstick, and a phone held in the mitten or lying face down. Copies of src/painted/edu51/{jay,sofa51,set}.ts;
// the episode keeps its own. `u` = px per metre at the card; hand points come from the figure anchors. `jitter` is the episode's seeded noise.
import type {FigAnchors} from './cast';
import {ell, hardFill, inkLine, INK, washAt} from './draw';
import {mixColor, type Painter, type Pt} from './painter';
import type {V3} from './space';
import {flatCircle} from './world';
import {camPoint, camUnit, type YCam} from './ycam';

const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const jitter = (k: number, seed: number) => { const x = Math.sin(k * 127.1 + seed * 311.7) * 43758.5453; return (x - Math.floor(x)) * 2 - 1; };

export const PROP = {bowl: '#f4f1ea', bowlRim: '#3a6ea5', noodle: '#f2d58a', broth: '#d9893a', chop: '#c89a5a', phone: '#2a2d33'};
/** The phone in the RIGHT hand: its back to the camera, upright, the mitten over its lower half (painted before the figure's hand is not possible here,
 *  so the case is drawn above the hand point and the hand reads as holding its lower edge). */
/** W5.2 G4: `tilt` (radians, + = top toward screen right) turns the phone about the mitten (B02-SH02 feed flick, B04-SH01 tap). 0 = unchanged. */
export const paintPhoneHeld = (p: Painter, rHand: Pt, u: number, tilt = 0) => {
  const T = ([px, py]: Pt): Pt => { if (!tilt) return [px, py]; const dx = px - rHand[0], dy = py - rHand[1], cs = Math.cos(tilt), sn = Math.sin(tilt); return [rHand[0] + dx * cs - dy * sn, rHand[1] + dx * sn + dy * cs]; };
  const w = 0.072 * u, h = 0.15 * u, x = rHand[0] + 0.005 * u, y1 = rHand[1] - 0.025 * u, y0 = y1 - h * 0.85;
  const pts: Pt[] = [[x - w / 2, y1], [x - w / 2, y0 + 0.01 * u], [x - w / 2 + 0.01 * u, y0], [x + w / 2 - 0.01 * u, y0], [x + w / 2, y0 + 0.01 * u], [x + w / 2, y1]].map((q) => T(q as Pt));
  hardFill(p, 51740, PROP.phone, pts);
  hardFill(p, 51741, '#4a4f58', ell(x - w * 0.22, y0 + 0.022 * u, 0.008 * u, 0.008 * u, 10).map(T));
  inkLine(p, 51742, pts, {color: '#15171a', weight: 0.8, closed: false});
};
/** The phone face-down on the seat (B04-SH03 → B05): a flat dark slab at `at` (centre), 0.075 × 0.15 m. */
export const paintPhoneDown = (p: Painter, c: YCam, at: V3) => {
  const q = ([dx, dz]: [number, number]) => camPoint(c, [at[0] + dx, at[1], at[2] + dz]);
  const pts = ([[-0.0375, -0.075], [0.0375, -0.075], [0.0375, 0.075], [-0.0375, 0.075]] as [number, number][]).map(q);
  if (pts.some((x) => !x)) return;
  hardFill(p, 51930, PROP.phone, pts as Pt[]); inkLine(p, 51931, pts as Pt[], {color: '#15171a', weight: 0.7});
};
/** The bowl at rim centre (cx, cy), rotated `rot` radians about its base (a held wobble, the flight spin; π = upside down). `full` = broth,
 *  noodles and chopsticks. Same shapes as `jay.ts` `paintBowl` at rot 0. */
export const paintBowlR = (p: Painter, cx: number, cy: number, rx: number, ry: number, h: number, seed: number, {full = false, rot = 0, chop = true}: {full?: boolean; rot?: number; chop?: boolean} = {}) => {
  const bx = cx, by = cy + ry + h * 0.8, cs = Math.cos(rot), sn = Math.sin(rot);
  const R = (q: Pt): Pt => [bx + (q[0] - bx) * cs - (q[1] - by) * sn, by + (q[0] - bx) * sn + (q[1] - by) * cs];
  const body = Array.from({length: 11}, (_, i): Pt => { const t = Math.PI * (i / 10); return [cx + rx * Math.cos(t), cy + Math.sin(t) * (ry + h * Math.sin(t) ** 0.6)]; }).map(R);
  hardFill(p, seed, PROP.bowl, body);
  washAt(p, seed + 1, '#c8c2b4', 120, body.filter((_, i) => i <= 5), 0.2, 0);
  inkLine(p, seed + 2, body, {color: mixColor(PROP.bowl, INK, 0.6), weight: 0.8, closed: false});
  const band = Array.from({length: 11}, (_, i): Pt => { const t = Math.PI * (i / 10); return [cx + rx * 0.98 * Math.cos(t), cy + ry * Math.sin(t) + h * 0.18]; }).map(R);
  inkLine(p, seed + 3, band, {color: PROP.bowlRim, weight: 1.6, closed: false});
  const rim = ell(cx, cy, rx, ry, 22).map(R);
  hardFill(p, seed + 4, full ? PROP.broth : '#e9e2d4', rim);
  if (full) {
    for (let i = 0; i < 5; i++) inkLine(p, seed + 10 + i, Array.from({length: 5}, (_, k): Pt => [cx - rx * 0.7 + k * rx * 0.35, cy - ry * 0.4 + (i - 2) * ry * 0.22 + Math.sin(k * 2 + i) * ry * 0.18]).map(R), {color: PROP.noodle, weight: 1.6, closed: false, curve: 0.5});
    if (chop) {
      inkLine(p, seed + 20, [R([cx - rx * 1.05, cy - ry * 0.9]), R([cx + rx * 1.25, cy - ry * 1.6])], {color: PROP.chop, weight: 1.5, closed: false});
      inkLine(p, seed + 21, [R([cx - rx * 1.0, cy - ry * 0.5]), R([cx + rx * 1.3, cy - ry * 1.1])], {color: PROP.chop, weight: 1.5, closed: false});
    }
  }
  inkLine(p, seed + 5, rim, {color: mixColor(PROP.bowl, INK, 0.6), weight: 0.8});
};
/** Rim centre of the bowl held in the LEFT mitten (the mitten grips the bowl's +x side), as `paintBowlHeld`. */
export const heldBowlAt = (lHand: Pt, u: number): Pt => [lHand[0] - 0.085 * u, lHand[1] - 0.005 * u];
export type Steam = {
  /** Shot seconds; the wisps rise about 0.10 m per 1.1 s cycle and drift to screen right (away from the phone). */
  t: number;
  /** Run the cycle backward (the B02-SH01 rewind: steam sinks into the bowl). */
  reverse?: boolean;
  /** 0..1 sideways shiver (the B01-SH02 twinge), seeded per frame. */
  shiver?: number;
  frame?: number;
  /** 0..1 how much is left (fades the wisps' length). */
  amount?: number;
};
/** Three short broken wisps over the bowl's rim centre (cx, cy), never drawn left of the bowl's centre minus one radius (the phone side). */
export const paintSteam = (p: Painter, cx: number, cy: number, u: number, s: Steam) => {
  const amt = s.amount ?? 1;
  if (amt <= 0.02) return;
  for (let i = 0; i < 3; i++) {
    let ph = (s.t / 1.1 + i / 3) % 1; if (s.reverse) ph = 1 - ph;
    const len = (1 - ph * 0.6) * amt, sx = (s.shiver ?? 0) * jitter((s.frame ?? 0) * 3 + i, 51) * 0.008 * u;
    const x0 = cx + (i - 1) * 0.032 * u + ph * 0.035 * u + sx, y0 = cy - 0.03 * u - ph * 0.07 * u - (i === 1 ? 0.012 * u : 0);
    const n = 4, pts: Pt[] = Array.from({length: n}, (_, k): Pt => [x0 + k * 0.011 * u * len + Math.sin(k * 1.6 + i + s.t * 4) * 0.009 * u, y0 - k * 0.028 * u * len]);
    inkLine(p, 51720 + i, pts, {color: '#fffaf0', weight: 1.1, closed: false, curve: 0.5});
  }
};
/** Soft contact shade under a world point (bowl on the rug, feet). */
export const contact = (p: Painter, c: YCam, seed: number, at: V3, r: number, op = 90) => {
  const q = flatCircle(c, at, r, 18); if (q.length > 2) washAt(p, seed, '#4a2c1c', op, q, 0.35, 0);
};
/** BOWL-FLOOR (and any bowl on the floor plane) at world `at` (centre of the base), sized and squashed by the view, rotated `rot`. */
export const paintFloorBowl = (p: Painter, c: YCam, at: V3, {rot = 0, seed = 51810, shadow = true}: {rot?: number; seed?: number; shadow?: boolean} = {}) => {
  if (shadow) contact(p, c, seed - 10, [at[0], 0.006, at[2]], 0.11 * Math.max(0.5, 1 - at[1] * 4), 110 * Math.max(0.3, 1 - at[1] * 5));
  const q = camPoint(c, [at[0], at[1] + 0.08, at[2]]), u = camUnit(c, at);
  if (!q) return;
  const sq = Math.max(0.25, Math.sin(Math.atan2(c.y - at[1] - 0.08, Math.hypot(c.x - at[0], c.z - at[2]))));
  paintBowlR(p, q[0], q[1], 0.09 * u, 0.09 * u * sq, 0.075 * u, seed, {rot});
};
/** Round 3 D5 (Film): the slurp that reads at 270 px: three thick dark-edged noodles from the bowl up into his mouth, drawn from the bowl
 *  (s0 = 0) or with their lower ends already sucked up (s0 > 0), and the chopsticks standing up out of the bowl with their tips at his lip
 *  (pushing the noodles in). `k` 0..1 grows the strands from the bowl. */
export const paintSlurp = (p: Painter, a: FigAnchors, u: number, {k = 1, s0 = 0, chop = true}: {k?: number; s0?: number; chop?: boolean} = {}) => {
  if (k <= 0.02 || s0 >= 0.97) return;
  const [bx, by] = heldBowlAt(a.lHand, u), mouth: Pt = [a.head[0] - 0.005 * u, a.chin - 0.045 * (a.chin - a.headTop) / 0.42];
  if (chop) for (const [i, dx] of [[0, -0.02], [1, 0.012]] as const) {
    const base: Pt = [bx + dx * u + 0.05 * u, by - 0.01 * u], tip: Pt = [mouth[0] + dx * 0.5 * u + 0.025 * u, mouth[1] + 0.03 * u];
    const t: Pt = [lerp(base[0], tip[0], Math.min(1, k * 1.2)), lerp(base[1], tip[1], Math.min(1, k * 1.2))];
    inkLine(p, 51795 + i * 2, [base, t], {color: mixColor(PROP.chop, INK, 0.5), weight: 3.6, closed: false});
    inkLine(p, 51796 + i * 2, [base, t], {color: PROP.chop, weight: 2.4, closed: false});
  }
  for (let j = 0; j < 3; j++) {
    const ox = (j - 1) * 0.014 * u, n = 8, pts: Pt[] = [];
    for (let i = 0; i <= Math.round(n * k); i++) { const s = lerp(s0, 1, i / n); pts.push([lerp(bx + 0.01 * u + ox, mouth[0] + ox * 0.3, s) + Math.sin(s * Math.PI) * 0.03 * u, lerp(by - 0.01 * u, mouth[1], s)]); }
    if (pts.length >= 2) { inkLine(p, 51890 + j * 2, pts, {color: mixColor(PROP.noodle, INK, 0.55), weight: 4.2, closed: false, curve: 0.5}); inkLine(p, 51891 + j * 2, pts, {color: PROP.noodle, weight: 2.8, closed: false, curve: 0.5}); }
  }
};
/** Spilled broth and noodles in flight (B02-SH03 local 3-13): a blob travelling from `from` to `to` (px), `e` 0..1, stretched along the path. */
export const paintSpillFlight = (p: Painter, from: Pt, to: Pt, e: number, u: number, seed = 51840) => {
  if (e <= 0 || e >= 1) return;
  const arcH = 0.10 * u * Math.sin(e * Math.PI), x = lerp(from[0], to[0], e), y = lerp(from[1], to[1], e) - arcH;
  washAt(p, seed, PROP.broth, 170, ell(x, y, 0.07 * u, 0.04 * u, 16, 0.3), 0.3, 0.2);
  for (let i = 0; i < 4; i++) {
    const ox = (i - 1.5) * 0.03 * u, pts: Pt[] = Array.from({length: 5}, (_, k): Pt => [x + ox + Math.sin(k * 1.7 + i) * 0.012 * u, y - 0.04 * u + k * 0.022 * u]);
    inkLine(p, seed + 1 + i, pts, {color: PROP.noodle, weight: 2.0, closed: false, curve: 0.6});
  }
};
/** A splosh on landing (drops flung out round `at`, px), `e` 0..1 over a few frames. */
export const paintSplosh = (p: Painter, at: Pt, e: number, u: number, seed = 51850) => {
  if (e <= 0 || e >= 1) return;
  for (let i = 0; i < 7; i++) {
    const ang = Math.PI * (1.05 + i * 0.13), r = (0.08 + 0.10 * e) * u, d = 0.012 * u * (1 - e * 0.6);
    hardFill(p, seed + i, PROP.broth, ell(at[0] + Math.cos(ang) * r * 1.6, at[1] + Math.sin(ang) * r * 0.8 - 0.03 * u * Math.sin(e * Math.PI), d, d, 8));
  }
};
/** A chopstick at picture point `c` (its middle), angle `ang`, length 0.22 m. */
export const paintChopstick = (p: Painter, cx: number, cy: number, ang: number, u: number, seed: number) => {
  const L = 0.11 * u, dx = Math.cos(ang) * L, dy = Math.sin(ang) * L;
  inkLine(p, seed, [[cx - dx, cy - dy], [cx + dx, cy + dy]], {color: PROP.chop, weight: 2.0, closed: false});
};
