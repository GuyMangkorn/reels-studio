import type {CastDef, FigAnchors} from '../kit/cast';
import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {paintFigureAt, type FigureAtOpts} from '../kit/figure-at';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import {PEOPLE} from '../kit/people';
import type {V3} from '../kit/space';
import {dress} from '../kit/wardrobe';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {flatCircle, paintBox, paintSorted, qx, qy, qz, wFill, wInk, wWash, type Item} from '../kit/world';
import {MEASURE, rec} from './measure';

export {MEASURE};

// EDU-EP40-SHORT W3.1 look frames and element sheets (Film, 2026-11-23; EDU-EP40-BRIEF-R1 "Look check and look frames"). One finished-grade
// still per look family, painted from the storyboard's camera line (BOARD-R1) at one moment, plus the element sheets CK-PHAPPHIAP, CK-RISE and
// CK-KNEEWALK. Sets are the brief's set plans in metres (kit ycam world: +x toward the window wall, +y up, +z toward the back wall).
//
// LOOK REFERENCE ONLY where the kit has no pose (needs Boss build, brief A02/A03/A04): พับเพียบ is drawn as the kit upright kneel (P34 body,
// `kneel` 1) with the folded shins painted out to one side (`foldShins`); the hook pose HK0 is the kit kneel-down lunge (`kneel` 0.3) with the
// tray arms; the knee-walk key is the kit kneel at 0.7 (both knees down, thighs vertical). Boss replaces each with the real asset after R2.
// Deviations from the storyboard camera are noted on each look. React-free so measure-looks.ts can run it headless.

export type LookDef = {shot: string; t: number; paper: string; caption?: string; insertLabel?: string; sheet?: boolean; labels?: {x: number; y: number; text: string}[]; paint: (p: Painter) => void};
const DEG = Math.PI / 180;
export const ycam = (x: number, y: number, z: number, yaw: number, f: number, hy: number, pitch = 0, cx = 0): YCam => ({x, y, z, yaw: yaw * DEG, pitch: pitch * DEG, f, hy, cx});

// ------------------------------------------------------------------------------------------------------------------- palette (brief)
const C = {
  plaster: '#e9dcc3', plasterShade: '#d8c6a6', stain: '#cbb48f', teak: '#9a6638', teakDark: '#7a4c29', teakLight: '#b57d48',
  mat: '#e2cf9a', matBand: '#b5574a', sun: '#f7d9a2', fill: '#b9c8d2', ink: '#3a2a20', brass: '#c99a3a', brassLit: '#f0cd73', brassDark: '#8a6424',
  white: '#f6f2e8', ceiling: '#efe5d0', robe: '#c98a3c', cloth: '#f2eee4',
};

// ------------------------------------------------------------------------------------------------------------------- cast (brief cast table)
const P = PEOPLE;
/** JAMES `man-crop + new: merit-white-shirt` (white short sleeves, a size big, dark slacks). */
export const JAMES: CastDef = {...P['man-crop'], outfit: {...P['man-crop'].outfit, shirt: '#f7f4ec', sleeve: '#f7f4ec', longSleeves: false, pants: '#2e2f36', shoes: '#2a2523', shoulder: P['man-crop'].outfit.shoulder * 1.04}};
/** FATHER `man-elder + new: merit-white-shirt` (long sleeves, grey slacks). */
export const FATHER: CastDef = {...P['man-elder'], outfit: {...P['man-elder'].outfit, shirt: '#f3f0e8', sleeve: '#f3f0e8', longSleeves: true, jacket: undefined, gear: {}, pants: '#6c6d72', shoes: '#2a2523'}};
/** MOTHER `woman-elder + new: thai-blouse-pha-sin` (white lace blouse, pale gold pha sin). */
export const MOTHER: CastDef = {...P['woman-elder'], outfit: {...P['woman-elder'].outfit, shirt: '#f6f3ea', sleeve: '#f6f3ea', longSleeves: true, jacket: undefined, skirt: '#d8b866', skirtHem: 0.05, pants: '#d8b866', shoes: '#c9a270', gear: {belt: {color: '#b8963c', h: 0.03}}}};
export const MONKS: CastDef[] = [dress(P['man-elder'], 'monk'), dress(P['man-shaved'], 'monk'), dress(P['man-buzz'], 'monk')].map((d) => ({...d, outfit: {...d.outfit, shirt: C.robe, sleeve: C.robe, skirt: C.robe, pants: C.robe}}));
/** JAMES (sofa) `man-crop + home-lounge`. */
export const JAMES_LOUNGE: CastDef = dress(P['man-crop'], 'home-lounge');

const fig = (p: Painter, c: YCam, def: CastDef, o: FigureAtOpts, id?: string, key?: string): FigAnchors | null => {
  const a = paintFigureAt(p, c, def, o);
  if (a && id && key) rec(id, {[`${key} lead px`]: Math.round(a.bottom - a.top), [`${key} head top y`]: Math.round(a.top), [`${key} chin y`]: Math.round(a.chin), [`${key} bottom y`]: Math.round(a.bottom), [`${key} x`]: Math.round(a.head[0])});
  return a;
};

const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const poly = (c: YCam, pts: V3[]): Pt[] | null => { const q = pts.map((v) => camPoint(c, v)); return q.every(Boolean) ? (q as Pt[]) : null; };

/**
 * Folded shins of a พับเพียบ seen from the front (look reference for A02): from the knee in front of the hips, out to the `side` and back, the
 * foot behind with the sole turned back (VD40-04: soles never toward the monks). `fwd` is the way the sitter faces (world x/z unit).
 * Painted before the body so the torso and the thighs cover the inner part.
 */
const foldShins = (p: Painter, c: YCam, seed: number, at: V3, fwd: [number, number], side: [number, number], pants: string, skin: string) => {
  const f: V3 = [fwd[0], 0, fwd[1]], s: V3 = [side[0], 0, side[1]];
  const knee = add(add(add(at, f, 0.2), s, 0.1), [0, 0.07, 0]), ankle = add(add(add(at, s, 0.46), f, -0.12), [0, 0.06, 0]);
  const toe = add(add(ankle, f, -0.17), s, 0.02);
  const u = camUnit(c, ankle), w = 0.065;
  const qk = camPoint(c, knee), qa = camPoint(c, ankle), qt = camPoint(c, toe);
  if (!qk || !qa || !qt) return;
  const n = (a: Pt, b: Pt): Pt => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [-dy / l, dx / l]; };
  const nn = n(qk, qa), wk = w * 1.25 * camUnit(c, knee), wa = w * u;
  washAt(p, seed, '#3b3226', 70, ell((qk[0] + qa[0]) / 2, Math.max(qk[1], qa[1]) + 0.03 * u, Math.abs(qa[0] - qk[0]) / 2 + 0.12 * u, 0.05 * u, 16), 0.15, 0.2);
  const shin: Pt[] = [[qk[0] + nn[0] * wk, qk[1] + nn[1] * wk], [qa[0] + nn[0] * wa, qa[1] + nn[1] * wa], [qa[0] - nn[0] * wa, qa[1] - nn[1] * wa], [qk[0] - nn[0] * wk, qk[1] - nn[1] * wk]];
  hardFill(p, seed + 1, pants, shin);
  inkLine(p, seed + 2, shin, {color: mixColor(pants, C.ink, 0.6), weight: 0.8});
  const fl = Math.hypot(qt[0] - qa[0], qt[1] - qa[1]);
  const foot = ell((qa[0] + qt[0]) / 2, (qa[1] + qt[1]) / 2, Math.max(fl / 2, 0.06 * u), 0.04 * u, 14, Math.atan2(qt[1] - qa[1], qt[0] - qa[0]));
  hardFill(p, seed + 3, skin, foot);
  inkLine(p, seed + 4, foot, {color: mixColor(skin, C.ink, 0.55), weight: 0.7});
  // the sole, turned back (+fwd away), a paler band on the far half of the foot
  hardFill(p, seed + 5, mixColor(skin, '#fff1e0', 0.35), ell(qt[0] * 0.6 + qa[0] * 0.4, qt[1] * 0.6 + qa[1] * 0.4, Math.max(fl / 3, 0.035 * u), 0.022 * u, 12, Math.atan2(qt[1] - qa[1], qt[0] - qa[0])));
};


