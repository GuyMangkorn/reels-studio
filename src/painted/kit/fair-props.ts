import {ell, hardFill, inkLine, washAt} from './draw';
import {mixColor, type Painter, type Pt} from './painter';
import type {V3} from './space';
import {camPoint, camUnit, type YCam} from './ycam';
import {hull} from './world';

// Fair contest props in world metres for any YCam (EDU-EP44-SHORT A02 and A07, Boss W3.1, 23 Nov 2026; proposed until the episode's look lock and
// delivery intake). A02: `paintPineappleSlice` (round peeled slice, cored centre, trimmed eye-dots at the rim; lying flat or standing on edge),
// `paintSliceStack` (8 slices, 0.16 m), `paintContestTray` (aluminium 0.60 x 0.40 with five stacks; the count per stack is the race clock, brief
// VD44-04), `paintSaltSaucer` (white ceramic, coarse salt heap). A07: `paintCanCrate` (cardboard display crate, 12 cans with a yellow ring
// picture on a green band, red ribbon and a blank tag with a drawn ring icon; no words, VD44-12). Picture honesty (VD44-10): no face, eyes or
// teeth on any fruit. Dimensions: FAIR_DIMS (brief VD44-15). Test: tests/fair-props.test.ts.

export const FAIR_DIMS = {sliceR: 0.055, sliceT: 0.02, stackN: 8, trayW: 0.6, trayD: 0.4, trayRim: 0.022, saucerR: 0.05, crate: {w: 0.4, d: 0.3, h: 0.24}, canR: 0.037, canH: 0.115};
export const PINEAPPLE = {flesh: '#f6c431', core: '#fbe7a0', rim: '#e3a62a', side: '#e0ac2c', eye: '#8a5a2a', ink: '#9a6a1c', juice: '#fff6c8'};
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];

/** World circle of radius `r` about `c` in the plane spanned by unit axes `u`, `v` (n points). */
export const discPts = (c: V3, u: V3, v: V3, r: number, n = 24): V3[] =>
  Array.from({length: n}, (_, i) => { const a = (i / n) * Math.PI * 2; return add(add(c, u, r * Math.cos(a)), v, r * Math.sin(a)); });
const proj = (cam: YCam, pts: V3[]): Pt[] | null => { const q = pts.map((w) => camPoint(cam, w)); return q.every(Boolean) ? (q as Pt[]) : null; };

export type SliceOpts = {
  /** 'flat' lies on the table (face up); 'edge' stands on its rim facing +z, leaning back by `lean` degrees (the hook slice, B01-SH01). */
  stand?: 'flat' | 'edge'; lean?: number; r?: number;
  /** 0..1 sun on the face (brightest value in the frame, brief colour key). */
  lit?: number;
  /** Paint the rim eye-dots and fibre lines (off for small, far slices). */
  detail?: boolean;
  /** One juice bead with a highlight at the lower rim (the hook slice). */
  juice?: boolean;
};
/**
 * One round peeled slice. `ctr` is the centre of the slice's mid-plane (flat: y is the table top + half the thickness). Returns the projected face
 * bounds (px) for measures, or null when off camera.
 */
