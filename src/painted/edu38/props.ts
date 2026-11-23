import type {MeasuredPainter} from './measure';
import type {FigAnchors} from '../kit/cast';
import {pitchV} from '../kit/head';
import {ell, hardFill, inkLine, INK, washAt} from '../kit/draw';
import {hash} from '../kit/hash';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {hull, paintBox, wFill, wInk, wp} from '../kit/world';

// EDU-EP38-SHORT look-defining props (Film, W3.1, 2026-11-22; EDU-EP38-BRIEF-R2 VD38-07, VD38-09, VD38-10): the tied tail bundle (`new:
// tail-bundle`, one design everywhere: about ten tails tied with twine at the root end, a small blank paper tag), the copper coin (plain disc,
// no inscription), the white pith helmet (`new: pith-helmet`) and the nón lá (`new: non-la`) drawn over a kit head from its anchors, and the
// waxed tips of `new: moustache-waxed` on the kit moustache. World props take metres; head props take the figure anchors.

export const BUNDLE = {tail: '#d2a28e', tailLit: '#f7e0c6', tailShade: '#a8796a', twine: '#7a5a34', twineLit: '#a8834f', tag: '#efe6cf', tagShade: '#d2c6a6'} as const;
export const COIN = {face: '#c4773a', lit: '#eaa766', rim: '#8a4f24'} as const;

const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const norm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

/** A tapered stroke along picture points, width `w0` px at the start to `w1` at the end (a tail, a twine). */
export const taper = (pts: Pt[], w0: number, w1: number): Pt[] => {
  const L: Pt[] = [], R: Pt[] = [];
  pts.forEach((q, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, w = (w0 + (w1 - w0) * (i / (pts.length - 1))) / 2;
    L.push([q[0] - (dy / l) * w, q[1] + (dx / l) * w]);
    R.push([q[0] + (dy / l) * w, q[1] - (dx / l) * w]);
  });
  return [...L, ...R.reverse()];
};