/** HK0 look reference (A03): the buckling left thigh and knee painted over a kit figure whose left leg is folded away (`legKick`), so the knee
 *  reads as bending outward like a deck chair. hip/knee/foot in world metres. */
const buckleLeg = (p: Painter, c: YCam, seed: number, hip: V3, knee: V3, foot: V3, pants: string) => {
  const h = camPoint(c, hip), k = camPoint(c, knee), f = camPoint(c, foot);
  if (!h || !k || !f) return;
  const uh = camUnit(c, hip), uk = camUnit(c, knee), uf = camUnit(c, foot);
  const seg = (a: Pt, b: Pt, wa: number, wb: number): Pt[] => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l; return [[a[0] + nx * wa, a[1] + ny * wa], [b[0] + nx * wb, b[1] + ny * wb], [b[0] - nx * wb, b[1] - ny * wb], [a[0] - nx * wa, a[1] - ny * wa]]; };
  const shin = seg(k, f, 0.06 * uk, 0.045 * uf), thigh = seg(h, k, 0.085 * uh, 0.068 * uk);
  const dark = mixColor(pants, '#000000', 0.25);
  hardFill(p, seed, dark, shin); inkLine(p, seed + 1, shin, {color: mixColor(pants, C.ink, 0.6), weight: 0.8});
  hardFill(p, seed + 2, pants, thigh); hardFill(p, seed + 3, pants, ell(k[0], k[1], 0.07 * uk, 0.07 * uk, 14));
  inkLine(p, seed + 4, [...thigh.slice(0, 2), ...ell(k[0], k[1], 0.07 * uk, 0.07 * uk, 14).slice(0, 8), ...thigh.slice(2)], {color: mixColor(pants, C.ink, 0.6), weight: 0.9, closed: false});
  inkLine(p, seed + 5, [[k[0] - 0.03 * uk, k[1] - 0.02 * uk], [k[0] + 0.02 * uk, k[1] + 0.03 * uk]], {closed: false, weight: 0.7, color: mixColor(pants, C.ink, 0.5)}); // knee crease
};

// ------------------------------------------------------------------------------------------------------------------- props
/** สำรับ (A05 look): round brass tray Ø 0.45, covered rice bowl, two lidded dishes, a glass of water, a fruit plate; no steam (VD40-11). */
export const paintTray = (p: Painter, c: YCam, seed: number, ctr: V3, lit = 1): {w: number; y: number} | null => {
  const R = 0.225, rim = 0.04;
  const top = flatCircle(c, ctr, R, 28), bot = flatCircle(c, add(ctr, [0, -rim, 0]), R * 0.97, 28);
  if (top.length < 3 || bot.length < 3) return null;
  const hullPts = [...bot, ...top];
  const xs = hullPts.map((q) => q[0]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs);
  const band: Pt[] = [...bot.filter((q) => q[1] >= camPoint(c, ctr)![1] - 2).sort((a, b) => a[0] - b[0]), ...top.filter((q) => q[1] >= camPoint(c, ctr)![1] - 2).sort((a, b) => b[0] - a[0])];
  void band; hardFill(p, seed, C.brassDark, hullOf(hullPts));
  hardFill(p, seed + 1, mixColor(C.brass, C.brassLit, 0.35 * lit), top);
  hardFill(p, seed + 2, mixColor(C.brass, C.brassDark, 0.25), flatCircle(c, add(ctr, [0, 0.002, 0]), R * 0.8, 24));
  inkLine(p, seed + 3, top, {color: mixColor(C.brassDark, C.ink, 0.4), weight: 0.8});
  // things on the tray, back to front from the camera
  const items: {at: V3; kind: 'bowl' | 'dish' | 'glass' | 'fruit'}[] = [
    {at: [0, 0, 0] as V3, kind: 'bowl' as const}, {at: [0.12, 0, 0.08] as V3, kind: 'dish' as const}, {at: [-0.12, 0, 0.07] as V3, kind: 'dish' as const}, {at: [0.1, 0, -0.1] as V3, kind: 'glass' as const}, {at: [-0.1, 0, -0.1] as V3, kind: 'fruit' as const},
  ].map((it) => ({...it, at: add(ctr, it.at)}));
  const near = (v: V3) => Math.hypot(v[0] - c.x, v[2] - c.z);
  items.sort((a, b) => near(b.at) - near(a.at)).forEach((it, i) => {
    const s = seed + 10 + i * 6, base = it.at;
    if (it.kind === 'bowl') {
      const r = 0.065, h = 0.06, rim0 = flatCircle(c, add(base, [0, h, 0]), r, 18), foot = flatCircle(c, base, r * 0.55, 14);
      hardFill(p, s, '#e8e2d2', [...foot, ...rim0].length ? hullOf([...foot, ...rim0]) : rim0);
      const lid = camPoint(c, add(base, [0, h + 0.035, 0]));
      if (lid) hardFill(p, s + 1, '#f4efe2', [...rim0.filter((q) => q[1] <= lid[1] + 999), lid].length > 3 ? hullOf([...rim0, lid]) : rim0);
      const kn = camPoint(c, add(base, [0, h + 0.045, 0]));
      if (kn) hardFill(p, s + 2, C.brassDark, ell(kn[0], kn[1], 0.012 * camUnit(c, base), 0.008 * camUnit(c, base), 10));
      inkLine(p, s + 3, hullOf([...foot, ...rim0, ...(lid ? [lid] : [])]), {color: '#8a7f6a', weight: 0.6});
    } else if (it.kind === 'dish') {
      const r = 0.045, rim0 = flatCircle(c, add(base, [0, 0.025, 0]), r, 14), foot = flatCircle(c, base, r * 0.7, 12), dome = camPoint(c, add(base, [0, 0.05, 0]));
      const pts = hullOf([...foot, ...rim0, ...(dome ? [dome] : [])]);
      hardFill(p, s, '#eadfc8', pts);
      inkLine(p, s + 1, pts, {color: '#8a7f6a', weight: 0.55});
    } else if (it.kind === 'glass') {
      const r = 0.032, h = 0.12, topR = flatCircle(c, add(base, [0, h, 0]), r, 12), foot = flatCircle(c, base, r * 0.85, 12), water = flatCircle(c, add(base, [0, h * 0.75, 0]), r * 0.97, 12);
      washAt(p, s, '#d9ecf0', 150, hullOf([...foot, ...topR]), 0.05, 0.1);
      washAt(p, s + 1, '#a9cdd6', 120, hullOf([...foot, ...water]), 0.05, 0.1);
      inkLine(p, s + 2, hullOf([...foot, ...topR]), {color: '#7a9aa2', weight: 0.5});
    } else {
      const plate = flatCircle(c, add(base, [0, 0.01, 0]), 0.06, 14);
      hardFill(p, s, '#f2ede0', plate);
      [[-0.02, 0.0, '#e9a23b'], [0.02, 0.01, '#f0c25a'], [0.0, -0.02, '#7aa34a']].forEach(([dx, dz, col], k) => {
        const q = camPoint(c, add(base, [dx as number, 0.03, dz as number]));
        if (q) hardFill(p, s + 1 + k, col as string, ell(q[0], q[1], 0.022 * camUnit(c, base), 0.016 * camUnit(c, base), 10));
      });
    }
  });
  const q0 = camPoint(c, ctr);
  return q0 ? {w: Math.round(x1 - x0), y: Math.round(q0[1])} : null;
};
const hullOf = (pts: Pt[]): Pt[] => {
  const s = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  if (s.length < 3) return s;
  const cr = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: Pt[] = [], hi: Pt[] = [];
  for (const q of s) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of [...s].reverse()) { while (hi.length >= 2 && cr(hi[hi.length - 2], hi[hi.length - 1], q) <= 0) hi.pop(); hi.push(q); }
  return [...lo.slice(0, -1), ...hi.slice(0, -1)];
};