export const paintPineappleSlice = (p: Painter, c: YCam, seed: number, ctr: V3, o: SliceOpts = {}): {x0: number; x1: number; y0: number; y1: number} | null => {
  const r = o.r ?? FAIR_DIMS.sliceR, t = FAIR_DIMS.sliceT, lit = o.lit ?? 1;
  const L = (o.lean ?? 0) * Math.PI / 180;
  const flat = (o.stand ?? 'flat') === 'flat';
  const U: V3 = [1, 0, 0], Vv: V3 = flat ? [0, 0, 1] : [0, Math.cos(L), -Math.sin(L)], N: V3 = flat ? [0, 1, 0] : [0, Math.sin(L), Math.cos(L)];
  const front = add(ctr, N, t / 2), back = add(ctr, N, -t / 2);
  const f = proj(c, discPts(front, U, Vv, r)), b = proj(c, discPts(back, U, Vv, r * 0.98));
  if (!f || !b) return null;
  const k = camUnit(c, ctr);
  hardFill(p, seed, mixColor(PINEAPPLE.side, PINEAPPLE.ink, 0.25), hull([...f, ...b]));
  const flesh = mixColor(mixColor(PINEAPPLE.flesh, '#e9b23a', 0.25), PINEAPPLE.flesh, lit);
  hardFill(p, seed + 1, mixColor(PINEAPPLE.flesh, '#f3d873', 0.6), f); // trimmed rim: paler, slightly green-yellow, not a dark coin edge
  const inner = proj(c, discPts(front, U, Vv, r * 0.86));
  if (inner) hardFill(p, seed + 2, flesh, inner);
  const core = proj(c, discPts(front, U, Vv, r * 0.24, 16));
  if (core) hardFill(p, seed + 3, mixColor(PINEAPPLE.core, '#fffbe6', 0.3 * lit), core);
  if (o.detail !== false && k * r > 14) {
    // fibre lines from the core to the flesh edge, the trimmed eye-dots on the rim ring
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + 0.1;
      const q = proj(c, [add(add(front, U, r * 0.3 * Math.cos(a)), Vv, r * 0.3 * Math.sin(a)), add(add(front, U, r * 0.8 * Math.cos(a)), Vv, r * 0.8 * Math.sin(a))]);
      if (q) inkLine(p, seed + 10 + i, q, {closed: false, weight: Math.min(1.4, Math.max(0.35, k * r / 120)), color: mixColor(flesh, '#e8a826', 0.6)});
    }
    // a few trimmed eye pits, irregular (not an even ring: an even ring reads as a coin edge)
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2 + ((i * 37) % 10) * 0.05, rr = r * (0.91 + ((i * 13) % 5) * 0.012);
      const q = camPoint(c, add(add(front, U, rr * Math.cos(a)), Vv, rr * Math.sin(a)));
      if (q) washAt(p, seed + 30 + i, '#b07a3a', 150, ell(q[0], q[1], 0.0026 * k, 0.002 * k, 8), 0.1, 0.2);
    }
  }
  inkLine(p, seed + 50, f, {weight: 0.6, color: mixColor(PINEAPPLE.ink, PINEAPPLE.flesh, 0.35)});
  if (o.juice) {
    const q = camPoint(c, add(add(front, Vv, -r * 0.78), U, r * 0.25));
    if (q) { washAt(p, seed + 51, '#ffe27a', 160, ell(q[0], q[1], 0.008 * k, 0.011 * k, 12), 0.05, 0.1); hardFill(p, seed + 52, PINEAPPLE.juice, ell(q[0] - 0.002 * k, q[1] - 0.004 * k, 0.003 * k, 0.003 * k, 8)); }
    // a broad soft sheen across the upper face (glistening flesh)
    const s = camPoint(c, add(add(front, Vv, r * 0.35), U, -r * 0.3));
    if (s) washAt(p, seed + 53, '#fff3c4', 70, ell(s[0], s[1], 0.022 * k, 0.012 * k, 14, -0.4), 0.3, 0.2);
  }
  const xs = f.map((q) => q[0]), ys = f.map((q) => q[1]);
  return {x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys)};
};

/**
 * A stack of `n` flat slices (0..8; a fraction is a part slice left, drawn as one slice) standing on `base` (table or tray floor). Drawn as one
 * cylinder side with the slice seams, then the top slice (brief cost note: 8 discs, one wash each).
 */
