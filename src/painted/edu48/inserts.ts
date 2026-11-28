import {ell, hardFill, inkLine} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {hull} from '../kit/world';
import {rec} from './measure';
import {glow, ycam} from './set';

// EDU-EP48-SHORT W3.1 look frames, group B (Boss, 27 Nov 2026; EDU-EP48-BRIEF-R1 VD48-02, VD48-04, VD48-05, set plans, SP48-1, SP48-3).
// INSERT-MACRO (a world tabletop at macro scale through the kit ycam: metres are only units, every mark is sized in picture px, so the brush
// never grows with the scale: SP48-1 takes the brief's fallback route, flat fills plus glow layers), INSERT-THROAT and INSERT-STANDARD (fixed
// 1080 x 1920 screen planes, no camera). Every painter is a pure function of t (air-line dash phase), so any frame seeks.
// Lower band (caption zone 1090-1344): each insert keeps it dark by design (backlit table falling into shade; the slate ground around the
// diagram; the dark desk under the card), so the white outline caption reads without a box. React-free (measure-looks.ts runs it headless).

const DEG = Math.PI / 180;
/** The cap, Lancer Spiral 825 shape (VD48-13, EDU-EP48-BRIEF-R2; drawn from the user's photo, store `projects/edu/EDU-EP48/references/user/
 *  2026-11-27_lancer825.jpg`; no brand name, logo or model number): an opaque deep violet-blue cone 0.035 long, outer Ø 0.0087 at the wide
 *  end and Ø 0.0039 at the narrow end, both ends open; a flat clip strip 0.0015 wide from 0.010 below the narrow tip along the top, running
 *  0.022 past the wide end. `clipFrom` / `clipTo` are fractions of `len` (from the wide end / past it). */
export const CAP = {blue: '#2a14a8', top: '#1b0c7a', lit: '#6f6fe0', len: 0.035, dw: 0.0087, dn: 0.0039, clipFrom: 0.714, clipTo: 0.629, clipW: 0.17};
/** The narrow end is fully open (user, real pen): bore Ø about 0.003 in a Ø 0.0039 tip. `dia` = inner Ø over the tip's outer Ø. */
export const CAP_HOLE = {end: 'tip' as const, dia: 0.77};
type P2 = Pt;
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
/** Closed Catmull-Rom densify, so hardFill outlines read as curves. */
export const smooth = (pts: P2[], n = 6, closed = true): P2[] => {
  const out: P2[] = [], N = pts.length, at = (i: number) => pts[closed ? (i + N) % N : Math.max(0, Math.min(N - 1, i))];
  for (let i = 0; i < (closed ? N : N - 1); i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)) as P2);
    }
  }
  if (!closed) out.push(pts[N - 1]);
  return out;
};
/** Translucent flat fill (a sub-layer at `op`). */
const tFill = (p: Painter, seed: number, color: string, pts: P2[], op: number) => hardFill(p.layer(op, seed * 7), seed, color, pts);
/** A straight band between two picture points, `w` px wide (exact px, unlike brush ink weights). */
const seg = (a: P2, b: P2, w: number): P2[] => {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l * w / 2, ny = dx / l * w / 2;
  return [[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]];
};
/** Vertical gradient as stacked flat strips: stops [y, colour], x across the frame. */
const vGrad = (p: Painter, seed: number, stops: [number, string][], step = 12) => {
  for (let i = 0; i < stops.length - 1; i++) {
    const [y0, c0] = stops[i], [y1, c1] = stops[i + 1];
    for (let y = y0; y < y1; y += step) {
      const u = (y - y0) / (y1 - y0);
      hardFill(p, seed + Math.round(y), mixColor(c0, c1, u), [[-10, y], [1090, y], [1090, Math.min(y1, y + step) + 1], [-10, Math.min(y1, y + step) + 1]]);
    }
  }
};

/**
 * The dashed air line (VD48-04): white 5 px dashes on a 2 px dark-blue keyline, dash 14 / gap 10 along the path, moving with t at `speed`
 * px/s (seek-safe). `dim(s)` returns 0..1 for stretches seen through the cap's plastic. Returns the path length in px.
 */
export const airLine = (p: Painter, seed: number, path: P2[], t: number, o: {speed?: number; core?: number; key?: number; offset?: number; color?: string; keyColor?: string; dim?: (q: P2) => number} = {}) => {
  const core = o.core ?? 5, key = o.key ?? 2, dash = 14, gap = 10, period = dash + gap;
  const pts = smooth(path, 8, false);
  const len: number[] = [0];
  for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const total = len[len.length - 1];
  const at = (s: number): P2 => {
    let i = 1;
    while (i < len.length - 1 && len[i] < s) i++;
    const u = (s - len[i - 1]) / Math.max(1e-6, len[i] - len[i - 1]);
    return [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)];
  };
  const phase = (((t * (o.speed ?? 36) - (o.offset ?? 0)) % period) + period) % period;
  let k = 0;
  for (let s0 = phase - period; s0 < total; s0 += period) {
    const a = Math.max(0, s0), b = Math.min(total, s0 + dash);
    if (b - a < 2) continue;
    const q: P2[] = [];
    for (let s = a; s < b; s += 3) q.push(at(s));
    q.push(at(b));
    const d = o.dim?.(at((a + b) / 2)) ?? 0;
    for (let i = 1; i < q.length; i++) {
      if (key > 0) hardFill(p, seed + k * 2, mixColor(o.keyColor ?? '#24406e', CAP.top, d * 0.5), seg(q[i - 1], q[i], core + 2 * key));
    }
    for (let i = 1; i < q.length; i++) hardFill(p, seed + k * 2 + 1, mixColor(o.color ?? '#ffffff', CAP.blue, d * 0.55), seg(q[i - 1], q[i], core));
    k++;
  }
  return total;
};

/** A line of exact px width along picture points. */
export const strokePx = (p: Painter, seed: number, pts: P2[], w: number, color: string) => {
  for (let i = 1; i < pts.length; i++) hardFill(p, seed + i, color, seg(pts[i - 1], pts[i], w));
  for (let i = 1; i < pts.length - 1; i++) hardFill(p, seed + 200 + i, color, ell(pts[i][0], pts[i][1], w / 2, w / 2, 8));
};
/**
 * The card's two caps (VD48-05, FC-ADD1, BOARD-R3): generic straight cylinders in the card's ink with a pale grey-blue fill and a short
 * clip; no spiral, no 825 blue or cone shape, so nothing on the card points at the user's pen. Card px (before the tilt), outlines 4 px.
 */
const CARD_W = 4;
/** A straight clip bar standing off the right wall: `x0` its inner face, from `yRoot` to its rounded free end `yEnd`; a square root block
 *  (as wide as the bar, top at `blockY`) joins it back to the wall. */