/** Wall clock (A09 look): white face, black tick marks, no numerals (VD40-05/VD40-10), at `h`:`m`. On the back wall (z plane). */
const paintClock = (p: Painter, c: YCam, seed: number, ctr: V3, h: number, m: number) => {
  const R = 0.18, ring = (r: number, n = 28): Pt[] | null => poly(c, Array.from({length: n}, (_, i): V3 => [ctr[0] + r * Math.cos((i / n) * 6.283), ctr[1] + r * Math.sin((i / n) * 6.283), ctr[2]]));
  const o = ring(R), f = ring(R * 0.86);
  if (!o || !f) return;
  washAt(p, seed, '#5a4a38', 50, o.map(([x, y]) => [x + 5, y + 7] as Pt), 0.1, 0.2);
  hardFill(p, seed + 1, '#6b4a2e', o); hardFill(p, seed + 2, '#f8f5ee', f);
  // tick marks: at the face plane, the hand angle measured clockwise from 12 as seen from the camera side (+z wall seen from -z: mirror x)
  const mir = c.z < ctr[2] ? -1 : 1;
  const pt = (a: number, r: number): V3 => [ctr[0] + mir * r * Math.sin(a), ctr[1] + r * Math.cos(a), ctr[2] - 0.005];
  for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283, q = poly(c, [pt(a, R * 0.78), pt(a, R * (i % 3 === 0 ? 0.62 : 0.7))]); if (q) inkLine(p, seed + 10 + i, q, {closed: false, weight: i % 3 === 0 ? 1.1 : 0.6, color: '#1e1a18'}); }
  const hm = poly(c, [pt(0, 0), pt(((h % 12) + m / 60) / 12 * 6.283, R * 0.42)]), mm = poly(c, [pt(0, 0), pt((m / 60) * 6.283, R * 0.66)]);
  if (hm) inkLine(p, seed + 30, hm, {closed: false, weight: 1.7, color: '#1e1a18'});
  if (mm) inkLine(p, seed + 31, mm, {closed: false, weight: 1.1, color: '#1e1a18'});
};

/** Slat sun stripes on the floor (VD40 set plan light): sun from +x at 22 deg, louvre gap bands at window heights 0.6..2.2 m. */
const SUN_TAN = Math.tan(22 * DEG);
const floorStripes = (p: Painter, c: YCam, seed: number, z0: number, z1: number, xMin: number, xMax: number, y = 0.002, op = 95) => {
  for (let h = 0.62, i = 0; h < 2.2; h += 0.12, i++) {
    const xa = 3.2 - (h - y) / SUN_TAN, xb = 3.2 - (h + 0.05 - y) / SUN_TAN; // the light band on the plane y between the slat gap edges
    const x0 = Math.max(xMin, Math.min(xa, xb)), x1 = Math.min(xMax, Math.max(xa, xb));
    if (x1 <= x0) continue;
    wWash(p, c, seed + i, C.sun, op, qy(y, x0, x1, z0, z1), 0.08, 0.15);
  }
};

