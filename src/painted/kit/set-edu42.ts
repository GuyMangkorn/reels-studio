// Kit copy of src/painted/edu42/looks.ts (EDU-EP42-SHORT intake, KIT-P01, W8.4, 24 Nov 2026); the episode keeps its own file unchanged and nothing here imports an episode.
import type {Brush} from '../BrushCanvas';
import type {CastDef, FigAnchors} from './cast';
import {ell, hardFill, inkLine, washAt} from './draw';
import {paintFigureAt, type FigureAtOpts} from './figure-at';
import {paintFogBank} from './fog';
import {makePainter, mixColor, type Painter, type Pt} from './painter';
import {PEOPLE} from './people';
import {paintSkyBands, paintSkyDisc} from './sky';
import type {V3} from './space';
import {dress} from './wardrobe';
import {camPoint, camUnit, type YCam} from './ycam';
import {hull, wFill, wWash} from './world';
import type {ExpressionId} from './expressions';
import type {FaceState} from './head';
import {paintBreathHold, paintPuckerProfile, paintTuftsHair} from './faces-edu42';
import {rec} from './measure-edu42';


// EDU-EP42-SHORT W3.1 look frames (Film, 2026-11-23; EDU-EP42-BRIEF-R1 "Look check and look frames"). One finished-grade still per look
// family, painted from the storyboard's camera line (BOARD-R1) at one moment: LF-LIPS (B01-SH01 frame 0), LF-TENT (B01-SH03, the two-shot,
// FOOT-HIGH camera, doubles as the CK-LYING calibration view), LF-CAMP (B02-SH02 start), LF-MOUTH (B04-SH02). World frame of the brief's set plans:
// metres, origin the tent floor centre, +x toward the foot end, +y up, +z toward Ohm's side; yaw 0 looks toward -z (the door, the sun).
//
// LOOK REFERENCE ONLY where the kit has no asset (Boss builds after R2, brief A03/A04/A07): the pucker is the kit `o` mouth, the lying cards
// are kit P37 / P36 with `lie` -1 (head toward screen right) under a painted sleeping bag. React-free so measure-looks.ts can run it headless.

export type LookDef = {shot: string; t: number; paper: string; caption?: string; insertLabel?: string; sheet?: boolean; labels?: {x: number; y: number; text: string}[]; paint: (p: Painter) => void};
const DEG = Math.PI / 180;
const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const ycam = (x: number, y: number, z: number, yaw: number, f: number, hy: number, pitch = 0, cx = 0): YCam => ({x, y, z, yaw: yaw * DEG, pitch: pitch * DEG, f, hy, cx});

// ------------------------------------------------------------------------------------------------------------------- palette (brief)
export const C = {
  glow: '#f2b65a', fold: '#c9822e', sunLit: '#ffcf7a', seam: '#9a5a1e', sheet: '#7f7a78', pad: '#4f5a63',
  ohmBag: '#b8483c', ohmBagShade: '#8a3029', fahBag: '#3f8f8c', fahBagShade: '#2c6764', pillow: '#efe2c4',
  wisp: '#9bd36a', wispEdge: '#c8ec9a', cup: '#4f7fb8', ink: '#3a2414',
  mist: '#b8c7cf', hill1: '#8fa3b5', hill2: '#7189a0', hill3: '#5d7590', grass: '#6f8b4e', grassDark: '#4f6a38', grassLit: '#93a85e',
  mouth: '#c76a76', mouthDark: '#6e2633', tongue: '#d98a8c', tongueCoat: '#ecc9c0', tooth: '#f3ece0',
};

// ------------------------------------------------------------------------------------------------------------------- cast (brief cast table)
const P = PEOPLE;
/** OHM `man-spiky + hoodie (hood down, camp sleepwear)`, `new: bedhead tufts` (look: the kit spiky cut as is). */
export const OHM: CastDef = dress(P['man-spiky'], 'hoodie');
/** FAH `woman-tied + new: teal-fleece`. */
/** Batch 2: the zip-up fleece reads by a darker stand-up collar with a pale zip line and a chest pocket (`v` collar, depth 0.05; kit `pockets`). */
export const FAH: CastDef = {...P['woman-tied'], outfit: {...P['woman-tied'].outfit, shirt: '#7fc4bb', sleeve: '#7fc4bb', longSleeves: true, jacket: undefined, gear: {...P['woman-tied'].outfit.gear, collar: {kind: 'v', color: '#5a9f96', trim: '#e8efe9', depth: 0.05}, pockets: true}}};

const NOOP = new Proxy({}, {get: () => () => undefined}) as Brush;
// ------------------------------------------------------------------------------------------------------------------- SET-TENT (A01)
const TX = 1.1, TZ = 0.75, TH = 1.15, NE = 4;
const sp = (v: number, e: number) => Math.sign(v) * Math.abs(v) ** e;
/** A point on the dome: `a` the angle round the footprint (0 = +x), `s` 0 at the ground to 1 at the peak. Superellipse footprint (n = 4). */
export const domePt = (a: number, s: number): V3 => {
  const ring = Math.cos((s * Math.PI) / 2);
  return [TX * sp(Math.cos(a), 2 / NE) * ring, TH * Math.sin((s * Math.PI) / 2), TZ * sp(Math.sin(a), 2 / NE) * ring];
};
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit3 = (a: V3): V3 => { const n = Math.hypot(...a) || 1; return [a[0] / n, a[1] / n, a[2] / n]; };
const camPos = (c: YCam): V3 => [c.x, c.y, c.z];
/** Outward normal of the dome at a point (the ellipsoid-like gradient). */
const domeN = (v: V3): V3 => unit3([v[0] / (TX * TX), v[1] / (TH * TH), v[2] / (TZ * TZ)]);
const TO_SUN = unit3([0.15, 0.07, -1]);
const grow = (q: Pt[], k: number): Pt[] => { const cx = q.reduce((s, v) => s + v[0], 0) / q.length, cy = q.reduce((s, v) => s + v[1], 0) / q.length; return q.map(([x, y]) => [x + (x - cx) * k, y + (y - cy) * k]); };

/** Dome panels seen from `c`: `inside` paints the inner faces (camera outside the near wall = the near-wall cheat, VD42-03), else the outer. */
const paintDome = (p: Painter, c: YCam, seed: number, inside: boolean, colour: (n: V3, v: V3) => string) => {
  const NA = 40, NS = 9, cam = camPos(c), panels: {d: number; q: Pt[]; col: string}[] = [];
  for (let i = 0; i < NA; i++) for (let j = 0; j < NS; j++) {
    const a0 = (i / NA) * 2 * Math.PI, a1 = ((i + 1) / NA) * 2 * Math.PI, s0 = j / NS, s1 = (j + 1) / NS;
    const v: V3[] = [domePt(a0, s0), domePt(a1, s0), domePt(a1, s1), domePt(a0, s1)];
    const mid: V3 = domePt((a0 + a1) / 2, (s0 + s1) / 2), n = domeN(mid), facing = dot(n, sub(mid, cam));
    if (inside ? facing <= 0 : facing >= 0) continue;
    const q = v.map((w) => camPoint(c, w));
    if (q.some((w) => !w)) continue;
    panels.push({d: Math.hypot(...sub(mid, cam)), q: grow(q as Pt[], 0.04), col: colour(n, mid)});
  }
  panels.sort((A, B) => B.d - A.d).forEach((P0, k) => hardFill(p, seed + k, P0.col, P0.q));
};
/** The two crossing poles (corner to corner over the peak) as darker seams, only where their side of the dome is seen. */
const paintPoles = (p: Painter, c: YCam, seed: number, inside: boolean, color: string, weight: number) => {
  const cam = camPos(c);
  [Math.PI / 4, (3 * Math.PI) / 4].forEach((a0, k) => {
    const pts: V3[] = [];
    for (let i = 0; i <= 16; i++) pts.push(domePt(a0, i / 16));
    for (let i = 16; i >= 0; i--) pts.push(domePt(a0 + Math.PI, i / 16));
    let run: Pt[] = [], r = 0;
    const flush = () => { if (run.length > 1) inkLine(p, seed + k * 20 + r++, run, {closed: false, weight, color, still: true}); run = []; };
    pts.forEach((v) => { const f = dot(domeN(v), sub(v, cam)), ok = inside ? f > 0 : f < 0, q = camPoint(c, v); if (ok && q) run.push(q); else flush(); });
    flush();
  });
};
const footprint = (y: number, k = 1, n = 48): V3[] => Array.from({length: n}, (_, i) => { const v = domePt((i / n) * 2 * Math.PI, 0); return [v[0] * k, y, v[2] * k]; });

/** Sleeping bag as a mound: a half-ellipsoid along x, `w` wide at the head end tapering to 0.8 w, `h` high; two tones (the -z side lit) and
 *  quilting seams. Returns the picture hull. */