export const paintSliceStack = (p: Painter, c: YCam, seed: number, base: V3, n: number, lit = 1) => {
  const whole = Math.max(0, Math.round(n));
  if (whole <= 0) return;
  const r = FAIR_DIMS.sliceR, t = FAIR_DIMS.sliceT, h = whole * t;
  const bot = proj(c, discPts(base, [1, 0, 0], [0, 0, 1], r * 0.98, 20)), top = proj(c, discPts(add(base, [0, h, 0]), [1, 0, 0], [0, 0, 1], r, 20));
  if (!bot || !top) return;
  hardFill(p, seed, mixColor(PINEAPPLE.flesh, PINEAPPLE.side, 0.55), hull([...bot, ...top]));
  // the lit front of the side (sun from the camera side), a highlight strip
  washAt(p, seed + 1, '#ffd65a', 90 * lit, hull([...bot, ...top]).map(([x, y]) => [x, y] as Pt), 0.15, 0.3);
  for (let i = 1; i < whole; i++) {
    const ring = proj(c, discPts(add(base, [0, i * t, 0]), [1, 0, 0], [0, 0, 1], r * 1.002, 20));
    if (!ring) continue;
    const cy = camPoint(c, add(base, [0, i * t, 0]));
    const front = ring.filter((q) => cy && q[1] >= cy[1] - 0.5).sort((a, b2) => a[0] - b2[0]);
    if (front.length > 2) inkLine(p, seed + 2 + i, front, {closed: false, weight: Math.min(1.6, Math.max(0.3, camUnit(c, base) * r / 90)), color: mixColor(PINEAPPLE.side, '#c98d22', 0.5)});
  }
  paintPineappleSlice(p, c, seed + 20, add(base, [0, h - t / 2, 0]), {lit, detail: camUnit(c, base) * r > 22});
  // juice sheen down the lit side of the stack
  const s0 = camPoint(c, add(base, [-r * 0.45, h * 0.85, r * 0.8])), s1 = camPoint(c, add(base, [-r * 0.4, h * 0.15, r * 0.85]));
  if (s0 && s1) inkLine(p, seed + 60, [s0, s1], {closed: false, weight: Math.max(0.5, camUnit(c, base) * r / 40), color: '#fff0b8'});
};

export type TrayOpts = {lit?: number; counts?: number[]};
/**
 * Aluminium contest tray (0.60 x 0.40, centre `ctr` on the table top) with five stacks at x offsets -0.24 ... +0.24 on the tray's centre line.
 * `counts` per stack (default five full stacks of 8). Returns the projected tray centre and width for measures.
 */
export const paintContestTray = (p: Painter, c: YCam, seed: number, ctr: V3, o: TrayOpts = {}): {w: number; y: number; stackTop: number} | null => {
  const {trayW: W, trayD: D, trayRim: H} = FAIR_DIMS, lit = o.lit ?? 1;
  const [x, y, z] = ctr;
  const outer = proj(c, [[x - W / 2, y, z - D / 2], [x + W / 2, y, z - D / 2], [x + W / 2, y, z + D / 2], [x - W / 2, y, z + D / 2]]);
  const rimTop = proj(c, [[x - W / 2, y + H, z - D / 2], [x + W / 2, y + H, z - D / 2], [x + W / 2, y + H, z + D / 2], [x - W / 2, y + H, z + D / 2]]);
  const floor = proj(c, [[x - W / 2 + 0.03, y + 0.003, z - D / 2 + 0.03], [x + W / 2 - 0.03, y + 0.003, z - D / 2 + 0.03], [x + W / 2 - 0.03, y + 0.003, z + D / 2 - 0.03], [x - W / 2 + 0.03, y + 0.003, z + D / 2 - 0.03]]);
  if (!outer || !rimTop || !floor) return null;
  washAt(p, seed, '#5a6a5e', 60, outer.map(([a, b]) => [a + 6, b + 4] as Pt), 0.2, 0.3); // contact shadow on the mint cover
  hardFill(p, seed + 1, '#aab0b4', hull([...outer, ...rimTop]));
  hardFill(p, seed + 2, mixColor('#c9cfd2', '#eef2f2', 0.4 * lit), rimTop);
  hardFill(p, seed + 3, mixColor('#b9c0c4', '#dfe5e6', 0.3 * lit), floor);
  inkLine(p, seed + 4, rimTop, {weight: 0.6, color: '#6e7478'});
  const counts = o.counts ?? [8, 8, 8, 8, 8];
  const near = (v: V3) => Math.hypot(v[0] - c.x, v[2] - c.z);
  const bases = [-0.24, -0.12, 0, 0.12, 0.24].map((dx, i) => ({at: [x + dx, y + 0.004, z] as V3, n: counts[i] ?? 0, i}));
  bases.sort((a, b) => near(b.at) - near(a.at)).forEach((s) => paintSliceStack(p, c, seed + 20 + s.i * 40, s.at, s.n, lit));
  const q0 = camPoint(c, ctr), qs = camPoint(c, [x, y + 0.16, z]);
  const xs = outer.map((q) => q[0]);
  return q0 && qs ? {w: Math.round(Math.max(...xs) - Math.min(...xs)), y: Math.round(q0[1]), stackTop: Math.round(qs[1])} : null;
};