const cardClip = (p: Painter, seed: number, wall: number, x0: number, w: number, yRoot: number, yEnd: number, blockY: number, o: {ink: string; fill: string}) => {
  const r = w / 2, dir = yEnd < yRoot ? -1 : 1, cx = x0 + r;
  const tipArc: P2[] = Array.from({length: 9}, (_, i) => { const t = i / 8 * Math.PI; return [cx - Math.cos(t) * r, yEnd - dir * r + dir * Math.sin(t) * r]; });
  const bar: P2[] = [[x0, yRoot], ...tipArc, [x0 + w, yRoot]];
  const block: P2[] = [[wall, blockY], [wall + w, blockY], [wall + w, blockY + w], [wall, blockY + w]];
  hardFill(p, seed, o.fill, bar);
  strokePx(p, seed + 1, [...bar, bar[0]], CARD_W, o.ink);
  hardFill(p, seed + 300, o.ink, block);
};
/** Left: closed dome bottom (lowest point `bottom`), open mouth up at `y0`; clip rooted low, running up. */
export const closedCardCap = (p: Painter, seed: number, cx: number, y0: number, bottom: number, w: number, o: {ink: string; fill: string}) => {
  const r = w / 2, ry = 25, y1 = bottom - ry;
  const dome: P2[] = Array.from({length: 19}, (_, i) => { const t = i / 18 * Math.PI; return [cx + Math.cos(t) * r, y1 + Math.sin(t) * ry]; });
  const body: P2[] = [[cx - r, y0], [cx + r, y0], ...dome];
  hardFill(p, seed, o.fill, body);
  strokePx(p, seed + 1, [[cx - r, y1], [cx - r, y0], [cx + r, y0], ...dome], CARD_W, o.ink);
  const mouth = ell(cx, y0, r, 11, 28);
  hardFill(p, seed + 600, mixColor(o.fill, o.ink, 0.3), mouth);
  strokePx(p, seed + 601, [...mouth, mouth[0]], CARD_W, o.ink);
};
/** Right: round top at `top` with a `gap` px opening at the apex (round stroke ends), open mouth at the bottom `y1`. */
export const openCardCap = (p: Painter, seed: number, cx: number, top: number, y1: number, w: number, gap: number, o: {ink: string; fill: string}) => {
  const r = w / 2, a0 = Math.asin(Math.min(1, gap / 2 / r));
  const arc = (from: number, to: number): P2[] => Array.from({length: 13}, (_, i) => { const t = lerp(from, to, i / 12); return [cx + Math.sin(t) * r, top + r - Math.cos(t) * r]; });
  const left: P2[] = [[cx - r, y1], ...arc(-Math.PI / 2, -a0)], right: P2[] = [...arc(a0, Math.PI / 2), [cx + r, y1]];
  hardFill(p, seed, o.fill, [...left, ...right]);
  strokePx(p, seed + 1, left, CARD_W, o.ink);
  strokePx(p, seed + 300, right, CARD_W, o.ink);
  for (const [i, q] of [left[left.length - 1], right[0]].entries()) hardFill(p, seed + 500 + i, o.ink, ell(q[0], q[1], CARD_W / 2, CARD_W / 2, 10));
  const mouth = ell(cx, y1, r, 7, 28);
  hardFill(p, seed + 600, mixColor(o.fill, o.ink, 0.3), mouth);
  strokePx(p, seed + 601, [...mouth, mouth[0]], CARD_W, o.ink);
};
/**
 * The 825-shape cap in a flat side view (diagrams, the bay, the teeth): a tapered tube from its open pen end (`base`, picture px, width `wp`)
 * along `ang` (radians, picture) to the narrow end `lp` px away, which is open the tip's full width (`CAP_HOLE`); both open ends drawn as
 * rings seen a little end-on (`ends` = ellipse depth / width). The clip tab on `clipSide` (+1 = the left of the axis direction on screen) starts
 * `CAP.clipFrom` of the length in from the pen end and runs `CAP.clipTo` (or `o.clipTo`) past it. `chewed` (VD48-08 R3): tooth dents on the side wall just behind
 * the narrow rim (0.80, 0.88 and 0.84 of the length from the wide end) and the tab bent out a little; the end stays open (VD48-08). `inside`: the colour seen through the openings. Returns the tip centre and opening radius.
 */
export const coneCap = (p: Painter, seed: number, base: P2, ang: number, lp: number, wp: number, o: {ends?: number; chewed?: boolean; fill?: string; ink?: string; lit?: number; inside?: string; clipSide?: 1 | -1; clipTo?: number; baseRing?: boolean; bend?: number} = {}) => {
  const ax = Math.cos(ang), ay = Math.sin(ang), nx = -ay, ny = ax, e = o.ends ?? 0.3, ink = o.ink ?? '#1d1f55', fill = o.fill ?? CAP.blue, cs = o.clipSide ?? 1;
  const at = (s: number, n: number): P2 => [base[0] + ax * s + nx * n, base[1] + ay * s + ny * n];
  const wt = wp / 2 * CAP.dn / CAP.dw, hw = (s: number) => lerp(wp / 2, wt, s / lp);
  const ring = (s: number, r: number, k = 18): P2[] => Array.from({length: k}, (_, i) => { const t = i / k * 2 * Math.PI; return at(s + Math.sin(t) * r * e, Math.cos(t) * r); });
  // Clip tab first where it runs behind (it sits on the near side, so it is drawn over the body after).
  const body: P2[] = [at(0, -wp / 2), at(lp, -wt), at(lp, wt), at(0, wp / 2)];
  hardFill(p, seed, fill, body);
  tFill(p, seed + 1, CAP.lit, [at(lp * 0.04, -wp * 0.14), at(lp * 0.94, -wt * 0.3), at(lp * 0.94, wt * 0.05), at(lp * 0.04, wp * 0.06)], o.lit ?? 0.35);
  tFill(p, seed + 2, CAP.top, [at(0, wp / 2 * 0.62), at(lp, wt * 0.62), at(lp, wt), at(0, wp / 2)], 0.5);
  // Chewed (VD48-08 R3): tooth dents on the side wall just behind the narrow rim; the rim ring itself stays round.
  if (o.chewed) for (const [s, sd] of [[0.8, 1], [0.88, 1], [0.84, -1]] as const) hardFill(p, seed + 20 + Math.round(s * 100) + sd, CAP.lit, [at(lp * s - wp * 0.1, sd * hw(lp * s)), at(lp * s, sd * hw(lp * s) * 0.62), at(lp * s + wp * 0.1, sd * hw(lp * s))]);
  // The open ends: the pen end (wide) and the narrow end, open its full width.
  if (o.baseRing !== false) { hardFill(p, seed + 4, o.inside ?? '#151838', ring(0, wp / 2 * 0.86)); inkLine(p, seed + 5, ring(0, wp / 2), {weight: 1.2, color: CAP.lit}); }
  const tipC = at(lp, 0), tipR = wt * CAP_HOLE.dia;
  hardFill(p, seed + 6, CAP.top, ring(lp, wt));
  hardFill(p, seed + 7, o.inside ?? '#151838', ring(lp, tipR));
  inkLine(p, seed + 8, body, {weight: 1.4, color: ink});
  inkLine(p, seed + 9, ring(lp, wt), {weight: 1.2, color: ink});
  // Clip tab: flat, fixed near the pen end, running back past it along where the barrel would be.
  const bend = o.chewed ? wp * 0.14 * (o.bend ?? 1) : 0, c0 = lp * CAP.clipFrom, c1 = -lp * (o.clipTo ?? CAP.clipTo), cw = Math.max(2.5, wp * CAP.clipW), n0 = cs * (wp * 0.5 + 1), n1 = n0 + cs * cw;
  hardFill(p, seed + 12, CAP.blue, [at(c0, cs * hw(c0) * 0.9), at(c0, n1), at(c0 - cw * 1.4, n1), at(c0 - cw * 1.4, cs * hw(c0) * 0.9)]);
  const tab: P2[] = [at(c0, n0), at(c0, n1), at(c1, n1 + cs * bend), at(c1, n0 + cs * bend)];
  hardFill(p, seed + 10, mixColor(CAP.blue, CAP.lit, 0.2), tab);
  inkLine(p, seed + 11, tab, {weight: 1.2, color: ink});
  return {tip: tipC, tipR, base, ax, ay, wt, ink, ring};
};
/** Soft radial glow as stacked translucent flat discs (exact, unlike the textured wash glow). */
export const flatGlow = (p: Painter, seed: number, at: P2, r: number, color: string, op: number, n = 8) => {
  for (let i = 0; i < n; i++) { const rr = r * (1 - i / n); tFill(p, seed + i, color, ell(at[0], at[1], rr, rr, 28), op / n * 1.6); }
};