export type BundleOpts = {
  /** Twine knot (root end of the tails), world metres. */
  knot: V3;
  /** World direction knot -> tips (the bundle's long axis) and a second direction the tails fan across. */
  along: V3; across: V3;
  /** Bundle length m (default 0.26) and tail count (default 10). */
  len?: number; n?: number;
  /** Light: 'sun' paints the lit cream-gold of LF-COIN; 'shade' cooler; default 'day'. */
  light?: 'sun' | 'day' | 'shade';
  /** Draw the blank paper tag (default true). */
  tag?: boolean;
  seed: number;
  /** Outline weight multiplier (close inserts take more). */
  ink?: number;
};
/** The tied tail bundle. Returns the picture bounding box of what it painted. */
export const paintBundle = (p: Painter, c: YCam, o: BundleOpts): {x0: number; y0: number; x1: number; y1: number} | null => {
  const len = o.len ?? 0.26, n = o.n ?? 10, A = norm(o.along), X = norm(o.across), k = o.ink ?? 1;
  const u = camUnit(c, o.knot);
  const lit = o.light === 'sun' ? BUNDLE.tailLit : o.light === 'shade' ? mixColor(BUNDLE.tail, '#6f8a98', 0.25) : BUNDLE.tail;
  const body = o.light === 'sun' ? mixColor(BUNDLE.tailLit, BUNDLE.tail, 0.35) : lit;
  const shade = o.light === 'sun' ? mixColor(BUNDLE.tail, BUNDLE.tailShade, 0.4) : BUNDLE.tailShade;
  const box = {x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9};
  const grow = (q: Pt[]) => q.forEach(([x, y]) => { box.x0 = Math.min(box.x0, x); box.y0 = Math.min(box.y0, y); box.x1 = Math.max(box.x1, x); box.y1 = Math.max(box.y1, y); });
  // tails: back ones first (a step darker), fanning out from the tied root, tips curling; plump cartoon tails (base 15 mm, tip 4 mm)
  const order = Array.from({length: n}, (_, i) => i).sort((a, b) => (a % 2) - (b % 2) || a - b);
  order.forEach((i, j) => {
    const s = (i / (n - 1) - 0.5) * 2; // -1..1 across the fan
    const L = len * (0.84 + 0.16 * hash(o.seed + i * 7));
    const curl = (hash(o.seed + i * 13) - 0.5) * 1.2 + s * 0.6;
    const pts: Pt[] = [];
    for (let m = 0; m <= 16; m++) {
      const v = m / 16, fan = s * 0.012 + s * 0.055 * v * v, bend = curl * 0.05 * Math.pow(v, 3);
      const w = add(add(o.knot, A, L * v * (1 - 0.12 * Math.pow(v, 4) * Math.abs(curl))), X, fan + bend);
      const q = camPoint(c, add(w, [0, 0.006 * Math.sin(v * 3 + i) * v, 0]));
      if (q) pts.push(q);
    }
    if (pts.length < 3) return;
    const w0 = 0.015 * u, w1 = 0.004 * u;
    const poly = taper(pts, w0, w1);
    grow(poly);
    const back = j < n / 2;
    hardFill(p, o.seed + 40 + i * 3, back ? shade : body, poly);
    // lit stripe along the upper half of every front tail
    if (!back) hardFill(p, o.seed + 41 + i * 3, lit, taper(pts.slice(1, 14).map(([x, y]): Pt => [x, y - w0 * 0.18]), w0 * 0.38, w1 * 0.3));
    inkLine(p, o.seed + 42 + i * 3, poly, {color: mixColor(shade, INK, 0.35), weight: Math.max(0.6, 0.0007 * u) * k, still: true, curve: 0.15});
    // faint ring marks on the tail (scaly texture), only when large
    if (u > 900 && !back) for (let r = 3; r < 15; r += 2) {
      const a = pts[r], b = pts[r + 1];
      if (!a || !b) continue;
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, w = (w0 + (w1 - w0) * r / 16) * 0.42;
      inkLine(p, o.seed + 200 + i * 16 + r, [[a[0] - dy / l * w, a[1] + dx / l * w], [a[0] + dy / l * w, a[1] - dx / l * w]], {color: mixColor(body, shade, 0.45), weight: 0.8, closed: false, still: true, curve: 0});
    }
  });
  // twine: three tight turns round the root end, then the knot
  [0.01, 0.022, 0.034].forEach((v, i) => {
    const half = 0.012 + 0.055 * Math.pow(v / len, 2) + 0.006;
    const a = camPoint(c, add(add(o.knot, A, v), X, -half)), b = camPoint(c, add(add(o.knot, A, v + 0.004), X, half));
    if (!a || !b) return;
    const q = taper([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.002 * u], b], 0.0065 * u, 0.0065 * u);
    grow(q);
    hardFill(p, o.seed + 90 + i, i % 2 ? BUNDLE.twine : BUNDLE.twineLit, q);
    inkLine(p, o.seed + 93 + i, q, {color: mixColor(BUNDLE.twine, INK, 0.5), weight: Math.max(0.6, 0.0007 * u) * k, still: true, curve: 0.2});
  });
  const knotQ = camPoint(c, o.knot);
  if (knotQ) {
    const kn = ell(knotQ[0], knotQ[1], 0.013 * u, 0.011 * u, 12);
    hardFill(p, o.seed + 96, BUNDLE.twine, kn);
    inkLine(p, o.seed + 101, kn, {color: mixColor(BUNDLE.twine, INK, 0.5), weight: Math.max(0.7, 0.0008 * u) * k, still: true});
    grow(kn);
  }
  // the blank paper tag on a short string from the knot (no writing: VD38-06, VD38-19)
  if (o.tag !== false) {
    const a = add(add(o.knot, A, -0.03), X, 0.03), q0 = camPoint(c, o.knot), q1 = camPoint(c, a);
    const tagC = add(a, [0, -0.012, 0]);
    const corners: V3[] = [add(add(tagC, X, -0.016), A, -0.022), add(add(tagC, X, 0.016), A, -0.022), add(add(tagC, X, 0.016), A, 0.012), add(add(tagC, X, -0.016), A, 0.012)];
    const tq = wp(c, corners);
    if (q0 && q1) inkLine(p, o.seed + 97, [q0, q1], {color: BUNDLE.twine, weight: Math.max(0.8, 0.002 * u) * k, closed: false, still: true, curve: 0.2});
    if (tq.length >= 3) {
      hardFill(p, o.seed + 98, BUNDLE.tag, tq);
      hardFill(p, o.seed + 99, BUNDLE.tagShade, tq.map(([x, y], i): Pt => (i < 2 ? [x, y] : [x + (tq[0][0] - x) * 0.0, y + (tq[0][1] - y) * 0.55])));
      inkLine(p, o.seed + 100, tq, {color: mixColor(BUNDLE.tagShade, INK, 0.5), weight: Math.max(0.6, 0.0009 * u) * k, still: true, curve: 0});
      grow(tq);
    }
  }
  if (box.x1 <= box.x0) return null;
  (p as MeasuredPainter).observe?.({kind: 'bundle', seed: o.seed, anchors: box});
  return box;
};