// ------------------------------------------------------------------------------------------------------------------- SET-HOME (A01 look)
type HomeOpts = {clock: [number, number]; monks: boolean; extra?: Item[]; morning?: number};
export const paintHome = (p: Painter, c: YCam, o: HomeOpts) => {
  const S = 40000;
  // ceiling, walls, floor (back to front is safe here: the room is convex and every face is a plane at its edge)
  wFill(p, c, S, C.ceiling, qy(2.8, -3.2, 3.2, -4.0, 3.0));
  wFill(p, c, S + 1, mixColor(C.plaster, C.fill, 0.12), qz(-4.0, -3.2, 3.2, 0, 2.8)); // monks' wall
  wFill(p, c, S + 2, C.plasterShade, qz(3.0, -3.2, 3.2, 0, 2.8)); // back wall, a step darker (fill light only)
  wFill(p, c, S + 3, mixColor(C.plasterShade, C.fill, 0.2), qx(-3.2, 0, 2.8, -4.0, 3.0)); // left wall
  wFill(p, c, S + 4, mixColor(C.plaster, C.sun, 0.25), qx(3.2, 0, 2.8, -4.0, 3.0)); // window wall (inside lit by bounce)
  // wall stains and the pale band where a cabinet stood (UT12; at the wall's value, UT12a)
  wWash(p, c, S + 5, C.stain, 45, qz(2.995, -0.9, 0.3, 0.0, 1.9), 0.3, 0.6);
  wWash(p, c, S + 6, mixColor(C.plasterShade, '#fff6e2', 0.35), 70, qz(2.99, -1.1, -0.15, 0.0, 1.85), 0.1, 0.3);
  wWash(p, c, S + 7, C.stain, 35, qz(-3.995, -3.0, 3.0, 0.0, 0.5), 0.3, 0.6);
  wWash(p, c, S + 8, C.stain, 30, qx(-3.195, 0, 0.45, -4.0, 3.0), 0.3, 0.6);
  // floor: teak planks along x, wear paths
  wFill(p, c, S + 9, C.teak, qy(0, -3.2, 3.2, -4.0, 3.0));
  for (let z = -4.0, i = 0; z < 3.0; z += 0.15, i++) {
    if (i % 3 === 1) wFill(p, c, S + 20 + i, mixColor(C.teak, C.teakLight, 0.18), qy(0.0005, -3.2, 3.2, z, z + 0.15));
    const q = poly(c, [[-3.2, 0.001, z], [3.2, 0.001, z]]);
    if (q && Math.hypot(c.z - z, 0) > 0.4) inkLine(p, S + 80 + i, q, {closed: false, weight: 0.45, color: C.teakDark, still: true});
  }
  wWash(p, c, S + 130, C.teakLight, 60, qy(0.0008, -3.0, 3.0, 1.6, 2.6), 0.35, 0.5);
  // back wall dressing: doorway with a cotton curtain, side table with thermos and bowls, portrait, cabinet, clock
  wFill(p, c, S + 140, '#c9b28a', qz(2.99, -2.85, -1.95, 0, 2.1));
  wFill(p, c, S + 141, '#e3d6b8', qz(2.985, -2.82, -1.98, 0.25, 2.06));
  for (let k = 0; k < 4; k++) wWash(p, c, S + 142 + k, '#cdbb96', 60, qz(2.98, -2.78 + k * 0.2, -2.7 + k * 0.2, 0.25, 2.04), 0.1, 0.2);
  paintBox(p, c, S + 150, {x0: -3.0, x1: -2.4, y0: 0, y1: 0.55, z0: 2.4, z1: 2.85}, C.teakDark, {}, {ink: true});
  const thermos = camPoint(c, [-2.85, 0.55, 2.6]), th2 = camPoint(c, [-2.85, 0.82, 2.6]);
  if (thermos && th2) { const u = camUnit(c, [-2.85, 0.6, 2.6]); hardFill(p, S + 160, '#c0473a', [[thermos[0] - 0.05 * u, thermos[1]], [thermos[0] + 0.05 * u, thermos[1]], [th2[0] + 0.045 * u, th2[1]], [th2[0] - 0.045 * u, th2[1]]]); }
  for (let k = 0; k < 4; k++) { const b = flatCircle(c, [-2.6, 0.56 + k * 0.03, 2.62], 0.07, 12); if (b.length > 2) hardFill(p, S + 165 + k, k % 2 ? '#f1ece0' : '#e6dfcf', b); }
  wFill(p, c, S + 170, '#6b4a2e', qz(2.985, 0.35, 0.85, 1.4, 2.1));
  wFill(p, c, S + 171, '#d9cbb0', qz(2.98, 0.4, 0.8, 1.45, 2.05));
  wWash(p, c, S + 172, '#b39b7d', 120, qz(2.975, 0.48, 0.58, 1.55, 1.85), 0.1, 0.2); // two figures in the wedding portrait (shapes only)
  wWash(p, c, S + 173, '#a8907a', 120, qz(2.975, 0.62, 0.72, 1.55, 1.88), 0.1, 0.2);
  paintBox(p, c, S + 180, {x0: 1.3, x1: 2.5, y0: 0, y1: 1.8, z0: 2.55, z1: 2.95}, C.teakDark, {}, {ink: true});
  for (let r = 0; r < 3; r++) {
    wFill(p, c, S + 190 + r, '#b9c4c4', qz(2.545, 1.38, 2.42, 0.75 + r * 0.33, 1.02 + r * 0.33));
    for (let k = 0; k < 4; k++) { const q = camPoint(c, [1.55 + k * 0.28, 0.9 + r * 0.33, 2.6]); if (q) hardFill(p, S + 200 + r * 5 + k, '#f1ece0', ell(q[0], q[1], 0.08 * camUnit(c, [1.55, 0.9, 2.6]), 0.09 * camUnit(c, [1.55, 0.9, 2.6]), 12)); }
  }
  paintClock(p, c, S + 230, [-1.6, 1.95, 2.97], o.clock[0], o.clock[1]);
  // standing fan (off) in the back corner
  const fan = camPoint(c, [2.7, 1.15, 2.3]), fb = camPoint(c, [2.7, 0, 2.3]);
  if (fan && fb) { const u = camUnit(c, [2.7, 1.0, 2.3]); inkLine(p, S + 260, [fb, fan], {closed: false, weight: 1.2, color: '#5a5c60'}); hardFill(p, S + 261, '#d7dcdc', ell(fan[0], fan[1], 0.2 * u, 0.2 * u, 16)); inkLine(p, S + 262, ell(fan[0], fan[1], 0.2 * u, 0.2 * u, 16), {weight: 0.7, color: '#5a5c60'}); }
  // window wall: three louvred teak windows with slats, sun glow through the gaps
  for (const zc of [-2.4, -0.6, 1.2]) {
    wFill(p, c, S + 300 + zc * 10, C.teakDark, qx(3.195, 0.55, 2.25, zc - 0.5, zc + 0.5));
    wFill(p, c, S + 301 + zc * 10, '#fff1cf', qx(3.19, 0.6, 2.2, zc - 0.45, zc + 0.45));
    for (let h = 0.62; h < 2.2; h += 0.12) wFill(p, c, S + 302 + zc * 10 + h * 100, '#8a5a32', qx(3.185, h + 0.05, h + 0.12, zc - 0.45, zc + 0.45));
  }
  // porch doorway on the left wall, daylight beyond; jasmine garland
  wFill(p, c, S + 340, '#f4f1e4', qx(-3.195, 0, 2.1, -1.45, -0.55));
  wWash(p, c, S + 341, C.fill, 90, qx(-3.19, 0, 2.1, -1.45, -0.55), 0.2, 0.3);
  const gar = poly(c, [[-3.18, 1.9, -0.5], [-3.18, 1.4, -0.45], [-3.18, 1.9, -0.4]]);
  if (gar) inkLine(p, S + 342, gar, {closed: false, weight: 2.2, color: '#f5f2e6'});
  // monks' end: platform with a white cloth, cushions, altar with the Buddha image, the white thread, and the three monks (VD40-07)
  wFill(p, c, S + 400, C.cloth, qy(0.12, -1.2, 2.0, -3.9, -3.0));
  wFill(p, c, S + 401, mixColor(C.cloth, '#b9b2a0', 0.25), qz(-3.0, -1.2, 2.0, 0, 0.12));
  [-0.6, 0.4, 1.4].forEach((x, i) => wFill(p, c, S + 402 + i, '#c9a46a', qy(0.125, x - 0.3, x + 0.3, -3.75, -3.15)));
  const altar = [[1.25, 0.3, 0.25], [1.0, 0.45, 0.4], [0.75, 0.6, 0.55], [0.5, 0.75, 0.7], [0.25, 0.9, 0.85]];
  altar.forEach(([y1, w, d], i) => paintBox(p, c, S + 410 + i * 6, {x0: -2.3 - w / 2 - (4 - i) * 0.0, x1: -2.3 + w / 2, y0: 0, y1: y1 as number, z0: -3.5 - (d as number) / 2, z1: -3.5 + (d as number) / 2}, i === 0 ? '#9b2f2a' : '#a8742f', {}, {ink: true}));
  const bud = camPoint(c, [-2.3, 1.25, -3.5]);
  if (bud) {
    const u = camUnit(c, [-2.3, 1.4, -3.5]);
    washAt(p, S + 450, '#fff0b8', 70, ell(bud[0], bud[1] - 0.2 * u, 0.3 * u, 0.3 * u, 18), 0.4, 0.3);
    hardFill(p, S + 451, '#d9ab3e', [[bud[0] - 0.14 * u, bud[1]], [bud[0] + 0.14 * u, bud[1]], [bud[0] + 0.1 * u, bud[1] - 0.12 * u], [bud[0] + 0.05 * u, bud[1] - 0.24 * u], [bud[0] - 0.05 * u, bud[1] - 0.24 * u], [bud[0] - 0.1 * u, bud[1] - 0.12 * u]]);
    hardFill(p, S + 452, '#e3b84a', ell(bud[0], bud[1] - 0.29 * u, 0.05 * u, 0.06 * u, 12));
    hardFill(p, S + 453, '#c9993a', ell(bud[0], bud[1] - 0.36 * u, 0.02 * u, 0.03 * u, 8));
    [-1, 1].forEach((sg, k) => { const v = camPoint(c, [-2.3 + sg * 0.2, 1.1, -3.4]); if (v) { inkLine(p, S + 460 + k, [[v[0], v[1]], [v[0], v[1] - 0.18 * u]], {closed: false, weight: 0.8, color: '#4f6b3a'}); hardFill(p, S + 462 + k, k ? '#f2d25a' : '#f6f1e4', ell(v[0], v[1] - 0.2 * u, 0.06 * u, 0.05 * u, 12)); } });
  }
  const thread = poly(c, [[-2.3, 1.0, -3.9], [-1.4, 0.9, -3.9], [-0.6, 0.55, -3.35], [0.4, 0.55, -3.35], [1.4, 0.55, -3.35]]);
  if (thread) inkLine(p, S + 470, thread, {closed: false, weight: 0.6, color: '#fbfaf4', curve: 0.3});
  // family mat: woven reed, pale straw with faded red bands, a contact shadow at its edge
  wWash(p, c, S + 480, '#4a3020', 55, qy(0.001, -0.97, 1.67, -0.12, 1.62), 0.2, 0.2);
  wFill(p, c, S + 481, C.mat, qy(0.004, -0.95, 1.65, -0.1, 1.6));
  [0.05, 1.45].forEach((z, i) => wFill(p, c, S + 482 + i, mixColor(C.matBand, C.mat, 0.35), qy(0.005, -0.95, 1.65, z, z + 0.06)));
  for (let x = -0.9, i = 0; x < 1.65; x += 0.09, i++) { const q = poly(c, [[x, 0.006, -0.1], [x, 0.006, 1.6]]); if (q && i % 2) inkLine(p, S + 490 + i, q, {closed: false, weight: 0.35, color: '#c4ae78', still: true}); }
  floorStripes(p, c, S + 560, 0.75, 1.65, -3.2, 3.2, 0.006, 85 * (o.morning ?? 1));
  floorStripes(p, c, S + 600, -1.05, -0.15, -3.2, 3.2, 0.006, 70 * (o.morning ?? 1));
  floorStripes(p, c, S + 640, -2.85, -1.95, -3.2, 3.2, 0.002, 60 * (o.morning ?? 1));
  const items: Item[] = [...(o.extra ?? [])];
  if (o.monks) [-0.6, 0.4, 1.4].forEach((x, i) => items.push({at: [x, 0.12, -3.45], draw: (q, cc) => {
    const at: V3 = [x, 0.12, -3.45], chest = camPoint(cc, [x, 0.78, -3.32]);
    fig(q, cc, MONKS[i], {at, view: 'front', pose: 'P34', face: 'neutral', faceState: {eyes: 'half', look: [0, 0.6]}, t: 0, seed: 4021 + i * 13, shadow: {op: 35},
      fig: chest ? {rArm: {to: [chest[0] - 2, chest[1]], exact: true}, lArm: {to: [chest[0] + 2, chest[1]], exact: true}} : {}}, 'LF-WIDE', `monk ${i + 1}`);
  }}));
  paintSorted(p, c, items);
};

