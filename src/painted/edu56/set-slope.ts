import {hardFill, inkLine, washAt} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {circle3, circlePts, filler, h01, lens56} from './cast56';

// EDU-EP56-LONG SET03 SLOPE (Oˢ; Film W3.1 look pass, 30 Nov 2026; EDU-EP56-BRIEF-R2 "Set plans"). Split out of sets56.ts by Boss A0
// (W5.2, EDU-EP56-BOARD-R2 "Boss batches"); owner from here: batch A3. World metres, +x right as seen from setup A, +y up, +z toward setup A.

// Setups (A0 seeded A from the approved look frame LF56-05; B, C, H by A3). Shot moves spread them: `{...SET03_A, x}`.
/** SET03-A: wide along the slope. x 0.3 is the approved LF56-05 framing; BOARD-R2 re-centres the truck of C05-S03-SH03 to x 0.00→0.60 around it (SH04 holds x 0.60). Draw with `paintSlope` + `paintSlopeFore(p, S, {c})`. */
export const SET03_A = lens56(0.3, 1.9, 7.2, 0, 1200);
/** SET03-B: bone close, 0.45 m from the rib at (1.0, 0.4, 0.5). Push = z `0.5 + distance` (0.45→0.38 m is z 0.95→0.88), truck = x 1.0 + offset. Draw with `paintBoneClose`. */
export const SET03_B = lens56(1.0, 0.4, 0.95, 0, 1200);
/** SET03-C: looking back (yaw 180) at the bubble's front over the skull. Dolly z -1.6→-1.4. Draw `paintSlope`, the bubble and Jo, then `paintSkullFore(p, c)`. */
export const SET03_C = lens56(-1.0, 2.3, -1.6, 180, 1200);
/** SET03-H (hero): from above, pitch -70. Truck x 2.0→0.0 with the lamp pool (`paintSlope(..., {pool})`). f 900 is A3's (brief gives none), so the 14 m skeleton fits. */
export const SET03_H = lens56(2.0, 9.0, 5.0, 0, 900, -70);
/** Bubble centre in Oˢ (LF56-05). */
export const SLOPE_BUBBLE: V3 = [-1.0, 2.2, 2.5];