/** A plain copper coin lying flat (or standing, `upright`), radius 0.013 m. */
export const paintCoin = (p: Painter, c: YCam, seed: number, at: V3, o: {upright?: boolean; tilt?: number; r?: number} = {}) => {
  const r = o.r ?? 0.013, n = 18;
  const tilt = o.tilt ?? (o.upright ? Math.PI / 2 : 0);
  const ring = Array.from({length: n}, (_, i): V3 => {
    const a = (i / n) * 6.283, side = r * Math.sin(a);
    return [at[0] + r * Math.cos(a), at[1] + side * Math.sin(tilt), at[2] + side * Math.cos(tilt)];
  });
  const q = wp(c, ring);
  if (q.length < 3) return;
  const edge = q.map(([x, y]): Pt => [x, y + camUnit(c, at) * 0.002]);
  hardFill(p, seed, COIN.rim, hull([...q, ...edge]));
  hardFill(p, seed + 1, COIN.face, q);
  const g = camPoint(c, at), u = camUnit(c, at);
  if (g) hardFill(p, seed + 2, COIN.lit, ell(g[0] - r * u * 0.25, g[1] - r * u * 0.15, r * u * 0.35, r * u * 0.18, 10, -0.4));
  inkLine(p, seed + 3, q, {color: mixColor(COIN.rim, INK, 0.4), weight: Math.max(0.6, u * 0.0008), still: true});
};

/** Head frame of a painted figure: picture point of a head-unit point (head.ts frame: x across, y down; profile face toward +x). */
type HeadFrameAnchors = Pick<FigAnchors, 'head' | 'headTop' | 'chin'>;
export const headFrame = (a: HeadFrameAnchors, view: 'front' | 'back' | 'left' | 'right') => {
  const K = (a.chin - a.headTop) / 2.39, sx = view === 'left' ? -1 : 1;
  return {K, P: (v: readonly number[]): Pt => [a.head[0] + v[0] * K * sx, a.head[1] + v[1] * K], side: view === 'left' || view === 'right'};
};