export const paintBag = (p: Painter, c: YCam, seed: number, x0: number, x1: number, zc: number, w: number, h: number, col: string, shade: string, hump = 0, zipTh?: number) => {
  const all: Pt[] = [], lit: Pt[] = [];
  const at = (x: number, th: number): V3 => {
    const u = (x - x0) / (x1 - x0), taper = 1 - 0.2 * u, prof = Math.sin(Math.min(1, Math.min(u * 6 + 0.35, (1 - u) * 5)) * (Math.PI / 2));
    const hh = h * prof * (1 + hump * Math.exp(-(((u - 0.45) / 0.2) ** 2)));
    return [x, hh * Math.sin(th) + 0.02, zc + (w / 2) * taper * Math.cos(th)];
  };
  for (let i = 0; i <= 14; i++) for (let j = 0; j <= 10; j++) {
    const x = x0 + ((x1 - x0) * i) / 14, th = (Math.PI * j) / 10, q = camPoint(c, at(x, th));
    if (!q) continue;
    all.push(q);
    if (j >= 4) lit.push(q);
  }
  if (all.length < 3) return [];
  const H0 = hull(all);
  hardFill(p, seed, shade, H0);
  hardFill(p, seed + 1, col, hull(lit));
  for (let i = 1; i < 6; i++) {
    const x = x0 + ((x1 - x0) * i) / 6, line: Pt[] = [];
    for (let j = 1; j < 10; j++) { const q = camPoint(c, at(x, (Math.PI * j) / 10)); if (q) line.push(q); }
    if (line.length > 1) inkLine(p, seed + 10 + i, line, {closed: false, weight: zipTh === undefined ? 0.5 : 1.1, color: mixColor(shade, '#000000', 0.25), curve: 0.4, still: true});
  }
  // v9: a lengthwise baffle seam and the side zip with its pull near the head end (LF-TENT bag detail)
  if (zipTh !== undefined) {
    const run = (th: number): Pt[] => Array.from({length: 13}, (_, i) => camPoint(c, at(x0 + 0.04 + ((x1 - x0 - 0.04) * i) / 12, th))).filter(Boolean) as Pt[];
    const ridge = run(Math.PI / 2), zip = run(zipTh);
    if (ridge.length > 1) inkLine(p, seed + 20, ridge, {closed: false, weight: 1.0, color: mixColor(shade, '#000000', 0.2), curve: 0.4, still: true});
    if (zip.length > 1) {
      inkLine(p, seed + 21, zip, {closed: false, weight: 2.4, color: '#2a2a2e', curve: 0.4, still: true});
      inkLine(p, seed + 22, zip, {closed: false, weight: 0.9, color: '#d9d4c8', curve: 0.4, still: true});
      const zp = zip[1], u = camUnit(c, at(x0 + 0.1, zipTh));
      hardFill(p, seed + 23, '#d9d4c8', [[zp[0] - 0.012 * u, zp[1]], [zp[0] + 0.012 * u, zp[1]], [zp[0] + 0.01 * u, zp[1] + 0.05 * u], [zp[0] - 0.01 * u, zp[1] + 0.05 * u]]);
    }
  }
  inkLine(p, seed + 30, H0, {weight: 0.7, color: mixColor(shade, '#000000', 0.35), curve: 0.2, still: true});
  return H0;
};
const paintPillow = (p: Painter, c: YCam, seed: number, x: number, z: number) => {
  const pts: Pt[] = [];
  for (let i = 0; i < 24; i++) { const a = (i / 24) * 2 * Math.PI; for (const y of [0.02, 0.1]) { const q = camPoint(c, [x + 0.13 * Math.cos(a), y + (y > 0.05 ? 0.015 * Math.cos(2 * a) : 0), z + 0.19 * Math.sin(a)]); if (q) pts.push(q); } }
  if (pts.length < 3) return;
  const H0 = hull(pts);
  hardFill(p, seed, mixColor(C.pillow, C.fold, 0.18), H0);
  inkLine(p, seed + 1, H0, {weight: 0.6, color: '#8a6a44', curve: 0.25, still: true});
};
/** Blue enamel cup with a wet toothbrush and a small toothpaste tube (CL02, VD42-06): not lit as a clue, one small highlight. */
const paintCup = (p: Painter, c: YCam, seed: number, at: V3) => {
  const b = camPoint(c, at), t = camPoint(c, [at[0], at[1] + 0.09, at[2]]), u = camUnit(c, at);
  if (!b || !t) return;
  const r = 0.043 * u;
  washAt(p, seed, '#3a2a1a', 60, ell(b[0], b[1], r * 1.5, r * 0.45, 14), 0.2, 0.2);
  hardFill(p, seed + 1, C.cup, [[b[0] - r, b[1]], [b[0] + r, b[1]], [t[0] + r * 1.05, t[1]], [t[0] - r * 1.05, t[1]]]);
  hardFill(p, seed + 2, mixColor(C.cup, '#1c2e4a', 0.35), ell(t[0], t[1], r * 1.05, r * 0.35, 14));
  hardFill(p, seed + 3, '#f2f0ea', ell(t[0], t[1], r * 1.05, r * 0.35, 14).filter((_, i) => i < 8));
  hardFill(p, seed + 4, '#e8eef5', [[b[0] - r * 0.7, b[1] - 0.02 * u], [b[0] - r * 0.5, b[1] - 0.02 * u], [t[0] - r * 0.55, t[1] + 0.01 * u], [t[0] - r * 0.75, t[1] + 0.01 * u]]);
  // toothbrush leaning out of the cup, bristles up with a water bead; the tube lying beside the cup
  const top: Pt = [t[0] + 0.05 * u, t[1] - 0.1 * u];
  inkLine(p, seed + 5, [[t[0] - 0.01 * u, t[1] + 0.02 * u], top], {closed: false, weight: 2.2, color: '#e9d36a', still: true});
  hardFill(p, seed + 6, '#f7f7f2', ell(top[0] + 0.005 * u, top[1] - 0.01 * u, 0.008 * u, 0.018 * u, 10));
  hardFill(p, seed + 7, '#dff3ff', ell(top[0] + 0.012 * u, top[1] - 0.026 * u, 0.004 * u, 0.004 * u, 8));
  const tb = camPoint(c, [at[0] + 0.03, 0.012, at[2] + 0.08]);
  if (tb) hardFill(p, seed + 8, '#eae6dc', [[tb[0] - 0.05 * u, tb[1] - 0.008 * u], [tb[0] + 0.05 * u, tb[1] - 0.012 * u], [tb[0] + 0.055 * u, tb[1] + 0.006 * u], [tb[0] - 0.05 * u, tb[1] + 0.01 * u]]);
};
/** Steel thermos and enamel mug by Ohm's pillow (VD42-11 props, seen early). */
export const paintThermos = (p: Painter, c: YCam, seed: number, at: V3) => {
  const b = camPoint(c, at), t = camPoint(c, [at[0], 0.3, at[2]]), u = camUnit(c, at);
  if (!b || !t) return;
  const r = 0.04 * u;
  washAt(p, seed, '#3a2a1a', 55, ell(b[0], b[1], r * 1.6, r * 0.45, 14), 0.2, 0.2);
  hardFill(p, seed + 1, '#8e959a', [[b[0] - r, b[1]], [b[0] + r, b[1]], [t[0] + r, t[1]], [t[0] - r, t[1]]]);
  hardFill(p, seed + 2, '#c7ccd0', [[b[0] - r * 0.55, b[1]], [b[0] - r * 0.2, b[1]], [t[0] - r * 0.2, t[1]], [t[0] - r * 0.55, t[1]]]);
  hardFill(p, seed + 3, '#3b3f44', [[t[0] - r * 0.8, t[1]], [t[0] + r * 0.8, t[1]], [t[0] + r * 0.7, t[1] - 0.05 * u], [t[0] - r * 0.7, t[1] - 0.05 * u]]);
};

/** SET-TENT interior seen from a camera outside the near wall (VD42-03): walls glowing gold, brightest on the -z (sun) side, poles, vent,
 *  headlamp loop, groundsheet. Bedding and cast are painted by the look. */
export const paintTentInside = (p: Painter, c: YCam) => {
  paintDome(p, c, 42000, true, (n, v) => {
    const k = Math.max(0, dot(n, TO_SUN)), hi = v[1] / TH;
    return mixColor(mixColor(C.fold, C.glow, 0.25 + 0.75 * k), '#ffe3a6', 0.18 * hi);
  });
  paintPoles(p, c, 42600, true, C.seam, 3.2);
  // mesh vent at the peak and the hanging loop with the headlamp (off)
  const vent = footprint(TH * 0.985, 0.17, 20).map((v) => camPoint(c, v)).filter(Boolean) as Pt[];
  if (vent.length > 2) { hardFill(p, 42650, '#d79a48', vent); inkLine(p, 42651, vent, {weight: 0.6, color: C.seam, still: true}); }
  const hook = camPoint(c, [0, TH - 0.02, 0]), lamp = camPoint(c, [0, TH - 0.16, 0]);
  if (hook && lamp) { const u = camUnit(c, [0, 1, 0]); inkLine(p, 42660, [hook, lamp], {closed: false, weight: 0.6, color: '#5a3a1e', still: true}); hardFill(p, 42661, '#3d4a52', ell(lamp[0], lamp[1] + 0.02 * u, 0.035 * u, 0.025 * u, 12)); }
  // groundsheet, warm-tinted, with a darker rim where it meets the wall
  wFill(p, c, 42699, mixColor(C.sheet, C.fold, 0.45), [[-1.6, 0, -1.4], [1.6, 0, -1.4], [1.6, 0, 0.9], [-1.6, 0, 0.9]]);
  wFill(p, c, 42700, mixColor(C.sheet, C.fold, 0.3), footprint(0.001));
  wWash(p, c, 42701, mixColor(C.sheet, C.glow, 0.45), 90, footprint(0.002, 0.8), 0.3, 0.3);
};

/** SET-TENT seen from outside (SET-CAMP): back-lit by the low sun from -z, the near (+z) side in shade but glowing through the fabric,
 *  a gold rim on the silhouette, poles as seams, guy lines and pegs. */
export const paintTentOutside = (p: Painter, c: YCam) => {
  const sil: Pt[] = [];
  paintDome(p, c, 43000, false, (n, v) => {
    const k = Math.max(0, dot(n, TO_SUN)), hi = v[1] / TH;
    return mixColor(mixColor('#94581f', '#e0a04a', Math.max(0, Math.min(1, 0.25 + 0.45 * hi - 0.35 * n[0]))), C.sunLit, 0.6 * k);
  });
  for (let i = 0; i < 64; i++) for (let j = 0; j <= 9; j++) { const q = camPoint(c, domePt((i / 64) * 2 * Math.PI, j / 9)); if (q) sil.push(q); }
  const H0 = hull(sil);
  paintPoles(p, c, 43600, false, '#7a4818', 1.4);
  inkLine(p, 43650, H0.filter(([, y]) => y < Math.max(...H0.map((v) => v[1])) - 6), {closed: false, weight: 2.0, color: '#ffd98a', curve: 0.2, still: true});
  // guy lines to pegs (rear and sides)
  [[1.1, 0.75, 1.8, 1.4], [-1.1, 0.75, -1.8, 1.4]].forEach(([x, z, px, pz], k) => {
    const a = camPoint(c, [x * 0.7, 0.75, z * 0.7]), b = camPoint(c, [px, 0, pz]);
    if (a && b) inkLine(p, 43660 + k, [a, b], {closed: false, weight: 0.5, color: '#e9dcc0', still: true});
  });
};

/** The wisp (VD42-04): a translucent green ribbon of breath from `a` toward `b` (picture px), `w0` px wide at the lips widening to `w1`,
 *  curling up through the middle and ending in a small curl. Story shots only. */