// ---------------- SET03 SLOPE ----------------
const SIN30 = 0.5, COS30 = Math.sqrt(3) / 2, TAN30 = SIN30 / COS30;
/** Slope surface height at x (falls toward -x at 30 deg). */
export const slopeY = (x: number) => x * TAN30;
const onSlope = (c: V3, r: number, n = 28): V3[] => Array.from({length: n}, (_, i) => {
  const a = (i / n) * Math.PI * 2;
  return [c[0] + r * Math.cos(a) * COS30, c[1] + r * Math.cos(a) * SIN30, c[2] + r * Math.sin(a)];
});
export const SLOPE = {base: '#141516', lit0: '#3b3832', lit1: '#6a6152', lit2: '#8f8470', bone: '#d9cfb8', boneDark: '#6f6656', worm: '#d8383a', crab: '#d9653a', hag: '#b88f8a', snail: '#3a3228'} as const;
/** SET03 near-camera life (R1 fix, screen space): bone worms, a hagfish knot and crabs large in the lamp light, above the caption band. */
/** Depth (m, from SET03-A) of the plane the near layer stands on when it is placed in the world. */
const FORE_D = 4.5;
export type ForeOpts = {
  /** The shot's camera: the layer then moves and scales as a world plane `FORE_D` m in front of SET03-A (C05-S03-SH03 truck). Absent: fixed on screen (the look frame). */
  c?: YCam;
  /** Seconds; crabs, hagfish and plumes keep moving (0 = the approved pose). */
  t?: number;
};
export const paintSlopeFore = (p: Painter, S = 59000, o: ForeOpts = {}) => {
  const c = o.c, t = o.t ?? 0, A = SET03_A, k = c ? (c.f / A.f) * (FORE_D / Math.max(0.5, c.z - (A.z - FORE_D))) : 1;
  const T = (q: Pt): Pt => (c ? camPoint(c, [A.x + ((q[0] - 540 - (A.cx ?? 0)) * FORE_D) / A.f, A.y - ((q[1] - A.hy) * FORE_D) / A.f, A.z - FORE_D]) ?? q : q);
  const ink = (s: number, pts: Pt[], op: NonNullable<Parameters<typeof inkLine>[3]>) => inkLine(p, s, pts.map(T), {...op, weight: (op.weight ?? 2) * k});
  const fill = (s: number, col: string, pts: Pt[]) => hardFill(p, s, col, pts.map(T));
  const wave = (ph: number, w: number) => Math.sin(t * w + ph) - Math.sin(ph);
  // a near rib lying across the foreground carries the worms
  const rib: Pt[] = [[640, 856], [800, 800], [1010, 782], [1200, 806], [1330, 850]];
  ink(S, rib, {closed: false, weight: 40, color: '#2e2820', curve: 0.5, still: true});
  ink(S + 1, rib, {closed: false, weight: 30, color: '#cfc3a6', curve: 0.5, still: true});
  // hagfish: two thick pink eels knotted, with heads, eye spots and barbels
  const eel = (s: number, rest: Pt[], col: string) => {
    const path = rest.map(([x, y], i): Pt => [x + wave(i * 1.1 + s, 2.1) * 9, y + wave(i * 0.9 + s, 1.7) * 11]);
    ink(s, path, {closed: false, weight: 50, color: '#3a1e20', curve: 0.7, still: true});
    ink(s + 1, path, {closed: false, weight: 40, color: col, curve: 0.7, still: true});
    const h = path[path.length - 1];
    fill(s + 2, col, circlePts(h[0], h[1], 30, 24, 18));
    ink(s + 3, circlePts(h[0], h[1], 30, 24, 18), {weight: 2, color: '#3a1e20', curve: 0.2, still: true});
    fill(s + 4, '#1a0c0c', circlePts(h[0] + 9, h[1] - 7, 5, 5, 10));
    for (let k = -1; k <= 1; k++) ink(s + 6 + k, [[h[0] + 27, h[1] + 3], [h[0] + 46, h[1] + k * 13 + 4]], {closed: false, weight: 3.5, color: col, curve: 0.3, still: true});
  };
  eel(S + 300, [[1350, 765], [1450, 695], [1550, 755], [1500, 815], [1420, 750], [1520, 660], [1630, 670]], '#d0928c');
  eel(S + 320, [[1610, 805], [1520, 730], [1400, 695], [1350, 740], [1440, 805], [1570, 775], [1690, 730]], '#b9757a');
  // crabs: big, jointed legs, claws, stalked eyes
  const crab = (s: number, x: number, y: number, u: number, col: string) => {
    for (const d of [-1, 1]) {
      for (let k = 0; k < 3; k++) {
        const step = wave(s + k * 2.1 + d, 5) * u * 0.05;
        const q: Pt[] = [[x + d * u * 0.35, y + k * u * 0.08], [x + d * u * (0.8 + k * 0.08) + step * 0.5, y - u * 0.25 + k * u * 0.2 - Math.abs(step)], [x + d * u * (0.95 + k * 0.1) + step, y + u * 0.2 + k * u * 0.17]];
        ink(s + (d > 0 ? 10 : 0) + k, q, {closed: false, weight: u * 0.12, color: '#3a1608', curve: 0.1, still: true});
        ink(s + (d > 0 ? 10 : 0) + k + 3, q, {closed: false, weight: u * 0.075, color: col, curve: 0.1, still: true});
      }
      const arm: Pt[] = [[x + d * u * 0.35, y - u * 0.12], [x + d * u * 0.72, y - u * 0.4]];
      ink(s + 20 + (d > 0 ? 1 : 0), arm, {closed: false, weight: u * 0.14, color: col, curve: 0, still: true});
      const cx = x + d * u * 0.8, cy = y - u * 0.56;
      const claw: Pt[] = [[cx - u * 0.17, cy + u * 0.17], [cx - u * 0.2, cy - u * 0.06], [cx - u * 0.04, cy - u * 0.24], [cx - u * 0.02, cy - u * 0.02], [cx + u * 0.09, cy - u * 0.21], [cx + u * 0.2, cy - u * 0.02], [cx + u * 0.1, cy + u * 0.18]];
      fill(s + 30 + (d > 0 ? 1 : 0), col, claw); ink(s + 32 + (d > 0 ? 1 : 0), claw, {weight: 2.5, color: '#3a1608', curve: 0.05, still: true});
      ink(s + 34 + (d > 0 ? 1 : 0), [[x + d * u * 0.13, y - u * 0.25], [x + d * u * 0.17, y - u * 0.46]], {closed: false, weight: u * 0.05, color: col, curve: 0, still: true});
      fill(s + 36 + (d > 0 ? 1 : 0), '#140806', circlePts(x + d * u * 0.17, y - u * 0.49, u * 0.055, u * 0.055, 10));
    }
    fill(s + 40, col, circlePts(x, y, u * 0.46, u * 0.31, 24));
    washAt(p, s + 41, '#ffb48a', 130, circlePts(x - u * 0.08, y - u * 0.1, u * 0.27, u * 0.12, 16).map(T), 0.05, 0.1);
    ink(s + 42, circlePts(x, y, u * 0.46, u * 0.31, 24), {weight: 3, color: '#3a1608', curve: 0.1, still: true});
  };
  crab(S + 400, 815, 762, 122, '#e06a34');
  crab(S + 460, 1215, 712, 106, '#c9552c');
  crab(S + 520, 1790, 775, 120, '#e87a40');
  // bone worms: white tubes with red feather plumes
  for (let i = 0; i < 14; i++) {
    const x = (i < 8 ? 992 + i * 13 : 570 + (i - 8) * 17) + h01(S + 10 + i) * 8, yb = i < 8 ? 820 : 842, hh = 62 + h01(S + 30 + i) * 80, lean = (h01(S + 50 + i) - 0.5) * 36 + wave(i * 1.7, 1.4) * 10;
    ink(S + 100 + i * 8, [[x, yb], [x + lean * 0.5, yb - hh * 0.6], [x + lean, yb - hh]], {closed: false, weight: 8, color: '#e8ded0', curve: 0.5, still: true});
    for (let k = -2; k <= 2; k++) ink(S + 102 + i * 8 + k, [[x + lean, yb - hh], [x + lean + k * 9, yb - hh - 22], [x + lean + k * 18, yb - hh - 30 + Math.abs(k) * 7]], {closed: false, weight: 7, color: k % 2 ? '#ff5a52' : '#d62f38', curve: 0.5, still: true});
  }
};
/** The skull seen from above (SET03-H): wide cranium, long tapering rostrum and the two toothless jaws bowed out either side, in world metres on the slope. */
const paintSkullTop = (p: Painter, c: YCam, S: number, dim: (col: string, v: V3) => string) => {
  const at = (x: number, z: number, h = 0.5): V3 => [x, slopeY(x) + h, z], mid = at(4.4, 0), u = camUnit(c, mid);
  const P = (q: [number, number][], h?: number) => q.map(([x, z]) => camPoint(c, at(x, z, h)) ?? [0, 0] as Pt);
  for (const [i, sz] of [-1, 1].entries()) {
    const jaw = P([[3.7, sz * 0.75], [4.5, sz * 0.95], [5.4, sz * 0.6], [6.3, sz * 0.08]], 0.2);
    inkLine(p, S + i * 2, jaw, {closed: false, weight: u * 0.24, color: dim('#2e2820', mid), curve: 0.7, still: true});
    inkLine(p, S + i * 2 + 1, jaw, {closed: false, weight: u * 0.16, color: dim('#d9cfb8', mid), curve: 0.7, still: true});
  }
  const head = P([[3.0, -0.35], [3.45, -0.72], [4.05, -0.6], [4.55, -0.28], [6.0, -0.06], [6.0, 0.06], [4.55, 0.28], [4.05, 0.6], [3.45, 0.72], [3.0, 0.35]]);
  hardFill(p, S + 4, dim('#d9cfb8', mid), head);
  inkLine(p, S + 5, head, {weight: 3, color: dim('#2e2820', mid), curve: 0.3, still: true});
  hardFill(p, S + 6, dim('#8a7f68', mid), P([[3.35, -0.4], [4.0, -0.3], [4.2, 0], [4.0, 0.3], [3.35, 0.4], [3.5, 0]]));
  for (const [i, sz] of [-1, 1].entries()) hardFill(p, S + 7 + i, dim('#14100c', mid), P([[3.55, sz * 0.48], [3.75, sz * 0.6], [3.95, sz * 0.5], [3.75, sz * 0.4]]));
  inkLine(p, S + 9, P([[4.2, 0], [5.9, 0]]), {closed: false, weight: 3, color: dim('#6a604c', mid), curve: 0, still: true});
};
export type SlopeOpts = {
  /** Seconds; hagfish and crabs keep moving (0 = the approved pose). */
  t?: number;
  /** Lamp reach in metres: everything farther from `lamp` falls to black (C05-S03-SH01, the pool finding the skeleton). Absent: the whole slope reads. */
  pool?: number;
  /** 0..1 soft tissue over the bones (C05-S03-SH04 time-lapse: 1 → 0). */
  flesh?: number;
  /** 0..1 marine snow settled on the bones. */
  snow?: number;
  /** false drops the small scavengers (a plate for the creature module's own). */
  life?: boolean;
};
/** SET03-A, C and H: the slope, rock ribs and the sperm-whale skeleton lit by the lamp at `lamp`; scavengers for L094. From C (yaw 180) the skeleton lies under the frame: add `paintSkullFore`. */
export const paintSlope = (p: Painter, c: YCam, lamp: V3, S = 57500, o: SlopeOpts = {}) => {
  const F = filler(p, c, S), t = o.t ?? 0, back = Math.abs(c.yaw) > Math.PI / 2, above = (c.pitch ?? 0) < -0.5;
  const wide = back || above, x0g = wide ? -30 : -16, x1g = wide ? 20 : 12, z0g = wide ? -30 : -10, z1g = wide ? 30 : 6;
  F.f(0, SLOPE.base, [[x0g, slopeY(x0g), z0g], [x1g, slopeY(x1g), z0g], [x1g, slopeY(x1g), z1g], [x0g, slopeY(x0g), z1g]]);
  const spread = o.pool === undefined ? 1 : Math.min(1, o.pool / 7);
  /** Dims a colour to the black slope outside the lamp reach `pool`. */
  const dim = (col: string, v: V3) => o.pool === undefined ? col : mixColor(SLOPE.base, col, Math.max(0, Math.min(1, (o.pool - Math.hypot(v[0] - lamp[0], v[2] - lamp[2])) / 1.5)));
  const foot: V3 = [lamp[0], slopeY(lamp[0]) + 0.01, lamp[2]];
  for (const [k, r, col, op] of [[0, 9, '#1d1c1a', 220], [1, 6.5, '#2e2b27', 200], [2, 4, '#4a463e', 170], [3, 2.2, '#6f6858', 140]] as const) F.w(10 + k, col, op, onSlope([foot[0] + 1.5, foot[1] + 0.75, foot[2] - 1.2], r * spread));
  // rock ribs: darker bars down the slope, lit top edges
  for (let i = 0; i < 6; i++) {
    const z = -8 + i * 2.6 + h01(S + 20 + i), x0 = -12 + h01(S + 30 + i) * 6, x1 = x0 + 4 + h01(S + 40 + i) * 5;
    F.w(20 + i, '#0e0f10', above ? 110 : 160, [[x0, slopeY(x0) + 0.02, z], [x1, slopeY(x1) + 0.02, z - 0.2], [x1, slopeY(x1) + 0.3, z + 0.35], [x0, slopeY(x0) + 0.25, z + 0.4]]);
  }
  const lit = (v: V3) => { const d = Math.hypot(v[0] - lamp[0], v[1] - lamp[1], v[2] - lamp[2]); return Math.max(0, Math.min(1, 1 - (d - 2) / 7)); };
  const boneCol = (v: V3) => dim(mixColor(SLOPE.boneDark, SLOPE.bone, lit(v)), v);
  const lift = 0.35, w = (v: V3) => Math.max(2, camUnit(c, v) * 0.16);
  if (back) return;
  // spine x -7..4 along the slope
  const spine: V3[] = Array.from({length: 23}, (_, i) => { const x = -7 + i * 0.5; return [x, slopeY(x) + lift, 0]; });
  for (const [i, v] of spine.entries()) { const q = camPoint(c, v); if (q) hardFill(p, S + 100 + i, boneCol(v), circlePts(q[0], q[1], w(v) * 0.9, w(v) * 0.7, 10)); }
  // ribs (R1 fix: full arcs read as hoops): tapered bones leave the spine, rise a little and curve down to free pointed ends
  for (let i = 0; i < 9; i++) {
    const x = -3.4 + i * 0.66;
    for (const sz of [-1, 1] as const) {
      const rib: Pt[] = Array.from({length: 8}, (_, k) => {
        const u = k / 7, v: V3 = [x - 0.55 * u * u, slopeY(x) + lift + 0.75 * Math.sin(u * Math.PI * 0.85) - 0.3 * u * u + (i % 3) * 0.04 * u, sz * 1.25 * Math.sin(u * 1.45)];
        return camPoint(c, v) ?? [0, 0];
      });
      const mid: V3 = [x, slopeY(x) + 0.7, 0], col = sz < 0 && !above ? mixColor(boneCol(mid), '#000000', 0.35) : boneCol(mid), wd = w(mid) * 0.62;
      for (let k = 0; k < 7; k++) inkLine(p, S + 200 + i * 20 + (sz > 0 ? 10 : 0) + k, [rib[k], rib[k + 1]], {closed: false, weight: Math.max(2, wd * (1 - k * 0.12)), color: col, curve: 0, still: true});
    }
  }
  if (above) paintSkullTop(p, c, S + 296, dim);
  else {
    // skull (picture shape at the head of the spine): domed cranium, eye hollow, long flat rostrum, two long bowed toothless jaw bones
    const sk: V3 = [3.2, slopeY(3.2) + lift, 0.3], o0 = camPoint(c, sk) ?? [1400, 500], ks = camUnit(c, sk) / camUnit(SET03_A, sk);
    const Sk = (q: Pt[]) => q.map(([x, y]): Pt => [o0[0] + x * ks, o0[1] + y * ks]);
    for (const [k, q, col] of [[0, [[40, -20], [170, 20], [300, -20], [410, -110]], '#a89e86'], [1, [[10, 30], [130, 80], [300, 40], [430, -96]], '#d9cfb8']] as const) {
      inkLine(p, S + 296 + k * 2, Sk(q as unknown as Pt[]), {closed: false, weight: 30 * ks, color: dim('#2e2820', sk), curve: 0.8, still: true});
      inkLine(p, S + 297 + k * 2, Sk(q as unknown as Pt[]), {closed: false, weight: 22 * ks, color: dim(col, sk), curve: 0.8, still: true});
    }
    const skull = Sk([[-44, 24], [-58, -40], [-36, -100], [14, -132], [78, -128], [118, -96], [200, -98], [330, -122], [420, -138], [434, -122], [330, -92], [210, -54], [118, -34], [88, 14], [30, 40]]);
    hardFill(p, S + 300, dim('#d9cfb8', sk), skull);
    washAt(p, S + 301, dim('#8a7f68', sk), 140, Sk([[-40, 20], [20, -40], [110, -52], [210, -66], [118, -34], [88, 14], [30, 40]]), 0.05, 0.1);
    inkLine(p, S + 302, skull, {weight: 3, color: dim('#2e2820', sk), curve: 0.35, still: true});
    hardFill(p, S + 303, dim('#14100c', sk), Sk(circlePts(66, -42, 27, 21, 16)));
    inkLine(p, S + 304, Sk([[104, -80], [210, -78], [320, -104], [420, -132]]), {closed: false, weight: 3, color: dim('#6a604c', sk), curve: 0.4, still: true});
    inkLine(p, S + 305, Sk([[-20, -86], [24, -100], [52, -90]]), {closed: false, weight: 3, color: dim('#6a604c', sk), curve: 0.5, still: true});
  }
  for (let i = 0; i < 3; i++) F.ink(320 + i, [[-7.6, slopeY(-7.6) + 0.3, -1 + i], [-8.6, slopeY(-8.6) + 0.25, -1.5 + i * 1.5]], {color: boneCol([-8, -4, 0]), weight: 5, closed: false});
  const flesh = o.flesh ?? 0;
  if (flesh > 0.01) { // soft tissue left on the bones (F26: the first slab ran off the skeleton into the captions): from the ribs to the neck,
    // ragged torn edges, its underside never below picture y `FLESH_FLOOR`, a dark body and a lit upper strip
    const FLESH_FLOOR = 830, n = 25, x0 = -1.9, x1 = 3.0;
    const edge = (h: number, z: number, rag: number, seed: number, endK = 1): Pt[] => Array.from({length: n}, (_, i) => {
      const u = i / (n - 1), x = x0 + (x1 - x0) * u, env = Math.pow(Math.sin(Math.PI * (0.06 + 0.88 * u)), 0.6) * endK;
      const q = camPoint(c, [x, slopeY(x) + lift + h * env, z]) ?? [0, 0];
      return [q[0] + (h01(S + seed + 40 + i) - 0.5) * 34, Math.min(FLESH_FLOOR - 24 + h01(S + seed + 80 + i) * 22, q[1] + (h01(S + seed + i) - 0.5) * 2.4 * rag)];
    });
    const top = edge(0.98, 0.4, 20, 340), under = edge(-0.14, 0.7, 28, 1900), body = [...top, ...under.slice().reverse()];
    washAt(p, S + 340, dim('#8a5452', [0, 0, 0]), Math.round(235 * flesh), body, 0.03, 0.25);
    washAt(p, S + 341, dim('#bd8480', [0, 0, 0]), Math.round(200 * flesh), [...top, ...edge(0.46, 0.55, 30, 1980).reverse()], 0.04, 0.25);
  }
  const snow = o.snow ?? 0;
  for (let i = 0; i < Math.round(170 * snow); i++) {
    const x = -4.5 + h01(S + 1100 + i) * 8.5, v: V3 = [x, slopeY(x) + lift + 0.1 + h01(S + 1300 + i) * 0.55, (h01(S + 1500 + i) - 0.5) * 1.8], q = camPoint(c, v);
    if (q) hardFill(p, S + 1700 + i, dim('#e6e2d6', v), circlePts(q[0], q[1], 3.4, 1.8, 6));
  }
  if (o.life === false) return;
  const wave = (ph: number, w: number) => Math.sin(t * w + ph) - Math.sin(ph);
  // scavengers (L094): bone worms (red plumes) on the lit ribs, a hagfish knot, six squat crabs, snails
  for (let i = 0; i < 40; i++) {
    const x = -3 + h01(S + 400 + i) * 5, v: V3 = [x, slopeY(x) + lift + 0.15 + h01(S + 450 + i) * 0.5, (h01(S + 500 + i) - 0.5) * 1.6], q = camPoint(c, v);
    if (q) hardFill(p, S + 600 + i, dim(mixColor('#5a1a1a', SLOPE.worm, lit(v)), v), circlePts(q[0], q[1], 2.6, 2.2, 6));
  }
  const hag: V3 = [-0.6, slopeY(-0.6) + 0.4, 0.9];
  for (let i = 0; i < 5; i++) {
    const pts = Array.from({length: 12}, (_, k): Pt => { const a = k * 0.6 + i * 1.3 + t * 0.7, v: V3 = [hag[0] + Math.cos(a) * 0.35 + (k - 6) * 0.05, hag[1] + Math.sin(a * 1.3) * 0.15, hag[2] + Math.sin(a) * 0.25]; return camPoint(c, v) ?? [0, 0]; });
    inkLine(p, S + 700 + i, pts, {closed: false, weight: 5, color: dim(mixColor(SLOPE.hag, '#5a3a3a', i * 0.12), hag), curve: 0.6, still: true});
  }
  const crabs: V3[] = [[0.6, 0, 1.0], [1.4, 0, -0.6], [-1.6, 0, 0.7], [2.2, 0, 0.5], [-0.2, 0, -1.0], [3.0, 0, 1.2]];
  crabs.forEach((v0, i) => {
    const x = v0[0] + wave(i * 1.9, 0.9) * 0.08, v: V3 = [x, slopeY(x) + 0.08, v0[2]], q = camPoint(c, v);
    if (!q) return;
    const u = camUnit(c, v) * 0.12, col = dim(mixColor('#4a2016', SLOPE.crab, lit(v)), v);
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) inkLine(p, S + 800 + i * 10 + k + (s > 0 ? 3 : 0), [[q[0] + s * u * 0.3, q[1]], [q[0] + s * u * (0.7 + k * 0.1), q[1] - u * 0.25], [q[0] + s * u * (0.85 + k * 0.12), q[1] + u * 0.2]], {closed: false, weight: 1.6, color: col, curve: 0.1, still: true});
    hardFill(p, S + 790 + i, col, circlePts(q[0], q[1], u * 0.45, u * 0.3, 12));
  });
  for (let i = 0; i < 8; i++) {
    const x = -2.5 + h01(S + 900 + i) * 6, v: V3 = [x, slopeY(x) + 0.03, (h01(S + 910 + i) - 0.5) * 3], q = camPoint(c, v);
    if (q) hardFill(p, S + 920 + i, dim(mixColor(SLOPE.snail, '#a89878', lit(v) * 0.6), v), circlePts(q[0], q[1], 4, 3, 8));
  }
};