export const HELMET = {main: '#f4f0e4', shade: '#d6cfbd', band: '#ddd2b6', under: '#7f8f6a', ink: '#5a5446'} as const;
/** The white pith helmet (`new: pith-helmet`): a high dome, a band, a brim that dips front and back (profile) or a wide ellipse (front/back). */
export const paintPithHelmet = (p: Painter, a: HeadFrameAnchors, view: 'front' | 'back' | 'left' | 'right', seed: number) => {
  const {K, P, side} = headFrame(a, view), w = Math.max(0.8, K * 0.03);
  if (!side) {
    const brim = ell(0, -0.62, 1.62, 0.26, 26).map(P);
    const under = ell(0, -0.56, 1.5, 0.2, 22).map(P);
    const dome: Pt[] = [...Array.from({length: 15}, (_, i): Pt => { const t = Math.PI + (i / 14) * Math.PI; return [1.08 * Math.cos(t), -0.7 + 0.92 * Math.sin(t)]; }), [1.08, -0.66], [-1.08, -0.66]].map(P);
    const band: Pt[] = [[-1.1, -0.66], [1.1, -0.66], [1.06, -0.86], [-1.06, -0.86]].map(P);
    hardFill(p, seed, HELMET.under, under);
    hardFill(p, seed + 1, view === 'back' ? HELMET.shade : HELMET.main, brim);
    hardFill(p, seed + 2, HELMET.main, dome);
    hardFill(p, seed + 3, HELMET.shade, [[0.35, -1.55], [1.0, -1.1], [1.08, -0.7], [0.55, -0.72]].map(P));
    hardFill(p, seed + 4, HELMET.band, band);
    inkLine(p, seed + 5, brim, {color: HELMET.ink, weight: w, still: true, curve: 0.2});
    inkLine(p, seed + 6, dome, {color: HELMET.ink, weight: w, still: true, curve: 0.2});
    hardFill(p, seed + 7, HELMET.shade, ell(0, -1.63, 0.14, 0.07, 10).map(P));
    return;
  }
  // profile: face toward +x; the brim longer at the back, dipping at both ends
  const brim: Pt[] = [[1.78, -0.38], [1.2, -0.62], [0, -0.7], [-1.2, -0.62], [-1.95, -0.28], [-1.9, -0.2], [-1.15, -0.5], [0, -0.58], [1.2, -0.5], [1.72, -0.3]].map(P);
  const dome: Pt[] = [...Array.from({length: 15}, (_, i): Pt => { const t = Math.PI + (i / 14) * Math.PI; return [0.05 + 1.12 * Math.cos(t), -0.68 + 0.95 * Math.sin(t)]; }), [1.17, -0.62], [-1.07, -0.62]].map(P);
  hardFill(p, seed, HELMET.main, dome);
  hardFill(p, seed + 3, HELMET.shade, [[-0.4, -1.58], [-1.0, -1.15], [-1.07, -0.7], [-0.5, -0.7]].map(P));
  hardFill(p, seed + 4, HELMET.band, [[-1.08, -0.62], [1.17, -0.62], [1.12, -0.84], [-1.04, -0.84]].map(P));
  hardFill(p, seed + 1, HELMET.main, brim);
  hardFill(p, seed + 2, HELMET.shade, [[1.72, -0.3], [1.2, -0.5], [0, -0.58], [-1.15, -0.5], [-1.9, -0.2], [-1.9, -0.26], [-1.15, -0.55], [0, -0.63], [1.2, -0.55]].map(P));
  inkLine(p, seed + 5, brim, {color: HELMET.ink, weight: w, still: true, curve: 0.2});
  inkLine(p, seed + 6, dome, {color: HELMET.ink, weight: w, still: true, curve: 0.2});
  hardFill(p, seed + 7, HELMET.shade, ell(0.05, -1.62, 0.14, 0.07, 10).map(P));
};

/** Reuse the pith silhouette with its profile brim resting at the desk surface. */
export const paintRestingPithHelmet = (p: Painter, c: YCam, seed: number, at: V3) => {
  const brim = camPoint(c, [at[0], at[1] - 0.04, at[2]]);
  if (!brim) return;
  const unit = 0.091 * camUnit(c, at);
  const head: Pt = [brim[0], brim[1] + 0.22 * unit];
  paintPithHelmet(p, {head, headTop: head[1] - 1.5 * unit, chin: head[1] + 0.89 * unit}, 'left', seed);
};

