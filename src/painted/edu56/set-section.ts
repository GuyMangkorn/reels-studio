import {hardFill, inkLine, washAt} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import {circlePts, h01, paintHalo, paintRamp, W56} from './cast56';

// EDU-EP56-LONG SET05 SECTION (Oˣ, screen space; Film W3.1 look pass, 30 Nov 2026; EDU-EP56-BRIEF-R2 "Set plans"). Split out of sets56.ts
// by Boss A0 (W5.2, EDU-EP56-BOARD-R2 "Boss batches"); owner from here: batch A2.
// A2 (30 Nov 2026): SET05-B slices (`view`, `sliceView`, `mixView`), prop anchors (`secPoint`), Jo's dot, pings, dashed paths, the
// migration band and the night sky. `paintSection(p, {everest, push})` draws SET05-A as before.

// ---------------- SET05 SECTION (screen space, 76.5 px per km below y 140) ----------------
export const SEC = {sea: 140, pxKm: 76.5, trenchX: 1180, deepY: 974} as const;
/** A vertical window: depth `from` km sits at y 140 and `to` km at y 1020. Horizontal geometry does not change between views. */
export type SecView = {from: number; to: number};
const Y0 = 140, SPAN_PX = 880;
/** SET05-A, the full section (76.5 px per km; the deepest point 10.9 km at y 974). */
export const SEC_A: SecView = {from: 0, to: SPAN_PX / SEC.pxKm};
/** SET05-B zone slice (km), e.g. `sliceView(0, 0.06)`. */
export const sliceView = (from: number, to: number): SecView => ({from, to});
/** The deepest point (km) as drawn: y 974 in SET05-A. */
export const DEEP_KM = (SEC.deepY - Y0) / SEC.pxKm;
/** Everest 8.85 km, drawn 677 px tall in SET05-A. */
const EVEREST_KM = 677 / SEC.pxKm;
/** Sun shafts end here: no sunlight reaches the deep, and it is nearly gone at 200 m (picture fact-check O6). */
const SHAFT_KM = 0.2;
/** C03-S03-SH02 (L051) migration band: the slice to draw and the band depth (km) by day and by night (picture fact-check O8). */
export const MIGRATION56 = {view: {from: 0, to: 1.2}, dayKm: 0.5, nightKm: 0.1} as const;
/** A true zoom between two windows for the push `A` -> slice (or back), `u` 0..1 already eased: the span changes geometrically. */
export const mixView = (a: SecView, b: SecView, u: number): SecView => {
  const sa = a.to - a.from, sb = b.to - b.from, span = sa * Math.pow(sb / sa, u), w = Math.abs(sa - sb) < 1e-6 ? u : (sa - span) / (sa - sb);
  const from = a.from + (b.from - a.from) * w;
  return {from, to: from + span};
};
/** `push` scales the picture about `pivot` (default (trenchX, 380)); `view` picks the depth window. */
export type SecOpts = {view?: SecView; push?: number; pivot?: Pt};
const yRaw = (km: number, v: SecView = SEC_A) => Y0 + (km - v.from) * (SPAN_PX / (v.to - v.from));
const pushed = (o: SecOpts) => { const k = o.push ?? 1, [px, py] = o.pivot ?? [SEC.trenchX, 380]; return ([x, y]: Pt): Pt => [px + (x - px) * k, py + (y - py) * k]; };
/** Picture point of depth `km` at screen x (default the trench column), after view and push: where props and Jo's dot go. */
export const secPoint = (km: number, o: SecOpts = {}, x: number = SEC.trenchX): Pt => pushed(o)([x, yRaw(km, o.view)]);
/** Water colour of the section at a depth (the light-arc hues lifted two value steps: a diagram is never a black field, UT03). */
export const secWater = (km: number) => {
  const K: [number, string][] = [[0, '#6cc4d8'], [0.03, '#4fb0cc'], [0.2, '#2d5f8c'], [1, '#22406a'], [4, '#1b3354'], [6, '#172c4c'], [11.6, '#121f38']];
  const i = K.findIndex(([d]) => d >= km);
  if (i <= 0) return i === 0 ? K[0][1] : K[K.length - 1][1];
  return mixColor(K[i - 1][1], K[i][1], (km - K[i - 1][0]) / (K[i][0] - K[i - 1][0]));
};
/**
 * SET05-A full section, or a SET05-B slice with `view`. `night` 0..1 darkens the sky strip (L046 day/night). No painted text.
 * `everest` 0..1 drops the mountain in. `bracket` 0..1 draws the water-left bracket downward from the surface, only once the mountain
 * has landed (`everest` >= 1); omitted, it is whole from the landing on.
 */