// ------------------------------------------------------------------------------------------------------------------- LF-FRONT
/** LF-FRONT, B01-SH01 frame 0 (HK0): FRONT camera start of the push; James half up, tray level at frame centre, left knee buckling (look
 *  reference: kit standing legs with `crouch` and the left leg folded away, the buckling thigh painted over it; the motion is A03). The father's white sleeve as a sliver at the left edge. Clock 8:40. */
export const LF_FRONT_CAM = ycam(-0.6, 0.8, -1.35, 180, 1150, 690);
const lfFront = (): LookDef => {
  const c = LF_FRONT_CAM, id = 'LF-FRONT', t = 0;
  const jAt: V3 = [-0.6, 0, 0.8], tray: V3 = [-0.6, 0.95, 0.5];
  const items: Item[] = [
    {at: [0.4, 0, 0.9], draw: (q, cc) => {
      foldShins(q, cc, 4101, [0.4, 0, 0.9], [0, -1], [1, 0], FATHER.outfit.pants, FATHER.head.skin);
      fig(q, cc, FATHER, {at: [0.4, 0, 0.9], view: 'front', pose: 'P34', face: 'neutral', t, seed: 4110}, id, 'father');
    }},
    {at: jAt, draw: (q, cc) => {
      const rr = camPoint(cc, add(tray, [0.215, 0.0, 0.02])), ll = camPoint(cc, add(tray, [-0.215, 0.0, 0.02]));
      fig(q, cc, JAMES, {at: jAt, view: 'front', pose: 'P26', face: 'scared', faceState: {mouth: 'talk', open: 0.3, look: [-0.45, 0.65]}, t, seed: 4120, tint: {to: '#fff3da', u: 0.06},
        fig: {crouch: 0.45, legKick: {l: {hip: 85, knee: 5}}, ...(rr && ll ? {rArm: {to: rr, exact: true}, lArm: {to: ll, exact: true}} : {})}}, id, 'james');
      buckleLeg(q, cc, 4180, [-0.69, 0.53, 0.8], [-0.95, 0.27, 0.66], [-0.82, 0.04, 1.0], JAMES.outfit.pants);
      const m = paintTray(q, cc, 4200, tray, 1.2);
      if (m) rec(id, {'tray w px': m.w, 'tray centre y': m.y});
      // thumbs over the rim (the grip reads; five-finger hands are Boss's A10 / hand3d item)
      [rr, ll].forEach((h, k) => { if (h) { const u = camUnit(cc, tray); hardFill(q, 4260 + k, JAMES.head.skin, ell(h[0] + (k ? -1 : 1) * 0.02 * u, h[1] - 0.012 * u, 0.028 * u, 0.016 * u, 10)); } });
    }},
  ];
  return {shot: 'B01-SH01', t, paper: C.plaster, caption: 'ขาชา…', paint: (p) => paintHome(p, c, {clock: [8, 40], monks: false, extra: items})};
};

