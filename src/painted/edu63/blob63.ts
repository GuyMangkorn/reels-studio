import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {easeOut, keysAt, mix, seg} from './shots63';

// EDU-EP63-SHORT `new: LACTIC blob` (Boss K0, 5 Dec 2026; EDU-EP63-BRIEF-R1 VD63-09, BOARD-R3 B04-SH01, D3). A pale-yellow jelly drop 0.20 m
// tall with big round eyes (the cute-eye hook of the channel), two stub arms and two little feet; it carries a tiny brown suitcase in its
// RIGHT stub and waves with the LEFT. A cartoon with no words on it (no painted text). World-metre creature painted in px from its ground
// point through the shot camera (`camPoint`/`camUnit`); no kit rig. States: `emerge` 0..1 (rises out of a surface line, clipped below it),
// hop squash/stretch, wave, a toddle walk with planted feet (`blobWalk`: each foot stays on its landing point while planted, 0 m slide), the
// look back at the lens. Pure function of the shot-local frame.

export const BLOB_PAL = {body: '#f6e27a', bodyShade: '#e2c552', hi: '#fff6c4', ink: '#7a5a12', eye: '#ffffff', pupil: '#2a2320', blush: '#f2a58a',
  case: '#9a5a32', caseDark: '#6e3c1e', caseBand: '#e8c25a'};
export const BLOB_H = 0.2;

export type BlobState = {
  at: V3; facing: 'front' | 'left'; emerge?: number; clipY?: number; squash?: number;
  /** LEFT stub wave angle (radians up from hanging); RIGHT stub holds the suitcase when `suitcase` > 0 (0..1 pops it in). */
  wave?: number; suitcase?: number;
  /** foot lift 0..1 for the screen-left / screen-right foot, and their ground x offsets (m) from `at` */
  feet?: {l: number; r: number; lx: number; rx: number};
  /** pupils: look vector (-1..1) */ look?: Pt; blink?: boolean;
};

/** Clip a polygon to y <= yMax (px), so the blob shows only above the surface it rises from. */
const clipAbove = (pts: Pt[], yMax: number): Pt[] => {
  const out: Pt[] = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length], ina = a[1] <= yMax, inb = b[1] <= yMax;
    if (ina) out.push(a);
    if (ina !== inb) { const t = (yMax - a[1]) / (b[1] - a[1]); out.push([a[0] + (b[0] - a[0]) * t, yMax]); }
  }
  return out;
};

/** A painter that draws nothing (a Proxy of no-op methods): `paintBlob(NOOP_PAINTER, ...)` measures the blob's `outline` before paint (R4-09 grade keep hole). */
export const NOOP_PAINTER: Painter = (() => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const n: any = new Proxy(function () {}, {get: (_t, k) => (typeof k === 'symbol' ? undefined : k === 'alpha' ? 1 : k === 't' || k === 'frame' ? 0 : n), apply: () => n});
  return n as Painter;
})();