/** A painter whose polygon and spline points pass through `f` before the brush sees them. */
export const mapped = (p: Painter, f: (q: P2) => P2): Painter => {
  const b = p.brush as unknown as Record<string, (...a: unknown[]) => unknown>;
  const brush = new Proxy(b, {get: (t, k) => k === 'polygon' ? (pts: P2[]) => t.polygon(pts.map(f)) : k === 'spline' ? (pts: P2[], c?: number) => t.spline(pts.map(f), c) : (typeof t[k as string] === 'function' ? (t[k as string] as (...a: unknown[]) => unknown).bind(t) : t[k as string])});
  return {...p, brush: brush as unknown as Painter['brush'], layer: (a: number, s: number) => mapped(p.layer(a, s), f)};
};

// ------------------------------------------------------------------------------------------------------------------- INSERT-MACRO
/** BOARD-R2 macro cameras: `pos` looking at `target`, which projects to screen (540, 760); f 1100, near 0.005. */
export const lookCam = (pos: V3, target: V3, f = 1100): YCam => {
  const dx = target[0] - pos[0], dy = target[1] - pos[1], dz = target[2] - pos[2];
  return {...ycam(pos[0], pos[1], pos[2], Math.atan2(dx, -dz) / DEG, f, 760, Math.atan2(dy, Math.hypot(dx, dz)) / DEG), near: 0.005};
};
/** B01-SH01 frame 0 (three-quarter on a long lens so the cone's taper reads, BOARD-R3; narrow tip at frame left). */
export const LF_MACRO_CAM: YCam = lookCam([0.1141, 0.0303, 0.0927], [0, 0.012, -0.003], 3000);
/** B01-SH01 f31, on "มีรู": the camera on the cap's axis, the backlight through the bore. */
export const LF_MACRO_THROUGH_CAM: YCam = lookCam([0, 0.012, 0.038], [0, 0.012, 0]);
/** B01-SH02 local 34: round the tail to the dark navy plug and its air hole. */
export const LF_MACRO_PEN_CAM: YCam = lookCam([0.095, 0.016, 0.05], [0.07, 0.0036, 0.02]);
/** The demo cap on its stand: axis level along z at height `y`, narrow tip toward +z (VD48-13, BOARD-R2). */
export const MACRO = {y: 0.012, rTip: CAP.dn / 2, rWide: CAP.dw / 2, len: CAP.len, light: {el: 55}, ground: '#fff6e0'};
const v = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];

/** The backlit soft box and table: warm cream behind (a step under white, so the light through the bore stays the brightest thing), pale
 *  grey table falling into warm shade; dark from the caption band down. */
export const macroGround = (p: Painter, c: YCam) => {
  const horizon = Math.round(c.hy - c.f * Math.tan(-(c.pitch ?? 0)));
  vGrad(p, 7000, [[0, '#d9c8a4'], [Math.max(20, horizon - 320), '#efdfbb'], [horizon, '#f6ecd2']], 16);
  const lamp = camPoint(c, [0, MACRO.y, -0.4]);
  if (lamp) glow(p, 7100, [lamp[0], Math.min(lamp[1], horizon - 40)], 430, '#fbf0d6', 0.7);
  vGrad(p, 7200, [[horizon, '#e9e3d4'], [horizon + 60, '#d9d6cf'], [900, '#b9b3a8'], [1000, '#7a7268'], [1088, '#3e3732'], [1360, '#2e2824'], [1930, '#1f1b19']], 10);
  return horizon;
};

/** The clean demo cap at macro: an opaque deep-blue cone, both ends open, rim light from the backlight, clip strip on top. The bore reads
 *  dark with a warm glint inside the lip until the camera is within 6 deg of the axis; at 2 deg or less the soft box fills it (BOARD-R2). */
/** Shot options (all default to the approved still): `xform` moves the cap (not its stand) in picture px; `shadow`: false drops the table
 *  shadow; `bloom` 0..1 is the burst round the lit bore on arrival (B01-SH01). */