export const paintWisp = (p: Painter, seed: number, a: Pt, b: Pt, w0: number, w1: number, lift: number, t: number, k = 1) => {
  const N = 26, mid: Pt[] = [];
  for (let i = 0; i <= N; i++) {
    const s = i / N, wob = Math.sin(s * 5 + t * 1.3) * 0.12 * lift * Math.sin(s * Math.PI);
    const bx = (1 - s) ** 3 * a[0] + 3 * (1 - s) ** 2 * s * (a[0] + (b[0] - a[0]) * 0.25) + 3 * (1 - s) * s * s * (a[0] + (b[0] - a[0]) * 0.7) + s ** 3 * b[0];
    const by = (1 - s) ** 3 * a[1] + 3 * (1 - s) ** 2 * s * (a[1] - lift) + 3 * (1 - s) * s * s * (b[1] - lift * 0.9) + s ** 3 * b[1];
    mid.push([bx, by + wob]);
  }
  const side = (k: number, wk: number) => mid.map((q, i) => {
    const r = mid[Math.min(N, i + 1)], l = mid[Math.max(0, i - 1)], dx = r[0] - l[0], dy = r[1] - l[1], n = Math.hypot(dx, dy) || 1, s = i / N;
    const w = (w0 + (w1 - w0) * Math.sin(s * Math.PI * 0.6)) * wk * (s > 0.92 ? (1 - s) / 0.08 : 1);
    return [q[0] - (dy / n) * w * k, q[1] + (dx / n) * w * k] as Pt;
  });
  const outer = [...side(1, 0.5), ...side(-1, 0.5).reverse()], inner = [...side(1, 0.22), ...side(-1, 0.22).reverse()];
  washAt(p, seed, C.wispEdge, Math.min(230, 105 * k), outer, 0.35, 0.2);
  washAt(p, seed + 1, C.wisp, Math.min(240, 140 * k), inner, 0.3, 0.2);
  // the curl at the tip and two small puffs along the way
  const tip = mid[N], cr = w1 * 0.45;
  const curl: Pt[] = Array.from({length: 20}, (_, i) => { const an = (i / 19) * Math.PI * 1.6 + t; const rr = cr * (1 - i / 26); return [tip[0] + rr * Math.cos(an), tip[1] - cr * 0.4 + rr * Math.sin(an)]; });
  inkLine(p, seed + 2, curl, {closed: false, weight: 1.6, color: C.wisp, curve: 0.5});
  [0.35, 0.62].forEach((s, k) => { const q = mid[Math.round(s * N)]; washAt(p, seed + 3 + k, C.wispEdge, 55, ell(q[0], q[1] - w1 * 0.3, w1 * 0.35, w1 * 0.25, 12), 0.4, 0.2); });
};

/** Fix batch 3 (B01-SH03, user R3 "polish the bad-breath smoke"): the wisp as a rolling vapour cloud on the same arched path as `paintWisp`
 *  (same arguments). Overlapping round puffs with ragged edges travel from the lips to the tip and swell as they go (smaller and denser at
 *  the mouth, larger and thinner at the tip); each puff has a pale lit top and a darker olive underside, the colour a muted sickly
 *  yellow-green instead of the flat neon tube; two short stink squiggles rise off the cloud. Pure in `t`. */
export const paintSmoke = (p: Painter, seed: number, a: Pt, b: Pt, w0: number, w1: number, lift: number, t: number, k = 1) => {
  const at = (s: number): Pt => {
    const wob = Math.sin(s * 5 + t * 1.3) * 0.12 * lift * Math.sin(s * Math.PI);
    const bx = (1 - s) ** 3 * a[0] + 3 * (1 - s) ** 2 * s * (a[0] + (b[0] - a[0]) * 0.25) + 3 * (1 - s) * s * s * (a[0] + (b[0] - a[0]) * 0.7) + s ** 3 * b[0];
    const by = (1 - s) ** 3 * a[1] + 3 * (1 - s) ** 2 * s * (a[1] - lift) + 3 * (1 - s) * s * s * (b[1] - lift * 0.9) + s ** 3 * b[1];
    return [bx, by + wob];
  };
  const body = '#a9c25e', shade = '#7c9540', light = '#e4efb4', kk = Math.min(1.2, k);
  const blob = (cx: number, cy: number, r: number, i: number, sq = 0.85): Pt[] =>
    Array.from({length: 28}, (_, j) => { const an = (j / 28) * Math.PI * 2, rr = r * (1 + 0.09 * Math.sin(5 * an + i * 1.7 + t * 2.1) + 0.05 * Math.sin(9 * an - i)); return [cx + rr * Math.cos(an), cy + rr * sq * Math.sin(an)] as Pt; });
  // puffs drift along the path (one puff spacing every 0.6 s), fading in at the lips and out past the tip
  const M = 9, ph = (t / 0.6) % 1;
  for (let i = M; i >= 0; i--) {
    const s = (i + ph) / M; if (s > 1.08) continue;
    const q = at(Math.min(1, s)), fade = Math.min(1, 0.35 + s / 0.08) * (s > 0.9 ? Math.max(0, (1.08 - s) / 0.18) : 1);
    const r = (w0 + (w1 - w0) * Math.min(1, s)) * (0.55 + 0.1 * Math.sin(t * 1.7 + i * 2.3)), up = r * 0.18 * s;
    if (fade <= 0.02 || r < 2) continue;
    const al = kk * fade * (1.15 - 0.45 * s);
    washAt(p, seed + 10 + i * 4, mixColor(body, '#ffffff', 0.25), 70 * al, blob(q[0], q[1] - up, r * 1.18, i), 0.5, 0.2);
    washAt(p, seed + 11 + i * 4, body, 120 * al, blob(q[0], q[1] - up, r, i + 3), 0.35, 0.2);
    washAt(p, seed + 12 + i * 4, shade, 80 * al, blob(q[0] + r * 0.12, q[1] - up + r * 0.38, r * 0.62, i + 5, 0.55), 0.35, 0.2);
    washAt(p, seed + 13 + i * 4, light, 70 * al, blob(q[0] - r * 0.18, q[1] - up - r * 0.3, r * 0.55, i + 7, 0.65), 0.3, 0.2);
  }
  // two stink squiggles rising off the cloud, wobbling, lifting slowly
  [0.45, 0.8].forEach((s0, j) => {
    const q = at(s0), r = (w0 + (w1 - w0) * s0) * 0.55, h = r * 1.4, rise = ((t * 0.5 + j * 0.5) % 1) * r * 0.5;
    const pts = Array.from({length: 8}, (_, i) => [q[0] + Math.sin(i * 1.4 + t * 4 + j) * r * 0.22, q[1] - r * 1.1 - rise - (i / 7) * h] as Pt);
    inkLine(p, seed + 60 + j, pts, {closed: false, weight: 1.8, color: mixColor(shade, body, 0.3), curve: 0.6});
  });
};

// ------------------------------------------------------------------------------------------------------------------- LF-TENT
/** LF-TENT, B01-SH03 (L02). **Camera deviation from BOARD-R1** (ACROSS, yaw 180): FOOT-HIGH, from above the foot end looking along -x at the
 *  two heads on their pillows (yaw -90, pitch -30, pos (0.45, 0.95, -0.02), f 1250), the near foot-end wall cheated away (VD42-03). Reasons: (1) the kit cast is four heads
 *  (head 0.425 m, not the brief's 0.22 m), so from ACROSS the two heads stack and overlap in a 9:16 frame and the room sits in the top half;
 *  (2) lying cards rotated in the picture plane cannot recede with their bags. From the foot end, Fah on her back is a frontal face and Ohm
 *  on his side facing her is a profile facing screen right, both upright cards; the bags fill the lower frame. Fah right, Ohm left. */
export const LF_TENT_CAM: YCam = {...ycam(0.45, 0.95, -0.02, -90, 1250, 700, -30), near: 0.12};
const OHM_HEAD: V3 = [-0.84, 0.24, 0.14], FAH_HEAD: V3 = [-0.86, 0.2, -0.3];
/** Paint an upright kit card so its head centre lands on `head` (world): the card's ground point sits below the floor and the body is
 *  covered by the sleeping bag painted after it. One dry run per step with a no-op brush; the error is mapped along the lens's right and up. */
/** `lensUp` (ABOVE family, batch 2): the card hangs from the head along the lens's up vector, so its ground point (which sets the flat
 *  card's scale, `camUnit(at)`) is at the head's depth, and the picture error is corrected along that vector (constant depth). With world
 *  up under a pitch -60 lens the ground point sits about 1.1 m deeper and the head drew at about 100-300 px. At head depth the kit head is
 *  0.425 m chin-to-top (949 px at d 0.52), so the card is scaled by LENS_UP_SCALE to the FOOT-HIGH apparent head (0.28 m, the size the
 *  approved LF-TENT shows and the scene sheets project). */
export const LENS_UP_SCALE = 0.28 / 0.425;
const headAt = (p: Painter, c: YCam, def: CastDef, head: V3, o: Omit<FigureAtOpts, 'at'>, id?: string, key?: string, lensUp = false): FigAnchors | null => {
  const want = camPoint(c, head), u = camUnit(c, head);
  if (!want) return null;
  const R: V3 = [Math.cos(c.yaw), 0, Math.sin(c.yaw)];
  const sp = Math.sin(c.pitch ?? 0), cp = Math.cos(c.pitch ?? 0), U: V3 = lensUp ? [-sp * Math.sin(c.yaw), cp, sp * Math.cos(c.yaw)] : [0, 1, 0];
  const L = def.height * 0.85;
  let at: V3 = [head[0] - U[0] * L, head[1] - U[1] * L, head[2] - U[2] * L];
  if (lensUp) o = {...o, scale: LENS_UP_SCALE};
  for (let k = 0; k < (lensUp ? 8 : 4); k++) {
    const a = paintFigureAt(makePainter(NOOP, {t: 0, frame: 0}), c, def, {...o, at, shadow: false});
    if (!a) return null;
    const dx = (want[0] - a.head[0]) / u, dy = (want[1] - a.head[1]) / u;
    at = [at[0] + R[0] * dx - U[0] * dy, at[1] - U[1] * dy, at[2] + R[2] * dx - U[2] * dy];
  }
  const a = paintFigureAt(p, c, def, {...o, at, shadow: false});
  if (a && id && key) rec(id, {[`${key} head x`]: Math.round(a.head[0]), [`${key} head y`]: Math.round(a.head[1]), [`${key} head top y`]: Math.round(a.headTop), [`${key} chin y`]: Math.round(a.chin), [`${key} head px`]: Math.round(a.chin - a.headTop)});
  return a;
};
/** The FOOT-HIGH / FOOT-HIGH-close two-shot (A01 tent, A04 heads on pillows under the bags, A07 faces, A08 wisp, A10 cup and thermos) at
 *  any camera: LF-TENT is one state of it; B01-SH03, B03-SH01 and the other lying two-shots drive the camera and the face states per frame. */
