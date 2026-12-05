import {hardFill, inkLine, limb, washAt} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, type YCam} from '../kit/ycam';
import {hull, wp} from '../kit/world';
import {nlY} from './set';

// Shoe macros on SET-ESC (EDU-EP67 VD67-04; `new: sneaker-macro`, Boss W3.1, 4 Dec 2026): a world-metre shoe built from horizontal slices of
// a footprint, painted as projected hulls (sole band, upper, collar, laces, jeans hem) so it turns with the macro camera family. Plain white
// sneaker, no logo or word (brief "Not shown"). The bristle bend field for a shoe is `shoeBend` (tips bend up over the heel and collar where
// the shoe's outer side meets them, and spring back elsewhere; they never push the shoe).

export type ShoeKind = 'sneaker' | 'clog';
export type Shoe = {kind: ShoeKind; /** heel-centre point on the tread (m) */ heel: V3; /** yaw of the toe from -z toward +x (rad) */ yaw?: number;
  /** W5.2 `soft-clog-macro`: 0..1 the outer side bulges near the sole (up to 15 % wider at the tread, none at the top line). */ squash?: number;
  /** W5.2 `sneaker-shine-macro`: 0..1 specular streaks and glints on the upper (B02-SH02). */ shine?: number};

const LEN = 0.28, SOLE = 0.026;
/** Half width (m) of the footprint at u (0 heel -> 1 toe). */
const halfW = (u: number) => u < 0.12 ? 0.03 + 0.07 * u : u < 0.7 ? 0.0384 + 0.0116 * ((u - 0.12) / 0.58) : u < 0.92 ? 0.05 - 0.016 * ((u - 0.7) / 0.22) : 0.034 * Math.sqrt(Math.max(0, (1 - u) / 0.08));
/** Upper height (m above the tread) at u: collar at the heel, instep, toe box. */
const topH = (u: number, kind: ShoeKind) => kind === 'clog'
  ? (u < 0.35 ? 0.06 : u < 0.6 ? 0.06 + 0.03 * ((u - 0.35) / 0.25) : 0.09 - 0.045 * ((u - 0.6) / 0.4) ** 1.4)
  : (u < 0.3 ? 0.096 : u < 0.55 ? 0.096 - 0.012 * ((u - 0.3) / 0.25) : 0.084 - 0.05 * ((u - 0.55) / 0.45) ** 1.3);

/** World point of the shoe frame: u along heel->toe (0..1), side v (-1 inner .. +1 outer for the RIGHT shoe = +x), height h (m). */
export const shoePt = (s: Shoe, u: number, v: number, h: number): V3 => {
  const yaw = s.yaw ?? 0, fwd: [number, number] = [Math.sin(yaw), -Math.cos(yaw)], side: [number, number] = [Math.cos(yaw), Math.sin(yaw)];
  const bulge = s.squash && v > 0 ? 1 + 0.15 * s.squash * Math.max(0, 1 - h / 0.07) : 1;
  const a = u * LEN, w = v * halfW(u) * bulge;
  return [s.heel[0] + fwd[0] * a + side[0] * w, s.heel[1] + h, s.heel[2] + fwd[1] * a + side[1] * w];
};
/** Outer-side x (m) of the shoe at height h above its tread, at the shoe-frame u (for the bend field). */
const outerX = (s: Shoe, u: number, h: number) => {
  const top = topH(u, s.kind);
  if (h > top || u < 0 || u > 1) return -Infinity;
  const k = h < SOLE ? 1 : Math.sqrt(Math.max(0, 1 - 0.55 * ((h - SOLE) / (top - SOLE)) ** 2));
  return shoePt(s, u, k, h)[0];
};

/** Bend field for a shoe against the RIGHT brush: bristle tips at depth z bend up and out where the shoe's outer side reaches them. */
export const shoeBend = (s: Shoe) => (z: number, side: 1 | -1) => {
  if (side < 0) return null;
  const u = (s.heel[2] - z) / LEN; // the shoe faces -z
  if (u < -0.05 || u > 1.05) return null;
  const tipH = nlY(z) + 0.052 - s.heel[1];
  const ox = Math.max(outerX(s, u, tipH), outerX(s, u, tipH - 0.012), outerX(s, u - 0.04, tipH), outerX(s, u + 0.04, tipH));
  const over = ox + 0.004 - 0.444;
  if (over <= 0) return null;
  const k = Math.min(1, over / 0.01);
  return {dx: 0.006 * k, dy: 0.016 + 0.01 * k}; // 15-25 deg of bend on a 6 cm bristle
};