export type MacroCapOpts = {xform?: (q: P2) => P2; shadow?: boolean; bloom?: number; standFloor?: number};
export const paintMacroCap = (screen: Painter, c: YCam, id = 'LF-MACRO', o: MacroCapOpts = {}) => {
  let p = screen;
  const {y: cy, rTip, rWide, len} = MACRO, L2 = len / 2;
  const P = (q: V3): P2 => camPoint(c, q) ?? [-9999, -9999];
  /** s: 0 at the wide end (z = -L2) to `len` at the narrow tip (z = +L2); phi 0 = screen right (+x), 90 = up. */
  const r = (s: number) => lerp(rWide, rTip, Math.min(1, Math.max(0, s / len)));
  const surf = (s: number, phi: number, rr = r(s)): V3 => [rr * Math.cos(phi * DEG), cy + rr * Math.sin(phi * DEG), -L2 + s];
  const circ = (s: number, rr: number, k = 36) => Array.from({length: k}, (_, i) => P(surf(s, i * 360 / k, rr)));
  const S = Array.from({length: 25}, (_, i) => (i / 24) * len);
  const band = (a: number, b: number, s0 = 0, s1 = len): P2[] => { const ss = S.filter((s) => s >= s0 && s <= s1); return [...ss.map((s) => P(surf(s, a))), ...ss.slice().reverse().map((s) => P(surf(s, b)))]; };
  const sil = hull([...circ(0, rWide), ...circ(len, rTip)]);
  // Shadow on the table, thrown toward the lens by the soft box.
  const tanEl = Math.tan(MACRO.light.el * DEG), sh: P2[] = [];
  for (const s of [0, len]) for (let k = 0; k < 12; k++) { const q = surf(s, k * 30), w = camPoint(c, [q[0], 0, q[2] + q[1] / tanEl]); if (w && w[1] < 2200) sh.push(w); }
  if (o.shadow !== false && sh.length === 24) tFill(p, 7300, '#4a4460', hull(sh), 0.3);
  // Clear pin stand under the cap's middle.
  const st = hull([-0.0016, 0.0016].flatMap((x) => [[x, 0, -0.0016], [x, 0, 0.0016], [x, cy - r(len / 2) * 0.9, -0.0016], [x, cy - r(len / 2) * 0.9, 0.0016]] as V3[]).map(P)).map(([x, y]): P2 => [x, Math.min(y, o.standFloor ?? 1e9)]);
  tFill(p, 7310, '#ffffff', st, 0.3);
  inkLine(p, 7311, st, {weight: 1, color: '#fbf8f0'});
  if (o.xform) p = mapped(screen, o.xform);
  // Clip: a flat strip 0.0015 wide, from 0.010 below the tip along the top to 0.022 past the wide end, its tail slightly lifted.
  const cw = len * 0 + 0.00075, sa = len - 0.01, tail = -0.022;
  const clipAt = (s: number): number => cy + r(s) + 0.0013 + (s < 0 ? 0.0012 * (s / tail) : 0);
  const strip = (s0: number, s1: number): P2[] => { const ss = Array.from({length: 9}, (_, i) => lerp(s0, s1, i / 8)); return hull(ss.flatMap((s) => [-cw, cw].flatMap((x) => [P([x, clipAt(s), -L2 + s]), P([x, clipAt(s) + 0.0006, -L2 + s])]))); };
  const clipPart = (seed: number, s0: number, s1: number) => { const q = strip(s0, s1); hardFill(p, seed, mixColor(CAP.blue, CAP.lit, 0.2), q); inkLine(p, seed + 1, q, {weight: 1.1, color: '#140a58'}); };
  clipPart(7320, tail, 0);
  // Body: opaque deep blue, a slight gloss, darker flanks, rim light on the backlit edges.
  hardFill(p, 7330, CAP.blue, sil);
  tFill(p, 7331, '#3b25c4', band(62, 128), 0.8);
  tFill(p, 7332, '#8f86e8', band(112, 124, 0.002, len - 0.002), 0.7);
  tFill(p, 7333, CAP.top, band(-60, 0), 0.8);
  tFill(p, 7334, CAP.top, band(180, 240), 0.8);
  tFill(p, 7335, '#100560', band(-125, -60), 0.8);
  inkLine(p, 7336, sil, {weight: 2.2, color: CAP.lit});
  clipPart(7340, 0, sa);
  // Bridge where the clip is fixed to the shell.
  hardFill(p, 7344, CAP.blue, hull([sa - 0.0022, sa].flatMap((s) => [-cw, cw].flatMap((x) => [P([x, cy + r(s) * 0.9, -L2 + s]), P([x, clipAt(s), -L2 + s])]))));
  // The narrow end: a dark-blue ring (wall) round the open bore.
  const tipOut = circ(len, rTip), tipIn = circ(len, rTip * CAP_HOLE.dia), hp = P([0, cy, L2]);
  const hr = Math.max(...tipIn.map((q) => Math.hypot(q[0] - hp[0], q[1] - hp[1])));
  const off = Math.acos((c.z - 0) / Math.hypot(c.x, c.y - cy, c.z)) / DEG, lit = Math.min(1, Math.max(0, (6 - off) / 4));
  if (lit > 0) flatGlow(p, 7360, hp, hr * 2.7, '#fff4da', 0.75 * lit, 14);
  // Burst behind the ring (shots): the ring stays dark blue over it.
  if (o.bloom) flatGlow(p, 7450, hp, hr * (2.2 + 2.2 * o.bloom), '#fff0c4', 0.7 * o.bloom, 24);
  hardFill(p, 7380, CAP.top, tipOut);
  inkLine(p, 7381, tipOut, {weight: 1.8, color: CAP.lit});
  hardFill(p, 7382, mixColor('#0d0636', '#fffaf0', lit), tipIn);
  if (lit <= 0) {
    // Off axis: a warm glint inside the lip (light bouncing down the bore), a crescent along the inner wall.
    const arc = (k: number): P2[] => Array.from({length: 15}, (_, i) => P(surf(len, 120 + i * 11, rTip * CAP_HOLE.dia * k)));
    hardFill(p, 7383, '#ffb65c', [...arc(0.96), ...arc(0.62).reverse()]);
    tFill(p, 7384, '#fff0cf', [...arc(0.94).slice(3, 11), ...arc(0.8).slice(3, 11).reverse()], 0.9);
  } else {
    hardFill(p, 7385, '#ffffff', circ(len, rTip * CAP_HOLE.dia * 0.82));
    flatGlow(p, 7390, hp, hr * 1.25, '#ffffff', 0.7 * lit, 6);
  }
  inkLine(p, 7399, tipIn, {weight: 1.2, color: '#140a58'});
  const all = [...sil, ...strip(tail, 0), ...strip(0, sa)];
  rec(id, {'camera off axis deg': Math.round(off * 10) / 10, 'bore light 0..1': Math.round(lit * 100) / 100, 'tip x': Math.round(hp[0]), 'tip y': Math.round(hp[1]), 'tip ring outer px': Math.round(2 * hr / CAP_HOLE.dia), 'bore disc px': Math.round(2 * hr),
    'cap x0': Math.round(Math.min(...all.map((q) => q[0]))), 'cap x1': Math.round(Math.max(...all.map((q) => q[0]))), 'cap top y': Math.round(Math.min(...all.map((q) => q[1]))), 'cap bottom y': Math.round(Math.max(...sil.map((q) => q[1])))});
};