export type TwoShotState = {
  t: number; id?: string;
  ohm: {face: ExpressionId; faceState?: Partial<FaceState>; /** `new: pucker` 0..1 */ pucker?: number; /** head shift along z (toward Fah is -) */ dz?: number};
  fah: {face: ExpressionId; faceState?: Partial<FaceState>; /** `new: cheeks-puffed-breath-hold` 0..1 */ hold?: number; tear?: number; /** extra card fields (B02-SH01 three-quarter turn) */ fig?: FigureAtOpts['fig']};
  /** k opacity (0 = none), grow width scale, reach 0..1 along the path, face: aimed at Fah's face instead of her ear */
  /** ABOVE family: cards hang along the lens's up vector (see headAt) */ lensUp?: boolean;
  wisp?: {k: number; grow?: number; reach?: number; face?: boolean; /** arch height scale (1 = the LF-TENT arch) */ lift?: number; /** 'cloud': `paintSmoke` (fix batch 3) */ style?: 'cloud';
    /** 'pucker' (DV9 FOOT-HIGH-MACRO, B01-SH01): the path runs from the profile pout to Fah's near (screen-left) ear, sized in head px; `reach`
     *  places the tip centre along it. The default metre offsets (tuned on LF-TENT) miss both points at the close camera. */
    from?: 'pucker'};
};
/** Pucker lips relative to the profile card's head centre x and chin y, in head px (measured on the LF-TENT card, batch 2). */
export const PUCKER_AT: [number, number] = [0.35, -0.24];
export const paintTwoShot = (p: Painter, c: YCam, o: TwoShotState) => {
  const {t, id} = o;
  let lips: Pt | undefined, ear: Pt | undefined;
    paintTentInside(p, c);
    // v9 (viewer check round 1, optional M notes): fabric sag folds hanging between the poles and a camping lantern (off) hanging on its
    // cord above the heads. The door (-z wall) stays off frame in FOOT-HIGH (more than 30 deg outside the 23 deg half-angle); DOOR shots carry it.
    [0.25, 0.75, 1.25, 1.75].forEach((a0, k) => {
      const run = Array.from({length: 7}, (_, i) => camPoint(c, domePt(a0 * Math.PI + 0.05 * Math.sin(i), 0.35 + 0.08 * i))).filter(Boolean) as Pt[];
      if (run.length > 1) washAt(p, 44020 + k, C.fold, 70, [...run.map(([x, y]) => [x - 10, y] as Pt), ...run.reverse().map(([x, y]) => [x + 10, y] as Pt)], 0.4, 0.4);
    });
    const lh = camPoint(c, [-0.45, 0.78, -0.06]), lu = camUnit(c, [-0.45, 0.78, -0.06]);
    if (lh) {
      inkLine(p, 44030, [[lh[0], -40], [lh[0], lh[1] - 0.075 * lu]], {closed: false, weight: 1.0, color: '#4a2a12', still: true});
      inkLine(p, 44031, ell(lh[0], lh[1] - 0.06 * lu, 0.02 * lu, 0.018 * lu, 10).filter(([, y]) => y < lh[1] - 0.06 * lu), {closed: false, weight: 1.4, color: '#3d4a52', still: true});
      hardFill(p, 44032, '#3d4a52', [[lh[0] - 0.035 * lu, lh[1] - 0.06 * lu], [lh[0] + 0.035 * lu, lh[1] - 0.06 * lu], [lh[0] + 0.03 * lu, lh[1] - 0.035 * lu], [lh[0] - 0.03 * lu, lh[1] - 0.035 * lu]]);
      hardFill(p, 44033, '#f1ead6', [[lh[0] - 0.03 * lu, lh[1] - 0.035 * lu], [lh[0] + 0.03 * lu, lh[1] - 0.035 * lu], [lh[0] + 0.03 * lu, lh[1] + 0.04 * lu], [lh[0] - 0.03 * lu, lh[1] + 0.04 * lu]]);
      inkLine(p, 44034, [[lh[0] - 0.012 * lu, lh[1] - 0.03 * lu], [lh[0] - 0.012 * lu, lh[1] + 0.035 * lu]], {closed: false, weight: 0.8, color: '#c9bfa8', still: true});
      hardFill(p, 44035, '#3d4a52', [[lh[0] - 0.036 * lu, lh[1] + 0.04 * lu], [lh[0] + 0.036 * lu, lh[1] + 0.04 * lu], [lh[0] + 0.036 * lu, lh[1] + 0.06 * lu], [lh[0] - 0.036 * lu, lh[1] + 0.06 * lu]]);
      if (id) rec(id, {'lantern x': Math.round(lh[0]), 'lantern y': Math.round(lh[1]), 'lantern px': Math.round(0.12 * lu)});
    }
    wFill(p, c, 44000, C.pad, [[-0.98, 0.012, 0.0], [1.0, 0.012, 0.02], [1.0, 0.012, 0.64], [-0.98, 0.012, 0.64]]);
    wFill(p, c, 44001, mixColor(C.pad, '#2e3438', 0.15), [[-0.98, 0.012, -0.62], [1.0, 0.012, -0.6], [1.0, 0.012, -0.02], [-0.98, 0.012, -0.02]]);
    // head-end props first (farthest), then pillows and heads, then the bags toward the lens
    paintCup(p, c, 44400, [-0.98, 0, -0.6]);
    const cupTop = camPoint(c, [-0.98, 0.09, -0.6]);
    if (cupTop) if (id) rec(id, {'cup top x': Math.round(cupTop[0]), 'cup top y': Math.round(cupTop[1])});
    const ph = camPoint(c, [-0.98, 0.006, 0.36]), pu = camUnit(c, [-0.98, 0, 0.36]);
    if (ph) hardFill(p, 44160, '#24272b', [[ph[0] - 0.035 * pu, ph[1] - 0.012 * pu], [ph[0] + 0.035 * pu, ph[1] - 0.012 * pu], [ph[0] + 0.04 * pu, ph[1] + 0.014 * pu], [ph[0] - 0.03 * pu, ph[1] + 0.014 * pu]]);
    paintThermos(p, c, 44150, [-0.55, 0, 0.64]);
    // mesh pockets on the head-end wall (glasses, a tissue pack), at the wall's value (UT12a)
    [[0.32, 0.24], [-0.32, 0.22]].forEach(([z, y], k) => {
      const q = [[-1.0, y, z - 0.14], [-1.0, y, z + 0.14], [-0.98, y + 0.16, z + 0.14], [-0.98, y + 0.16, z - 0.14]].map((v) => camPoint(c, v as V3));
      if (q.every(Boolean)) { washAt(p, 44170 + k, '#9c6224', 120, q as Pt[], 0.2, 0.3); inkLine(p, 44172 + k, q as Pt[], {weight: 0.6, color: '#7a4818', still: true}); }
    });
    const gl = camPoint(c, [-0.99, 0.36, 0.3]), gu = camUnit(c, [-0.99, 0.36, 0.3]);
    if (gl) [-1, 1].forEach((sg, k) => inkLine(p, 44175 + k, ell(gl[0] + sg * 0.03 * gu, gl[1], 0.025 * gu, 0.018 * gu, 10), {weight: 0.8, color: '#3a2a1a', still: true}));
    const ts = camPoint(c, [-0.99, 0.33, -0.32]), tu = camUnit(c, [-0.99, 0.33, -0.32]);
    if (ts) hardFill(p, 44177, '#d8e4ea', [[ts[0] - 0.06 * tu, ts[1] - 0.02 * tu], [ts[0] + 0.06 * tu, ts[1] - 0.02 * tu], [ts[0] + 0.06 * tu, ts[1] + 0.05 * tu], [ts[0] - 0.06 * tu, ts[1] + 0.05 * tu]]);
    // the mummy-bag hoods round the pillows (behind the heads), then the pillows
    paintBag(p, c, 44250, -1.0, -0.62, 0.17, 0.62, 0.22, C.ohmBagShade, mixColor(C.ohmBagShade, '#000000', 0.2));
    paintBag(p, c, 44550, -1.0, -0.62, -0.31, 0.6, 0.2, C.fahBagShade, mixColor(C.fahBagShade, '#000000', 0.2));
    paintPillow(p, c, 44200, -0.9, 0.16);
    paintPillow(p, c, 44500, -0.9, -0.3);
    const fahHold = o.fah.hold ?? 0, ohmPk = o.ohm.pucker ?? 0;
    const fa = headAt(p, c, FAH, FAH_HEAD, {view: 'front', pose: 'P01', ...(o.fah.fig ? {fig: o.fah.fig} : {}), face: o.fah.face, faceState: {...o.fah.faceState, ...(fahHold > 0 ? {mouth: 'flat'} : {})}, t, seed: 4202, pitchCue: false}, id, 'fah', o.lensUp);
    if (fa) paintBreathHold(p, 4280, FAH.head.skin, fa.head, fa.chin, fa.chin - fa.headTop, fahHold, o.fah.tear ?? 0);
    const ohmHead: V3 = [OHM_HEAD[0], OHM_HEAD[1], OHM_HEAD[2] + (o.ohm.dz ?? 0)];
    const oa = headAt(p, c, OHM, ohmHead, {view: 'right', pose: 'P01', face: o.ohm.face, faceState: {...o.ohm.faceState, ...(ohmPk > 0 ? {mouth: 'flat'} : {})}, t, seed: 4201, pitchCue: false}, id, 'ohm', o.lensUp);
    if (oa) { const px = oa.chin - oa.headTop; paintTuftsHair(p, 4270, OHM.head.hair, oa.head, oa.headTop, px); paintPuckerProfile(p, 4275, OHM.head.skin, [oa.head[0] + PUCKER_AT[0] * px, oa.chin + PUCKER_AT[1] * px], px, 1, ohmPk); }
    paintBag(p, c, 44600, -0.7, 0.98, -0.3, 0.62, 0.24, C.fahBag, C.fahBagShade, 0, 0.75);
    paintBag(p, c, 44300, -0.68, 0.98, 0.3, 0.64, 0.34, C.ohmBag, C.ohmBagShade, 0.25, Math.PI - 0.75);
    if (oa) { const u = camUnit(c, ohmHead); lips = [oa.head[0] + 0.2 * u, oa.head[1] + 0.1 * u]; if (id) rec(id, {'ohm lips x': Math.round(lips[0]), 'ohm lips y': Math.round(lips[1])}); }
    if (fa) { const u = camUnit(c, FAH_HEAD); ear = [fa.head[0] - 0.19 * u, fa.head[1] + 0.03 * u]; }
    const w = o.wisp ?? {k: 1.2};
    if (w.from === 'pucker' && oa && fa && w.k > 0) {
      const H = oa.chin - oa.headTop, fpx = fa.chin - fa.headTop, g = w.grow ?? 1;
      // a: just past the pout's tip (the lips stay visible); e: her near ear. The tip is capped so the cloud front (largest puff) stops at
      // her ear and stays left of her near eye's outer corner (about 0.26 head px left of her head centre, measured on the v10 frames).
      const a: Pt = [oa.head[0] + (PUCKER_AT[0] + 0.12) * H, oa.chin + PUCKER_AT[1] * H], e: Pt = [fa.head[0] - 0.38 * fpx, fa.head[1] + 0.08 * fpx];
      const w1 = 0.4 * H * g, cap = Math.min(e[0] + 0.05 * fpx, fa.head[0] - 0.3 * fpx) - 0.77 * w1, r = w.reach ?? 1;
      const tip: Pt = [Math.min(cap, mix(a[0], e[0], r)), mix(a[1], e[1], r)];
      paintSmoke(p, 44900, a, tip, 0.1 * H * g, w1, 0.25 * H * (w.lift ?? 1), t, w.k);
      // the largest puff is 0.65 x 1.18 of w1 round the tip (paintSmoke): the cloud front, for the "clear of her eyes" check
      if (id) rec(id, {'wisp from x': Math.round(a[0]), 'wisp from y': Math.round(a[1]), 'fah near ear x': Math.round(e[0]), 'fah near ear y': Math.round(e[1]), 'wisp tip x': Math.round(tip[0]), 'wisp tip y': Math.round(tip[1]), 'wisp front x (max)': Math.round(tip[0] + 0.77 * w1)});
    } else if (lips && ear && w.k > 0) {
      const u = camUnit(c, ohmHead), g = w.grow ?? 1, to: Pt = w.face && fa ? [fa.head[0] + 0.05 * u, fa.head[1] + 0.02 * u] : [ear[0] + 0.02 * u, ear[1] - 0.04 * u];
      const tip: Pt = [mix(lips[0], to[0], w.reach ?? 1), mix(lips[1], to[1], w.reach ?? 1)];
      (w.style === 'cloud' ? paintSmoke : paintWisp)(p, 44900, lips, tip, 0.05 * u * g, 0.13 * u * g, 0.13 * u * (w.lift ?? 1), t, w.k);
    }
    // the backpack and rolled jacket at the foot end are behind the lens; warm bloom from the sunlit -z wall (frame right, top), off the faces
    washAt(p, 44950, '#fff0c8', 45, ell(1000, 260, 380, 420, 20), 0.5, 0.2);
  };