export const paintBlob = (p: Painter, c: YCam, s: BlobState, S = 67000) => {
  const g = camPoint(c, s.at), u = camUnit(c, s.at);
  if (!g) return null;
  const sq = s.squash ?? 0, h = BLOB_H * u * (1 - 0.25 * sq), w = 0.16 * u * (1 + 0.3 * sq), em = s.emerge ?? 1, rise = (1 - em) * BLOB_H * 1.05 * u;
  const yMax = s.clipY ?? Infinity, P = (x: number, y: number): Pt => [g[0] + x, g[1] - y + rise];
  const C = (pts: Pt[]) => (yMax === Infinity ? pts : clipAbove(pts, yMax));
  const outline: Pt[] = []; // R4-09: the drawn blob's outline in picture px (body, stub ends, suitcase corners, feet) for the grade's keep hole
  const dir = s.facing === 'left' ? -1 : 0, F = s.feet ?? {l: 0, r: 0, lx: -0.035, rx: 0.035};
  // ground shadow (only once out on a surface)
  if (em >= 1 && s.at[1] < 0.01) washAt(p, S, '#3b3226', 45, ell(g[0], g[1] + 0.004 * u, 0.09 * u, 0.018 * u, 14), 0.25, 0.2);
  // feet (behind the body), each lifted by its swing
  for (const [k, lift, fx] of [[0, F.l, F.lx], [1, F.r, F.rx]] as const) {
    const f = P(fx * u, 0.012 * u + lift * 0.03 * u), pts = C(ell(f[0], f[1], 0.03 * u, 0.016 * u, 12));
    if (pts.length > 2) { outline.push(...pts); hardFill(p, S + 2 + k, BLOB_PAL.bodyShade, pts); inkLine(p, S + 4 + k, pts, {closed: true, weight: Math.max(1, 0.006 * u), color: BLOB_PAL.ink, curve: 0.3}); }
  }
  // body: a drop, round bottom, soft point on top leaning back from the facing
  const lean = dir * -0.012 * u;
  const body: Pt[] = Array.from({length: 28}, (_, i) => {
    const t = (i / 28) * Math.PI * 2, x = Math.sin(t), y = -Math.cos(t), top = y < 0 ? 0 : y;
    return P(x * w * 0.5 * (1 - 0.35 * top * top) + lean * top, h * 0.42 + y * h * 0.42 + top * top * h * 0.16 + 0.01 * u);
  });
  const B = C(body);
  if (B.length > 2) {
    outline.push(...B);
    hardFill(p, S + 10, BLOB_PAL.body, B);
    const shade = C(body.map(([x, y]): Pt => [x + 0.012 * u, y + 0.01 * u]).filter((q) => q[0] > g[0] + 0.01 * u));
    if (shade.length > 2) washAt(p, S + 11, BLOB_PAL.bodyShade, 90, shade, 0.1, 0.1);
    const hi = C(ell(g[0] - 0.035 * u + lean, g[1] - h * 0.62 + rise, 0.018 * u, 0.03 * u, 12, -0.4));
    if (hi.length > 2) hardFill(p, S + 12, BLOB_PAL.hi, hi);
    inkLine(p, S + 13, B, {closed: true, weight: Math.max(1.3, 0.008 * u), color: BLOB_PAL.ink, curve: 0.4});
  }
  // face: two big eyes (white, dark pupil, catch-light), blush, a small smile; shifted toward the facing side
  const ex = dir * 0.022 * u, ey = h * 0.55, look = s.look ?? [0, 0], eyes: Pt[] = [];
  for (const [k, sx] of [[0, -1], [1, 1]] as const) {
    const e = P(ex + sx * 0.032 * u * (dir ? 0.8 : 1), ey), rx = 0.024 * u, ry = 0.028 * u;
    if (e[1] > yMax - ry * 0.3) continue;
    eyes.push(e);
    if (s.blink) { inkLine(p, S + 20 + k, [[e[0] - rx, e[1]], [e[0], e[1] + 0.006 * u], [e[0] + rx, e[1]]], {weight: Math.max(1.3, 0.008 * u), color: BLOB_PAL.pupil, curve: 0.5}); continue; }
    hardFill(p, S + 20 + k, BLOB_PAL.eye, ell(e[0], e[1], rx, ry, 16));
    inkLine(p, S + 22 + k, ell(e[0], e[1], rx, ry, 16), {closed: true, weight: Math.max(1, 0.005 * u), color: BLOB_PAL.ink, curve: 0.4});
    const pc: Pt = [e[0] + (look[0] + dir * 0.5) * rx * 0.4, e[1] + look[1] * ry * 0.35];
    hardFill(p, S + 24 + k, BLOB_PAL.pupil, ell(pc[0], pc[1], rx * 0.58, ry * 0.6, 14));
    hardFill(p, S + 26 + k, '#ffffff', ell(pc[0] - rx * 0.2, pc[1] - ry * 0.25, rx * 0.2, ry * 0.18, 10));
  }
  if (eyes.length === 2) {
    const m = P(ex, ey - 0.042 * u);
    for (const [k, e] of eyes.entries()) washAt(p, S + 30 + k, BLOB_PAL.blush, 110, ell(e[0] + (k ? 0.01 : -0.01) * u, e[1] + 0.034 * u, 0.012 * u, 0.007 * u, 10), 0.1, 0.1);
    inkLine(p, S + 33, [[m[0] - 0.012 * u, m[1]], [m[0], m[1] + 0.008 * u], [m[0] + 0.012 * u, m[1]]], {weight: Math.max(1.2, 0.006 * u), color: BLOB_PAL.ink, curve: 0.5});
  }
  // stubs: RIGHT stub = screen left when it faces the lens (holds the suitcase), LEFT stub = screen right (waves)
  if (em > 0.75) {
    const sR = P(-w * 0.45, h * 0.36), sL = P(w * 0.45, h * 0.36), wa = s.wave ?? 0;
    const handR: Pt = [sR[0] - 0.025 * u, sR[1] + 0.03 * u];
    const handL: Pt = [sL[0] + Math.sin(0.5 + wa) * 0.045 * u, sL[1] + Math.cos(0.5 + wa) * 0.045 * u];
    for (const [k, a, b] of [[0, sR, handR], [1, sL, handL]] as const) {
      const sw = Math.max(3, 0.026 * u) / 2 + 1; // half the stub's ink weight (+1 px)
      for (const e of [a, b]) outline.push([e[0] - sw, e[1] - sw], [e[0] + sw, e[1] - sw], [e[0] + sw, e[1] + sw], [e[0] - sw, e[1] + sw]);
      inkLine(p, S + 40 + k, [a, b], {weight: Math.max(3, 0.026 * u), color: BLOB_PAL.ink, curve: 0});
      inkLine(p, S + 42 + k, [a, b], {weight: Math.max(2, 0.018 * u), color: BLOB_PAL.body, curve: 0});
    }
    const sc = s.suitcase ?? 0;
    if (sc > 0) {
      const k = 0.4 + 0.6 * sc, cw = 0.07 * u * k, ch = 0.05 * u * k, top: Pt = [handR[0] - cw * 0.35, handR[1] + 0.008 * u];
      const box: Pt[] = [[top[0] - cw / 2, top[1]], [top[0] + cw / 2, top[1]], [top[0] + cw / 2, top[1] + ch], [top[0] - cw / 2, top[1] + ch]];
      outline.push(...box.flatMap(([x, y]): Pt[] => [[x - 1, y - 1], [x + 1, y + 1], [x - 1, y + 1], [x + 1, y - 1]]), [top[0] - cw * 0.18, top[1] - 0.012 * u - 1], [top[0] + cw * 0.18, top[1] - 0.012 * u - 1]);
      hardFill(p, S + 50, BLOB_PAL.case, box);
      hardFill(p, S + 51, BLOB_PAL.caseBand, [[top[0] - cw * 0.08, top[1]], [top[0] + cw * 0.08, top[1]], [top[0] + cw * 0.08, top[1] + ch], [top[0] - cw * 0.08, top[1] + ch]]);
      inkLine(p, S + 52, box, {closed: true, weight: Math.max(1.1, 0.006 * u), color: BLOB_PAL.caseDark, curve: 0.05});
      inkLine(p, S + 53, [[top[0] - cw * 0.18, top[1]], [top[0] - cw * 0.14, top[1] - 0.012 * u], [top[0] + cw * 0.14, top[1] - 0.012 * u], [top[0] + cw * 0.18, top[1]]], {weight: Math.max(1.2, 0.007 * u), color: BLOB_PAL.caseDark, curve: 0.3});
    }
  }
  return {ground: g, top: g[1] - h + rise, u, outline};
};