const P = (c: YCam, v: V3) => camPoint(c, v);
const proj = (c: YCam, vs: V3[]) => vs.map((v) => P(c, v)).filter((q): q is Pt => !!q);

/** Paint one shoe (with the jeans hem above a sneaker) through the macro camera. `scrub` is the along-z offset of the rub (m). */
export const paintShoe = (p: Painter, c: YCam, s: Shoe, o: {seed?: number; jeans?: string; noLeg?: boolean; color?: string; /** cuffed jeans + pale sock on a clog too (D4, W5.2) */ cuff?: boolean;
  /** projection near plane (m), default 0.02; the macro family's far-left foot keeps the kit 0.3 so LF67-MACRO stays as approved */ near?: number} = {}) => {
  // project with a 2 cm near plane: the kit default (0.3 m) silently dropped the sock, cuff and tube points nearest a macro lens, so the
  // scrub frames painted a tapered sock and a cuff slab off the leg (fix 5 Dec 2026, "ต้นขาหลุดจากขา"); every point here is in front of the lens
  c = {...c, near: o.near ?? 0.02};
  const seed = o.seed ?? 67400, white = o.color ?? (s.kind === 'clog' ? '#8fd8c0' : s.shine ? '#d9e2ec' : '#f7f5ef'), shade = mixColor(white, '#20303a', 0.25);
  const dark = mixColor(white, '#10201c', 0.45);
  const us = Array.from({length: 25}, (_, i) => i / 24);
  // contact shadow on the tread (a soft cool wash just around and under the sole)
  const sh = proj(c, us.flatMap((u) => [shoePt(s, u, -1.25, 0.001), shoePt(s, u, 1.25, 0.001)]));
  if (sh.length > 2) washAt(p, seed, '#2a2f3a', 110, hull(sh), 0.25, 0.2);
  if (s.kind === 'sneaker') paintSneaker(p, c, s, seed, white, shade, us);
  else paintClogBody(p, c, s, seed, white, shade, dark, us);
  if (s.shine) {
    // sneaker-shine-macro: long white specular streaks along the upper and two hard glints (no logo)
    const k = s.shine;
    for (const [u0, u1, v, h0, j] of [[0.12, 0.62, -0.7, 0.07, 0], [0.3, 0.8, -0.85, 0.045, 1], [0.55, 0.92, 0.2, 0.06, 2]] as const) {
      const a = P(c, shoePt(s, u0, v, h0)), b = P(c, shoePt(s, u1, v, Math.max(0.03, topH(u1, s.kind) * 0.75)));
      if (a && b) hardFill(p, seed + 50 + j, '#ffffff', limb(a, b, 2 + 5 * k, 1 + 2 * k));
    }
    for (const [u, v, h, j] of [[0.86, -0.3, 0.05, 0], [0.2, -0.9, 0.08, 1]] as const) {
      const q = P(c, shoePt(s, u, v, h));
      if (!q) continue;
      const r = 5 + 9 * k;
      hardFill(p, seed + 60 + j, '#ffffff', [[q[0] - r, q[1]], [q[0] - r * 0.18, q[1] - r * 0.18], [q[0], q[1] - r], [q[0] + r * 0.18, q[1] - r * 0.18], [q[0] + r, q[1]], [q[0] + r * 0.18, q[1] + r * 0.18], [q[0], q[1] + r], [q[0] - r * 0.18, q[1] + r * 0.18]]);
    }
  }
  if (s.kind === 'clog') {
    const col = proj(c, Array.from({length: 16}, (_, i) => { const a = (i / 16) * 6.283; return shoePt(s, 0.28 + 0.2 * Math.cos(a), 0.7 * Math.sin(a), 0.06 + 0.01 * Math.cos(a)); }));
    if (col.length > 2) hardFill(p, seed + 30, dark, hull(col));
  }
  if (o.noLeg) return;
  paintCuffedLeg(p, c, s, seed, o);
};

/** Footprint perimeter at height h (heel -> toe along the outer side, back along the inner side) and, per edge, whether its outward face
 *  turns toward the camera (vertical side wall: horizontal normal against the horizontal view vector). */