/** The pen, Lancer Spiral 825 shape (VD48-13; no brand, logo, model number or printed text): a round white barrel Ø 0.0071 with pairs of
 *  thin blue spiral stripes about 30 deg to the axis, a pair every 0.005, a white front cone 0.009 with a brass ball tip, and a dark navy
 *  tail plug 0.002 long with the barrel's air hole at the centre of its end face (`PEN_HOLE`; exact spot on the plug assumed). Lying along x. */
export const PEN = {r: 0.00355, x0: -0.07, x1: 0.07, z: 0.02, plug: 0.068, plugR: 0.0029, cone: -0.059, stripe: {pitch: 0.039, w: 0.0006, pairs: 8, pairGap: 11}, white: '#f4f4f2', shade: '#d4d2cb', blue: '#2f4fd0', plugBlue: '#14135e'};
export const PEN_HOLE = {at: 'plug-end' as const, dia: 0.001};
/** Spiral-line phase (deg) of line `k` at barrel position `u` (m from the cone). */
const stripePhase = (u: number, k: number) => { const S0 = PEN.stripe; return (u / S0.pitch) * 360 + Math.floor(k / 2) * (360 / S0.pairs) + (k % 2) * S0.pairGap; };
export const paintMacroPen = (p: Painter, c: YCam, id = 'LF-MACRO-PEN') => {
  const {r: R, x0, x1, z: z0, plug, plugR, cone} = PEN, cy = R, P = (q: V3): P2 => camPoint(c, q) ?? [-9999, -9999];
  // phi 0 faces +z, 90 up (+y).
  const sp = (x: number, phi: number, rr = R): V3 => [x, cy + rr * Math.sin(phi * DEG), z0 + rr * Math.cos(phi * DEG)];
  const strip = (xa: number, xb: number, pa: number, pb: number, rr = R): P2[] => {
    const xs = Array.from({length: 25}, (_, i) => lerp(xa, xb, i / 24));
    return [...xs.map((x) => P(sp(x, pa, rr))), ...xs.slice().reverse().map((x) => P(sp(x, pb, rr)))];
  };
  const ring = (x: number, rr: number, k = 36) => Array.from({length: k}, (_, i) => P(sp(x, i * 360 / k, rr)));
  const facesLens = (x: number, phi: number) => { const q = sp(x, phi); return (c.y - q[1]) * Math.sin(phi * DEG) + (c.z - q[2]) * Math.cos(phi * DEG) > 0; };
  const tanEl = Math.tan(MACRO.light.el * DEG);
  tFill(p, 7400, '#3b3530', hull([x0, x1].flatMap((x) => Array.from({length: 12}, (_, k) => { const q = sp(x, k * 30); return P([q[0], 0, q[2] + q[1] / tanEl]); }))), 0.35);
  const xs = Array.from({length: 25}, (_, i) => lerp(cone, plug, i / 24));
  hardFill(p, 7410, PEN.white, hull(xs.flatMap((x) => ring(x, R, 18))));
  tFill(p, 7411, PEN.shade, strip(cone, plug, -15, -75), 0.9);
  tFill(p, 7412, '#ffffff', strip(cone, plug, 55, 85), 0.9);
  const n = PEN.stripe.pairs * 2, w = PEN.stripe.w;
  for (let k = 0; k < n; k++) {
    let run: number[] = [], m = 0;
    const flush = () => {
      if (run.length > 1) hardFill(p, 7420 + k * 40 + m++, PEN.blue, [...run.map((x) => P(sp(x, stripePhase(x - cone, k)))), ...run.slice().reverse().map((x) => P(sp(x + w, stripePhase(x + w - cone, k) - 360 * w / PEN.stripe.pitch)))]);
      run = [];
    };
    for (let x = cone; x < plug - w; x += 0.0004) { if (facesLens(x, stripePhase(x - cone, k))) run.push(x); else flush(); }
    flush();
  }
  // Dark navy tail plug, flush end face toward x1, and the air hole at its centre.
  hardFill(p, 7510, PEN.plugBlue, hull([...ring(plug, plugR), ...ring(x1, plugR)]));
  tFill(p, 7511, '#4a50b0', strip(plug, x1, 55, 80, plugR), 0.8);
  const face = ring(x1, plugR), hole = ring(x1, PEN_HOLE.dia / 2, 18), hp = P([x1, cy, z0]);
  if (c.x > x1) {
  hardFill(p, 7512, '#1c1c74', face);
  inkLine(p, 7513, face, {weight: 1.4, color: '#6f6fe0'});
  hardFill(p, 7541, '#03030e', hole);
  inkLine(p, 7542, hole, {weight: 1.1, color: '#8f92e8'});
  }
  const coneTip = x0 + 0.002;
  hardFill(p, 7520, '#ece9e2', hull([...ring(cone, R, 12), ...ring(coneTip, R * 0.3, 12)]));
  hardFill(p, 7521, '#c99a3e', hull([...ring(coneTip, R * 0.3, 12), P([x0, cy, z0])]));
  inkLine(p, 7530, hull([...ring(cone, R, 18), ...ring(plug, R, 18)]), {weight: 1.2, color: '#8d877c'});
  const hx = hole.map((q) => q[0]), hyy = hole.map((q) => q[1]), fx = face.map((q) => q[0]), fy = face.map((q) => q[1]);
  rec(id, {'plug face px': `${Math.round(Math.max(...fx) - Math.min(...fx))} x ${Math.round(Math.max(...fy) - Math.min(...fy))}`, 'plug hole x': Math.round(hp[0]), 'plug hole y': Math.round(hp[1]), 'plug hole px': `${Math.round(Math.max(...hx) - Math.min(...hx))} x ${Math.round(Math.max(...hyy) - Math.min(...hyy))}`});
};

/** The 825-shape pen at figure scale (Beam's hand, LF-HALL), from its tip to its tail (world): white barrel with blue spiral lines, white cone
 *  and brass tip, dark blue tail plug. Flat picture-px marks; the fingers (Hands3D overlay) lie over it. */