/**
 * Toddle walk with planted feet: footfall k lands every `P` frames from `t0` at the body's x at that moment plus `lead` (m, along travel);
 * each foot stays on its landing point (world x) until it lifts again, so a planted foot slides 0 m. `xAt(local)` is the body's world x.
 * Returns the feet for `BlobState.feet` (offsets from the body x) and the planted feet's world x (for the slide check).
 */
export const blobWalk = (local: number, xAt: (l: number) => number, t0: number, P: number, lead = -0.03) => {
  if (local < t0) return {feet: {l: 0, r: 0, lx: -0.035, rx: 0.035}, planted: [] as number[]};
  const k = Math.floor((local - t0) / P), land = (i: number) => xAt(t0 + i * P) + lead + (i % 2 ? 0.02 : -0.02);
  const x = xAt(local), ph = (local - t0 - k * P) / P;
  // foot A lands on even footfalls, foot B on odd ones; the foot that lands next is swinging from its previous landing
  const swingEven = (k + 1) % 2 === 0, prevSame = (i: number) => (i >= 2 ? land(i - 2) : land(0) + 0.06);
  const swing = {x: mix(prevSame(k + 1), land(k + 1), seg(ph, 0, 1)), lift: Math.sin(Math.PI * ph)}, plant = {x: land(k), lift: 0};
  const A = swingEven ? swing : plant, Bf = swingEven ? plant : swing;
  return {feet: {l: A.lift, r: Bf.lift, lx: A.x - x, rx: Bf.x - x}, planted: [plant.x]};
};