const lfTent = (): LookDef => ({shot: 'B01-SH03', t: 0, paper: C.glow, caption: 'ฟ้า… อรุณสวัสดิ์ครับ', paint: (p) => paintTwoShot(p, LF_TENT_CAM, {
  t: 0, id: 'LF-TENT',
  ohm: {face: 'whisper', faceState: {eyes: 'half', look: [1, 0.2]}, pucker: 1},
  fah: {face: 'surprised', faceState: {mouth: 'flat', look: [0.1, -0.25]}},
  wisp: {k: 1.2},
})});

// ------------------------------------------------------------------------------------------------------------------- LF-CAMP
/** LF-CAMP, B02-SH02 start (L05): CAMP from behind the tent (Ohm's side), the sun just above the blue ridge beside the tent's shoulder.
 *  Deviation from BOARD-R1 (pos (1.20, 1.10, 5.00), hy 820). v9 (viewer check round 1): pos (0.35, 0.50, 3.30), hy 880: the whole tent in
 *  frame (about 660 px wide, x 86-745, base above the caption band), the sun the hero (r 92 px, glow) beside its right shoulder, a low
 *  foreground layer (backlit grass clumps in both lower corners, a guy line to a peg, dew) and brush-textured grass across the lower frame. */
export const LF_CAMP_CAM = ycam(0.35, 0.5, 3.3, 0, 950, 880);
const hillPoly = (c: YCam, z: number, base: number, amp: number, seed: number): Pt[] => {
  const pts: V3[] = [];
  for (let i = 0; i <= 40; i++) { const x = -900 + i * 45; const y = base + amp * (0.55 * Math.sin(x / 140 + seed) + 0.3 * Math.sin(x / 57 + seed * 2.3) + 0.15 * Math.sin(x / 23 + seed)); pts.push([x * (-z / 500), y * (-z / 500), z]); }
  const q = pts.map((v) => camPoint(c, v)).filter(Boolean) as Pt[];
  return [...q, [1500, 1300], [-500, 1300]];
};
/** `c`, `t` (batch 3): B02-SH02 drives the camera and the ambient clock (mist); defaults = the look frame. */
export const lfCamp = (c: YCam = LF_CAMP_CAM, t = 0, id = 'LF-CAMP'): LookDef => {
  return {shot: 'B02-SH02', t, paper: C.mist, caption: 'แต่กลิ่นปากแรงที่สุดของเช้า', paint: (p) => {
    const sun = camPoint(c, [180, 72, -500]) as Pt;
    rec(id, {'sun x': Math.round(sun[0]), 'sun y': Math.round(sun[1])});
    paintSkyBands(p, {from: '#9fb4c8', via: '#e9cfa6', viaAt: 0.62, to: '#ffe2a8', horizon: 890, width: 1080, bands: 9});
    washAt(p, 45008, '#ffe7b0', 120, ell(sun[0], sun[1], 330, 260, 24), 0.6, 0.2);
    washAt(p, 45009, '#fff1cc', 120, ell(sun[0], sun[1], 180, 160, 20), 0.5, 0.2);
    paintSkyDisc(p, {x: sun[0], y: sun[1], r: 92, color: '#fff6d8', glow: 1, glowColor: '#ffd27a', t, seed: 45010});
    rec(id, {'sun r px': 92});
    // three value steps of hills, far to near
    hardFill(p, 45020, mixColor(C.hill1, '#f0d2a4', 0.35), hillPoly(c, -600, 26, 9, 1.3));
    hardFill(p, 45021, C.hill2, hillPoly(c, -420, 13, 6, 2.1));
    hardFill(p, 45022, C.hill3, hillPoly(c, -260, 6, 4, 3.7));
    paintFogBank(p, {y: 884, height: 40, width: 1080, color: '#e7e2d6', t, density: 0.8, seed: 45030});
    // ground: grass in bands from the far field to the near foreground, a worn path from the door toward -z
    for (let k = 0; k < 8; k++) { const z0 = -240 * 0.55 ** k, z1 = -240 * 0.55 ** (k + 1); wFill(p, c, 45040 + k, mixColor(C.grass, C.grassDark, k / 9), [[-400, 0, z0], [400, 0, z0], [400, 0, z1], [-400, 0, z1]]); }
    wFill(p, c, 45050, C.grassDark, [[-60, 0, -0.5], [60, 0, -0.5], [60, 0, 6], [-60, 0, 6]]);
    wWash(p, c, 45051, '#8b9a5a', 80, [[-0.4, 0.001, -0.8], [0.4, 0.001, -0.8], [0.9, 0.001, -14], [0.2, 0.001, -14]], 0.3, 0.4);
    // far neighbours: two tents, the rain tree, the washroom with its open sink counter
    const farTent = (seed: number, at: V3, w: number, col: string) => {
      const a = camPoint(c, [at[0] - w / 2, 0, at[2]]), b = camPoint(c, [at[0] + w / 2, 0, at[2]]), top = camPoint(c, [at[0], w * 0.5, at[2]]);
      if (a && b && top) { hardFill(p, seed, col, [a, b, [b[0] - (b[0] - a[0]) * 0.12, (a[1] + top[1]) / 2], top, [a[0] + (b[0] - a[0]) * 0.12, (a[1] + top[1]) / 2]]); inkLine(p, seed + 1, [a, b], {closed: false, weight: 0.5, color: '#3c4a38', still: true}); }
    };
    farTent(45060, [-9, 0, -14], 2.0, '#5c7d54'); farTent(45062, [12, 0, -20], 2.2, '#5d77a0');
    const tr = camPoint(c, [-16, 0, -30]), tt = camPoint(c, [-16, 7.5, -30]), tu = camUnit(c, [-16, 0, -30]);
    if (tr && tt) {
      hardFill(p, 45070, '#4b3a2e', [[tr[0] - 0.35 * tu, tr[1]], [tr[0] + 0.35 * tu, tr[1]], [tt[0] + 0.2 * tu, tt[1] + 2.5 * tu], [tt[0] - 0.2 * tu, tt[1] + 2.5 * tu]]);
      hardFill(p, 45071, '#3f5a3a', ell(tt[0], tt[1] + 1.2 * tu, 6.5 * tu, 2.4 * tu, 22));
      washAt(p, 45072, '#6f8a4a', 120, ell(tt[0] + 1.5 * tu, tt[1] + 0.6 * tu, 4.5 * tu, 1.5 * tu, 18), 0.3, 0.3);
    }
    const wr = camPoint(c, [12.5, 0, -24]), wr2 = camPoint(c, [15.5, 2.4, -24]);
    if (wr && wr2) { hardFill(p, 45080, '#cfc6b4', [[wr[0], wr[1]], [wr2[0], wr[1]], [wr2[0], wr2[1]], [wr[0], wr2[1]]]); hardFill(p, 45081, '#8f9aa0', [[wr[0] - 4, wr2[1]], [wr2[0] + 4, wr2[1]], [wr2[0], wr2[1] - 5], [wr[0], wr2[1] - 5]]); hardFill(p, 45082, '#6b6a66', [[wr[0] + 3, wr[1] - 10], [wr2[0] - 3, wr[1] - 10], [wr2[0] - 3, wr[1] - 14], [wr[0] + 3, wr[1] - 14]]); }
    paintFogBank(p, {y: 960, height: 60, width: 1080, color: '#dfe3df', t, density: 0.9, seed: 45090});
    // the long tent shadow toward the camera (+z), then the tent
    wWash(p, c, 45100, '#3d5230', 120, [[-1.0, 0.002, 0.3], [1.0, 0.002, 0.3], [1.5, 0.002, 4.2], [-0.6, 0.002, 4.2]], 0.3, 0.3);
    paintTentOutside(p, c);
    // camp corner by the tent (UT12): a small gas stove with a kettle, a pair of sandals
    const st = camPoint(c, [1.55, 0, 1.25]), su = camUnit(c, [1.55, 0, 1.25]);
    if (st) {
      hardFill(p, 45130, '#55595c', [[st[0] - 0.1 * su, st[1]], [st[0] + 0.1 * su, st[1]], [st[0] + 0.09 * su, st[1] - 0.1 * su], [st[0] - 0.09 * su, st[1] - 0.1 * su]]);
      hardFill(p, 45131, '#b9bdbf', [[st[0] - 0.08 * su, st[1] - 0.1 * su], [st[0] + 0.08 * su, st[1] - 0.1 * su], [st[0] + 0.06 * su, st[1] - 0.22 * su], [st[0] - 0.06 * su, st[1] - 0.22 * su]]);
      inkLine(p, 45132, [[st[0] + 0.06 * su, st[1] - 0.18 * su], [st[0] + 0.13 * su, st[1] - 0.22 * su]], {closed: false, weight: 1.2, color: '#8a8e90', still: true});
      washAt(p, 45133, '#f4f1ea', 70, ell(st[0] + 0.15 * su, st[1] - 0.32 * su, 0.05 * su, 0.08 * su, 10), 0.4, 0.2);
    }
    [[0.35, 1.05], [0.52, 1.12]].forEach(([x, z], k) => { const b = camPoint(c, [x, 0, z]), u = camUnit(c, [x, 0, z]); if (b) hardFill(p, 45140 + k, '#5a3b2a', ell(b[0], b[1], 0.06 * u, 0.025 * u, 10)); });
    const tl = camPoint(c, [-1.1, 0, 0]), trr = camPoint(c, [1.1, 0, 0]);
    if (tl && trr) rec(id, {'tent w px': Math.round(trr[0] - tl[0])});
    // dew-lit grass tufts in the near foreground, darker and lower in contrast (UT12a)
    for (let k = 0; k < 6; k++) wWash(p, c, 45180 + k, k % 2 ? '#5d7a40' : '#3f5a2e', 70, [[-6, 0.001, 1.2 + k * 0.5], [6, 0.001, 1.2 + k * 0.5], [6, 0.001, 1.45 + k * 0.5], [-6, 0.001, 1.45 + k * 0.5]], 0.5, 0.5);
    // brush texture: short blade strokes over the whole field, denser and longer toward the lens (UT12)
    for (let i = 0; i < 520; i++) {
      const z = 0.9 + 2.0 * Math.sqrt(((i * 0.6180339) % 1)), x = c.x + (((i * 0.4142) % 1) - 0.5) * 2.4 * (c.z - z + 0.4), b = camPoint(c, [x, 0, z]), u = camUnit(c, [x, 0, z]);
      if (!b || b[1] < 1040) continue;
      const h = (0.03 + (i % 5) * 0.012) * u, lean = ((i % 7) - 3) * 0.006 * u, col = [C.grassDark, '#5d7a40', C.grass, '#3f5a2e', C.grassLit][i % 5];
      inkLine(p, 45800 + i, [[b[0], b[1]], [b[0] + lean, b[1] - h]], {closed: false, weight: 0.9 + (b[1] - 1040) / 400, color: col, still: true});
    }
    for (let i = 0; i < 90; i++) {
      const x = c.x - 1.3 + ((i * 0.377) % 1) * 2.6, z = 0.9 + ((i * 0.613) % 1) * 2.1, b = camPoint(c, [x, 0, z]), u = camUnit(c, [x, 0, z]);
      if (!b) continue;
      const h = (0.1 + (i % 4) * 0.05) * u, col = mixColor(C.grassDark, '#2f4224', 0.2 + 0.4 * ((z - 0.9) / 3));
      for (let k = -3; k <= 3; k++) { const bx = b[0] + k * 0.014 * u, tx = b[0] + k * 0.04 * u, ty = b[1] - h * (1 - Math.abs(k) * 0.12), w = 0.006 * u; hardFill(p, 45200 + i * 7 + k, col, [[bx - w, b[1]], [bx + w, b[1]], [tx, ty]]); }
      if (i % 3 === 0) hardFill(p, 45700 + i, '#f6f1dc', ell(b[0] + 0.02 * u, b[1] - h * 0.8, Math.min(4, 0.006 * u), Math.min(4, 0.006 * u), 8));
    }
    paintFogBank(p, {y: 1200, height: 120, width: 1080, color: '#e4e6e0', t, density: 0.35, seed: 45500});
    // guy line from the tent's near shoulder to a peg in the grass, the peg's head catching the light
    const ga = camPoint(c, [0.65, 0.72, 0.55]), gb = camPoint(c, [0.7, 0, 2.05]), gu = camUnit(c, [0.7, 0, 2.05]);
    if (ga && gb) {
      inkLine(p, 45900, [ga, gb], {closed: false, weight: 1.1, color: '#f0e4c4', still: true});
      hardFill(p, 45901, '#9aa0a4', [[gb[0] - 0.012 * gu, gb[1] + 0.02 * gu], [gb[0] + 0.012 * gu, gb[1] + 0.02 * gu], [gb[0] + 0.01 * gu, gb[1] - 0.06 * gu], [gb[0] - 0.01 * gu, gb[1] - 0.06 * gu]]);
      hardFill(p, 45902, '#e9eef0', [[gb[0] - 0.012 * gu, gb[1] - 0.06 * gu], [gb[0] + 0.03 * gu, gb[1] - 0.06 * gu], [gb[0] + 0.03 * gu, gb[1] - 0.075 * gu], [gb[0] - 0.012 * gu, gb[1] - 0.075 * gu]]);
      rec(id, {'peg x': Math.round(gb[0]), 'peg y': Math.round(gb[1])});
    }
    // foreground layer: two backlit grass clumps in the lower corners, close to the lens, darker than the field, gold rims on the tips
    const clump = (cx: number, cz: number, n: number, hh: number, seed: number) => {
      const cp = camPoint(c, [cx, 0, cz]);
      if (!cp) return;
      for (let i = 0; i < n; i++) {
        const fx = cx + ((i * 0.618) % 1 - 0.5) * 0.36, b = camPoint(c, [fx, 0, cz]), u = camUnit(c, [fx, 0, cz]);
        if (!b) continue;
        const h = hh * (0.55 + 0.45 * ((i * 0.37) % 1)) * u, lean = (b[0] - cp[0]) * 0.9 + (((i * 0.71) % 1) - 0.5) * 0.4 * h, w = 0.012 * u, bx = cp[0] + (b[0] - cp[0]) * 0.25;
        const tip: Pt = [b[0] + lean, b[1] - h], mid: Pt = [bx + (tip[0] - bx) * 0.45, b[1] - h * 0.5];
        hardFill(p, seed + i * 2, i % 3 ? '#2a3b20' : '#34492a', [[bx - w * 1.4, 1970], [bx + w * 1.4, 1970], [mid[0] + w * 0.6, mid[1]], tip, [mid[0] - w * 0.6, mid[1]]]);
        inkLine(p, seed + i * 2 + 1, [[mid[0] + lean * 0.1, mid[1]], tip], {closed: false, weight: 1.2, color: '#d9c77a', still: true});
      }
    };
    clump(c.x - 0.34, 2.55, 34, 0.3, 46000 - 40);
    clump(c.x + 0.33, 2.6, 30, 0.26, 46000 - 120);
    // dew beads on the near blades
    for (let i = 0; i < 26; i++) hardFill(p, 45960 + i, '#f8f4e2', ell(40 + ((i * 397) % 1000), 1420 + ((i * 211) % 480), 3.5, 3.5, 8));
  }};
};