/** SET03-C front layer: the whale's skull large and close at the lower right, standing on a world plane 1.4 m in front of SET03-C (it grows on the dolly). Cranium and eye hollow stay above the caption band. */
export const paintSkullFore = (p: Painter, c: YCam, S = 58500) => {
  const D = 1.4, C = SET03_C, z = C.z + D, k = (c.f / C.f) * (D / Math.max(0.3, z - c.z));
  const T = (q: Pt): Pt => camPoint(c, [C.x - ((q[0] - 540 - (C.cx ?? 0)) * D) / C.f, C.y - ((q[1] - C.hy) * D) / C.f, z]) ?? q;
  const M = (q: Pt[]) => q.map(T);
  const jaw: Pt[] = [[1900, 930], [1640, 1040], [1260, 1035], [830, 975], [610, 905]];
  inkLine(p, S, M(jaw), {closed: false, weight: 62 * k, color: '#2e2820', curve: 0.6, still: true});
  inkLine(p, S + 1, M(jaw), {closed: false, weight: 48 * k, color: '#b8ad93', curve: 0.6, still: true});
  const skull: Pt[] = [[2000, 960], [2000, 640], [1860, 575], [1700, 590], [1560, 690], [1420, 745], [1050, 815], [650, 865], [640, 893], [1060, 900], [1440, 905], [1580, 960], [1800, 985]];
  hardFill(p, S + 2, '#d9cfb8', M(skull));
  washAt(p, S + 3, '#8a7f68', 150, M([[2000, 960], [1790, 970], [1580, 940], [1440, 880], [1060, 876], [660, 885], [1060, 850], [1480, 825], [1700, 860], [2000, 850]]), 0.05, 0.1);
  inkLine(p, S + 4, M(skull), {weight: 5 * k, color: '#2e2820', curve: 0.3, still: true});
  hardFill(p, S + 5, '#14100c', M(circlePts(1725, 715, 64, 48, 18)));
  inkLine(p, S + 6, M(circlePts(1725, 715, 80, 62, 18)), {weight: 4 * k, color: '#6a604c', curve: 0.2, still: true});
  inkLine(p, S + 7, M([[1590, 760], [1380, 800], [1050, 842], [700, 874]]), {closed: false, weight: 4 * k, color: '#6a604c', curve: 0.4, still: true});
  inkLine(p, S + 8, M([[1640, 640], [1750, 615], [1860, 630], [1960, 690]]), {closed: false, weight: 4 * k, color: '#6a604c', curve: 0.5, still: true});
};