/**
 * B04-SH01 schedule (shot-local, BOARD-R3): peeks out of Pong's LEFT thigh on "กรดแลคติก" (16 -> 22, emerge), suitcase pops in on the zip at 45,
 * hops to the floor 45 -> 52 (arc, squash on landing), waves 52-70, toddles -x along z 0.60 from local 60 to (-1.40, 0, 0.60) by 86 (2 f
 * scurry steps), fully out of frame left by 86, looks back at the lens about 64-70. Floor point and exit per the K0 conflict pass K0-2 (Film,
 * 5 Dec 2026: was (-0.30, 0, 0.20) -> (-1.40, 0, 0.30), which put the floor walk in the caption band); Boss H4. `thighY` is the thigh surface line in px (the emerge clip), from the shot's Pong anchors.
 */
/** Toddle step (frames) and landing lead (m ahead of the body): at about 0.045 m/f a 4 f step left the planted foot 0.17 m behind the body
 *  (detached, H4 sheet h4v2 f66-f76); 2 f steps landing half a step ahead keep both feet within about 0.065 m of the body centre. */
export const BLOB_STEP = 2, BLOB_STEP_LEAD = 0.045;
export const BLOB_THIGH: V3 = [-0.33, 0.45, 0.1], BLOB_FLOOR: V3 = [-0.3, 0, 0.6], BLOB_EXIT: V3 = [-1.4, 0, 0.6];
export const blobB0401 = (local: number, thighY?: number): BlobState => {
  const walkX = (l: number) => keysAt(l, [[60, BLOB_FLOOR[0]], [86, BLOB_EXIT[0]]], (t) => (t < 0.12 ? (t * t) / 0.24 : t - 0.06) / 0.94);
  if (local < 45) {
    const em = seg(local, 16, 22, easeOut);
    return {at: BLOB_THIGH, facing: 'front', emerge: em, clipY: thighY, look: [0.2, -0.2], wave: 0, blink: local >= 30 && local < 33};
  }
  if (local < 52) {
    const h = seg(local, 45, 52, (t) => t), at: V3 = [mix(BLOB_THIGH[0], BLOB_FLOOR[0], h), mix(BLOB_THIGH[1], BLOB_FLOOR[1], h) + 0.18 * Math.sin(Math.PI * h), mix(BLOB_THIGH[2], BLOB_FLOOR[2], h)];
    return {at, facing: 'front', squash: local < 46 ? 0.3 : local >= 51 ? 0.35 : -0.15, suitcase: seg(local, 44, 47), look: [0, 0.3]};
  }
  const wave = local < 71 ? 1.6 + 0.7 * Math.sin(((local - 52) / 30) * Math.PI * 2 * 3) : 0;
  const x = walkX(local), z = keysAt(local, [[60, BLOB_FLOOR[2]], [86, BLOB_EXIT[2]]]), w = blobWalk(local, walkX, 60, BLOB_STEP, -BLOB_STEP_LEAD);
  const back = local >= 64 && local < 70;
  return {at: [x, 0, z], facing: local >= 60 && !back ? 'left' : 'front', wave, suitcase: 1, feet: local >= 60 ? w.feet : undefined, look: back ? [0, 0] : [-0.6, 0],
    squash: local >= 60 ? 0.08 * Math.abs(Math.sin(((local - 60) / (2 * BLOB_STEP)) * Math.PI)) : 0};
};