export const paintSection = (p: Painter, o: SecOpts & {everest?: number; bracket?: number; night?: number}, S = 58000) => {
  const v = o.view ?? SEC_A, full = Math.abs(v.from) < 1e-6 && Math.abs(v.to - SEC_A.to) < 1e-6;
  const yKm = (km: number) => Math.max(-300, Math.min(1500, yRaw(km, v)));
  const cx = SEC.trenchX, T = pushed(o), k = o.push ?? 1, sea = yRaw(0, v), hasSea = sea > -60;
  const poly = (q: Pt[]) => q.map(T);
  const n = o.night ?? 0;
  if (hasSea) paintRamp(p, S, mixColor('#f6d9a8', '#101a3c', n), mixColor('#cfe6ee', '#2a3a66', n), undefined, 6, W56, T([cx, sea])[1] + 4);
  if (full) {
    const bands: [number, number, string][] = [[0, 0.2, '#4fb0cc'], [0.2, 1, '#2d5f8c'], [1, 4, '#22406a'], [4, 6, '#1b3354'], [6, 11.6, '#142540']];
    bands.forEach(([a, b, col], i) => hardFill(p, S + 10 + i, col, poly([[-40, yKm(a)], [W56 + 40, yKm(a)], [W56 + 40, yKm(b) + 1], [-40, yKm(b) + 1]])));
  } else { // a slice: 24 graded bands over the window (and past its foot), so a 20 m window is still a gradient, not one flat colour
    const top = Math.max(0, v.from - (v.to - v.from) * 0.25), end = v.to + (v.to - v.from) * 0.3;
    for (let i = 0; i < 24; i++) {
      const a = top + ((end - top) * i) / 24, b = top + ((end - top) * (i + 1)) / 24, local = (i + 0.5) / 24;
      const col = mixColor(secWater((a + b) / 2), local < 0.4 ? '#9fe0ea' : '#050c1c', local < 0.4 ? (0.4 - local) * 0.5 : (local - 0.4) * 0.45);
      hardFill(p, S + 200 + i, col, poly([[-40, yKm(a)], [W56 + 40, yKm(a)], [W56 + 40, yKm(b) + 2], [-40, yKm(b) + 2]]));
    }
  }
  if (hasSea) for (let i = 0; i < 4; i++) washAt(p, S + 20 + i, '#7fd0dc', 50, poly([[100 + i * 470, sea], [170 + i * 470, sea], [197 + i * 470, yKm(SHAFT_KM)], [127 + i * 470, yKm(SHAFT_KM)]]), 0.1, 0.1);
  // floor profile: abyssal plain (open ocean, no shelf), the wide trench V with a flat floor, plain
  const deep = yKm(DEEP_KM);
  const floor: Pt[] = [[-40, yKm(5.4)], [600, yKm(5.4)], [660, yKm(5.6)], [cx - 300, yKm(8.8)], [cx - 250, deep], [cx + 260, deep], [cx + 300, yKm(8.8)], [1700, yKm(5.6)], [W56 + 40, yKm(5.3)]];
  if (yRaw(5.3, v) < 1300) { // a slice well above the seabed draws open water only
    const ground = poly([...floor, [W56 + 40, Math.max(1120, deep + 200)], [-40, Math.max(1120, deep + 200)]]);
    hardFill(p, S + 30, '#6b5a48', ground);
    for (let i = 1; i < 4; i++) washAt(p, S + 31 + i, '#4e4034', 120, poly([...floor.map(([x, y]): Pt => [x, y + i * 26]), [W56 + 40, Math.max(1120, deep + 200)], [-40, Math.max(1120, deep + 200)]]), 0.1, 0.2);
    inkLine(p, S + 40, poly(floor), {closed: false, weight: 3, color: '#2a2018', curve: 0.1, still: true});
  }
  // depth ticks on the left edge (no numbers: the gauge owns numbers)
  const span = v.to - v.from, step = full || span > 4 ? 1 : span > 1 ? 0.2 : span > 0.4 ? 0.1 : span > 0.1 ? 0.05 : 0.01;
  for (let i = Math.floor(v.from / step) + 1; i * step <= v.to && i < 2000; i++) {
    const y = yRaw(i * step, v);
    inkLine(p, S + 50 + (i % 20), poly([[24, y], [i % 5 === 0 ? 64 : 46, y]]), {closed: false, weight: 2, color: '#cfe6ee', curve: 0, still: true});
  }
  // surface line and the tour boat above the trench
  if (hasSea) {
    inkLine(p, S + 70, poly([[-40, sea], [W56 + 40, sea]]), {closed: false, weight: 2.5, color: '#f4fbff', curve: 0, still: true});
    hardFill(p, S + 71, '#f4f1ea', poly([[cx - 34, sea - 12], [cx + 30, sea - 12], [cx + 20, sea + 2], [cx - 26, sea + 2]]));
    hardFill(p, S + 72, '#c8302c', poly([[cx - 8, sea - 24], [cx + 12, sea - 24], [cx + 12, sea - 12], [cx - 8, sea - 12]]));
  }
  const e = o.everest ?? 0;
  if (e > 0) { // Everest: 8.85 km, base on the trench floor, summit 2.05 km under the surface (SET05-A: 677 px, summit y 297)
    const base = yRaw(DEEP_KM, v), z = (base - yRaw(DEEP_KM - EVEREST_KM, v)) / 677, top = base - 677 * z, dy = (1 - e) * -760 * z;
    const M = (q: [number, number][]) => poly(q.map(([x, h]): Pt => [cx + x, base - h * z + dy])); // x from the trench axis, h px above the base
    const mtn: [number, number][] = [[-250, 0], [-195, 200], [-150, 330], [-70, 560], [-10, 677], [40, 600], [110, 470], [160, 420], [205, 200], [260, 0]];
    hardFill(p, S + 80, '#8f8a86', M(mtn));
    hardFill(p, S + 81, '#6a6560', M([[-10, 677], [40, 600], [110, 470], [160, 420], [205, 200], [260, 0], [60, 0], [20, 300]]));
    hardFill(p, S + 82, '#f2f4f6', M([[-70, 560], [-10, 677], [40, 600], [20, 540], [-5, 590], [-40, 530]]));
    inkLine(p, S + 83, M(mtn), {weight: 2.5, color: '#2a2622', curve: 0.05, still: true});
    // the water left above the summit: a dashed bracket from the summit to the surface (the 2 km of L014; no painted number)
    const b = e >= 1 ? Math.max(0, Math.min(1, o.bracket ?? 1)) : 0;
    if (b > 0) {
      const end = sea + 8 + (top - 14 - sea) * b; // lowest y drawn so far
      for (let i = 0; i < 6; i++) { const y0 = sea + 8 + i * 25; if (y0 < end) inkLine(p, S + 90 + i, poly([[cx + 70, y0], [cx + 70, Math.min(y0 + 14, top - 6, end)]]), {closed: false, weight: 7, color: '#ffe23a', curve: 0, still: true}); }
      inkLine(p, S + 97, poly([[cx + 56, sea + 4], [cx + 84, sea + 4]]), {closed: false, weight: 7, color: '#ffe23a', curve: 0, still: true});
      if (b >= 1) inkLine(p, S + 98, poly([[cx + 56, top - 4], [cx + 84, top - 4]]), {closed: false, weight: 7, color: '#ffe23a', curve: 0, still: true});
    }
  }
  if (hasSea) paintHalo(p, S + 120, T([cx, sea - 6]), 26 * Math.max(1, k * 0.6), '#fff0d6', 90, 3);
};
/** Jo on the section: a small bright bubble, 18 px (brief); `lamp` adds the lamp glow (after L056); `squash` 0..1 under a landing block. */
export const paintSecDot = (p: Painter, [x, y]: Pt, o: {lamp?: boolean; r?: number; squash?: number} = {}, S = 58300) => {
  const r = o.r ?? 9, s = o.squash ?? 0, rx = r * (1 + 0.3 * s), ry = r * (1 - 0.3 * s);
  paintHalo(p, S, [x, y], r * (o.lamp ? 3.6 : 2), o.lamp ? '#ffd890' : '#f4ffff', o.lamp ? 150 : 90, 4);
  hardFill(p, S + 6, o.lamp ? '#fff0c8' : '#e8fbff', circlePts(x, y, rx, ry));
  inkLine(p, S + 7, circlePts(x, y, rx, ry), {weight: 2.5, color: '#c8302c', curve: 0, still: true});
};
/** A pulse ring (the deepest point lighting, a landing, a sonar mark): `u` 0..1 grows and thins. */
export const paintSecPing = (p: Painter, at: Pt, u: number, r = 60, col = '#ffe23a', S = 58320) => {
  if (u <= 0) return;
  paintHalo(p, S, at, r * 0.8, '#fff0a0', 110 * Math.min(1, u * 2), 4, 0.6);
  if (u < 1) inkLine(p, S + 6, circlePts(at[0], at[1], r * u, r * u * 0.6, 40), {weight: 2 + 6 * (1 - u), color: col, curve: 0, still: true});
};
/** A dashed polyline (the 6 m line, a flake's path): `u` 0..1 draws it on. */
export const paintDashed = (p: Painter, pts: Pt[], u = 1, o: {color?: string; weight?: number; dash?: number} = {}, S = 58340) => {
  const dash = o.dash ?? 18, lens = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  const total = lens.reduce((a, b) => a + b, 0) * Math.max(0, Math.min(1, u));
  const at = (d: number): Pt => { let i = 0; while (i < lens.length - 1 && d > lens[i]) { d -= lens[i]; i++; } const t = lens[i] ? Math.min(1, d / lens[i]) : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t]; };
  for (let d = 0, i = 0; d < total; d += dash * 1.7, i++) inkLine(p, S + i, [at(d), at(Math.min(total, d + dash))], {closed: false, weight: o.weight ?? 5, color: o.color ?? '#ffe23a', curve: 0, still: true});
};
/** The day/night migration band (L046): `n` glow dots spread across the width round depth `km`. */
export const paintSecBand = (p: Painter, km: number, o: SecOpts = {}, n = 60, S = 58500) => {
  for (let i = 0; i < n; i++) {
    const q = secPoint(km + (h01(S + i) - 0.5) * 0.7 * ((o.view ?? SEC_A).to - (o.view ?? SEC_A).from) / SEC_A.to, o, 300 + h01(S + 97 + i) * 1300);
    paintHalo(p, S + 200 + i * 2, q, 11, i % 3 ? '#6ff3ff' : '#8dff9a', 120, 2);
    hardFill(p, S + 400 + i, i % 3 ? '#d8ffff' : '#e0ffe4', circlePts(q[0], q[1], 3.5, 3.5, 8));
  }
};