export const NONLA = {main: '#dcc68e', shade: '#b9a46c', rib: '#a08b56', strap: '#efe6cf'} as const;
/** The conical palm-leaf hat (`new: non-la`) over a kit head; a chin strap in front view. */
export const paintNonLa = (p: Painter, a: FigAnchors, view: 'front' | 'back' | 'left' | 'right', seed: number) => {
  const {K, P} = headFrame(a, view), w = Math.max(0.8, K * 0.03);
  const apex: Pt = [0, -2.25];
  const base = ell(0, -0.55, 2.05, 0.3, 28);
  const cone = hull([apex, ...base.filter(([, y]) => y >= -0.6)]).map(P);
  hardFill(p, seed, NONLA.main, cone);
  hardFill(p, seed + 1, NONLA.shade, [apex, [0.5, -0.55], [2.05, -0.55], [1.9, -0.42]].map(P));
  for (let i = 1; i <= 4; i++) {
    const y = -2.25 + (i / 5) * 1.7, x = 2.05 * (i / 5) * 1.0;
    inkLine(p, seed + 2 + i, [[-x, y + 0.05], [0, y + 0.12], [x, y + 0.05]].map(P), {color: NONLA.rib, weight: w * 0.8, closed: false, still: true, curve: 0.3});
  }
  inkLine(p, seed + 8, cone, {color: mixColor(NONLA.shade, INK, 0.5), weight: w, still: true, curve: 0.05});
  if (view === 'front') inkLine(p, seed + 9, [[-0.9, -0.5], [-0.75, 0.6], [0, 1.3], [0.75, 0.6], [0.9, -0.5]].map(P), {color: NONLA.strap, weight: w * 0.9, closed: false, still: true, curve: 0.4});
};

/** A dark cloth head wrap (`new: head-wrap-1902`, catchers and townspeople): a cap of cloth over the crown, a rolled band at the brow, a knot at
 *  the back in profile. Drawn over the kit hair. */
export const paintHeadWrap = (p: Painter, a: FigAnchors, view: 'front' | 'back' | 'left' | 'right', color: string, seed: number) => {
  const {K, P, side} = headFrame(a, view), w = Math.max(0.8, K * 0.03), dark = mixColor(color, '#000000', 0.25), lit = mixColor(color, '#ffffff', 0.15);
  const cap: Pt[] = [...Array.from({length: 15}, (_, i): Pt => { const t = Math.PI + (i / 14) * Math.PI; return [(side ? 0.0 : 0) + 1.06 * Math.cos(t), -0.5 + 0.72 * Math.sin(t)]; }), [1.06, -0.46], [-1.06, -0.46]];
  hardFill(p, seed, color, cap.map(P));
  const band: Pt[] = side ? [[-1.08, -0.42], [1.0, -0.5], [1.0, -0.72], [-1.06, -0.66]] : [[-1.1, -0.42], [1.1, -0.42], [1.08, -0.7], [-1.08, -0.7]];
  hardFill(p, seed + 1, lit, band.map(P));
  inkLine(p, seed + 2, [[-0.9, -0.95], [0, -1.08], [0.9, -0.95]].map(P), {color: dark, weight: w, closed: false, still: true, curve: 0.4});
  if (side) hardFill(p, seed + 3, dark, ell(-1.15, -0.5, 0.22, 0.16, 12).map(P));
  inkLine(p, seed + 4, cap.map(P), {color: mixColor(color, INK, 0.5), weight: w, still: true, curve: 0.2});
};

/** Head pose of the kit face a head prop must follow: `cock` the `FigPose.headCock` in degrees (the kit rotates the head about the neck top;
 *  the anchors' `head` is the rotated centre), `pitch` the front-view face shift in radians (`pitchCue`, kit `pitchV`; profile heads have none). */
export type FaceFrameOpts = {cock?: number; pitch?: number};
/**
 * `headFrame` that lands on the kit's own face marks (W5.2 fix round 3, Boss, 23 Nov 2026): the head-unit point goes through the same
 * front-view `pitchV` shift and the same head-cock rotation as the kit face, so a mark painted after the head (the waxed moustache) stays
 * on the kit nose and upper lip. Before, a 15 deg cock (B05-SH02 recoil) left the bar 0.24 head units low, on the open mouth.
 */