export const paintPenSmall = (p: Painter, c: YCam, tip: V3, tail: V3, r: number, seed = 7600) => {
  const L = Math.hypot(tail[0] - tip[0], tail[1] - tip[1], tail[2] - tip[2]);
  const at = (u: number): V3 => [tip[0] + (tail[0] - tip[0]) * u / L, tip[1] + (tail[1] - tip[1]) * u / L, tip[2] + (tail[2] - tip[2]) * u / L];
  const a = camPoint(c, tip), b = camPoint(c, tail);
  if (!a || !b) return;
  const dx = b[0] - a[0], dy = b[1] - a[1], dl = Math.hypot(dx, dy) || 1, nx = -dy / dl, ny = dx / dl;
  const S = (u: number, side: number, k = 1): P2 => { const q = camPoint(c, at(u)) ?? a, w = r * camUnit(c, at(u)) * k; return [q[0] + nx * side * w, q[1] + ny * side * w]; };
  const quad = (u0: number, u1: number, k0 = 1, k1 = k0): P2[] => [S(u0, -1, k0), S(u1, -1, k1), S(u1, 1, k1), S(u0, 1, k0)];
  const cone = 0.018, plug = L - 0.004;
  hardFill(p, seed, '#c99a3e', quad(0, 0.006, 0.12, 0.35));
  hardFill(p, seed + 1, PEN.white, quad(0.006, cone, 0.35, 1));
  hardFill(p, seed + 2, PEN.white, quad(cone, plug));
  hardFill(p, seed + 3, PEN.shade, [S(cone, 0.35), S(plug, 0.35), S(plug, 1), S(cone, 1)]);
  // Spiral lines in pairs as slanted marks across the barrel.
  for (let u = cone + 0.004, k = 0; u < plug - 0.006; u += 0.007, k++) for (const g of [0, 0.0022]) {
    const u0 = u + g;
    inkLine(p, seed + 10 + k * 2 + (g ? 1 : 0), [S(u0, -0.95), S(u0 + 0.006, 0.95)], {closed: false, weight: 1.2, color: PEN.blue});
  }
  hardFill(p, seed + 40, PEN.plugBlue, quad(plug, L, 0.9));
  inkLine(p, seed + 41, [S(0, 0, 0), S(0.006, -0.35), S(cone, -1), S(plug, -1), S(L, -0.9), S(L, 0.9), S(plug, 1), S(cone, 1), S(0.006, 0.35)], {weight: 1, color: '#8d877c'});
};

export const paintMacro = (p: Painter, c: YCam, what: 'cap' | 'pen', id: string) => {
  const hz = macroGround(p, c);
  rec(id, {'table horizon y': Math.round(hz)});
  if (what === 'cap') paintMacroCap(p, c, id);
  else paintMacroPen(p, c, id);
};

// ------------------------------------------------------------------------------------------------------------------- INSERT-THROAT
export const THROAT = {ground: '#2b3245', head: '#f3e6d3', headLine: '#c9b096', air: '#e9a3a0', airDeep: '#d98a88', ring: '#f6d9d2', tongue: '#d6858d', scale: 1.25, about: [430, 900] as P2, pushAbout: [420, 1000] as P2};
/** The lodged cap in screen px (BOARD-R3: wide end centre, axis angle, length, wide diameter), drawn after the diagram scale. */
export const THROAT_CAP = {base: [418, 800] as P2, ang: 1.489, len: 208, w: 52, clipTo: 0.17};
const HEAD: P2[] = [[560, 240], [700, 252], [810, 300], [885, 380], [925, 480], [928, 580], [905, 670], [860, 735], [815, 775], [795, 840], [790, 960], [790, 1080], [345, 1080], [345, 960], [350, 860],
  [338, 795], [352, 752], [372, 722], [330, 702], [278, 674], [254, 642], [258, 610], [240, 592], [254, 566], [236, 548], [232, 528], [205, 516], [172, 500], [190, 470], [222, 432], [226, 400], [240, 352], [276, 298], [380, 252], [470, 238]];
/** Windpipe centre and half width at a picture y (brief: (420, 800) to (440, 1060), 72 px wide). */
const pipe = (y: number) => ({x: 420 + 20 * (y - 800) / 260, hw: 36});

/** A painter whose polygons and splines are scaled by `k` about `o` (points moved before the brush sees them, as `mapped`). */
const scaled = (p: Painter, o: P2, k: number): Painter => mapped(p, (q) => [o[0] + (q[0] - o[0]) * k, o[1] + (q[1] - o[1]) * k]);

/** The soft air (BRIEF-R3, values from fixlist R5): keyline-free white dashes (24 px, gap 18) on the windpipe's centre line from y 766 to
 *  1062, never above it. Core 6-12 px, opaque, over a 12-24 px halo at 0.28; full by y 778, gone by y 1062; seen through the cap
 *  (y 800-1008) at 90 % (departs from BRIEF-R3's 40 %), 5-10 px.
 *  Drifts down at 70 px/s with `t` (seek-safe). Points are screen px of the unpushed picture. */
export const softAir = (p: Painter, seed: number, t: number, gain = 1) => {
  const A = {x0: 416, y0: 766, x1: 438, y1: 1062, dash: 24, gap: 18, speed: 70};
  const period = A.dash + A.gap, phase = ((t * A.speed) % period + period) % period;
  const x = (y: number) => lerp(A.x0, A.x1, (y - A.y0) / (A.y1 - A.y0));
  const ramp = (y: number) => Math.max(0, Math.min(1, (y - A.y0) / 12, (A.y1 - y) / 14));
  const inCap = (y: number) => y > 800 && y < 1008;
  let n = 0, k = 0;
  for (let s = A.y0 + phase - period; s < A.y1; s += period, k++) {
    const a = Math.max(A.y0, s), b = Math.min(A.y1, s + A.dash);
    if (b - a < 2) continue;
    // Split where the dash crosses an end of the cap, so only the part inside the plastic is dimmed.
    const cuts = [a, ...[800, 1008].filter((y) => y > a && y < b), b];
    for (let i = 0; i + 1 < cuts.length; i++) {
      const lo = cuts[i], hi = cuts[i + 1], mid = (lo + hi) / 2, dim = inCap(mid) ? 0.9 : 1, op = ramp(mid) * dim * gain;
      if (op <= 0.02) continue;
      const ys = Array.from({length: 7}, (_, j) => lerp(lo, hi, j / 6));
      const band = (w: (y: number) => number): P2[] => [...ys.map((y): P2 => [x(y) - w(y) / 2, y]), ...ys.slice().reverse().map((y): P2 => [x(y) + w(y) / 2, y])];
      const taper = (y: number) => Math.sin(Math.PI * Math.max(0, Math.min(1, (y - s) / A.dash)));
      tFill(p, seed + k * 8 + i * 2, '#ffffff', band((y) => 12 + 12 * taper(y)), 0.28 * op);
      tFill(p, seed + k * 8 + i * 2 + 1, '#ffffff', band((y) => inCap(mid) ? 5 + 5 * taper(y) : 6 + 6 * taper(y)), op);
    }
    n++;
  }
  return n;
};