const perimeter = (c: YCam, s: Shoe, h: number, us: number[]) => {
  const pts = [...us.map((u) => shoePt(s, u, 1, h)), ...us.slice().reverse().map((u) => shoePt(s, u, -1, h))];
  const ccx = pts.reduce((a, q) => a + q[0], 0) / pts.length, ccz = pts.reduce((a, q) => a + q[2], 0) / pts.length;
  const facing = pts.map((a, i) => {
    const b = pts[(i + 1) % pts.length], mx = (a[0] + b[0]) / 2, mz = (a[2] + b[2]) / 2;
    let nx = b[2] - a[2], nz = -(b[0] - a[0]);
    if (nx * (mx - ccx) + nz * (mz - ccz) < 0) { nx = -nx; nz = -nz; }
    return nx * (c.x - mx) + nz * (c.z - mz) > 0;
  });
  return {pts, facing};
};

/** The plain white sneaker as ONE object (fix 5 Dec 2026, user "เหมือนมีเท้า 2 อันซ้อนกัน"): one silhouette fill and one outer ink line around
 *  sole + upper together; the sole shows only as bands along the camera-facing side wall (outsole grey, midsole seam line), and the flank shade
 *  runs over the midsole too, so no light slab with its own outline sits under a separately outlined upper. */
const paintSneaker = (p: Painter, c: YCam, s: Shoe, seed: number, white: string, shade: string, us: number[]) => {
  const sil: V3[] = us.flatMap((u) => [shoePt(s, u, -1, 0), shoePt(s, u, 1, 0)]);
  for (const u of us) {
    const top = topH(u, 'sneaker');
    for (let j = 1; j <= 5; j++) { const h = SOLE + (top - SOLE) * (j / 5), k = Math.sqrt(Math.max(0, 1 - 0.55 * (j / 5) ** 2)); sil.push(shoePt(s, u, -k, h), shoePt(s, u, k, h)); }
  }
  const silQ = proj(c, sil);
  if (silQ.length < 3) return;
  const SIL = hull(silQ);
  hardFill(p, seed + 3, white, SIL);
  // bands along the facing side wall between two heights, one polygon per facing run
  const band = (h0: number, h1: number, fill: (poly: Pt[], j: number) => void) => {
    const A = perimeter(c, s, h0, us), B = perimeter(c, s, h1, us), n = A.pts.length;
    let start = A.facing.findIndex((f, i) => f && !A.facing[(i - 1 + n) % n]);
    if (start < 0) start = A.facing.every(Boolean) ? 0 : -1;
    if (start < 0) return;
    let run: number[] = [], j = 0;
    const flush = () => { if (run.length > 1) { const poly = proj(c, [...run.map((i) => A.pts[i]), ...run.slice().reverse().map((i) => B.pts[i])]); if (poly.length > 2) fill(poly, j++); } run = []; };
    for (let k = 0; k < n; k++) {
      const i = (start + k) % n;
      if (A.facing[i]) { if (!run.length) run.push(i); run.push((i + 1) % n); } else flush();
    }
    flush();
  };
  // flank shade from the tread to about 40 % up the upper, midsole included (one tone, the sun is on the far side)
  band(0, SOLE + 0.028, (poly, j) => washAt(p, seed + 4 + j * 3, shade, 90, poly, 0.12, 0.2));
  // outsole: a thin grey rubber band at the tread
  band(0, 0.007, (poly, j) => hardFill(p, seed + 70 + j, '#a9adb3', poly));
  // midsole top seam on the facing wall only
  { const A = perimeter(c, s, SOLE, us), n = A.pts.length; let run: Pt[] = [];
    const out = () => { if (run.length > 1) inkLine(p, seed + 80 + run.length, run, {closed: false, color: '#bdbbb4', weight: 0.9, curve: 0.2}); run = []; };
    for (let i = 0; i < n; i++) { const a = P(c, A.pts[i]), b = P(c, A.pts[(i + 1) % n]); if (A.facing[i] && a && b) { if (!run.length) run.push(a); run.push(b); } else out(); }
    out(); }
  // the side the camera sees for the seams (v sign)
  const sideDir: [number, number] = [Math.cos(s.yaw ?? 0), Math.sin(s.yaw ?? 0)], mid = shoePt(s, 0.5, 0, 0);
  const vs = sideDir[0] * (c.x - mid[0]) + sideDir[1] * (c.z - mid[2]) >= 0 ? 1 : -1;
  // heel counter edge and a plain side overlay seam (no logo), toe cap seam
  const counter = proj(c, [0.15, 0.17, 0.16].map((u, i) => shoePt(s, u, vs * 0.98, SOLE + [0.002, 0.03, 0.06][i])));
  if (counter.length > 1) inkLine(p, seed + 6, counter, {closed: false, color: '#c4c2bb', weight: 0.8, curve: 0.3});
  const seam = proj(c, [0.18, 0.3, 0.45, 0.6, 0.72].map((u, i) => shoePt(s, u, vs * 0.97, SOLE + 0.012 + [0.035, 0.045, 0.04, 0.025, 0.012][i])));
  if (seam.length > 1) inkLine(p, seed + 7, seam, {closed: false, color: '#b4b2ac', weight: 0.8, curve: 0.3});
  const cap = proj(c, [-0.8, -0.4, 0, 0.4, 0.8].map((v) => shoePt(s, 0.86 - 0.04 * (1 - Math.abs(v)), v, topH(0.86, 'sneaker') * Math.sqrt(1 - 0.5 * v * v))));
  if (cap.length > 1) inkLine(p, seed + 8, cap, {closed: false, color: '#b4b2ac', weight: 0.8, curve: 0.3});
  // tongue and laces on the instep
  const tongue = proj(c, [shoePt(s, 0.34, -0.45, 0.098), shoePt(s, 0.34, 0.45, 0.098), shoePt(s, 0.72, 0.4, 0.068), shoePt(s, 0.72, -0.4, 0.068)]);
  if (tongue.length > 2) hardFill(p, seed + 9, '#ebe9e3', tongue);
  for (let i = 0; i < 5; i++) {
    const u = 0.38 + i * 0.075, h = topH(u, 'sneaker');
    const a = P(c, shoePt(s, u, -0.62, h)), b = P(c, shoePt(s, u + 0.02, 0.62, h));
    if (a && b) inkLine(p, seed + 10 + i, [a, b], {closed: false, color: '#fbfaf6', weight: 2.2, still: true});
    if (a && b) inkLine(p, seed + 20 + i, [a, b], {closed: false, color: '#9a9690', weight: 0.5});
  }
  // collar opening (centred on the ankle, u ANKLE_U), dark lining
  const col = proj(c, Array.from({length: 16}, (_, i) => { const a = (i / 16) * 6.283; return shoePt(s, ANKLE_U + 0.12 * Math.cos(a), 0.8 * Math.sin(a), 0.094); }));
  if (col.length > 2) hardFill(p, seed + 30, '#3a3532', hull(col));
  inkLine(p, seed + 5, SIL, {color: '#6a6460', weight: 1.1, curve: 0.1});
};