// ------------------------------------------------------------------------------------------------------------------- LF-WIDE
/** LF-WIDE, B01-SH04: the one establishing wide from behind the family toward the monks and the altar. Deviation: pos (0.35, 1.35, 2.60) -> (0.25, 1.60, 2.90) and
 *  hy 760 -> 700, so all three family backs are in frame and so the family's heads sit below the monks' platform line and never cover a monk (the storyboard's open check). Clock 8:00. */
export const LF_WIDE_CAM = ycam(0.33, 1.85, 2.9, 0, 850, 665);
const lfWide = (): LookDef => {
  const c = LF_WIDE_CAM, id = 'LF-WIDE', t = 0;
  const fam: [CastDef, V3, string][] = [[JAMES, [-0.6, 0, 0.9], 'james back'], [FATHER, [0.4, 0, 0.9], 'father back'], [MOTHER, [1.35, 0, 0.8], 'mother back']];
  const items: Item[] = [
    ...[[-0.6, 0.35], [0.4, 0.35], [1.35, 0.3]].map(([x, z], i): Item => ({at: [x, 0, z], bias: 0.3, draw: (q, cc) => { paintTray(q, cc, 4300 + i * 100, [x, 0.04, z], 0.6); }})),
    ...fam.map(([def, at, key], i): Item => ({at, draw: (q, cc) => fig(q, cc, def, {at, view: 'back', pose: 'P34', face: 'neutral', t, seed: 4400 + i * 17, tint: {to: C.sun, u: 0.05}}, id, key)})),
  ];
  return {shot: 'B01-SH04', t, paper: C.plaster, caption: 'ย้อนไปสี่สิบนาทีก่อน…', paint: (p) => paintHome(p, c, {clock: [8, 0], monks: true, extra: items, morning: 0.85})};
};

// ------------------------------------------------------------------------------------------------------------------- LF-SOFA (SET-SOFA, A08 look)
/** LF-SOFA, B02-SH02: James in lounge clothes folded on a sinking sofa cushion, smug; phone ring timer on the arm (no digits); TV glow from
 *  the camera side (cool), warm lamp left. Storyboard camera mid-push. */
export const LF_SOFA_CAM = ycam(0, 0.9, 1.45, 0, 1100, 820);
const lfSofa = (): LookDef => {
  const c = LF_SOFA_CAM, id = 'LF-SOFA', t = 0, S = 47000;
  return {shot: 'B02-SH02', t, paper: '#cfd6dc', caption: 'บนโซฟา', paint: (p) => {
    wFill(p, c, S, '#c9c4b8', qz(-1.4, -3, 3, 0, 2.8));
    wWash(p, c, S + 1, '#9cb6d8', 70, qz(-1.395, -3, 3, 0, 2.8), 0.3, 0.3);
    wFill(p, c, S + 2, '#8a6a4c', qy(0, -3, 3, -1.4, 2));
    wWash(p, c, S + 3, '#5c7898', 45, qy(0.001, -3, 3, -1.4, 2), 0.3, 0.3);
    wFill(p, c, S + 4, '#b3c2c9', qz(-1.39, 0.5, 1.3, 1.2, 1.8)); // a poster, no text
    wWash(p, c, S + 5, '#e6a85a', 80, qz(-1.385, 0.6, 1.2, 1.3, 1.7), 0.2, 0.3);
    // floor lamp, warm pool
    const lb = camPoint(c, [-1.2, 0, -0.6]), lt = camPoint(c, [-1.2, 1.5, -0.6]);
    if (lb && lt) { const u = camUnit(c, [-1.2, 1.5, -0.6]); washAt(p, S + 6, '#ffd59a', 45, ell(lt[0], lt[1] + 0.25 * u, 0.45 * u, 0.55 * u, 20), 0.6, 0.3); inkLine(p, S + 7, [lb, lt], {closed: false, weight: 1.1, color: '#3c3430'}); hardFill(p, S + 8, '#f3dcae', [[lt[0] - 0.16 * u, lt[1] + 0.12 * u], [lt[0] + 0.16 * u, lt[1] + 0.12 * u], [lt[0] + 0.1 * u, lt[1] - 0.1 * u], [lt[0] - 0.1 * u, lt[1] - 0.1 * u]]); }
    // sofa 2.0 x 0.9, seat 0.45, deep cushions, a mustard throw; the middle cushion sinks 0.08 under James
    const SOFA = '#6f7f8f';
    paintBox(p, c, S + 10, {x0: -1.0, x1: 1.0, y0: 0, y1: 0.85, z0: -0.9, z1: -0.65}, SOFA, {}, {ink: true}); // back
    paintBox(p, c, S + 20, {x0: -1.0, x1: 1.0, y0: 0.08, y1: 0.3, z0: -0.9, z1: 0}, mixColor(SOFA, '#2a2a30', 0.2), {}, {ink: true}); // base
    paintBox(p, c, S + 30, {x0: -0.95, x1: -0.35, y0: 0.3, y1: 0.45, z0: -0.65, z1: 0}, mixColor(SOFA, '#ffffff', 0.08), {}, {ink: true});
    paintBox(p, c, S + 40, {x0: 0.35, x1: 0.95, y0: 0.3, y1: 0.45, z0: -0.65, z1: 0}, mixColor(SOFA, '#ffffff', 0.08), {}, {ink: true});
    paintBox(p, c, S + 50, {x0: -0.35, x1: 0.35, y0: 0.3, y1: 0.37, z0: -0.65, z1: 0}, mixColor(SOFA, '#ffffff', 0.04), {}, {ink: true}); // sunk
    wWash(p, c, S + 60, '#d3a43a', 220, [[0.45, 0.86, -0.78], [0.95, 0.86, -0.78], [0.95, 0.2, -0.05], [0.55, 0.3, -0.1]], 0.1, 0.2); // throw
    paintBox(p, c, S + 70, {x0: -1.15, x1: -0.95, y0: 0.08, y1: 0.62, z0: -0.9, z1: 0.02}, SOFA, {}, {ink: true}); // arms
    paintBox(p, c, S + 80, {x0: 0.95, x1: 1.15, y0: 0.08, y1: 0.62, z0: -0.9, z1: 0.02}, SOFA, {}, {ink: true});
    // phone on the right arm with a ring timer (kit timer-ring look: dark disc, yellow arc closing; no digits)
    const ph = poly(c, [[0.98, 0.622, -0.28], [1.12, 0.622, -0.28], [1.12, 0.622, -0.12], [0.98, 0.622, -0.12]]);
    if (ph) { hardFill(p, S + 90, '#0b1020', ph); const m = camPoint(c, [1.05, 0.623, -0.2]); if (m) { const u = camUnit(c, [1.05, 0.62, -0.2]); const arc: Pt[] = Array.from({length: 22}, (_, i) => { const a = -Math.PI / 2 + (i / 21) * 6.0; return [m[0] + 0.045 * u * Math.cos(a), m[1] + 0.02 * u * Math.sin(a)]; }); inkLine(p, S + 91, arc, {closed: false, weight: 1.4, color: '#ffd166'}); } }
    // snack bag
    const sb = camPoint(c, [-0.55, 0.45, -0.2]);
    if (sb) { const u = camUnit(c, [-0.55, 0.45, -0.2]); hardFill(p, S + 95, '#d8483a', [[sb[0] - 0.09 * u, sb[1]], [sb[0] + 0.1 * u, sb[1]], [sb[0] + 0.08 * u, sb[1] - 0.2 * u], [sb[0] - 0.07 * u, sb[1] - 0.21 * u]]); }
    const at: V3 = [0, 0.37, -0.38];
    fig(p, c, JAMES_LOUNGE, {at, view: 'front', pose: 'P34', face: 'smug', t, seed: 4501, tint: {to: '#bcd0ec', u: 0.08}, shadow: {op: 40}}, id, 'james');
    rec(id, {'seat y': Math.round(camPoint(c, [0, 0.37, 0])![1])});
  }};
};