/**
 * INSERT-THROAT (VD48-04, SP48-3, BRIEF-R3): the flat side section, head facing screen left; mouth, tongue, voice box, windpipe (front,
 * ringed), food pipe (behind), painted at diagram scale 1.25; the chewed cap lodged below the voice box in the windpipe, drawn solid as the
 * B01 cap seen from the side (`coneCap`), wide open end up. `air`: the soft air inside the windpipe only (B03-SH03, B04-SH01; not in
 * B02-SH05). `glowPipe`: the windpipe's soft glow (B02-SH05). `push`: the shot's push about (420, 1000) (1 on the look stills). No labels.
 * The neck fade (screen y 1058-1076) and the slate ground below it are painted in screen space, never scaled or pushed.
 */
/** Shot options: `glowPipe` true or 0..1; `air` true or its 0..1 strength; `foodGlow` / `windGlow` 0..1 (B03-SH03 pink and blue-white
 *  pipe highlights); `capDy` the cap's settle offset (screen px before push); `drift` px the section slides sideways with the push. */
export type ThroatOpts = {air?: boolean | number; glowPipe?: boolean | number; push?: number; drift?: number; foodGlow?: number; windGlow?: number; capDy?: number; id?: string};
export const paintThroat = (screen: Painter, t: number, o: ThroatOpts = {}) => {
  const id = o.id ?? 'LF-THROAT', T = THROAT, push = o.push ?? 1;
  hardFill(screen, 7500, T.ground, [[-10, -10], [1090, -10], [1090, 1930], [-10, 1930]]);
  // The section: diagram scale 1.25 about (430, 900) (BRIEF-R3), inside any shot push; stroke weights are brush weights and do not scale.
  const drift = o.drift ?? 0, [px, py] = T.pushAbout, glowU = Number(o.glowPipe ?? 0), food = o.foodGlow ?? 0, wind = o.windGlow ?? 0;
  const stage = push === 1 && !drift ? screen : mapped(screen, (q) => [px + (q[0] - px) * push + drift, py + (q[1] - py) * push]);
  const p = scaled(stage, T.about, T.scale);
  const head = smooth(HEAD, 5);
  hardFill(p, 7501, T.head, head);
  // Airway: mouth cavity over the tongue, back into the throat, forward into the voice box.
  hardFill(p, 7510, T.air, smooth([[300, 470], [430, 488], [560, 512], [592, 548], [574, 552], [548, 534], [430, 506], [300, 488]], 4));
  const airway: P2[] = [[254, 560], [300, 546], [400, 538], [500, 534], [556, 538], [590, 562], [600, 640], [598, 720], [590, 762], [532, 762], [528, 744], [470, 752], [456, 790], [384, 790], [384, 762], [410, 740], [470, 722], [522, 702], [536, 664], [450, 666], [330, 656], [262, 590]];
  hardFill(p, 7511, T.air, smooth(airway, 4));
  // Food pipe (behind, darker), from the throat down.
  const foodPipe = (grow: number): P2[] => [[532 - grow, 756], [590 + grow, 756], [603 + grow, 1080], [547 - grow, 1080]];
  if (food > 0) for (const [i, g] of [16, 10, 5].entries()) tFill(p, 7515 + i, '#ff86b4', foodPipe(g), 0.3 * food);
  hardFill(p, 7520, T.airDeep, foodPipe(0));
  if (food > 0) tFill(p, 7521, '#ff74a8', foodPipe(-2), 0.8 * food);
  const windPipe = (grow: number): P2[] => [[pipe(790).x - 36 - grow, 790], [pipe(790).x + 36 + grow, 790], [pipe(1080).x + 36 + grow, 1080], [pipe(1080).x - 36 - grow, 1080]];
  if (wind > 0) for (const [i, g] of [18, 11, 5].entries()) tFill(p, 7525 + i, '#a9dcff', windPipe(g), 0.34 * wind);
  // Windpipe (front), with pale rings every 22 px.
  const wp: P2[] = [[pipe(790).x - 36, 790], [pipe(790).x + 36, 790], [pipe(1080).x + 36, 1080], [pipe(1080).x - 36, 1080]];
  hardFill(p, 7530, T.air, wp);
  if (wind > 0) tFill(p, 7532, '#dcefff', windPipe(-3), 0.75 * wind);
  if (glowU > 0) tFill(p, 7531, '#fff3ec', [[pipe(800).x - 30, 800], [pipe(800).x + 30, 800], [pipe(1040).x + 30, 1040], [pipe(1040).x - 30, 1040]], 0.35 * glowU);
  for (let y = 812, k = 0; y < 1070; y += 22, k++) {
    const q = pipe(y);
    inkLine(p, 7540 + k, [[q.x - q.hw + 5, y], [q.x, y + 4], [q.x + q.hw - 5, y]], {closed: false, weight: 2.2, color: T.ring});
  }
  // Tongue, epiglottis, voice box.
  hardFill(p, 7560, T.tongue, smooth([[262, 588], [300, 568], [360, 558], [440, 558], [500, 566], [530, 598], [536, 648], [520, 664], [440, 662], [340, 650], [282, 618]], 4));
  tFill(p, 7561, '#e7a1a6', smooth([[300, 572], [380, 562], [470, 564], [505, 580], [440, 576], [360, 576]], 3), 0.8);
  hardFill(p, 7565, T.airDeep, smooth([[524, 704], [536, 688], [546, 676], [544, 700], [532, 716]], 3));
  hardFill(p, 7566, T.airDeep, ell(420, 780, 46, 22, 20));
  inkLine(p, 7567, ell(420, 780, 46, 22, 20), {weight: 1.4, color: '#c47774'});
  // Eye (closed, calm: no distress drawn) and the section's outer line.
  inkLine(p, 7570, [[268, 418], [284, 424], [300, 420]], {closed: false, weight: 2, color: '#6b5a4d'});
  inkLine(p, 7571, head, {weight: 1.8, color: T.headLine});
  // The lodged cap (Beam's chewed cap), solid, in screen px (not scaled again): wide open end up, narrow open end down, clip on the
  // windpipe's front wall.
  const C3 = {...THROAT_CAP, base: [THROAT_CAP.base[0], THROAT_CAP.base[1] + (o.capDy ?? 0)] as P2};
  const end: P2 = [C3.base[0] + Math.cos(C3.ang) * C3.len, C3.base[1] + Math.sin(C3.ang) * C3.len];
  if (glowU > 0) glow(stage, 7580, [(C3.base[0] + end[0]) / 2, (C3.base[1] + end[1]) / 2], 110, '#fff1ea', 0.5 * glowU);
  if (wind > 0) glow(stage, 7581, [(C3.base[0] + end[0]) / 2, (C3.base[1] + end[1]) / 2], 120, '#cfe8ff', 0.45 * wind);
  const cap = coneCap(stage, 7590, C3.base, C3.ang, C3.len, C3.w, {chewed: true, ends: 0.3, clipSide: 1, clipTo: C3.clipTo});
  if (o.air) rec(id, {'air dashes': softAir(stage, 7700, t, Number(o.air)), 'air span y': '766-1062, 90 % inside the cap 800-1008'});
  // Neck fades into the ground above the caption band (screen space).
  for (let i = 0; i < 9; i++) tFill(screen, 7800 + i, T.ground, [[-10, 1058 + i * 2], [1090, 1058 + i * 2], [1090, 1078], [-10, 1078]], 0.2);
  hardFill(screen, 7820, T.ground, [[-10, 1076], [1090, 1076], [1090, 1930], [-10, 1930]]);
  rec(id, {'diagram scale': T.scale, 'cap wide end': `${C3.base[0]},${C3.base[1]} ${C3.w} px`, 'cap narrow end': `${Math.round(cap.tip[0])},${Math.round(cap.tip[1])} ${Math.round(2 * cap.wt)} px`, 'clip y': `${Math.round(C3.base[1] + Math.sin(C3.ang) * C3.len * CAP.clipFrom)} to ${Math.round(C3.base[1] - Math.sin(C3.ang) * C3.len * C3.clipTo)}`, 'voice box bottom y (screen)': Math.round(900 + (802 - 900) * T.scale)});
};