/** White ceramic saucer (diameter 0.10) with a heap of coarse salt; `ctr` is the bottom centre. Use any world centre (on the table or in a hand). */
export const paintSaltSaucer = (p: Painter, c: YCam, seed: number, ctr: V3) => {
  const r = FAIR_DIMS.saucerR, k = camUnit(c, ctr);
  const foot = proj(c, discPts(ctr, [1, 0, 0], [0, 0, 1], r * 0.6, 16)), rim = proj(c, discPts(add(ctr, [0, 0.015, 0]), [1, 0, 0], [0, 0, 1], r, 20));
  if (!foot || !rim) return;
  hardFill(p, seed, '#d6d8d6', hull([...foot, ...rim]));
  hardFill(p, seed + 1, '#f7f6f1', rim);
  inkLine(p, seed + 2, rim, {weight: 0.5, color: '#8f9290'});
  const top = camPoint(c, add(ctr, [0, 0.03, 0])), b = camPoint(c, add(ctr, [0, 0.015, 0]));
  if (!top || !b) return;
  const heap: Pt[] = [[b[0] - 0.032 * k, b[1]], [b[0] - 0.015 * k, top[1] + 0.004 * k], [b[0], top[1]], [b[0] + 0.017 * k, top[1] + 0.005 * k], [b[0] + 0.033 * k, b[1]]];
  hardFill(p, seed + 3, '#fbfbf8', heap);
  for (let i = 0; i < 9; i++) {
    const gx = b[0] + (((i * 37) % 11) / 11 - 0.5) * 0.05 * k, gy = b[1] - ((i * 53) % 7) / 7 * 0.012 * k;
    hardFill(p, seed + 4 + i, i % 3 ? '#e4e6e6' : '#b9bdbd', ell(gx, gy, 0.0025 * k, 0.002 * k, 6));
  }
};

/** Projected outline helper for vertical rectangles in the plane z = `z`. */
const rectZ = (c: YCam, z: number, x0: number, x1: number, y0: number, y1: number) => proj(c, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]);
const rectX = (c: YCam, x: number, z0: number, z1: number, y0: number, y1: number) => proj(c, [[x, y0, z0], [x, y0, z1], [x, y1, z1], [x, y1, z0]]);

/**
 * Consolation crate (A07): open cardboard display crate 0.40 x 0.30, back wall 0.24, the front cut down to 0.07 so the top row of cans shows its
 * labels; 12 cans (4 x 3) with a yellow ring picture on a green band, no brand, no text; a red ribbon across the front with a bow on the left
 * corner and a blank paper tag with a drawn pineapple-ring icon. `at` is the bottom centre; the crate faces +z. Seen from the +z side (FRONT
 * camera families). Returns the projected top of the back wall.
 */