// ------------------------------------------------------------------------------------------------------------------- LF-NERVE (INSERT-NERVE, A06)
/** LF-NERVE, B04-SH01 state A, end of the line: the folded shin and knee in outline on cream, one yellow nerve from the foot past the knee to a
 *  small brain; the line flattened at the pinch where the shin meets the floor, amber dots queued behind it, the line above dark, the brain dim.
 *  No vein, artery or blood (VD40-09). Fixed screen plane (set plan INSERT-NERVE). Label ภาพจำลองแบบง่าย is DOM chrome (look.tsx). */
const lfNerve = (): LookDef => ({shot: 'B04-SH01', t: 3.0, paper: '#f3e8d2', caption: 'ขาชาเพราะเส้นประสาทโดนทับ', insertLabel: 'ภาพจำลองแบบง่าย', paint: (p) => {
  const S = 48000, brown = '#7a5236';
  hardFill(p, S, '#f3e8d2', [[0, 0], [1080, 0], [1080, 1920], [0, 1920]]);
  washAt(p, S + 1, '#e9d9b8', 120, [[0, 1000], [1080, 1000], [1080, 1920], [0, 1920]], 0.1, 0.4); // floor
  inkLine(p, S + 2, [[40, 1000], [1040, 1000]], {closed: false, weight: 1.2, color: brown});
  // folded leg in soft outline, side view of a พับเพียบ: the thigh from the hip down to the knee (left), the shin lying on the floor going
  // back to the foot (right), the sole turned up at the end
  const cap = (a: Pt, b: Pt, wa: number, wb: number, n = 8): Pt[] => {
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), ang = Math.atan2(dy, dx), out: Pt[] = [];
    for (let i = 0; i <= n; i++) { const t = -Math.PI / 2 + (i / n) * Math.PI; out.push([b[0] + wb * Math.cos(ang + t), b[1] + wb * Math.sin(ang + t)]); }
    for (let i = 0; i <= n; i++) { const t = Math.PI / 2 + (i / n) * Math.PI; out.push([a[0] + wa * Math.cos(ang + t), a[1] + wa * Math.sin(ang + t)]); }
    void l; return out;
  };
  const thigh = cap([170, 690], [390, 880], 92, 70), shin = cap([400, 935], [830, 958], 62, 40), foot = cap([840, 965], [960, 925], 38, 26);
  [thigh, shin, foot].forEach((q, i) => { washAt(p, S + 3 + i * 2, '#f0d6b8', 160, q, 0.04, 0.15); });
  [thigh, shin, foot].forEach((q, i) => inkLine(p, S + 4 + i * 2, q, {weight: 1.6, color: brown, curve: 0.2}));
  inkLine(p, S + 12, [[20, 760], [120, 620]], {closed: false, weight: 1.2, color: brown}); // the hip runs off frame left
  // pressure: a soft dark wedge where the shin presses the floor
  washAt(p, S + 5, '#b8865a', 90, [[410, 1000], [520, 1000], [500, 975], [430, 970]], 0.1, 0.2);
  // nerve: foot -> along the shin -> pinch -> knee -> up the thigh -> brain
  const before: Pt[] = [[900, 948], [780, 955], [640, 950], [540, 948]], pinch: Pt[] = [[540, 948], [505, 978], [455, 978], [425, 940]];
  const after: Pt[] = [[425, 940], [380, 880], [290, 790], [200, 700], [230, 560], [360, 450], [470, 410]];
  inkLine(p, S + 6, before, {closed: false, weight: 4.2, color: '#f2c230', curve: 0.3, still: true});
  inkLine(p, S + 7, pinch, {closed: false, weight: 1.4, color: '#c79a20', curve: 0.2, still: true});
  inkLine(p, S + 8, after, {closed: false, weight: 3.2, color: '#9a8d70', curve: 0.35, still: true});
  // amber dots queued behind the pinch, bunching closer near it
  [0.0, 0.2, 0.36, 0.5, 0.61, 0.7, 0.77, 0.83, 0.88, 0.92].forEach((u, i) => {
    const x = 880 - u * 335, y = 952 - u * 4;
    hardFill(p, S + 20 + i, '#f08a24', ell(x, y - 2, 13, 13, 12));
    washAt(p, S + 40 + i, '#ffcf6a', 70, ell(x, y - 2, 24, 22, 12), 0.2, 0.2);
  });
  // brain, dim (simplified silhouette, folds as two curves)
  const br = ell(540, 330, 125, 92, 24);
  washAt(p, S + 60, '#cdbfae', 170, br, 0.05, 0.2);
  inkLine(p, S + 61, br, {weight: 1.6, color: '#8a7a68'});
  inkLine(p, S + 62, [[470, 290], [520, 320], [560, 290], [610, 330]], {closed: false, weight: 0.9, color: '#9a8a76'});
  inkLine(p, S + 63, [[460, 360], [520, 380], [580, 355], [620, 375]], {closed: false, weight: 0.9, color: '#9a8a76'});
  rec('LF-NERVE', {'pinch at': '455-540,925-968', 'dots': 10, 'brain y': '238-422'});
}});

// ------------------------------------------------------------------------------------------------------------------- element sheets
/** A 2x2 (or 3x2) sheet: one camera per cell by shifting the picture centre (cx, hy) of the same lens; figures stand at the origin. */
const cellCam = (col: number, row: number, cols: number, d = 3.2, f = 1350, eye = 0.7, yaw = 0): YCam => {
  const cw = 1080 / cols;
  return {...ycam(0, eye, d, yaw, f, 520 + row * 860), cx: -540 + cw * (col + 0.5)};
};
const sheetFloor = (p: Painter, c: YCam, seed: number) => {
  const pts = poly(c, qy(0, -0.9, 0.9, -0.6, 0.6));
  if (pts) { hardFill(p, seed, C.mat, pts); inkLine(p, seed + 1, pts, {weight: 0.6, color: '#c4ae78'}); }
};
type Cell = {label: string; draw: (p: Painter, c: YCam, k: number) => void};
const sheet = (id: string, shot: string, cells: Cell[], cols = 2): LookDef => ({shot, t: 0, paper: '#efe6d4', sheet: true,
  labels: cells.map((q, i) => ({x: 20 + (i % cols) * (1080 / cols), y: 110 + Math.floor(i / cols) * 860, text: q.label})),
  paint: (p) => {
    hardFill(p, 49000, '#efe6d4', [[0, 0], [1080, 0], [1080, 1920], [0, 1920]]);
    cells.forEach((q, i) => { const c = cellCam(i % cols, Math.floor(i / cols), cols); sheetFloor(p, c, 49100 + i * 10); q.draw(p, c, i); });
    rec(id, {cells: cells.length});
  }});