// ------------------------------------------------------------------------------------------------------------------- LF-LIPS
/** LF-LIPS v10 (EDU-EP42-SCENE-R1.2, DV9 FOOT-HIGH-MACRO; Film restaging 24 Nov 2026 after the user's R3 Draft verdict on the v9 macro lip
 *  ring): B01-SH01 frame 0 is the LF-TENT two-shot moved in to about 0.45 m from the heads. Ohm in profile at frame left (`whisper`, eyes
 *  half, `new: pucker` profile at k 1), shuffled 0.14 m toward Fah (dz -0.14); Fah frontal at frame right, `asleep`; the `paintSmoke` cloud
 *  from his pout toward her near ear (reach 0.35 at L0, 0.85 at L37), never over her eyes. Same set, light, grade and cast as LF-TENT; the v9
 *  macro painting and its `rec` keys retired. The camera runs linear L0 -> L37 between the two marks (B01-SH01). */
export const LIPS_CAM_A = [-0.4, 0.5, -0.15, -90, 1150, 640, -25] as const;
export const LIPS_CAM_B = [-0.45, 0.46, -0.15, -90, 1100, 600, -22] as const;
/** B01-SH01 state at u = L / 37 (0..1): camera between the marks, cloud reach 0.35 -> 0.85; `t` the ambient clock. */
export const paintLips = (p: Painter, u: number, t: number, id?: string) => {
  const m = (i: number) => mix(LIPS_CAM_A[i], LIPS_CAM_B[i], u);
  paintTwoShot(p, {...ycam(m(0), m(1), m(2), m(3), m(4), m(5), m(6)), near: 0.12}, {
    t, id,
    ohm: {face: 'whisper', faceState: {eyes: 'half', look: [1, 0.2]}, pucker: 1, dz: -0.14},
    fah: {face: 'asleep'},
    wisp: {k: 1.2, style: 'cloud', from: 'pucker', grow: 0.8, lift: 0.6, reach: mix(0.35, 0.85, u)},
  });
};
export const lfLips = (t = 0): LookDef => ({shot: 'B01-SH01', t, paper: C.glow, caption: 'ทำไมตื่นมาปุ๊บ ปากเหม็นปั๊บ', paint: (p) => paintLips(p, 0, t, 'LF-LIPS')});

// ------------------------------------------------------------------------------------------------------------------- LF-MOUTH
/** LF-MOUTH, B04-SH02 (L09): INSERT-MOUTH simplified drawing (VD42-09). The back of the tongue as a dim pink swamp under the palate arch,
 *  a thin pale coating; the saliva maid dozing at the left edge; 9 round bacteria dancing under a tiny disco glint, puffing pale,
 *  nearly colourless puffs. No green, no gas name, no toxic sign. Label `ภาพจำลองแบบง่าย` is chrome.
 *  v9 (viewer check round 1): the camera is lower in the mouth, so the tongue runs down to y 1520 inside a U of lower teeth (the dental
 *  arch, molars small at the sides, incisors big at the bottom) with pink gum and the lit inner lower lip below: no flat dark band under
 *  the caption (UT03). The maid is a mini-character about 270 px tall: water-drop body, navy dress, white frilled apron and headband,
 *  mop and bucket, asleep against a molar. */
