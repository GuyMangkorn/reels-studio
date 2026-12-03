import {armBones, type FigAnchors} from '../kit/cast';
import {ell, hardFill, inkLine} from '../kit/draw';
import type {Bite} from '../kit/head';
import {CHIN} from '../kit/head';
import type {Painter, Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {hull} from '../kit/world';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import type {CastDef} from '../kit/cast';

// EDU-EP57-SHORT W5.2 hard batches D and E (Boss, 3 Dec 2026): the new motions and props as pure functions of world points, no rig change.
// `new: dipper-gulp / spoon-bite / rice-roll / straw-sip / lunge-reach / pull-away / referee-raise / chain-drape / lob-catch / heat-flush / ear-steam`.
// Hands are mittens (figure scale, every camera > 1.5 m of the contact). Props are painted after the figure (`held`) from world points.

type V = V3;
export const v3add = (a: V, b: V, k = 1): V => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const v3sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const v3len = (a: V) => Math.hypot(a[0], a[1], a[2]);
export const v3norm = (a: V): V => { const l = v3len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const P = (c: YCam, v: V): Pt => camPoint(c, v) ?? [0, 0];

/** Mouth (lip centre) of the seated figures in world metres (chin 1.15 / 1.00 m + 0.11 m). */
export const MOUTH_MIKE: V = [-0.75, 1.255, -0.82];
export const MOUTH_YAI: V = [0.65, 1.11, -0.82];

/** World point of a picture point on the plane z = `z` (yaw-0 and yawed lenses): bisection per axis (as `plate.tsx unproject`). */
export const unprojectPx = (c: YCam, px: Pt, z: number): V => {
  const solve = (k: 0 | 1, other: number) => {
    let lo = -5, hi = 5;
    for (let i = 0; i < 40; i++) {
      const m = (lo + hi) / 2, v: V = k === 0 ? [m, other, z] : [other, m, z], q = camPoint(c, v);
      if (!q) return m;
      const grow = k === 0 ? q[0] < px[0] : q[1] > px[1];
      if (grow) lo = m; else hi = m;
    }
    return (lo + hi) / 2;
  };
  const y = solve(1, 0), x = solve(0, y);
  return [x, solve(1, x), z];
};
/** Arm reach as drawn: picture distance from the painted shoulder anchor to the target over the cast's two bones at the figure's own scale (1 = straight; the rig works in picture px). */
export const reachRatio = (c: YCam, def: CastDef, an: FigAnchors, side: 'r' | 'l', to: V, at: V) => {
  const sh = side === 'r' ? an.rShoulder : an.lShoulder, tp = P(c, to), [l1, l2] = armBones(def), u = camUnit(c, [at[0], 1.0, at[2]]);
  return Math.hypot(tp[0] - sh[0], tp[1] - sh[1]) / (u * (l1 + l2));
};
/** Gap (px) between the painted wrist anchor and the target: the arm is attached to its prop when this is small. */
export const handGap = (c: YCam, an: FigAnchors, side: 'r' | 'l', to: V) => { const h = side === 'r' ? an.rHand : an.lHand, tp = P(c, to); return Math.hypot(tp[0] - h[0], tp[1] - h[1]); };

// ------------------------------------------------------------------------------------------------------------------- props
const circ = (c: YCam, ctr: V, r: number, e1: V, e2: V, n = 22): Pt[] => Array.from({length: n}, (_, i) => { const a = (i / n) * 2 * Math.PI, ca = Math.cos(a), sa = Math.sin(a); return P(c, [ctr[0] + r * (ca * e1[0] + sa * e2[0]), ctr[1] + r * (ca * e1[1] + sa * e2[1]), ctr[2] + r * (ca * e1[2] + sa * e2[2])]); });

export type DipperHeld = {
  /** Unit direction from the grip to the bowl (the handle's line). */
  h: V;
  /** Tilt of the bowl: 0 = opening up, pi/2 = opening toward the face (-z). Or `n`, the opening normal. */
  tilt?: number; n?: V;
  /** Water in the bowl 0..1 (visible when the opening faces up or the lens). */
  water?: number; drips?: number; ink?: boolean;
};
/** Pink plastic dipper (ขัน) in a hand (`new: dipper-gulp`): bowl centre 0.27 m from the grip along `h`, bowl Ø 0.19, handle to the fist; the bowl's rim, inside and floor follow the opening normal. */
export const paintDipperHeld = (p: Painter, c: YCam, S: number, grip: V, o: DipperHeld) => {
  const h = v3norm(o.h), t = o.tilt ?? 0;
  const n0: V = o.n ?? [0, Math.cos(t), -Math.sin(t)];
  const n = v3norm(v3sub(n0, [h[0] * dot(n0, h), h[1] * dot(n0, h), h[2] * dot(n0, h)]));
  const B = v3add(grip, h, 0.27), e1 = v3norm(cross(n, h)), e2 = cross(n, e1), r = 0.095;
  const floorC = v3add(B, n, -0.065), rim = circ(c, B, r, e1, e2, 24), flo = circ(c, floorC, 0.06, e1, e2, 24);
  const view: V = [c.x - B[0], c.y - B[1], c.z - B[2]], inside = dot(n, view) > 0;
  const root = P(c, v3add(B, h, -0.085)), g = P(c, v3add(grip, h, 0.02)), u = camUnit(c, B);
  inkLine(p, S, [g, root], {closed: false, weight: 9 * u / 700 + 2.4, color: '#9a3560'});
  inkLine(p, S + 1, [g, root], {closed: false, weight: 9 * u / 700, color: '#f26ea0'});
  hardFill(p, S + 2, '#d85a8a', hull([...rim, ...flo]));
  if (inside) {
    hardFill(p, S + 3, '#f26ea0', rim); inkLine(p, S + 4, rim, {weight: 1.1, color: '#9a3560'});
    const inn = circ(c, v3add(B, n, -0.004), r - 0.014, e1, e2, 24); hardFill(p, S + 5, '#b8467a', inn);
    if (o.water) { const wc = circ(c, v3add(B, n, -0.06 * (1 - o.water) - 0.006), r - 0.02, e1, e2, 24); hardFill(p, S + 6, '#8fc4de', wc); inkLine(p, S + 7, wc.slice(2, 12), {closed: false, weight: 0.9, color: '#e6f4fa'}); }
  } else {
    hardFill(p, S + 3, '#c84c7c', flo); inkLine(p, S + 4, rim, {weight: 1.1, color: '#9a3560'});
    inkLine(p, S + 5, rim.slice(0, 12), {closed: false, weight: 1.6, color: '#f7a9c6'});
  }
  if (o.drips !== undefined) for (let k = 0; k < 2; k++) {
    const w = (o.drips + k * 0.5) % 1, d: V = [floorC[0], floorC[1] - 0.04 - 0.4 * w * w, floorC[2]], q = P(c, d), s = camUnit(c, d);
    hardFill(p, S + 10 + k, '#eaf6fc', ell(q[0], q[1], 0.011 * s, 0.017 * s, 8)); inkLine(p, S + 12 + k, ell(q[0], q[1], 0.011 * s, 0.017 * s, 8), {weight: 0.7, color: '#7fb0c8'});
  }
  return {bowl: B, normal: n};
};

/** Steel spoon in a hand (`new: spoon-bite`): handle 0.13 m from the grip along `h`, bowl Ø 0.05 with a small heap of som tam when `loaded`. */
export const paintSpoon = (p: Painter, c: YCam, S: number, grip: V, h: V, loaded = true) => {
  const d = v3norm(h), tip = v3add(grip, d, 0.14), u = camUnit(c, tip), a = P(c, grip), b = P(c, tip);
  inkLine(p, S, [a, b], {closed: false, weight: 4.2 * u / 700 + 2, color: '#6c747c'});
  inkLine(p, S + 1, [a, b], {closed: false, weight: 4.2 * u / 700, color: '#d8dee2'});
  const bc = P(c, v3add(tip, d, 0.02)), ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  hardFill(p, S + 2, '#c9d0d6', ell(bc[0], bc[1], 0.032 * u, 0.02 * u, 12, ang)); inkLine(p, S + 3, ell(bc[0], bc[1], 0.032 * u, 0.02 * u, 12, ang), {weight: 0.8, color: '#6c747c'});
  if (loaded) { hardFill(p, S + 4, '#8fb860', ell(bc[0], bc[1] - 0.008 * u, 0.026 * u, 0.017 * u, 10, ang)); hardFill(p, S + 5, '#e56a3a', ell(bc[0] + 0.01 * u, bc[1] - 0.012 * u, 0.012 * u, 0.009 * u, 8)); }
};

/** A fine gold chain between two world points sagging by `sag` m (`new: chain-drape`), links as short ticks and the one warm glint. */
export const paintChain = (p: Painter, c: YCam, S: number, a: V, b: V, sag: number, o: {tail?: V} = {}) => {
  const n = 18, pts: Pt[] = Array.from({length: n + 1}, (_, i) => { const t = i / n; return P(c, [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - sag * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t]); });
  const u = camUnit(c, a);
  inkLine(p, S, pts, {closed: false, weight: Math.max(2.6, 0.012 * u), color: '#a8802a'});
  inkLine(p, S + 1, pts, {closed: false, weight: Math.max(1.5, 0.007 * u), color: '#f1c84a'});
  pts.forEach((q, i) => { if (i % 2) inkLine(p, S + 10 + i, [[q[0] - 2, q[1] - 2], [q[0] + 2, q[1] + 2]], {closed: false, weight: 1.1, color: '#fff2b8'}); });
  const g = pts[Math.round(n * 0.5)];
  p.wash('#ffe58a', 90, ell(g[0], g[1], 0.07 * u, 0.045 * u, 14), 0.5, 0.3);
  if (o.tail) { const t = P(c, o.tail); inkLine(p, S + 40, [g, t], {closed: false, weight: 2, color: '#e8bd48'}); }
  const sx = g[0] + 0.01 * u, sy = g[1] - 0.005 * u;
  inkLine(p, S + 50, [[sx - 0.03 * u, sy], [sx + 0.03 * u, sy]], {closed: false, weight: 0.9, color: '#ffffff'}); inkLine(p, S + 51, [[sx, sy - 0.03 * u], [sx, sy + 0.03 * u]], {closed: false, weight: 0.9, color: '#ffffff'});
};

/** A straw held between the rig's teeth (AN16): the rig draws its teeth, then this straw from the bite point to the box's straw top, then closes the teeth over it. */
export const strawBite = (c: YCam, top: V, chewDy = 0): Bite => ({
  side: 1, dy: chewDy,
  draw: ({p, tip}) => {
    const e = P(c, top), u = camUnit(c, top), w = Math.max(2.6, 0.006 * u) + 1.4;
    inkLine(p, 5990, [tip, e], {closed: false, weight: w + 1.6, color: '#8a98b4'}); inkLine(p, 5991, [tip, e], {closed: false, weight: w, color: '#fbfaf4'});
  },
});
/** `new: straw-lips` (3 Dec 2026, user note: the clench mouth read as gritted teeth on the straw): rounded pursed lips round the straw end, then the straw to `top`. Use with `suck` > 0 (the rig draws no mouth then); `pull` 0..1 tightens the lips. */
export const strawLips = (p: Painter, a: FigAnchors, c: YCam, top: V, pull = 0, lip = '#c4605a') => {
  const q = K(a), m = fp(a, 0, 0.6), rx = (0.13 - 0.025 * pull) * q, ry = (0.095 - 0.015 * pull) * q;
  hardFill(p, 5985, lip, ell(m[0], m[1], rx, ry, 18)); inkLine(p, 5986, ell(m[0], m[1], rx, ry, 18), {weight: 1.0, color: '#7a2e30'});
  hardFill(p, 5987, '#5a2228', ell(m[0], m[1] + ry * 0.05, rx * 0.5, ry * 0.45, 12));
  for (const s of [-1, 1]) inkLine(p, 5988 + (s + 1) / 2, [[m[0] + s * rx * 0.9, m[1] - ry * 0.6], [m[0] + s * rx * 1.25, m[1] - ry * 0.9]], {closed: false, weight: 0.8, color: '#7a2e30'});
  const e = P(c, top), u = camUnit(c, top), w = Math.max(2.6, 0.006 * u) + 1.4;
  inkLine(p, 5990, [m, e], {closed: false, weight: w + 1.6, color: '#8a98b4'}); inkLine(p, 5991, [m, e], {closed: false, weight: w, color: '#fbfaf4'});
};
/** Straw top of a milk box with its base centre at `at` (as `paintMilkBox`). */
export const strawTop = (at: V): V => [at[0] + 0.012, at[1] + 0.165, at[2] + 0.004];

// ------------------------------------------------------------------------------------------------------------------- face effects
const K = (a: FigAnchors) => (a.chin - a.head[1]) / CHIN;
const fp = (a: FigAnchors, u: number, v: number): Pt => [a.head[0] + u * K(a), a.head[1] + v * K(a)];
/** `new: heat-flush`: red washes over the cheeks, nose and brow, 0..1 (the rig's tint colours the whole figure; this is the face on top). */
export const heatFlush = (p: Painter, a: FigAnchors, k: number) => {
  if (k <= 0.02) return;
  const q = K(a);
  for (const sx of [-1, 1]) { const m = fp(a, sx * 0.58, 0.4); p.wash('#ff3b2c', 70 * k, ell(m[0], m[1], 0.3 * q, 0.2 * q, 14), 0.5, 0.3); p.wash('#ff3b2c', 40 * k, ell(m[0], m[1], 0.22 * q, 0.13 * q, 12), 0.5, 0.3); }
  const n = fp(a, 0, 0.3); p.wash('#ff3b2c', 60 * k, ell(n[0], n[1], 0.16 * q, 0.13 * q, 12), 0.5, 0.3);
  const f = fp(a, 0, -0.5); p.wash('#ff4a38', 36 * k, ell(f[0], f[1], 0.55 * q, 0.22 * q, 14), 0.5, 0.3);
};
/** Sweat beads on the brow and temples from the rig's own face landmarks (AN17): `n` of six, each with a highlight. */
export const sweatBeads = (p: Painter, a: FigAnchors, n: number, seed = 5800) => {
  const q = K(a), pos: [number, number, number][] = [[-0.68, -0.58, 1], [0.62, -0.62, 0.9], [-0.18, -0.82, 0.8], [0.28, -0.78, 1], [-0.98, -0.18, 0.9], [0.96, -0.22, 1]];
  pos.slice(0, n).forEach(([u, v, s], i) => {
    const m = fp(a, u, v), r = 0.055 * q * s;
    hardFill(p, seed + i * 3, '#cfeaf6', ell(m[0], m[1] + r * 0.2, r * 0.8, r, 8)); inkLine(p, seed + i * 3 + 1, ell(m[0], m[1] + r * 0.2, r * 0.8, r, 8), {weight: 0.7, color: '#6fa4be'});
    hardFill(p, seed + i * 3 + 2, '#ffffff', ell(m[0] - r * 0.25, m[1] - r * 0.1, r * 0.22, r * 0.3, 6));
  });
};
/** `new: ear-steam`: from `start` a white puff leaves each ear and rises ~0.3 m over 18 f, fading; ears at the head's side column. `L` shot-local frame. */
export const earSteam = (p: Painter, a: FigAnchors, L: number, starts: number[], drift = 0) => {
  const q = K(a);
  for (const st of starts) {
    const age = L - st; if (age < 0 || age > 18) continue;
    const u = age / 18, fade = 1 - u * u;
    for (const sx of [-1, 1]) {
      const base = fp(a, sx * 1.12, 0.32);
      for (let k = 0; k < 4; k++) {
        const kk = k / 3, y = base[1] - (0.2 + 1.5 * u * (0.45 + 0.55 * kk)) * q - k * 0.1 * q, x = base[0] + sx * (0.18 + 0.3 * u + 0.1 * Math.sin(k * 2 + age * 0.4)) * q + drift * u;
        const r = (0.17 + 0.07 * k + 0.12 * u) * q;
        p.wash('#ffffff', 230 * fade * (1 - 0.12 * k), ell(x, y, r * 1.25, r * 1.05, 16), 0.4, 0.15);
        p.wash('#f4f6fa', 200 * fade, ell(x, y, r * 0.8, r * 0.68, 12), 0.4, 0.15);
      }
      if (age < 9) { const t0 = fp(a, sx * 1.1, 0.3), t1: Pt = [t0[0] + sx * 0.6 * q, t0[1] - 0.5 * q]; inkLine(p, 5950 + (sx > 0 ? 1 : 0), [t0, t1], {closed: false, weight: 5 * (1 - age / 9) + 1, color: '#ffffff'}); }
    }
  }
};

// ------------------------------------------------------------------------------------------------------------------- tracks (local copies: this module stays free of plate.tsx so figs.ts can import it)
const sm = (u: number) => { const v = Math.max(0, Math.min(1, u)); return v * v * (3 - 2 * v); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
export const trackN = (keys: [number, number][], f: number) => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (f <= keys[i][0]) return mx(keys[i - 1][1], keys[i][1], sm((f - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0])));
  return keys[keys.length - 1][1];
};
export const trackV = (keys: [number, V][], f: number): V => [0, 1, 2].map((k) => trackN(keys.map(([t, v]) => [t, v[k]] as [number, number]), f)) as V;
/** Dipper key: frame, grip (hand) point, handle direction grip -> bowl, tilt (rad), water 0..1. */
export type DKey = [number, V, V, number, number];
export const dipperTrack = (keys: DKey[], L: number) => ({
  grip: trackV(keys.map(([t, g]) => [t, g]), L), h: v3norm(trackV(keys.map(([t, , h]) => [t, h]), L)), tilt: trackN(keys.map(([t, , , a]) => [t, a]), L), water: trackN(keys.map(([t, , , , w]) => [t, w]), L),
});
/** Dipper grip that puts the bowl centre `bowl` on a handle direction `h`. */
export const gripFor = (bowl: V, h: V): V => v3add(bowl, v3norm(h), -0.27);
/** Named dipper states of Mike's LEFT hand (screen right of him). */
export const D_REST_H: V = [0.9, 0.0, 0.4];
export const D_REST: V = [-0.45, 0.85, -0.55];
export const D_MOUTH_H: V = [-0.9, -0.25, -0.35];
export const D_MOUTH: V = gripFor([MOUTH_MIKE[0], 1.245, MOUTH_MIKE[2] + 0.09], D_MOUTH_H);