export const paintCanCrate = (p: Painter, c: YCam, seed: number, at: V3): {top: number; w: number} | null => {
  const {w, d, h} = FAIR_DIMS.crate, [x, y, z] = at, x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2, hf = 0.07;
  const CB = '#c49a62', CBd = '#a77e4b', CBl = '#d8b47e';
  const back = rectZ(c, z0, x0, x1, y, y + h);
  if (!back) return null;
  const k = camUnit(c, at);
  washAt(p, seed, '#3b3226', 55, (proj(c, [[x0 - 0.02, y, z0], [x1 + 0.05, y, z0 - 0.04], [x1 + 0.06, y, z1 - 0.02], [x0, y, z1]]) ?? []), 0.2, 0.3);
  hardFill(p, seed + 1, CBd, back);
  // the cans, back row first, each a short cylinder: lid, body with the green band and the yellow ring picture
  const can = (cx: number, cz: number, s: number) => {
    const R = FAIR_DIMS.canR, H = FAIR_DIMS.canH, b0 = [cx, y + 0.005, cz] as V3;
    const top = proj(c, discPts(add(b0, [0, H, 0]), [1, 0, 0], [0, 0, 1], R, 14)), bot = proj(c, discPts(b0, [1, 0, 0], [0, 0, 1], R, 14));
    if (!top || !bot) return;
    hardFill(p, s, '#b9bec2', hull([...top, ...bot]));
    const band = proj(c, [[cx - R * 0.98, y + 0.03, cz + R * 0.2], [cx + R * 0.98, y + 0.03, cz + R * 0.2], [cx + R * 0.98, y + 0.095, cz + R * 0.2], [cx - R * 0.98, y + 0.095, cz + R * 0.2]]);
    if (band) hardFill(p, s + 1, '#3f8a4a', band);
    const ring = camPoint(c, [cx, y + 0.062, cz + R]);
    if (ring) { const u = camUnit(c, b0); hardFill(p, s + 2, PINEAPPLE.flesh, ell(ring[0], ring[1], 0.017 * u, 0.017 * u, 12)); hardFill(p, s + 3, '#3f8a4a', ell(ring[0], ring[1], 0.006 * u, 0.006 * u, 8)); }
    hardFill(p, s + 4, '#e4e7e9', top);
    inkLine(p, s + 5, top, {weight: 0.45, color: '#7b8186'});
  };
  for (let row = 0; row < 3; row++) for (let col = 0; col < 4; col++) can(x0 + 0.05 + col * 0.1, z0 + 0.05 + row * 0.1, seed + 10 + (row * 4 + col) * 7);
  // side walls slope from the back height to the cut-down front, then the front wall
  const sl = proj(c, [[x0, y, z0], [x0, y, z1], [x0, y + hf, z1], [x0, y + h, z0]]), sr = proj(c, [[x1, y, z0], [x1, y, z1], [x1, y + hf, z1], [x1, y + h, z0]]);
  if (sl) hardFill(p, seed + 100, CB, sl);
  if (sr) hardFill(p, seed + 101, CBd, sr);
  const fr = rectZ(c, z1, x0, x1, y, y + hf);
  if (fr) { hardFill(p, seed + 102, CBl, fr); inkLine(p, seed + 103, fr, {weight: 0.6, color: '#7a5a34'}); }
  [sl, sr].forEach((q, i) => { if (q) inkLine(p, seed + 104 + i, q, {weight: 0.55, color: '#7a5a34'}); });
  // red ribbon across the front and up the left side, bow on the front-left corner, blank tag with a ring icon
  const rib = rectZ(c, z1 + 0.002, x0, x1, y + 0.025, y + 0.045);
  if (rib) hardFill(p, seed + 110, '#c8302a', rib);
  const rs = rectX(c, x0 - 0.002, z0, z1, y + 0.025, y + 0.045);
  if (rs) hardFill(p, seed + 111, '#a8261f', rs);
  const bow = camPoint(c, [x0 + 0.04, y + 0.06, z1 + 0.005]);
  if (bow) {
    hardFill(p, seed + 112, '#d8352d', [[bow[0], bow[1]], [bow[0] - 0.05 * k, bow[1] - 0.03 * k], [bow[0] - 0.05 * k, bow[1] + 0.025 * k]]);
    hardFill(p, seed + 113, '#d8352d', [[bow[0], bow[1]], [bow[0] + 0.05 * k, bow[1] - 0.03 * k], [bow[0] + 0.05 * k, bow[1] + 0.025 * k]]);
    hardFill(p, seed + 114, '#a8261f', ell(bow[0], bow[1], 0.012 * k, 0.012 * k, 8));
    const tag: Pt[] = [[bow[0] + 0.02 * k, bow[1] + 0.02 * k], [bow[0] + 0.085 * k, bow[1] + 0.03 * k], [bow[0] + 0.08 * k, bow[1] + 0.075 * k], [bow[0] + 0.015 * k, bow[1] + 0.065 * k]];
    hardFill(p, seed + 115, '#f3ead6', tag);
    inkLine(p, seed + 116, tag, {weight: 0.45, color: '#8a7a5a'});
    const ic: Pt = [bow[0] + 0.05 * k, bow[1] + 0.048 * k];
    hardFill(p, seed + 117, PINEAPPLE.flesh, ell(ic[0], ic[1], 0.013 * k, 0.013 * k, 10));
    hardFill(p, seed + 118, '#f3ead6', ell(ic[0], ic[1], 0.004 * k, 0.004 * k, 8));
  }
  const top = camPoint(c, [x, y + h, z0]);
  const xs = back.map((q) => q[0]);
  return top ? {top: Math.round(top[1]), w: Math.round(Math.max(...xs) - Math.min(...xs))} : null;
};