/** Shoe-frame u of the ankle (sneaker): the collar is centred on it and the leg stands in it (AN03). */
export const ANKLE_U = 0.2;

const paintClogBody = (p: Painter, c: YCam, s: Shoe, seed: number, white: string, shade: string, dark: string, us: number[]) => {
  // sole band: outsole line + midsole
  const sole = proj(c, us.flatMap((u) => [shoePt(s, u, -1, 0.0), shoePt(s, u, 1, 0.0), shoePt(s, u, -1, SOLE), shoePt(s, u, 1, SOLE)]));
  if (sole.length > 2) hardFill(p, seed + 1, s.kind === 'clog' ? mixColor(white, '#10201c', 0.3) : '#9ea2a8', hull(sole));
  const mid = proj(c, us.flatMap((u) => [shoePt(s, u, -1, 0.005), shoePt(s, u, 1, 0.005), shoePt(s, u, -1, SOLE), shoePt(s, u, 1, SOLE)]));
  if (mid.length > 2) hardFill(p, seed + 2, s.kind === 'clog' ? mixColor(white, '#10201c', 0.12) : '#ecebe6', hull(mid));
  // upper: slices from the sole to the top line
  const up: V3[] = [];
  for (const u of us) {
    const top = topH(u, s.kind);
    for (let j = 0; j <= 5; j++) {
      const h = SOLE + (top - SOLE) * (j / 5), k = Math.sqrt(Math.max(0, 1 - 0.55 * (j / 5) ** 2));
      up.push(shoePt(s, u, -k, h), shoePt(s, u, k, h));
    }
  }
  const upQ = proj(c, up);
  if (upQ.length > 2) {
    const H = hull(upQ);
    hardFill(p, seed + 3, white, H);
    // the camera-side flank in shade below its mid line (the sun is on the inner side, the top is lit)
    const low = proj(c, us.flatMap((u) => [shoePt(s, u, -1, SOLE), shoePt(s, u, -0.98, SOLE + (topH(u, s.kind) - SOLE) * 0.35)]));
    if (low.length > 2) washAt(p, seed + 4, shade, 90, hull(low), 0.15, 0.2);
    inkLine(p, seed + 5, H, {color: s.kind === 'clog' ? dark : '#6a6460', weight: 1.1, curve: 0.1});
  }
};