export const faceFrame = (a: HeadFrameAnchors, view: 'front' | 'back' | 'left' | 'right', {cock = 0, pitch = 0}: FaceFrameOpts = {}) => {
  const r = (cock * Math.PI) / 180, cs = Math.cos(r), sn = Math.sin(r);
  // headTop and chin are the y of rotated points: their distance is 2.39 K cos(cock).
  const K = (a.chin - a.headTop) / (2.39 * Math.max(0.5, cs)), sx = view === 'left' ? -1 : 1, side = view === 'left' || view === 'right';
  const P = (v: readonly number[]): Pt => {
    const dx = v[0] * K * sx, dy = (side || !pitch ? v[1] : pitchV(pitch, v[0], v[1])) * K;
    return [a.head[0] + dx * cs - dy * sn, a.head[1] + dx * sn + dy * cs];
  };
  return {K, P, side};
};

/** `new: moustache-waxed`, the one inspector moustache model (R3.1, user decision default: waxed curls in every pose). Painted over the kit
 *  face after the expression, so an open mouth (happy, surprised) never thickens or shrinks it: a full bar that tapers to two upturned curls
 *  (profile: one bar and one curl toward the face side). */
export const paintWaxedTips = (p: Painter, a: FigAnchors, view: 'front' | 'back' | 'left' | 'right', color: string, seed: number, head: FaceFrameOpts = {}) => {
  if (view === 'back') return;
  const {K, P, side} = faceFrame(a, view, head), w = Math.max(1.2, K * 0.085);
  const ink = mixColor(color, INK, 0.45);
  const bar: Pt[] = side
    ? [[0.74, 0.47], [0.88, 0.44], [0.98, 0.46], [1.0, 0.5], [0.94, 0.55], [0.82, 0.56], [0.74, 0.54]]
    : [[-0.4, 0.5], [-0.24, 0.43], [-0.08, 0.44], [0, 0.47], [0.08, 0.44], [0.24, 0.43], [0.4, 0.5], [0.3, 0.56], [0.12, 0.55], [0, 0.57], [-0.12, 0.55], [-0.3, 0.56]];
  hardFill(p, seed + 5, color, bar.map(P));
  inkLine(p, seed + 6, bar.map(P), {color: ink, weight: Math.max(0.6, K * 0.03), still: true, curve: 0.3});
  const tips: Pt[][] = side ? [[[0.98, 0.5], [1.1, 0.47], [1.16, 0.39], [1.11, 0.33]]] : [[[0.36, 0.52], [0.52, 0.5], [0.62, 0.41], [0.57, 0.33]], [[-0.36, 0.52], [-0.52, 0.5], [-0.62, 0.41], [-0.57, 0.33]]];
  tips.forEach((t, i) => inkLine(p, seed + i, t.map(P), {color, weight: w, closed: false, still: true, curve: 0.4}));
};

/** A soft contact shadow ellipse on the ground under a world point (radius r m). */
export const groundShadow = (p: Painter, c: YCam, seed: number, at: V3, r: number, op: number, col = '#3b3226', squash = 0.45) => {
  const q = wp(c, Array.from({length: 18}, (_, i): V3 => [at[0] + r * Math.cos((i / 18) * 6.283), at[1] + 0.002, at[2] + r * squash * Math.sin((i / 18) * 6.283)]));
  if (q.length >= 3) washAt(p, seed, col, op, q, 0.4, 0.2);
};

/** Tray of tied bundles with a single rope grip. The position is the basket floor. */
export const paintBasket = (p: Painter, c: YCam, seed: number, at: V3, contents: 'bundles' | 'bran' = 'bundles') => {
  const [x, y, z] = at;
  const b = {x0: x - 0.16, x1: x + 0.16, y0: y, y1: y + 0.23, z0: z - 0.14, z1: z + 0.14};
  paintBox(p, c, seed, b, '#ab8050', {top: -0.24, front: 0.04}, {ink: true});
  for (let i = 1; i < 5; i++) {
    const yy = y + i * 0.043;
    wInk(p, c, seed + 8 + i, [[b.x0, yy, b.z1 + 0.001], [b.x1, yy, b.z1 + 0.001]], {color: '#74532f', weight: 1.2, closed: false});
  }
  if (contents === 'bran') {
    wFill(p, c, seed + 17, '#d6b778', [[b.x0, b.y1, b.z0], [b.x1, b.y1, b.z0], [b.x1, b.y1, b.z1], [b.x0, b.y1, b.z1]]);
  }
  for (let i = 0; contents === 'bundles' && i < 4; i++) paintBundle(p, c, {knot: [x - 0.12 + i * 0.078, y + 0.24, z], along: [0.12, 0.55, -0.5], across: [1, 0, 0], len: 0.18, n: 6, seed: seed + 20 + i * 120, tag: i === 1});
  wInk(p, c, seed + 510, [[x - 0.14, y + 0.21, z], [x - 0.08, y + 0.37, z], [x, y + 0.4, z],
    [x + 0.08, y + 0.37, z], [x + 0.14, y + 0.21, z]], {color: '#6e5033', weight: 2.7, closed: false});
};