/** Where the bone close (SET03-B) meets the bone: world points along the top of the close rib, `u` 0 (left) to 1 (right), for worm roots and the root cut-away. */
export const BONE_Z = 0.5, BONE_R = 0.055;
export const boneTop = (u: number): V3 => { const x = 0.55 + u * 0.95; return [x, 0.375 + (x - 1) * 0.16 - 0.03 * (x - 1.05) * (x - 1.05), BONE_Z]; };
/** SET03-B plate: one rib filling the frame close, pitted ivory in the lamp light, ooze and black behind. Worms are the creature module's, rooted at `boneTop(u)`. */
export const paintBoneClose = (p: Painter, c: YCam, S = 58700) => {
  const F = filler(p, c, S);
  F.f(0, SLOPE.base, [[-1, -1, 0], [3, -1, 0], [3, 2, 0], [-1, 2, 0]]);
  F.w(1, SLOPE.lit0, 190, [[-0.5, -0.5, 0.1], [2.5, -0.5, 0.1], [2.5, 0.42, 0.1], [1.7, 0.47, 0.1], [0.9, 0.36, 0.1], [0.2, 0.3, 0.1], [-0.5, 0.2, 0.1]]);
  F.w(2, SLOPE.lit1, 120, circle3([1.0, 0.27, 0.15], 0.5, 'z', 28, 0.16));
  // a second rib behind, out of the light
  const far: V3[] = Array.from({length: 9}, (_, i) => [0.45 + i * 0.14, 0.43 + 0.13 * Math.sin((i / 8) * Math.PI), 0.2]);
  F.ink(3, far, {color: '#4c4535', weight: camUnit(c, [1, 0.5, 0.2]) * 0.05, closed: false});
  const top: V3[] = Array.from({length: 21}, (_, i) => boneTop(i / 20)), under: V3[] = top.map(([x, y, z], i) => [x, y - BONE_R * 2 * (1 + 0.06 * Math.sin(i * 1.7)), z]);
  F.f(4, '#cfc4a8', [...top, ...under.slice().reverse()]);
  F.w(5, '#8a7f68', 200, [...under.map(([x, y, z]): V3 => [x, y + BONE_R * 0.7, z]), ...under.slice().reverse()]);
  F.w(6, '#efe7d2', 170, [...top.map(([x, y, z]): V3 => [x, y - BONE_R * 0.15, z]), ...top.map(([x, y, z]): V3 => [x, y - BONE_R * 0.6, z]).reverse()]);
  F.ink(7, [...top, ...under.slice().reverse()], {color: '#2e2820', weight: 4, closed: true});
  for (let i = 0; i < 70; i++) { // pores
    const u = h01(S + 20 + i), v = 0.12 + h01(S + 100 + i) * 0.78, [x, y] = boneTop(u), r = 0.002 + h01(S + 200 + i) * 0.004;
    F.f(300 + i, v > 0.65 ? '#4a4231' : '#8a7f68', circle3([x, y - v * BONE_R * 2, BONE_Z], r, 'z', 8, r * 0.7));
  }
  for (let i = 0; i < 24; i++) { // grains on the ooze below
    const x = 0.5 + h01(S + 400 + i) * 1.1, y = 0.17 + h01(S + 430 + i) * 0.08;
    F.f(500 + i, '#6f6858', circle3([x, y, 0.25], 0.004 + h01(S + 460 + i) * 0.006, 'z', 7));
  }
};