/** Cuffed jeans over a pale sock standing in the collar (fix 5 Dec 2026, user "ต้นขาหลุดจากขา"): sock, cuff band and leg tube are concentric on the
 *  ankle; the sock tapers from the collar to near the cuff width; the rolled cuff is painted BEFORE the tube, so the tube covers the back of
 *  the cuff's top rim (before, the cuff's whole top ellipse was painted over the tube and read as a detached slab). Uncuffed clogs keep a
 *  plain hem. The tube widens toward the knee and is near-plane clipped, so a lens over the foot still fills it. */
const paintCuffedLeg = (p: Painter, c: YCam, s: Shoe, seed: number, o: {jeans?: string; cuff?: boolean}) => {
  const cuffed = s.kind === 'sneaker' || !!o.cuff, jeans = o.jeans ?? '#4a5a7a';
  const ank = shoePt(s, s.kind === 'clog' ? 0.3 : ANKLE_U, 0, 0), yb = ank[1] + (cuffed ? 0.17 : 0.07), HEM = 0.04;
  const ring = (rx: number, rz: number, y: number, n = 16): V3[] => Array.from({length: n}, (_, i) => { const a = (i / n) * 6.283; return [ank[0] + rx * Math.cos(a), y, ank[2] + rz * Math.sin(a)] as V3; });
  if (cuffed) {
    const sock = proj(c, [...ring(0.033, 0.037, ank[1] + (s.kind === 'clog' ? 0.06 : 0.09)), ...ring(0.04, 0.043, yb + 0.012)]);
    if (sock.length > 2) { const S = hull(sock); hardFill(p, seed + 35, '#d9d6cf', S); inkLine(p, seed + 36, S, {color: '#8a8680', weight: 0.8, curve: 0.1}); }
  }
  const vx = ank[0] - c.x, vz = ank[2] - c.z, vl = Math.hypot(vx, vz) || 1, px = -vz / vl, pz = vx / vl, cn = {...c, near: 0.02};
  const r0 = 0.05, r1 = 0.06, y0 = cuffed ? yb + HEM : yb, y1 = ank[1] + 0.9;
  if (cuffed) {
    const hem = proj(c, [...ring(0.053, 0.053, yb), ...ring(0.053, 0.053, yb + HEM)]);
    if (hem.length > 2) { const Hm = hull(hem); hardFill(p, seed + 43, '#5d6e92', Hm); inkLine(p, seed + 44, Hm, {color: '#232a3a', weight: 1.0, curve: 0.1}); }
  }
  const legQ = wp(cn, [[ank[0] - px * r0, y0, ank[2] - pz * r0], [ank[0] + px * r0, y0, ank[2] + pz * r0], [ank[0] + px * r1, y1, ank[2] + pz * r1], [ank[0] - px * r1, y1, ank[2] - pz * r1]]);
  const bottom = proj(c, ring(r0, r0, y0));
  const tq = legQ.length > 2 ? [...legQ, ...bottom] : bottom;
  if (tq.length > 2) {
    const T = hull(tq);
    hardFill(p, seed + 40, jeans, T);
    const lq = wp(cn, [[ank[0] - px * r0, y0, ank[2] - pz * r0], [ank[0] - px * r0 * 0.2, y0, ank[2] - pz * r0 * 0.2], [ank[0] - px * r1 * 0.2, y1, ank[2] - pz * r1 * 0.2], [ank[0] - px * r1, y1, ank[2] - pz * r1]]);
    if (lq.length > 2) washAt(p, seed + 41, '#7d8db0', 110, lq, 0.1, 0.25);
    inkLine(p, seed + 42, T, {color: '#232a3a', weight: 1.0, curve: 0.1});
  }
};