/** INSERT-MOUTH state per frame (W5.2, Boss, 2026-11-23; A09). Absent fields paint the LF-MOUTH v9 still exactly. `f` the ambient clock
 *  (the maid's breathing bob and the rising "z" bubble), `beat` the bacteria dance clock in keys (two keys alternate per blob, key = floor(beat)),
 *  `party` 0..1 (0 = small and dim, B04-SH01; 1 = full swing), `puffs` replaces the still's six puffs with [x, y, r, opacity 0..1] each. */
export type MouthState = {f?: number; beat?: number; party?: number; puffs?: [number, number, number, number][];
  /** false hides the maid (B04-SH04) */ maid?: boolean;
  /** `new: egg-mark-puff` (B04-SH04): index of the puff that shows a tiny cracked-egg mark, and its opacity 0..1 */ egg?: [number, number]};
export const MAID_FOCUS: Pt = [167, 927];
export const PARTY_CENTRE: Pt = [600, 830];
export const paintMouthInsert = (p: Painter, o: MouthState = {}) => {
    const f = o.f ?? 0, party = o.party ?? 1;
    hardFill(p, 47000, C.mouthDark, [[-50, -50], [1130, -50], [1130, 1970], [-50, 1970]]);
    // palate arch with ridges, the throat dark at the top centre
    const arch: Pt[] = [[-50, -50], [1130, -50], [1130, 330], ...Array.from({length: 21}, (_, i): Pt => [1080 - i * 54, 300 - 120 * Math.sin((i / 20) * Math.PI)]), [-50, 330]];
    hardFill(p, 47001, C.mouth, arch);
    washAt(p, 47002, '#e39aa2', 110, ell(540, 80, 520, 160, 24), 0.4, 0.3);
    for (let k = 0; k < 5; k++) inkLine(p, 47010 + k, Array.from({length: 9}, (_, i): Pt => [180 + i * 90, 120 + k * 32 + 18 * Math.sin(i * 1.3 + k)]), {closed: false, weight: 0.8, color: '#a8505c', curve: 0.5, still: true});
    hardFill(p, 47020, '#3a0f18', ell(540, 420, 230, 110, 24));
    washAt(p, 47021, '#5a1c28', 150, ell(540, 440, 330, 150, 24), 0.4, 0.3);
    // the lower jaw: cheek walls and the lit inner lower lip outside the dental arch, then the gum band along the arch
    const AX = 540, AY = 640, ARX = 470, ARY = 900;
    const archPts = (rx: number, ry: number, n = 40): Pt[] => Array.from({length: n + 1}, (_, i): Pt => { const th = (i / n) * Math.PI; return [AX + rx * Math.cos(th), AY + ry * Math.sin(th)]; });
    hardFill(p, 47025, '#8e3a4a', [[-50, 620], [1130, 620], [1130, 1970], [-50, 1970]]);
    washAt(p, 47026, '#7a2e3e', 120, [[-50, 600], [180, 640], [120, 1100], [-50, 1200]], 0.5, 0.3);
    washAt(p, 47027, '#7a2e3e', 120, [[1130, 600], [900, 640], [960, 1100], [1130, 1200]], 0.5, 0.3);
    washAt(p, 47028, '#d98894', 150, ell(540, 1900, 760, 260, 24), 0.5, 0.3);
    washAt(p, 47029, '#f0b4b8', 90, ell(500, 1880, 380, 70, 18), 0.4, 0.3);
    hardFill(p, 47024, '#c86e7c', [...archPts(ARX + 60, ARY + 60), ...archPts(ARX - 10, ARY - 10).reverse()]);
    // tongue: inside the arch, its back rising to the throat, a centre groove, the pale coating patches
    const tongue: Pt[] = [...archPts(ARX - 22, ARY - 30), [100, 650], [300, 590], [540, 560], [780, 590], [980, 650]];
    hardFill(p, 47030, C.tongue, tongue);
    washAt(p, 47031, '#e6a2a2', 110, ell(540, 1250, 330, 220, 20), 0.5, 0.3);
    washAt(p, 47033, '#b8636a', 100, [[100, 650], [300, 590], [540, 560], [780, 590], [980, 650], [540, 640]], 0.5, 0.3);
    inkLine(p, 47032, [[540, 600], [530, 820], [548, 1080], [536, 1320], [540, 1460]], {closed: false, weight: 1.3, color: '#a24f58', curve: 0.5, still: true});
    [[400, 700, 150, 50], [690, 720, 160, 55], [520, 820, 220, 60], [300, 880, 120, 40], [800, 860, 140, 45], [420, 1150, 150, 50], [680, 1180, 150, 50], [560, 1400, 180, 45]].forEach(([x, y, rx, ry], k) => washAt(p, 47040 + k, C.tongueCoat, 110, ell(x, y, rx, ry, 18), 0.4, 0.4));
    for (let i = 0; i < 90; i++) { const x = 130 + ((i * 197) % 820), y = 640 + ((i * 113) % 860), r = 5 + 3 * ((y - 640) / 860); if (((x - AX) / (ARX - 50)) ** 2 + ((y - AY) / (ARY - 60)) ** 2 > 1) continue; hardFill(p, 47100 + i, mixColor(C.tongue, '#f2d6cf', 0.5), ell(x, y, r * 1.4, r, 8)); }
    // lower teeth round the arch, crowns toward the lens: a closed row of 22 teeth along the arch, small molars at the sides, big incisors at
    // the front (bottom); each tooth spans its arch segment and its crown stands up from the gum by its own height
    for (let i = 0; i < 22; i++) {
      const ta = Math.PI * (0.06 + (0.88 * i) / 22) + 0.006, tb = Math.PI * (0.06 + (0.88 * (i + 1)) / 22) - 0.006, sn = Math.sin((ta + tb) / 2), th = 26 + 40 * sn, h = 22 + 46 * sn;
      const at = (tt: number, d: number, up: number): Pt => [AX + (ARX + d) * Math.cos(tt), AY + (ARY + d) * Math.sin(tt) - up];
      const tq: Pt[] = [at(ta, th * 0.5, 0), at(tb, th * 0.5, 0), at(tb, -th * 0.5, h), at((ta + tb) / 2, -th * 0.5, h * 0.88), at(ta, -th * 0.5, h)];
      hardFill(p, 47200 + i, C.tooth, tq);
      hardFill(p, 47230 + i, '#ddd2c2', [at(ta, th * 0.5, 0), at(tb, th * 0.5, 0), at(tb, 0, h * 0.4), at(ta, 0, h * 0.4)]);
      inkLine(p, 47260 + i, tq, {weight: 0.8, color: '#a8968a', curve: 0.2, still: true});
    }
    rec('LF-MOUTH', {'arch': `centre (${AX}, ${AY}), rx ${ARX}, ry ${ARY}; incisors at y ${AY + ARY}`, 'tongue bottom y': AY + ARY - 30});
    if (o.maid !== false) {
    // the saliva maid (mini-character), asleep against the left molar: water-drop body, navy dress, white frilled apron and headband with a
    // pink bow, mop in the crook of her arm, the bucket low but not empty (F002), a "z" bubble
    const mx = 190, fy = 1050 + (o.f === undefined ? 0 : Math.round(3 * Math.sin((f / 30) * 2.2)));
    const drop: Pt[] = Array.from({length: 40}, (_, i): Pt => { const tt = (i / 40) * 2 * Math.PI; return [mx + 96 * Math.sin(tt) * Math.abs(Math.sin(tt / 2)) ** 0.75, fy - 130 - 128 * Math.cos(tt)]; });
    washAt(p, 47299, '#4a1420', 110, ell(mx, fy + 4, 120, 18, 14), 0.3, 0.2);
    hardFill(p, 47300, '#bfe3f2', drop);
    hardFill(p, 47301, '#2f3a5c', drop.filter(([, y]) => y > fy - 118));
    hardFill(p, 47302, '#e7f6fb', ell(mx - 34, fy - 190, 12, 26, 10, 0.3));
    // apron: bib, skirt with a scalloped hem, a pocket, straps
    hardFill(p, 47303, '#fbfaf6', [[mx - 26, fy - 150], [mx + 26, fy - 150], [mx + 28, fy - 112], [mx - 28, fy - 112]]);
    const hem: Pt[] = [];
    for (let k = 0; k <= 6; k++) { const x = mx - 60 + k * 20; hem.push([x, fy - 18], [x + 10, fy - 8]); }
    hardFill(p, 47304, '#fbfaf6', [[mx - 46, fy - 114], [mx + 46, fy - 114], [mx + 62, fy - 18], ...hem.reverse(), [mx - 62, fy - 18]]);
    inkLine(p, 47305, [[mx - 46, fy - 114], [mx + 46, fy - 114], [mx + 62, fy - 18], ...hem, [mx - 62, fy - 18], [mx - 46, fy - 114]], {closed: false, weight: 0.9, color: '#8a94a8', curve: 0.2, still: true});
    inkLine(p, 47306, [[mx - 18, fy - 76], [mx + 18, fy - 76], [mx + 16, fy - 50], [mx - 16, fy - 50], [mx - 18, fy - 76]], {closed: false, weight: 0.8, color: '#8a94a8', still: true});
    inkLine(p, 47307, [[mx - 24, fy - 150], [mx - 36, fy - 196]], {closed: false, weight: 1.4, color: '#fbfaf6', still: true});
    inkLine(p, 47308, [[mx + 24, fy - 150], [mx + 36, fy - 196]], {closed: false, weight: 1.4, color: '#fbfaf6', still: true});
    // the face: closed sleepy eyes, blush, small open mouth
    inkLine(p, 47309, [[mx - 32, fy - 168], [mx - 22, fy - 162], [mx - 12, fy - 168]], {closed: false, weight: 1.6, color: '#2c3a48', curve: 0.5, still: true});
    inkLine(p, 47310, [[mx + 12, fy - 168], [mx + 22, fy - 162], [mx + 32, fy - 168]], {closed: false, weight: 1.6, color: '#2c3a48', curve: 0.5, still: true});
    washAt(p, 47311, '#f2a0b0', 130, ell(mx - 38, fy - 150, 11, 7, 10), 0.3, 0.2);
    washAt(p, 47312, '#f2a0b0', 130, ell(mx + 38, fy - 150, 11, 7, 10), 0.3, 0.2);
    hardFill(p, 47313, '#5a2a3a', ell(mx, fy - 146, 5, 4, 8));
    // frilled white headband across the drop with a pink bow
    for (let k = 0; k < 7; k++) { const an = Math.PI * (0.18 + (0.64 * k) / 6), x = mx - 48 * Math.cos(an), y = fy - 214 - 22 * Math.sin(an); hardFill(p, 47320 + k, '#fbfaf6', ell(x, y, 11, 11, 10)); inkLine(p, 47330 + k, ell(x, y, 11, 11, 10), {weight: 0.7, color: '#8a94a8', still: true}); }
    hardFill(p, 47340, '#e96f7a', [[mx + 40, fy - 222], [mx + 64, fy - 238], [mx + 62, fy - 206]]);
    hardFill(p, 47341, '#e96f7a', [[mx + 40, fy - 222], [mx + 18, fy - 240], [mx + 20, fy - 206]]);
    hardFill(p, 47342, '#c8505c', ell(mx + 40, fy - 222, 7, 7, 8));
    // mop leaning on her shoulder, strings on the tongue; one little arm round the handle
    inkLine(p, 47350, [[mx + 104, fy - 250], [mx + 66, fy - 10]], {closed: false, weight: 3.2, color: '#9a6a3c', still: true});
    for (let k = 0; k < 9; k++) inkLine(p, 47351 + k, [[mx + 66, fy - 14], [mx + 40 + k * 7, fy + 12 + (k % 3) * 3]], {closed: false, weight: 2.2, color: '#ece4cc', curve: 0.4, still: true});
    inkLine(p, 47362, [[mx + 52, fy - 120], [mx + 72, fy - 112], [mx + 80, fy - 104]], {closed: false, weight: 2.6, color: '#bfe3f2', curve: 0.5, still: true});
    // bucket at her left, a little water in it
    hardFill(p, 47370, '#8fa0ad', [[mx - 150, fy - 70], [mx - 82, fy - 70], [mx - 90, fy], [mx - 142, fy]]);
    hardFill(p, 47371, '#9fd3ea', ell(mx - 116, fy - 68, 32, 7, 10));
    inkLine(p, 47372, [[mx - 150, fy - 70], [mx - 116, fy - 110], [mx - 82, fy - 70]], {closed: false, weight: 1.2, color: '#5d6a74', curve: 0.6, still: true});
    // the "z" bubble
    // ambient (W5.2): the bubble rises 40 px and grows over 1.5 s, pops (a 3-frame ring) and starts again from the small one
    const zc = o.f === undefined ? 0 : ((f % 45) / 45), zy = -40 * zc, zg = 1 + 0.35 * zc;
    if (zc < 0.94) {
      [[mx + 50, fy - 268, 12], [mx + 76, fy - 302, 17]].forEach(([x, y, r], k) => inkLine(p, 47380 + k, ell(x + 6 * zc * k, y + zy * (0.5 + k * 0.5), r * zg, r * zg * 0.85, 12), {weight: 1.0, color: '#e8eef0', still: true}));
      const zx = mx + 70 + 6 * zc, zz = fy - 308 + zy;
      inkLine(p, 47383, [[zx, zz], [zx + 12 * zg, zz], [zx, zz + 12 * zg], [zx + 12 * zg, zz + 12 * zg]], {closed: false, weight: 1.2, color: '#e8eef0', still: true});
    } else [0, 1, 2, 3, 4, 5].forEach((k) => { const a = (k / 6) * Math.PI * 2, x = mx + 82, y = fy - 342; inkLine(p, 47384 + k, [[x + 14 * Math.cos(a), y + 14 * Math.sin(a)], [x + 24 * Math.cos(a), y + 24 * Math.sin(a)]], {closed: false, weight: 1.0, color: '#e8eef0', still: true}); });
    rec('LF-MOUTH', {'maid px': `x ${mx - 150}-${mx + 104}, y ${fy - 258}-${fy + 12} (body ${256} px)`});
    } // maid (batch 3: `maid: false` for B04-SH04, the lens has moved on to the puffs)
    // the party: 9 bacteria blobs with dot eyes and tiny arms, a disco glint above, crumbs, pale puffs drifting up
    const glint: Pt = [610, 520];
    for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; inkLine(p, 47400 + k, [[glint[0] + 10 * Math.cos(a), glint[1] + 10 * Math.sin(a)], [glint[0] + 30 * Math.cos(a), glint[1] + 30 * Math.sin(a)]], {closed: false, weight: 1.1, color: '#fff3d0', still: true}); }
    hardFill(p, 47410, '#fff8e6', ell(glint[0], glint[1], 9, 9, 10));
    const cols = ['#b9a4e0', '#f2b48e', '#f3e29a'];
    const blobs: [number, number, number][] = [[380, 790, 54], [500, 740, 48], [620, 800, 58], [745, 750, 50], [850, 815, 50], [450, 895, 48], [575, 915, 54], [705, 890, 50], [820, 925, 42]];
    blobs.forEach(([x0, y0, r], k) => {
      // two-key dance (W5.2): key 0 squat, arms one way; key 1 hop 10 px, stretched, arms swapped. `party` < 1 dims them toward the mouth.
      const key = o.beat === undefined ? -1 : (Math.floor(o.beat) + k) % 2, x = x0 + (key === 1 ? 4 * (k % 2 ? 1 : -1) : 0), y = y0 - (key === 1 ? 10 : 0);
      const col = mixColor(cols[k % 3], C.mouthDark, 0.3 * (1 - party)), sq = key < 0 ? 1 + 0.12 * Math.sin(k * 2.1) : key ? 0.9 : 1.1;
      hardFill(p, 47500 + k * 10, col, ell(x, y, r * sq, r / sq, 16));
      hardFill(p, 47501 + k * 10, mixColor(col, '#ffffff', 0.4), ell(x - r * 0.3, y - r * 0.35, r * 0.35, r * 0.22, 10));
      inkLine(p, 47502 + k * 10, ell(x, y, r * sq, r / sq, 16), {weight: 0.9, color: mixColor(col, '#3a2030', 0.55), curve: 0.3, still: true});
      hardFill(p, 47503 + k * 10, '#2b1d2a', ell(x - r * 0.28, y - r * 0.05, 4, 5, 8));
      hardFill(p, 47504 + k * 10, '#2b1d2a', ell(x + r * 0.28, y - r * 0.05, 4, 5, 8));
      inkLine(p, 47505 + k * 10, [[x - r * 0.2, y + r * 0.3], [x, y + r * 0.42], [x + r * 0.2, y + r * 0.3]], {closed: false, weight: 0.8, color: '#2b1d2a', curve: 0.5, still: true});
      const up = (k % 2 ? 1 : -1) * (key === 1 ? -1 : 1);
      inkLine(p, 47506 + k * 10, [[x - r * 0.95, y], [x - r * 1.35, y - r * 0.5 * up]], {closed: false, weight: 1.1, color: mixColor(col, '#3a2030', 0.55), still: true});
      inkLine(p, 47507 + k * 10, [[x + r * 0.95, y], [x + r * 1.35, y - r * 0.5 * -up]], {closed: false, weight: 1.1, color: mixColor(col, '#3a2030', 0.55), still: true});
    });
    for (let i = 0; i < 12; i++) hardFill(p, 47700 + i, '#e9d2a8', ell(420 + ((i * 71) % 400), 850 + ((i * 37) % 90), 6, 5, 6));
    // pale grey-white puffs rising (nearly colourless), from four of the dancers
    (o.puffs ?? [[520, 700, 34, 1], [690, 690, 30, 1], [600, 620, 42, 1], [470, 600, 26, 1], [760, 600, 28, 1], [560, 520, 22, 1]]).forEach(([x, y, r, a], k) => {
      if (a <= 0.02) return;
      const shot = o.puffs !== undefined;  // W5.2 shot puffs read stronger than the still's (pale grey-white over pink, a faint rim)
      washAt(p, 47800 + k, '#efe8ea', (shot ? 170 : 90) * a, ell(x, y, r, r * 0.8, 14), 0.4, 0.3);
      washAt(p, 47810 + k, '#f7f2f3', (shot ? 130 : 60) * a, ell(x + r * 0.5, y - r * 0.4, r * 0.6, r * 0.5, 12), 0.4, 0.3);
      if (shot && a > 0.3) inkLine(p, 47820 + k, ell(x, y, r * 1.02, r * 0.82, 14).filter(([, yy]) => yy < y), {closed: false, weight: 0.9, color: '#faf6f6', curve: 0.4, still: true});
      // `new: egg-mark-puff` (VD42-09, F006): a tiny cracked-egg mark inside one puff: a cream egg with a zigzag crack, no gas name, no green
      if (o.egg && o.egg[0] === k && o.egg[1] > 0.02) {
        const e = o.egg[1], ex = x + r * 0.05, ey = y + r * 0.05, er = r * 0.55;
        hardFill(p, 47840, mixColor('#f7eed8', C.mouth, 1 - e), ell(ex, ey, er * 0.78, er, 16));
        washAt(p, 47841, '#e2d2a8', 120 * e, ell(ex + er * 0.25, ey + er * 0.3, er * 0.45, er * 0.5, 10), 0.3, 0.2);
        inkLine(p, 47842, ell(ex, ey, er * 0.78, er, 16), {weight: 1.1, color: mixColor('#7a5a3a', C.mouth, 1 - e), curve: 0.4, still: true});
        inkLine(p, 47843, [[ex - er * 0.75, ey - er * 0.05], [ex - er * 0.4, ey - er * 0.3], [ex - er * 0.1, ey + er * 0.05], [ex + er * 0.25, ey - er * 0.28], [ex + er * 0.55, ey], [ex + er * 0.76, ey - er * 0.15]], {closed: false, weight: 1.3, color: mixColor('#6a4a2a', C.mouth, 1 - e), still: true});
      }
    });
    rec('LF-MOUTH', {'blobs': blobs.length, 'party centre': '600,830'});
};
const lfMouth = (): LookDef => ({shot: 'B04-SH02', t: 0, paper: C.mouthDark, caption: 'แบคทีเรียบนลิ้นเลยกินเลี้ยงกันทั้งคืน', insertLabel: 'ภาพจำลองแบบง่าย', paint: (p) => paintMouthInsert(p)});

export const LOOK_DEFS: Record<string, () => LookDef> = {
  'LF-LIPS': () => lfLips(),
  'LF-TENT': lfTent,
  'LF-CAMP': () => lfCamp(),
  'LF-MOUTH': lfMouth,
};