// ------------------------------------------------------------------------------------------------------------------- INSERT-STANDARD
export const STANDARD = {ground: '#2e3a4f', card: '#f5f1e6', ink: '#3b4a5e', tilt: 1.5, centre: [540, 650] as P2};
const rot = (q: P2): P2 => {
  const [ox, oy] = STANDARD.centre, a = STANDARD.tilt * DEG, dx = q[0] - ox, dy = q[1] - oy;
  return [ox + dx * Math.cos(a) - dy * Math.sin(a), oy + dx * Math.sin(a) + dy * Math.cos(a)];
};

/**
 * INSERT-STANDARD (VD48-05, BOARD-R3): the ISO 11540 document card on a dark desk. Left panel: the big hole-less cap sitting on a ring
 * gauge it cannot pass; right panel: a small cap with a gap in its top and the dashed air line through it. The heading text is a DOM overlay
 * (look.tsx) turned by the same tilt. Look-frame state: both panels shown (after "ก็ต้องรั่ว"); the shot passes its state.
 */
export type StandardState = {slide?: number; push?: number; drift?: number; left?: number; ring?: number; right?: number; lift?: number; air?: number};
/** Scale about this point for the card push (card and its DOM heading alike). */
export const CARD_ABOUT: P2 = [540, 900];
export const paintStandard = (p: Painter, t: number, id = 'LF-STANDARD', o: StandardState = {}) => {
  const S = STANDARD, {slide = 0, push = 1, drift = 0, left = 1, ring = 0, right = 1, lift = 0, air: airU = 1} = o, [ax, ay] = CARD_ABOUT;
  const place = (q: P2): P2 => { const r = rot(q); return [ax + (r[0] + slide - ax) * push + drift, ay + (r[1] - ay) * push]; };
  hardFill(p, 7900, S.ground, [[-10, -10], [1090, -10], [1090, 1930], [-10, 1930]]);
  glow(p, 7901, [540, 600], 700, '#3a4862', 0.6);
  const q = mapped(p, place);
  const about = (o0: P2, k: number, dy = 0): Painter => mapped(q, ([x, y]) => [o0[0] + (x - o0[0]) * k, o0[1] + (y - o0[1]) * k + dy]);
  tFill(q, 7910, '#141b27', [[104, 268], [1006, 268], [1006, 1070], [104, 1070]], 0.55);
  hardFill(q, 7911, S.card, [[90, 250], [990, 250], [990, 1050], [90, 1050]]);
  inkLine(q, 7913, [[90, 250], [990, 250], [990, 1050], [90, 1050]], {weight: 1, color: '#d8d0bc'});
  inkLine(q, 7914, [[140, 430], [940, 430]], {closed: false, weight: 1.2, color: S.ink});
  inkLine(q, 7915, [[540, 450], [540, 1000]], {closed: false, weight: 1.2, color: S.ink});
  const ink = '#3b4a5e', fill = '#c9d3df', c = {ink, fill};
  // Left: ring back half, the big closed cap (mouth up), ring front half, so the cap sits in the ring.
  const half = (from: number): P2[] => Array.from({length: 21}, (_, i) => { const a = from + i / 20 * Math.PI; return [300 + Math.cos(a) * 38, 905 + Math.sin(a) * 12 + ring]; });
  if (left > 0) {
    const l = about([300, 905], left);
    strokePx(l, 8100, half(Math.PI), 8, ink);
    closedCardCap(l, 7920, 300, 590, 905, 100, c);
    cardClip(l, 8300, 350, 355, 12, 860, 660, 850, c);
    strokePx(l, 8150, half(0), 8, ink);
  }
  // Right: the small round-topped cap with a 26 px top gap, mouth down, and the card-ink air line straight through it (40 % inside).
  if (right > 0) {
    const rp = about([780, 720], right, lift);
    openCardCap(rp, 7950, 780, 620, 820, 64, 26, c);
    cardClip(rp, 9000, 812, 816, 9, 655, 760, 655, c);
    const air = {core: 4, key: 0, color: ink}, y = 540 + 360 * airU;
    if (y > 542) airLine(rp, 8200, [[780, 540], [780, Math.min(620, y)]], t, air);
    if (y > 622) airLine(rp.layer(0.4, 8600), 8600, [[780, 620], [780, Math.min(820, y)]], t, {...air, offset: -80});
    if (y > 822) airLine(rp, 8900, [[780, 820], [780, y]], t, {...air, offset: -280});
  }
  const hc = rot([540, 360]);
  rec(id, {'card tilt deg': S.tilt, 'heading centre': `${Math.round(hc[0])},${Math.round(hc[1])}`, 'card bottom y (max)': Math.round(Math.max(rot([90, 1050])[1], rot([990, 1050])[1])), 'left cap (card px)': '100 wide, y 590-905, clip 660-862', 'ring (card px)': '300,905 rx 38 ry 12 stroke 8', 'right cap (card px)': '64 x 200, y 620-820, gap 26, clip 655-760'});
};