const ckPhapphiap = (): LookDef => sheet('CK-PHAPPHIAP', 'A02', [
  {label: 'A02 หน้า (คุกเข่า ยังไม่พับขา; Boss พับเพียบ) · needs Boss build', draw: (p, c) => { fig(p, c, JAMES, {at: [0, 0, 0], view: 'front', pose: 'P34', face: 'happy', t: 0, seed: 4601}, 'CK-PHAPPHIAP', 'front'); }},
  {label: 'A02 หลัง · needs Boss build', draw: (p, c) => { fig(p, c, JAMES, {at: [0, 0, 0], view: 'back', pose: 'P34', t: 0, seed: 4602}, 'CK-PHAPPHIAP', 'back'); }},
  {label: 'A02 ข้างซ้าย · needs Boss build', draw: (p, c) => { fig(p, c, JAMES, {at: [0, 0, 0], view: 'left', pose: 'P34', face: 'happy', t: 0, seed: 4603}, 'CK-PHAPPHIAP', 'left'); }},
  {label: 'A02 พระ ไหว้ (หน้า) · needs Boss build', draw: (p, c) => { const ch = camPoint(c, [0, 0.66, 0.13]); fig(p, c, MONKS[1], {at: [0, 0, 0], view: 'front', pose: 'P34', face: 'neutral', faceState: {eyes: 'half'}, t: 0, seed: 4604, fig: ch ? {rArm: {to: [ch[0] - 2, ch[1]], exact: true}, lArm: {to: [ch[0] + 2, ch[1]], exact: true}} : {}}, 'CK-PHAPPHIAP', 'monk wai'); }},
]);

const trayArms = (c: YCam, tray: V3) => { const r = camPoint(c, add(tray, [-0.215, 0, 0])), l = camPoint(c, add(tray, [0.215, 0, 0])); return r && l ? {rArm: {to: r, exact: true}, lArm: {to: l, exact: true}} : {}; };
/** Profile tray grip: both hands at the near rim edge of the tray (seen side-on), the far hand a little higher. */
const sideArms = (c: YCam, tray: V3) => { const r = camPoint(c, add(tray, [-0.2, 0.0, 0.03])), l = camPoint(c, add(tray, [-0.17, 0.01, -0.05])); return r && l ? {rArm: {to: r, exact: true}, lArm: {to: l, exact: true}} : {}; };
const ckRise = (): LookDef => sheet('CK-RISE', 'A03', [
  {label: 'A03 นั่งพับเพียบ ถาดบนพื้น (เริ่ม)', draw: (p, c) => { fig(p, c, JAMES, {at: [0, 0, 0], view: 'front', pose: 'P34', face: 'happy', t: 0, seed: 4701}, 'CK-RISE', 'sit'); paintTray(p, c, 49310, [0, 0.04, 0.42]); }},
  {label: 'A03 HK0 ลุกครึ่งตัว ถาดตรง · needs Boss build', draw: (p, c) => { const tr: V3 = [0, 0.95, 0.3]; fig(p, c, JAMES, {at: [0, 0, 0], view: 'front', pose: 'P26', face: 'scared', t: 0, seed: 4702, fig: {crouch: 0.45, legKick: {l: {hip: 85, knee: 5}}, ...trayArms(c, tr)}}, 'CK-RISE', 'HK0'); buckleLeg(p, c, 49325, [0.09, 0.53, 0], [0.35, 0.27, 0.14], [0.22, 0.04, -0.2], JAMES.outfit.pants); paintTray(p, c, 49320, tr, 1.2); }},
  {label: 'A03 เข่าพับออกข้าง · needs Boss build', draw: (p, c) => { const tr: V3 = [0.05, 0.85, 0.3]; fig(p, c, JAMES, {at: [0, 0, 0], view: 'front', pose: 'P26', face: 'shock', t: 0, seed: 4703, roll: -8, fig: {crouch: 0.7, legKick: {l: {hip: 85, knee: 5}}, ...trayArms(c, tr)}}, 'CK-RISE', 'fold'); buckleLeg(p, c, 49335, [0.1, 0.5, 0], [0.45, 0.14, 0.12], [0.22, 0.04, -0.32], JAMES.outfit.pants); paintTray(p, c, 49330, tr, 1.2); }},
  {label: 'A03 ล้มตะแคง ถาดวางราบ · needs Boss build', draw: (p, c) => { fig(p, c, JAMES, {at: [0, 0, -1.4], view: 'front', pose: 'P37', face: 'ouch', t: 0, seed: 4704}, 'CK-RISE', 'landing'); paintTray(p, c, 49340, [0.55, 0.04, -0.9]); }},
]);

const ckKneewalk = (): LookDef => sheet('CK-KNEEWALK', 'A04', [
  {label: 'A04 เดินเข่า ถือถาด (ข้าง) · kit kneel 0.7', draw: (p, c) => { const tr: V3 = [0.36, 0.82, 0]; fig(p, c, JAMES, {at: [0, 0, 0], view: 'right', pose: 'P26', face: 'worried', t: 0, seed: 4801, fig: {kneel: 0.7, ...sideArms(c, tr)}}, 'CK-KNEEWALK', 'james side'); paintTray(p, c, 49400, tr, 1.1); }},
  {label: 'A04 พ่อ เดินเข่า มือบนต้นขา (ข้าง)', draw: (p, c) => { fig(p, c, FATHER, {at: [0, 0, 0], view: 'right', pose: 'P34', face: 'neutral', t: 0, seed: 4802, fig: {kneel: 0.7}}, 'CK-KNEEWALK', 'father side'); }},
  {label: 'A04 เดินเข่า ถือถาด (หน้า)', draw: (p, c) => { const tr: V3 = [0, 0.82, 0.3]; fig(p, c, JAMES, {at: [0, 0, 0], view: 'front', pose: 'P26', face: 'worried', t: 0, seed: 4803, fig: {kneel: 0.7, ...trayArms(c, tr)}}, 'CK-KNEEWALK', 'james front'); paintTray(p, c, 49410, tr, 1.1); }},
  {label: 'A04 ก้าวเข่าสลับ · needs Boss build', draw: (p, c) => { const tr: V3 = [0.36, 0.82, 0]; fig(p, c, JAMES, {at: [0, 0, 0], view: 'right', pose: 'P26', face: 'worried', t: 0, seed: 4804, fig: {kneel: 0.62, ...sideArms(c, tr)}}, 'CK-KNEEWALK', 'james step'); paintTray(p, c, 49420, tr, 1.1); }},
]);

export const LOOK_DEFS: Record<string, () => LookDef> = {
  'LF-FRONT': lfFront,
  'LF-WIDE': lfWide,
  'LF-SOFA': lfSofa,
  'LF-NERVE': lfNerve,
  'CK-PHAPPHIAP': ckPhapphiap,
  'CK-RISE': ckRise,
  'CK-KNEEWALK': ckKneewalk,
};
void wInk;