export const paintCarryPole = (p: Painter, c: YCam, seed: number, at: V3, lamp = false) => {
  const [x, y, z] = at;
  const end: V3 = [x + 0.62, y, z];
  wInk(p, c, seed, [[x - 0.62, y, z], [x + 0.05, y + 0.015, z], end], {color: '#ad8548', weight: 5, closed: false});
  for (const dir of [-1, 1]) {
    const dx = x + 0.62 * dir;
    wInk(p, c, seed + 3 + dir, [[dx, y, z], [dx, y - 0.18, z]], {color: '#745437', weight: 2, closed: false});
    if (!lamp) {
      paintBasket(p, c, seed + 900 + dir * 350, [dx, y - 0.58, z]);
    } else if (dir < 0) {
      paintBox(p, c, seed + 30, {x0: dx - 0.11, x1: dx + 0.11, y0: y - 0.4, y1: y - 0.18, z0: z - 0.08, z1: z + 0.08}, '#625c51', {top: 0.12}, {ink: true});
      for (let i = 0; i < 5; i++) wInk(p, c, seed + 40 + i, [[dx - 0.09 + i * 0.045, y - 0.4, z + 0.081], [dx - 0.09 + i * 0.045, y - 0.18, z + 0.081]], {color: '#b1aa94', weight: 1, closed: false});
    } else {
      paintBox(p, c, seed + 60, {x0: dx - 0.055, x1: dx + 0.055, y0: y - 0.37, y1: y - 0.18, z0: z - 0.05, z1: z + 0.05}, '#7b7251', {front: 0.14}, {ink: true});
    }
  }
};

export const paintCloth = (p: Painter, c: YCam, seed: number, at: V3, rise = 0) => {
  const [x, y, z] = at;
  wFill(p, c, seed, '#5f647d', [[x, y + rise, z], [x + 0.12, y + 0.025, z - 0.07], [x + 0.24, y + 0.01, z - 0.04], [x + 0.21, y + 0.01, z + 0.085], [x + 0.085, y + 0.009, z + 0.06]]);
  wInk(p, c, seed + 1, [[x, y + rise, z], [x + 0.12, y + 0.026, z - 0.02], [x + 0.21, y + 0.011, z + 0.045]], {color: '#85869b', weight: 1.5, closed: false});
};

export const paintPen = (p: Painter, c: YCam, seed: number, tip: V3) => {
  const tail: V3 = [tip[0] + 0.14, tip[1] + 0.105, tip[2] + 0.02];
  wInk(p, c, seed, [tip, tail], {color: '#513b30', weight: 4, closed: false});
  wInk(p, c, seed + 1, [tip, [tip[0] + 0.025, tip[1] + 0.019, tip[2]]], {color: '#b5a27d', weight: 2, closed: false});
};

export const paintSeal = (p: Painter, c: YCam, seed: number, at: V3, scale = 1) => {
  const [x, y, z] = at;
  paintBox(p, c, seed, {x0: x - 0.039, x1: x + 0.039, y0: y, y1: y + 0.026 / scale, z0: z - 0.039, z1: z + 0.039}, '#904139', {top: 0.15}, {ink: true});
  paintBox(p, c, seed + 8, {x0: x - 0.025, x1: x + 0.025, y0: y + 0.026 / scale, y1: y + 0.096 / scale, z0: z - 0.02, z1: z + 0.02}, '#744329', {front: 0.12}, {ink: true});
};
