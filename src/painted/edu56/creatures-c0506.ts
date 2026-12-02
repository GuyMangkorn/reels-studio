import {hardFill, inkLine, washAt} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camDepth, camPoint, camUnit, type YCam} from '../kit/ycam';
import {BUBBLE_R, LAMP, SET02} from './bubble';
import {h01, H56, paintHalo, W56} from './cast56';
import {unproject} from './creatures-c0203';
import {BONE_R, BONE_Z, boneTop} from './set-slope';

// EDU-EP56-LONG creatures for C05-C06 (B56-06; EDU-EP56-BOARD-R2 "Boss batches" A6): marine snow, scavengers (hagfish, squat lobster),
// bone worms + root cut-away + tube inset, snailfish, amphipods (single, on the glass, drifting swarm), xenophyophore mound.
// Placeholder by Boss A0; built by Boss A6 (W5.2, 30 Nov 2026). Every creature is a pure function of its position and `t` (seek-safe), and
// every movement (swim, palp sway, skitter, chew, drift) is authored here (boss-asset-workflow "Boss authors every movement").
//
// Each creature is drawn from a real-animal reference filed in the asset store before design (UT10, AQ06),
// `projects/edu/EDU/references/edu56/2026-11-30_a6-<name>.<ext>` + `.json` sidecar (source, author, licence):
//   marine snow   NOAA photo (`marine-snow`): ragged pale flakes and clumps, dark faecal pellets
//   hagfish       Myxine glutinosa (`hagfish`): eel body, blunt head, barbels, pale slime-pore row, paddle tail
//   squat lobster Munidopsis tridentata (`squat-lobster-munidopsis`): orange oval carapace with a pale midline, long thin claws forward
//   bone worm     Osedax roseus (`bone-worm-osedax`, `bone-worm-osedax-roots`): pale trunk, four red feathery palps, green-yellow root
//                 bulbs branching inside the bone, a gelatinous tube round the trunk where the dwarf males live
//   snailfish     Pseudoliparis swirei (`snailfish-pseudoliparis`): pale pink translucent tadpole body, big round head, small eye, long
//                 dorsal and anal fins running into the tail, broad pectoral fin
//   amphipod      Hirondellea gigas (`amphipod-hirondellea`): pale cream arched segmented body, two pairs of antennae, many legs, 2-5 cm
//   mound         xenophyophore (`xenophyophore`): one cell's fragile folded test of cemented grit, grey-white with holes
// Seeds 61000-64999 (A3 uses 57500-59999, A4 56xxx-59xxx).

type Loc = (dx: number, dy: number) => Pt;
/** Local animal space -> picture: units of `u` px, +x toward the head, +y down; `dir` mirrors, `ang` turns the animal (rad, screen). */
const frame = ([x, y]: Pt, u: number, dir: number, ang = 0): Loc => {
  const co = Math.cos(ang), si = Math.sin(ang);
  return (dx, dy) => { const lx = dx * dir; return [x + u * (lx * co - dy * si), y + u * (lx * si + dy * co)]; };
};
const map = (L: Loc, a: [number, number][]): Pt[] => a.map(([dx, dy]) => L(dx, dy));
const ring = (cx: number, cy: number, r: number, n = 14, ry = r): [number, number][] =>
  Array.from({length: n}, (_, i) => [cx + r * Math.cos((i / n) * 6.2832), cy + ry * Math.sin((i / n) * 6.2832)]);
const pts = (cx: number, cy: number, rx: number, ry = rx, n = 12, rot = 0): Pt[] =>
  Array.from({length: n}, (_, i) => { const a = (i / n) * 6.2832; return [cx + rx * Math.cos(a) * Math.cos(rot) - ry * Math.sin(a) * Math.sin(rot), cy + rx * Math.cos(a) * Math.sin(rot) + ry * Math.sin(a) * Math.cos(rot)]; });
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const onScreen = ([x, y]: Pt, m: number) => x > -m && x < W56 + m && y > -m && y < H56 + m;
const still = {still: true} as const;

// ================= marine snow (C05-S01-SH03, SH05, C05-S02) =================

/** Where the snow lives: picture rectangle `x`, `y` (px) of the `ref` camera and view depths `d` [near, far] m (log-uniform). The flakes are
 *  world points: a camera move gives parallax. `layer` 'back' keeps flakes farther than the bubble centre (paint before the bubble), 'front'
 *  the nearer ones (paint after it). Nothing is drawn inside the glass. */
export type SnowField = {ref: YCam; x: [number, number]; y: [number, number]; d: [number, number]; layer?: 'back' | 'front' | 'all'};
/** Fields per SET02 setup at the shot-start camera. `D` is the macro (C05-S01-SH05): flakes 0.22-0.8 m from the lens read 15-45 px. */
export const SNOW_FIELD = {
  A: {ref: SET02.A, x: [0, W56], y: [0, H56], d: [0.9, 7]},
  B: {ref: SET02.B, x: [0, W56], y: [0, H56], d: [4.0, 13]},
  C: {ref: SET02.C, x: [0, W56], y: [0, H56], d: [0.5, 8]},
  D: {ref: SET02.D, x: [0, W56], y: [0, H56], d: [0.22, 3]},
  /** SET02-B lamp pool only (bubble at d 9): add it to `B` so flakes fall through the pool (C05-S01-SH03); `B` alone puts 0-1 lit flakes there. Not yet rendered (A6 note). */
  B_POOL: {ref: SET02.B, x: [520, 1400], y: [80, 820], d: [7.2, 10.8]},
} satisfies Record<string, SnowField>;
export type SnowOpts = {
  field?: SnowField;
  /** Members (default 150). */
  n?: number;
  /** 0..1: share of members present (C05-S01-SH03 "f0 empty pool -> f34 first flakes": ramp it). Stable per member. */
  density?: number;
  /** Fall speed m/s, down (default 0.05; picture direction "drift down"; negative rises, as particles do past a descending bubble). */
  fall?: number;
  /** Lamp position and reach (default bubble `LAMP`, 3 m, Z5): flakes in the pool are pale and full, outside dim. */
  lamp?: V3; reach?: number;
  /** Keep the face clear (F17): a flake or clump that would touch the circle `at`, radius `r` px, shrinks to at most `max` px radius. */
  avoid?: {at: Pt; r: number; max: number};
  /** Size multiplier (default 1). */
  size?: number;
  /** Smallest flake radius in px (default 2.4; picture-stage, so a wide shot shows the snow). */
  minPx?: number;
  S?: number;
};
const SNOW_PALE = '#efe8d6', SNOW_DIM = '#3d4a4c';
/** A fluffy tuft: a cluster of small round lobes of uneven size, opaque and pale with no outline (F17: hard-outlined angular polygons read
 *  as grey rocks; thin washes over the red tee turned pink). */
const tuft = (p: Painter, S: number, x: number, y: number, r: number, col: string, rot: number, lobes = 5) => {
  hardFill(p, S, mixColor(SNOW_DIM, col, 0.85), pts(x, y, r * 0.5, r * 0.42, 10, rot));
  for (let j = 0; j < lobes; j++) {
    // uneven angles and a stretched, tilted cluster, so no flake reads as a flower
    const a = rot + (j / lobes) * 6.2832 + h01(S + j) * 2.2, d = r * (0.2 + 0.55 * h01(S + 20 + j)), rr = r * (0.12 + 0.22 * h01(S + 40 + j));
    const lx = Math.cos(a) * d * 1.2, ly = Math.sin(a) * d * 0.55, ct = Math.cos(rot * 1.7), st = Math.sin(rot * 1.7);
    hardFill(p, S + 1 + j, mixColor(SNOW_DIM, col, 0.55 + 0.45 * h01(S + 60 + j)), pts(x + lx * ct - ly * st, y + lx * st + ly * ct, rr * 1.15, rr * 0.75, 9, a));
  }
  hardFill(p, S + 15, col, pts(x - r * 0.08, y - r * 0.06, r * 0.28, r * 0.22, 9, rot));
};
/** One snow clump (aggregate): loose pale fluff, several overlapping soft puffs with a few short filaments and pale specks, `size` m
 *  across. `k` 0..1 lamp light. No outline and no dark pellets (F17). The hero clump of C05-S01-SH05 is this at 0.3 m from the lens.
 *  `max` caps the radius px. Returns centre and radius px. */
export const paintSnowClump = (p: Painter, c: YCam, at: V3, size: number, o: {t?: number; k?: number; S?: number; max?: number} = {}) => {
  const q = camPoint(c, at, 0.08);
  if (!q) return null;
  const t = o.t ?? 0, k = clamp01(o.k ?? 1), S = o.S ?? 61000, r = Math.min(o.max ?? 1e9, Math.max(1.5, camUnit(c, at, 0.08) * size * 0.5));
  if (!onScreen(q, r * 2)) return null;
  const col = mixColor(SNOW_DIM, SNOW_PALE, k), rot = h01(S + 1) * 6.28 + t * 0.15;
  if (r < 4) { washAt(p, S, col, 90 + 140 * k, pts(q[0], q[1], r, r * 0.8, 7, rot), 0.05, 0.05); return {at: q, r}; }
  tuft(p, S + 20, q[0], q[1], r * 0.85, col, rot, 11);
  for (let i = 0; i < 7; i++) {
    const a = rot + (i / 7) * 6.28 + h01(S + 150 + i), x = q[0] + Math.cos(a) * r * 0.9, y = q[1] + Math.sin(a) * r * 0.75;
    inkLine(p, S + 160 + i, [[q[0] + Math.cos(a) * r * 0.4, q[1] + Math.sin(a) * r * 0.32], [x, y]], {closed: false, weight: Math.max(0.5, r * 0.018), color: mixColor(SNOW_DIM, col, 0.55), curve: 0.4, ...still});
    hardFill(p, S + 175 + i, col, pts(x + Math.cos(a + 0.7) * r * 0.12, y + Math.sin(a + 0.7) * r * 0.1, r * 0.045, r * 0.04, 7, a));
  }
  return {at: q, r};
};
/** Marine snow as a world field: soft pale flakes (60 %), small pale specks (28 %) and clumps (12 %) sinking at `fall` with a slow sway,
 *  lit by the lamp. Returns `{drawn, lit}` (members on screen, members in the lamp pool). */
export const paintSnow = (p: Painter, c: YCam, t: number, o: SnowOpts = {}) => {
  const fl: SnowField = o.field ?? SNOW_FIELD.B, n = o.n ?? 150, dens = o.density ?? 1, fall = o.fall ?? 0.05, lamp = o.lamp ?? LAMP, reach = o.reach ?? 4, S = o.S ?? 61200;
  const [x0, x1] = fl.x, [y0, y1] = fl.y, [dn, df] = fl.d, cd = camDepth(c, [0, 0, 0]);
  let drawn = 0, lit = 0;
  for (let i = 0; i < n; i++) {
    if (h01(S + i * 9 + 3) >= dens) continue;
    const d = dn * (df / dn) ** h01(S + i * 9 + 1), p0 = unproject(fl.ref, [x0 + h01(S + i * 9) * (x1 - x0), y0 + h01(S + i * 9 + 2) * (y1 - y0)], d);
    const top = unproject(fl.ref, [960, -160], d)[1], bot = unproject(fl.ref, [960, H56 + 160], d)[1], H = Math.abs(top - bot), lo = Math.min(top, bot);
    const y = lo + ((((h01(S + i * 9 + 4) * H - fall * t) % H) + H) % H);
    const v: V3 = [p0[0] + 0.03 * Math.sin(t * 0.45 + i), y, p0[2] + 0.03 * Math.cos(t * 0.37 + i * 1.3)];
    if (Math.hypot(v[0], v[1], v[2]) < BUBBLE_R + 0.04) continue; // inside the glass
    const vd = camDepth(c, v);
    if (fl.layer === 'back' && vd < cd) continue;
    if (fl.layer === 'front' && vd >= cd) continue;
    const q = camPoint(c, v, 0.08);
    if (!q || !onScreen(q, 60)) continue;
    // picture-stage: real flakes are 0.5-10 mm, so far ones get a minimum size (`minPx`) and a dim floor (0.3) to read as snow at all
    const k = Math.max(0.3, clamp01(1 - Math.hypot(v[0] - lamp[0], v[1] - lamp[1], v[2] - lamp[2]) / reach) ** 0.8), u = camUnit(c, v, 0.08) * (o.size ?? 1), kind = h01(S + i * 9 + 5);
    drawn++; if (k > 0.45) lit++;
    const cap = (r: number) => (o.avoid ? Math.min(r, Math.max(o.avoid.max, Math.hypot(q[0] - o.avoid.at[0], q[1] - o.avoid.at[1]) - o.avoid.r)) : r);
    if (kind < 0.6) { // flake: a small tuft, no outline
      const r = cap(Math.max(o.minPx ?? 2.4, u * (0.002 + h01(S + i * 9 + 6) * 0.005))), col = mixColor(SNOW_DIM, SNOW_PALE, k);
      if (r < 5) { hardFill(p, S + 2000 + i, mixColor(SNOW_DIM, col, 0.8), pts(q[0], q[1], r * 0.85, r * 0.65, 7, i)); continue; }
      tuft(p, S + 2000 + i * 80, q[0], q[1], r, col, h01(S + i * 9 + 7) * 6.28 + t * 0.2);
    } else if (kind < 0.88) { // speck: a tiny pale mote
      const r = Math.min(3.2, Math.max(1.2, u * (0.001 + h01(S + i * 9 + 6) * 0.001)));
      hardFill(p, S + 2000 + i, mixColor(SNOW_DIM, SNOW_PALE, k * 0.8), pts(q[0], q[1], r * 1.2, r, 7, h01(S + i * 9 + 7) * 3.14));
    } else {
      const size = 0.006 + h01(S + i * 9 + 6) * 0.01;
      paintSnowClump(p, c, v, size, {t, k, S: S + 8000 + i * 200, max: cap(camUnit(c, v, 0.08) * size * 0.5)});
    }
  }
  return {drawn, lit};
};

// ================= scavengers (C05-S03; A3's plate paints the small ones, these are for near-camera use) =================

export type CreatureOpts = {dir?: number; t?: number; S?: number; ang?: number; lit?: number};
/** Hagfish, side view, `len` m (real 0.4-0.6): a thick pink-brown eel with a travelling wave, blunt head, six barbels, a row of pale slime
 *  pores and a low paddle tail. `at` is the body middle. Returns head and tail points. */
export const paintHagfish = (p: Painter, c: YCam, at: V3, len: number, o: CreatureOpts = {}) => {
  const q = camPoint(c, at);
  if (!q) return null;
  const dir = o.dir ?? 1, t = o.t ?? 0, S = o.S ?? 61500, k = clamp01(o.lit ?? 1), u = camUnit(c, at) * len, L = frame(q, u, dir, o.ang ?? 0);
  const col = mixColor('#3a2622', '#b98078', k), dark = '#2a1614';
  const spine: Pt[] = Array.from({length: 16}, (_, i) => { const x = 0.5 - i / 15; return L(x, 0.06 * Math.sin(6.2832 * (t * 0.6) - x * 7) * (0.4 + (0.5 - x))); });
  const w = u * 0.07;
  inkLine(p, S, spine, {closed: false, weight: w + 4, color: dark, curve: 0.6, ...still});
  inkLine(p, S + 1, spine, {closed: false, weight: w, color: col, curve: 0.6, ...still});
  inkLine(p, S + 2, spine.slice(0, 14).map(([x, y]): Pt => [x, y - w * 0.22]), {closed: false, weight: w * 0.3, color: mixColor(col, '#f0c0b4', 0.35 * k), curve: 0.6, ...still});
  if (u > 80) for (let i = 2; i < 14; i++) hardFill(p, S + 10 + i, mixColor(col, '#f4e4d8', 0.6), pts(spine[i][0], spine[i][1] + w * 0.25, Math.max(1, w * 0.06), Math.max(1, w * 0.06), 6));
  const h = spine[0], tl = spine[15];
  hardFill(p, S + 30, col, pts(h[0], h[1], w * 0.62, w * 0.55, 14));
  inkLine(p, S + 31, pts(h[0], h[1], w * 0.62, w * 0.55, 14), {weight: 2, color: dark, curve: 0.2, ...still});
  hardFill(p, S + 32, '#6a4a46', pts(h[0] + dir * w * 0.15, h[1] - w * 0.2, w * 0.1, w * 0.08, 8)); // eye spot under the skin
  for (let b = 0; b < 3; b++) {
    const y0 = h[1] + (b - 1) * w * 0.25;
    inkLine(p, S + 40 + b, [[h[0] + dir * w * 0.5, y0], [h[0] + dir * w * (0.85 + 0.1 * Math.sin(t * 3 + b)), y0 + (b - 1) * w * 0.25]], {closed: false, weight: Math.max(1, w * 0.1), color: col, curve: 0.3, ...still});
  }
  const fin = [tl, [tl[0] + dir * w * 0.8, tl[1] - w * 0.55], [tl[0] + dir * w * 2.4, tl[1] - w * 0.1], [tl[0] + dir * w * 0.8, tl[1] + w * 0.5]] as Pt[];
  washAt(p, S + 50, col, 170, fin, 0.05, 0.1);
  return {head: h, tail: tl};
};
/** Squat lobster (Munidopsis), seen from above-front, `len` m carapace + tail (real 0.05-0.1; A3's "squat crabs"): orange oval carapace with a
 *  pale midline, a pair of long thin claws reaching forward, three pairs of walking legs stepping with `t`. `tilt` 0..1 squashes the top view
 *  toward a side view (0.55 suits SET03-A). Returns the body centre and the two claw tips. */
export const paintSquatLobster = (p: Painter, c: YCam, at: V3, len: number, o: CreatureOpts & {tilt?: number} = {}) => {
  const q = camPoint(c, at);
  if (!q) return null;
  const dir = o.dir ?? 1, t = o.t ?? 0, S = o.S ?? 61700, k = clamp01(o.lit ?? 1), u = camUnit(c, at) * len, sq = o.tilt ?? 0.55;
  const L: Loc = (dx, dy) => { const f = frame(q, u, dir, o.ang ?? 0)(dx, 0); return [f[0], f[1] + dy * u * sq]; };
  const col = mixColor('#3a1a10', '#e07a3c', k), dark = '#2c1208', pale = mixColor('#5a3a2a', '#f6d8b8', k), shade = mixColor(dark, col, 0.55);
  const leg = (s: number, side: number, x: number, ph: number) => { // walking leg: thick femur out and up, thin dactyl down to the floor
    const st = 0.05 * Math.sin(6.2832 * t * 1.2 + ph);
    const a = map(L, [[x, side * 0.16], [x + 0.06 + st, side * 0.48], [x - 0.02 + st * 1.4, side * 0.66]]);
    inkLine(p, s, a, {closed: false, weight: Math.max(2, u * 0.075), color: dark, curve: 0.15, ...still});
    inkLine(p, s + 1, a, {closed: false, weight: Math.max(1.4, u * 0.05), color: col, curve: 0.15, ...still});
  };
  for (const side of [-1, 1]) for (let i = 0; i < 3; i++) leg(S + (side > 0 ? 10 : 0) + i * 2, side, 0.04 - i * 0.13, i * 1.7 + side);
  const tips: Pt[] = [];
  for (const side of [-1, 1]) { // long claws (chelipeds) forward: arm, then a long palm and two fingers
    const sw = 0.04 * Math.sin(t * 0.9 + side), y = (v: number) => side * (v + sw);
    const arm = map(L, [[0.22, side * 0.14], [0.42, y(0.3)], [0.7, y(0.32)]]);
    inkLine(p, S + 30 + (side > 0 ? 2 : 0), arm, {closed: false, weight: Math.max(2.5, u * 0.1), color: dark, curve: 0.25, ...still});
    inkLine(p, S + 31 + (side > 0 ? 2 : 0), arm, {closed: false, weight: Math.max(1.8, u * 0.07), color: col, curve: 0.25, ...still});
    const palm = map(L, [[0.68, y(0.28)], [0.9, y(0.27)], [0.92, y(0.33)], [0.7, y(0.36)]]);
    hardFill(p, S + 34 + (side > 0 ? 1 : 0), col, palm);
    inkLine(p, S + 36 + (side > 0 ? 1 : 0), palm, {weight: Math.max(1, u * 0.02), color: dark, curve: 0.2, ...still});
    for (const fz of [0.27, 0.34]) inkLine(p, S + 38 + (side > 0 ? 2 : 0) + (fz > 0.3 ? 1 : 0), map(L, [[0.9, y(fz)], [1.08, y(0.3 + (fz - 0.3) * 0.4)]]), {closed: false, weight: Math.max(1.4, u * 0.035), color: pale, curve: 0, ...still});
    tips.push(L(1.08, y(0.3)));
  }
  hardFill(p, S + 44, shade, map(L, ring(-0.32, 0, 0.12, 12, 0.15))); // tail folded under, peeking out behind
  const shell: [number, number][] = [[0.3, 0], [0.26, -0.13], [0.12, -0.2], [-0.08, -0.21], [-0.22, -0.15], [-0.26, 0], [-0.22, 0.15], [-0.08, 0.21], [0.12, 0.2], [0.26, 0.13]];
  hardFill(p, S + 40, col, map(L, shell));
  hardFill(p, S + 41, pale, map(L, [[0.26, -0.025], [-0.22, -0.035], [-0.22, 0.035], [0.26, 0.025]])); // pale midline (reference)
  for (let i = 0; i < 3; i++) inkLine(p, S + 47 + i, map(L, [[0.1 - i * 0.1, -0.17], [0.13 - i * 0.1, 0], [0.1 - i * 0.1, 0.17]]), {closed: false, weight: Math.max(1, u * 0.015), color: shade, curve: 0.4, ...still}); // carapace grooves
  inkLine(p, S + 43, map(L, shell), {weight: Math.max(1.4, u * 0.025), color: dark, curve: 0.25, ...still});
  for (const side of [-1, 1]) inkLine(p, S + 50 + (side > 0 ? 1 : 0), map(L, [[0.3, side * 0.02], [0.42, side * 0.05]]), {closed: false, weight: Math.max(1, u * 0.025), color: col, curve: 0, ...still}); // rostrum spines
  return {body: q, claws: tips};
};

// ================= bone worms, root cut-away, tube (C05-S03-SH05, SH07, SH08; SET03-B) =================

export type WormOpts = {
  /** Worms on the close rib (default 34) between `span` [u0, u1] of `boneTop` (default [0.04, 0.96]). */
  n?: number; span?: [number, number];
  t?: number; S?: number;
  /** `u` of the hero worm (C05-S03-SH08 tube); it stands at the frame centre of SET03-B (u 0.47) and is a little taller. */
  hero?: number;
  /** 0..1: the hero's gelatinous tube shows (SH08). */
  tube?: number;
};
/** Where the worms stand: `u` along `boneTop` and a height (m), shared by the worms and the root cut-away so roots sit under their worms. */
export const wormSpots = (o: WormOpts = {}) => {
  const n = o.n ?? 34, [a, b] = o.span ?? [0.04, 0.96], S = o.S ?? 62000, hero = o.hero ?? 0.47;
  // heights 2.8-4.5 cm (real Osedax trunk + palps about 1-3 cm: drawn about 1.5x so the carpet reads at 640 px; picture-stage)
  const list = Array.from({length: n}, (_, i) => ({u: a + (b - a) * ((i + 0.15 + 0.7 * h01(S + i)) / n), h: 0.028 + h01(S + 40 + i) * 0.017, z: (h01(S + 80 + i) - 0.5) * 0.04, hero: false}));
  list.sort((x, y) => Math.abs(x.u - hero) - Math.abs(y.u - hero));
  list[0] = {u: hero, h: 0.05, z: 0.01, hero: true};
  return list.sort((x, y) => x.z - y.z);
};
/** Bone worms (Osedax) on the SET03-B rib: pale trunks, four red feathery palps swaying with `t`, rooted at `boneTop(u)`. Paint after
 *  `paintBoneClose` and after `paintRootCutaway`. Returns the crowns and the hero worm (base, crown, tube box) for `paintTubeInset`. */
export const paintBoneWorms = (p: Painter, c: YCam, o: WormOpts = {}) => {
  const t = o.t ?? 0, S = o.S ?? 62000, tube = clamp01(o.tube ?? 0);
  const crowns: Pt[] = [];
  let hero: {base: Pt; crown: Pt; tube: [Pt, Pt]} | null = null;
  for (const [i, w] of wormSpots(o).entries()) {
    const [x, y] = boneTop(w.u), base: V3 = [x, y - 0.002, BONE_Z + w.z], q = camPoint(c, base);
    if (!q) continue;
    const U = camUnit(c, base), hh = U * w.h, lean = (h01(S + 120 + i) - 0.5) * 0.5 + 0.05 * Math.sin(t * 0.8 + i);
    if (!onScreen(q, hh * 2)) continue;
    const trunkH = hh * 0.56, cr: Pt = [q[0] + Math.sin(lean) * trunkH, q[1] - Math.cos(lean) * trunkH], mid: Pt = [q[0] + Math.sin(lean) * trunkH * 0.45, q[1] - trunkH * 0.5];
    const tw = Math.max(2, U * 0.0035);
    if (w.hero && tube > 0) { // gelatinous tube round the lower trunk
      const tr = tw * 2.6, top: Pt = [q[0] + Math.sin(lean) * trunkH * 0.62, q[1] - trunkH * 0.62];
      const box: Pt[] = [[q[0] - tr, q[1] + 2], [top[0] - tr * 0.85, top[1]], [top[0] + tr * 0.85, top[1]], [q[0] + tr, q[1] + 2]];
      washAt(p, S + 3000, '#d9ece6', 110 * tube, box, 0.1, 0.2);
      inkLine(p, S + 3001, box, {weight: Math.max(1, tw * 0.25), color: mixColor('#6f6656', '#eef8f4', tube), curve: 0.3, ...still});
      hero = {base: q, crown: cr, tube: [[q[0] - tr, top[1]], [q[0] + tr, q[1]]]};
    }
    inkLine(p, S + 200 + i * 20, [q, mid, cr], {closed: false, weight: tw + 3, color: '#3a2420', curve: 0.5, ...still});
    inkLine(p, S + 201 + i * 20, [q, mid, cr], {closed: false, weight: tw, color: '#f0d9cf', curve: 0.5, ...still});
    inkLine(p, S + 202 + i * 20, [[q[0] - tw * 0.2, q[1]], [mid[0] - tw * 0.2, mid[1]], [cr[0] - tw * 0.2, cr[1]]], {closed: false, weight: tw * 0.3, color: '#e4a4a0', curve: 0.5, ...still}); // blood vessel line
    const lp = hh * 0.5;
    for (let k = 0; k < 4; k++) { // four palps fanned, curling outward, swaying
      const a0 = lean + (k - 1.5) * 0.42 + 0.12 * Math.sin(t * 1.3 + i * 0.7 + k), curl = (k - 1.5) * 0.35;
      const palp: Pt[] = Array.from({length: 6}, (_, s): Pt => { const f = s / 5, a = a0 + curl * f * f; return [cr[0] + Math.sin(a) * lp * f, cr[1] - Math.cos(a) * lp * f]; });
      const red = k % 2 ? '#e0403e' : '#c42a34';
      inkLine(p, S + 203 + i * 20 + k * 3, palp, {closed: false, weight: Math.max(1.6, tw * 0.75), color: red, curve: 0.4, ...still});
      if (lp > 16) for (let s = 1; s < 5; s++) { // pinnules
        const [px, py] = palp[s], a = a0 + curl * (s / 5) ** 2, pl = lp * 0.13;
        for (const side of [-1, 1]) inkLine(p, S + 204 + i * 20 + k * 3 + (side > 0 ? 1 : 0) + s * 400, [[px, py], [px + Math.cos(a) * side * pl, py + Math.sin(a) * side * pl - pl * 0.3]], {closed: false, weight: Math.max(1, tw * 0.3), color: '#ff8e86', curve: 0, ...still});
      }
    }
    crowns.push(cr);
  }
  return {crowns, hero};
};
export type CutawayOpts = WormOpts & {
  /** The window along the rib, `u` [u0, u1] (default [0.28, 0.66]; the frame centre of SET03-B is u 0.47). */
  win?: [number, number];
  /** 0..1 the window opens from its centre (C05-S03-SH05 f165). */
  open?: number;
  /** 0..1 bacteria dots show in the roots; they pulse with `t` (C05-S03-SH07 f76). */
  bacteria?: number;
};
/** Root cut-away on the SET03-B rib: the near face of the bone opens on a window showing the cut, spongy bone and the green-yellow root bulbs
 *  of the worms above branching inside it; bacteria dots in the bulbs. Paint after `paintBoneClose`, before `paintBoneWorms`. Returns the
 *  window polygon (px) and the number of root bulbs drawn. */
export const paintRootCutaway = (p: Painter, c: YCam, o: CutawayOpts = {}) => {
  const open = clamp01(o.open ?? 1), bac = clamp01(o.bacteria ?? 0), t = o.t ?? 0, S = o.S ?? 63000;
  if (open <= 0.001) return {window: [] as Pt[], bulbs: 0};
  const [w0, w1] = o.win ?? [0.28, 0.66], um = (w0 + w1) / 2, half = ((w1 - w0) / 2) * (0.15 + 0.85 * open), z = BONE_Z + 0.003;
  const top = (u: number) => boneTop(u)[1] - BONE_R * 0.1, depth = BONE_R * 1.55;
  const P = (u: number, dy: number): Pt | null => { const [x, y] = boneTop(u); return camPoint(c, [x, y - BONE_R * 0.1 - dy, z]); };
  const N = 16, upper: Pt[] = [], lower: Pt[] = [];
  for (let i = 0; i <= N; i++) { const u = um - half + (2 * half * i) / N, a = P(u, 0.002 + 0.002 * Math.sin(i * 2.1)), b = P(u, depth * (0.86 + 0.08 * Math.sin(i * 1.3 + 0.5))); if (a && b) { upper.push(a); lower.push(b); } }
  if (upper.length < 3) return {window: [] as Pt[], bulbs: 0};
  const win = [...upper, ...lower.reverse()];
  hardFill(p, S, '#d4c29c', win); // the cut face, warmer than the outside
  for (let i = 0; i < 90; i++) { // spongy (cancellous) bone: open pores
    const u = um - half + 2 * half * h01(S + 10 + i), dy = 0.004 + h01(S + 120 + i) * depth * 0.86, q = P(u, dy);
    if (!q) continue;
    const r = camUnit(c, [boneTop(u)[0], top(u) - dy, z]) * (0.0015 + h01(S + 240 + i) * 0.003);
    hardFill(p, S + 400 + i, dy > depth * 0.55 ? '#7a6849' : '#9c8a66', pts(q[0], q[1], r * 1.3, r, 8, h01(S + 360 + i) * 3));
  }
  washAt(p, S + 1, '#2e2418', 170, [...upper, ...upper.slice().reverse().map(([x, y]): Pt => [x, y + 16])], 0.05, 0.1); // the cut's top lip shadow
  let bulbs = 0;
  const U0 = camUnit(c, [boneTop(um)[0], top(um), z]);
  for (const [i, w] of wormSpots(o).entries()) {
    if (w.u < um - half + 0.01 || w.u > um + half - 0.01) continue;
    const root0 = P(w.u, 0.003);
    if (!root0) continue;
    const stalk: Pt = [root0[0], root0[1] + U0 * 0.011];
    inkLine(p, S + 600 + i * 30, [root0, stalk], {closed: false, weight: Math.max(2, U0 * 0.004), color: '#6c7424', curve: 0, ...still});
    inkLine(p, S + 601 + i * 30, [root0, stalk], {closed: false, weight: Math.max(1.2, U0 * 0.0025), color: '#c9cf5a', curve: 0, ...still});
    const nb = 3 + Math.floor(h01(S + 700 + i) * 3);
    for (let b = 0; b < nb; b++) { // root bulbs branching down and out
      const a = -0.9 + (1.8 * (b + 0.5)) / nb + (h01(S + 720 + i * 7 + b) - 0.5) * 0.3, l = U0 * (0.014 + h01(S + 760 + i * 7 + b) * 0.016);
      const end: Pt = [stalk[0] + Math.sin(a) * l, stalk[1] + Math.cos(a) * l * 0.95];
      if (end[1] > lower[0][1] + 6 && end[1] > Math.min(...lower.map((q) => q[1]))) end[1] = Math.min(...lower.map((q) => q[1])) - 4;
      inkLine(p, S + 610 + i * 30 + b, [stalk, [(stalk[0] + end[0]) / 2, (stalk[1] + end[1]) / 2 + 2], end], {closed: false, weight: Math.max(1.5, U0 * 0.0022), color: '#9aa23a', curve: 0.4, ...still});
      const br = U0 * (0.0035 + h01(S + 800 + i * 7 + b) * 0.0025);
      hardFill(p, S + 620 + i * 30 + b, '#bfc84e', pts(end[0], end[1], br, br * 1.25, 12, a));
      washAt(p, S + 640 + i * 30 + b, '#eef39a', 150, pts(end[0] - br * 0.25, end[1] - br * 0.3, br * 0.45, br * 0.4, 8), 0.05, 0.1);
      inkLine(p, S + 660 + i * 30 + b, pts(end[0], end[1], br, br * 1.25, 12, a), {weight: Math.max(1, br * 0.12), color: '#5d6a1e', curve: 0.3, ...still});
      bulbs++;
      if (bac > 0.01) for (let d = 0; d < 7; d++) { // bacteria inside the bulb, pulsing
        const ph = h01(S + 900 + i * 50 + b * 7 + d), pul = 0.5 + 0.5 * Math.sin(6.2832 * (t * 1.1 + ph)), rr = Math.max(1.6, br * 0.13) * (0.8 + 0.5 * pul);
        const bx = end[0] + (h01(S + 1000 + i * 50 + b * 7 + d) - 0.5) * br * 1.3, by = end[1] + (h01(S + 1100 + i * 50 + b * 7 + d) - 0.5) * br * 1.6;
        if (pul > 0.6 && br > 10) paintHalo(p, S + 1200 + (i * 50 + b * 7 + d) * 5, [bx, by], rr * 2.6, '#7ff0e0', 90 * bac * pul, 3);
        hardFill(p, S + 2000 + i * 50 + b * 7 + d, mixColor('#5e8a3a', '#e8fff6', bac * (0.5 + 0.5 * pul)), pts(bx, by, rr, rr, 8));
      }
    }
  }
  inkLine(p, S + 2, win, {weight: Math.max(3, U0 * 0.004), color: '#f6eedb', curve: 0.1, ...still}); // the clean cut edge
  inkLine(p, S + 3, win.map(([x, y]): Pt => [x + 2, y + 3]), {weight: 1.5, color: '#2e2820', curve: 0.1, ...still});
  return {window: win, bulbs};
};
/** Tube inset (C05-S03-SH08): a round magnifier at `at` (px, radius `r`) showing the hero worm's gelatinous tube cut open with a few dwarf
 *  males inside (real ones are under 1 mm; drawn enlarged, picture-stage). `from` draws a pointer line to the tube on the worm (use
 *  `paintBoneWorms(...).hero.tube`). `open` 0..1 pops the circle, `males` 0..1 brings the males in. */
export const paintTubeInset = (p: Painter, at: Pt, r: number, o: {from?: Pt; open?: number; males?: number; t?: number; S?: number} = {}) => {
  const open = clamp01(o.open ?? 1), males = clamp01(o.males ?? 1), t = o.t ?? 0, S = o.S ?? 64000, R = r * (0.2 + 0.8 * open);
  if (open <= 0.001) return null;
  const [cx, cy] = at;
  if (o.from) {
    const a = Math.atan2(o.from[1] - cy, o.from[0] - cx), e: Pt = [cx + Math.cos(a) * R, cy + Math.sin(a) * R];
    inkLine(p, S, [e, o.from], {closed: false, weight: 4, color: '#1a1410', curve: 0, ...still});
    inkLine(p, S + 1, [e, o.from], {closed: false, weight: 2.2, color: '#f6eedb', curve: 0, ...still});
    hardFill(p, S + 2, '#f6eedb', pts(o.from[0], o.from[1], 5, 5, 10));
  }
  hardFill(p, S + 3, '#0f1412', pts(cx, cy, R, R, 40));
  washAt(p, S + 4, '#20302c', 200, pts(cx, cy, R * 0.92, R * 0.92, 32), 0.1, 0.2);
  const k = R / 200; // inset units: 200 = the radius
  const X = (x: number) => cx + x * k, Y = (y: number) => cy + y * k;
  // the tube (gel) crossing the circle top to bottom, cut open; the female's trunk inside
  // the gel tube (wide, clear, pale walls) cut open lengthwise; the female's pink trunk up its middle
  // F22: every strip ends on an arc of radius 196 (inside the rim), so no panel corner shows past the circle
  const arc = (x: number, side: number): number => side * Math.sqrt(196 * 196 - x * x);
  const strip = (w: number, mid = w): Pt[] => [
    ...Array.from({length: 9}, (_, i): Pt => { const x = -w + (2 * w * i) / 8; return [X(x), Y(arc(x, -1))]; }), [X(mid), Y(0)],
    ...Array.from({length: 9}, (_, i): Pt => { const x = w - (2 * w * i) / 8; return [X(x), Y(arc(x, 1))]; }), [X(-mid), Y(0)]];
  const gel = '#2a3b38', tube = strip(80, 86);
  hardFill(p, S + 5, gel, tube);
  for (const sd of [-1, 1]) inkLine(p, S + 6 + (sd > 0 ? 1 : 0), [[X(sd * 80), Y(-176)], [X(sd * 86), Y(0)], [X(sd * 80), Y(176)]], {closed: false, weight: 4 * k + 1, color: '#a9c9c0', curve: 0.4, ...still});
  hardFill(p, S + 8, '#e6c4ba', strip(25));
  inkLine(p, S + 9, [[X(-4), Y(-190)], [X(-5), Y(190)]], {closed: false, weight: 4 * k + 1, color: '#c8706c', curve: 0, ...still}); // blood vessel
  // dwarf males: tiny pale worms (larva-like, a pink gut line, hooks at the rear) wriggling in the gel; they fade in with `males`
  if (males > 0.01) for (let i = 0; i < 5; i++) {
    const side = i % 2 ? 1 : -1, cy0 = -150 + i * 72, cx0 = side * 54, wig = Math.sin(t * 3 + i * 1.3);
    const body: Pt[] = Array.from({length: 5}, (_, j) => { const s = (j - 2) / 2; return [X(cx0 + side * 4 * Math.sin(s * 2 + wig)), Y(cy0 + s * 26 + 4 * wig * s * s)]; });
    const pale = mixColor(gel, '#fff3e6', males), gut = mixColor(gel, '#d48a80', males);
    inkLine(p, S + 20 + i * 6, body, {closed: false, weight: 15 * k + 1, color: mixColor(gel, '#4a3530', males), curve: 0.5, ...still});
    inkLine(p, S + 21 + i * 6, body, {closed: false, weight: 11 * k + 1, color: pale, curve: 0.5, ...still});
    inkLine(p, S + 22 + i * 6, body.slice(1, 4), {closed: false, weight: 3 * k + 0.6, color: gut, curve: 0.5, ...still});
    const tail = body[4];
    for (let hk = -1; hk <= 1; hk++) inkLine(p, S + 23 + i * 6 + hk * 300, [tail, [tail[0] + hk * 6 * k, tail[1] + 8 * k]], {closed: false, weight: 2 * k + 0.5, color: pale, curve: 0, ...still});
  }
  inkLine(p, S + 60, pts(cx, cy, R, R, 40), {weight: Math.max(3, 8 * k), color: '#1a1410', curve: 0.2, ...still});
  inkLine(p, S + 61, pts(cx, cy, R, R, 40), {weight: Math.max(2, 5 * k), color: '#f6eedb', curve: 0.2, ...still});
  return {at, r: R};
};

/** Root inset (C05-S03-SH07 option): a round magnifier at `at` (px, radius `r`) with the bone cut open under one worm: spongy bone, the
 *  trunk entering from the top, green-yellow root bulbs branching down, bacteria dots inside the bulbs pulsing with `t` (`bacteria` 0..1).
 *  Reads at 640 px where the in-world `paintRootCutaway` bulbs are 10-20 px. `from` draws the pointer to the bone (e.g. a `boneTop` point). */
export const paintRootInset = (p: Painter, at: Pt, r: number, o: {from?: Pt; open?: number; bacteria?: number; t?: number; S?: number} = {}) => {
  const open = clamp01(o.open ?? 1), bac = clamp01(o.bacteria ?? 1), t = o.t ?? 0, S = o.S ?? 64400, R = r * (0.2 + 0.8 * open);
  if (open <= 0.001) return null;
  const [cx, cy] = at, k = R / 200, X = (x: number) => cx + x * k, Y = (y: number) => cy + y * k, top = -105;
  if (o.from) {
    const a = Math.atan2(o.from[1] - cy, o.from[0] - cx), e: Pt = [cx + Math.cos(a) * R, cy + Math.sin(a) * R];
    inkLine(p, S, [e, o.from], {closed: false, weight: 4, color: '#1a1410', curve: 0, ...still});
    inkLine(p, S + 1, [e, o.from], {closed: false, weight: 2.2, color: '#f6eedb', curve: 0, ...still});
    hardFill(p, S + 2, '#f6eedb', pts(o.from[0], o.from[1], 5, 5, 10));
  }
  const disc = pts(cx, cy, R, R, 48);
  hardFill(p, S + 3, '#121614', disc);
  hardFill(p, S + 4, '#d4c29c', disc.map(([x, y]): Pt => [x, Math.max(y, Y(top))])); // the cut bone fills below `top`
  for (let i = 0; i < 46; i++) { // spongy bone pores
    const a = h01(S + 10 + i) * 6.2832, d = Math.sqrt(h01(S + 60 + i)) * 180, px = Math.cos(a) * d, py = Math.sin(a) * d;
    if (py < top + 12) continue;
    const pr = 6 + h01(S + 110 + i) * 9;
    hardFill(p, S + 120 + i, py > 60 ? '#8f7c5a' : '#a8956e', pts(X(px), Y(py), pr * k * 1.3, pr * k, 9, h01(S + 170 + i) * 3));
  }
  inkLine(p, S + 5, [[X(-Math.sqrt(200 * 200 - top * top)), Y(top)], [X(Math.sqrt(200 * 200 - top * top)), Y(top)]], {closed: false, weight: 5 * k + 1, color: '#f6eedb', curve: 0, ...still});
  // the worm's trunk enters from the top; palps are outside the circle
  hardFill(p, S + 6, '#e6c4ba', [[X(-20), Y(-200)], [X(20), Y(-200)], [X(16), Y(top)], [X(-16), Y(top)]]);
  inkLine(p, S + 7, [[X(-2), Y(-200)], [X(-2), Y(top)]], {closed: false, weight: 3 * k + 1, color: '#c8706c', curve: 0, ...still});
  const stalk: Pt = [X(0), Y(-55)];
  inkLine(p, S + 8, [[X(0), Y(top)], stalk], {closed: false, weight: 18 * k, color: '#6c7424', curve: 0, ...still});
  inkLine(p, S + 9, [[X(0), Y(top)], stalk], {closed: false, weight: 13 * k, color: '#c9cf5a', curve: 0, ...still});
  const bulbs = [[-120, 10, 30], [-70, 70, 34], [0, 110, 32], [70, 70, 34], [125, 15, 28], [-30, 30, 24], [35, 25, 24]] as const;
  for (const [i, [bx, by, br]] of bulbs.entries()) {
    inkLine(p, S + 20 + i, [stalk, [X(bx * 0.45), Y(-40 + by * 0.4)], [X(bx), Y(by)]], {closed: false, weight: 9 * k, color: '#9aa23a', curve: 0.4, ...still});
    const sh = pts(X(bx), Y(by), br * k, br * k * 1.2, 16, bx * 0.01);
    hardFill(p, S + 30 + i, '#bfc84e', sh);
    hardFill(p, S + 40 + i, '#e4ea8a', pts(X(bx - br * 0.25), Y(by - br * 0.35), br * k * 0.4, br * k * 0.3, 10));
    inkLine(p, S + 50 + i, sh, {weight: 3 * k + 0.5, color: '#5d6a1e', curve: 0.3, ...still});
    if (bac > 0.01) for (let d = 0; d < 12; d++) { // bacteria: little rods inside the bulb, pulsing in a slow wave
      const a = h01(S + 200 + i * 20 + d) * 6.2832, dd = Math.sqrt(h01(S + 400 + i * 20 + d)) * br * 0.75, ph = h01(S + 600 + i * 20 + d);
      const pul = 0.5 + 0.5 * Math.sin(6.2832 * (t * 1.1 - ph * 0.6 - i * 0.12)), px = X(bx + Math.cos(a) * dd), py = Y(by + Math.sin(a) * dd * 1.2);
      if (pul > 0.55) paintHalo(p, S + 1000 + (i * 20 + d) * 4, [px, py], 9 * k * (0.6 + pul), '#8af5e4', 110 * bac * pul, 3);
      hardFill(p, S + 800 + i * 20 + d, mixColor('#7c9a3a', '#effff8', bac * (0.4 + 0.6 * pul)), pts(px, py, 4.5 * k * (0.8 + 0.4 * pul), 2.6 * k, 8, a));
    }
  }
  inkLine(p, S + 60, disc, {weight: Math.max(3, 8 * k), color: '#1a1410', curve: 0.2, ...still});
  inkLine(p, S + 61, disc, {weight: Math.max(2, 5 * k), color: '#f6eedb', curve: 0.2, ...still});
  return {at, r: R};
};

// ================= snailfish (C06-S01-SH05; SET02-B) =================

/** Hadal snailfish (Pseudoliparis swirei), side view, `len` m (real 0.1-0.29): pale pink translucent tadpole body, big round head, small dark
 *  eye, long fins into the tail, broad pectoral fin; slow tail-led swimming wave with `t`. `lit` 0..1 is the lamp spill on it. In SET02-B a
 *  0.28 m fish reads about 115 px at z 5.8 (3.2 m from the lens) and about 45 px at the lamp pool (z 1.5): keep it near the lens and give it
 *  lamp spill (`SNAILFISH_B`). Returns the snout, the eye and the tail tip. */
export const paintSnailfish = (p: Painter, c: YCam, at: V3, len: number, o: CreatureOpts = {}) => {
  const q = camPoint(c, at, 0.2);
  if (!q) return null;
  const dir = o.dir ?? 1, t = o.t ?? 0, S = o.S ?? 62500, k = clamp01(o.lit ?? 0.8), u = camUnit(c, at, 0.2) * len, L0 = frame(q, u, dir, o.ang ?? 0);
  if (!onScreen(q, u)) return null;
  const sway = (x: number) => 0.045 * Math.sin(6.2832 * t * 0.55 - x * 6) * Math.max(0, 0.35 - x) ** 1.3 * 2.2;
  const L: Loc = (dx, dy) => L0(dx, dy + sway(dx));
  const th = (x: number) => x > 0.36 ? 0.13 * Math.sqrt(Math.max(0, 1 - ((x - 0.36) / 0.14) ** 2)) : x > 0.15 ? 0.13 - (0.36 - x) * 0.05 : Math.max(0.006, 0.12 * ((x + 0.5) / 0.65) ** 1.4);
  const xs = Array.from({length: 22}, (_, i) => 0.5 - i / 21);
  const body = [...xs.map((x): [number, number] => [x, -th(x)]), ...xs.slice().reverse().map((x): [number, number] => [x, th(x) * 0.9])];
  const pink = mixColor('#3a2c30', '#f3d6d2', k), deep = mixColor('#241a1e', '#cf9d9a', k), rim = mixColor('#4a3a40', '#fff1ee', k);
  paintHalo(p, S, L(0.1, 0), u * 0.42, mixColor('#22181c', '#8a6a6a', k), 70, 4, 0.5); // lamp spill round the pale body
  const dors = xs.filter((x) => x < 0.22).map((x): [number, number] => [x, -th(x) - 0.045 * (x < -0.42 ? (0.5 + x) / 0.08 : 1)]);
  const anal = xs.filter((x) => x < 0.05).map((x): [number, number] => [x, th(x) * 0.9 + 0.04 * (x < -0.42 ? (0.5 + x) / 0.08 : 1)]);
  // translucent parts are flat fills mixed toward the water (a low-opacity wash over near-black reads teal, A6 v1)
  const finCol = mixColor('#0a0c10', pink, 0.55);
  hardFill(p, S + 10, finCol, map(L, [...dors, ...xs.filter((x) => x < 0.22).reverse().map((x): [number, number] => [x, -th(x)])]));
  hardFill(p, S + 11, finCol, map(L, [...anal, ...xs.filter((x) => x < 0.05).reverse().map((x): [number, number] => [x, th(x) * 0.9])]));
  hardFill(p, S + 12, pink, map(L, body));
  hardFill(p, S + 13, mixColor(pink, deep, 0.6), map(L, [[0.3, 0.03], [0.12, 0.06], [-0.05, 0.05], [0.02, 0.1], [0.22, 0.11]])); // gut through the jelly
  hardFill(p, S + 14, mixColor(pink, rim, 0.6), map(L, [[0.45, -0.07], [0.25, -0.11], [0.0, -0.08], [0.25, -0.06]]));
  inkLine(p, S + 15, map(L, body), {weight: Math.max(1, u * 0.008), color: rim, curve: 0.3, ...still});
  const pec = [[0.24, 0.04], [0.12, 0.2], [0.0, 0.22], [0.06, 0.08]] as [number, number][]; // broad pectoral, flapping slowly
  const fl = 0.04 * Math.sin(6.2832 * t * 0.7);
  hardFill(p, S + 16, mixColor(pink, rim, 0.5), map(L, pec.map(([x, y], i): [number, number] => [x, y + (i === 1 || i === 2 ? fl : 0)])));
  const eye = L(0.41, -0.035);
  hardFill(p, S + 17, '#1a1012', pts(eye[0], eye[1], Math.max(1.5, u * 0.018), Math.max(1.5, u * 0.018), 10));
  inkLine(p, S + 18, map(L, [[0.495, 0.03], [0.46, 0.05]]), {closed: false, weight: Math.max(1, u * 0.008), color: deep, curve: 0, ...still});
  return {snout: L(0.5, 0), eye, tail: L(-0.5, 0)};
};
/** C06-S01-SH05 path with the SET02-B truck 2.20 -> 2.60: the fish enters from the left (off frame at u 0, in by u 0.23 = f49) and swims
 *  left to right in front of the bubble, 3.2 m from the lens (about 0.65 m/s), lamp spill 0.85, 0.46 m (picture-stage size, F18: at least 140 px). `u` 0..1 shot progress (linear). */
export const SNAILFISH_B = {at: (u: number): V3 => [-0.75 + 4.7 * u, 0.35 + 0.08 * Math.sin(u * 3), 5.8], len: 0.46, lit: 0.85} as const;

// ================= amphipods (C06-S02-SH01, SH03, SH05) =================

export type AmphOpts = {dir?: number; ang?: number; t?: number; S?: number; lit?: number;
  /** 0..1 jaws working (C06-S02-SH03 f107). */ chew?: number;
  /** legs stepping speed (Hz; default 1.5, skitter 4). */ step?: number};
/** Amphipod (Hirondellea gigas) side view in picture space: `at` body centre, `lenPx` body length without antennae. Under 16 px it is a pale
 *  curled comma. Returns centre, mouth (between the jaws) and head. */
export const paintAmphipodPx = (p: Painter, at: Pt, lenPx: number, o: AmphOpts = {}) => {
  const dir = o.dir ?? 1, t = o.t ?? 0, S = o.S ?? 63500, k = clamp01(o.lit ?? 1), L = frame(at, lenPx, dir, o.ang ?? 0);
  const cream = mixColor('#3e3a34', '#efe2c8', k), warm = mixColor('#2e2a24', '#d6bf98', k), rim = mixColor('#4a463e', '#fff7e8', k), dark = '#2a2218';
  if (lenPx < 16) {
    const a = map(L, [[0.5, 0], [0.15, -0.14], [-0.25, -0.08], [-0.45, 0.12]]);
    inkLine(p, S, a, {closed: false, weight: Math.max(2.4, lenPx * 0.26), color: cream, curve: 0.6, ...still});
    return {at, mouth: L(0.5, 0.08), head: L(0.5, 0)};
  }
  const cl = (s: number): [number, number] => [-0.5 + s, -0.12 * Math.sin(Math.PI * s) + 0.22 * (1 - s) ** 3];
  const th = (s: number) => 0.035 + 0.1 * Math.sin(Math.PI * Math.min(1, s * 1.1)) ** 0.7;
  const S16 = Array.from({length: 17}, (_, i) => i / 16);
  const dorsal = S16.map((s): [number, number] => { const [x, y] = cl(s); return [x, y - th(s)]; }), ventral = S16.map((s): [number, number] => { const [x, y] = cl(s); return [x, y + th(s) * 0.8]; });
  const wl = Math.max(1, lenPx * 0.022), f = o.step ?? 1.5;
  // legs first (behind the body side): seven walking legs, two segments, stepping
  for (let i = 0; i < 7; i++) {
    const s = 0.32 + i * 0.085, [bx, by] = ventral[Math.round(s * 16)], st = 0.05 * Math.sin(6.2832 * t * f + i * 1.1), back = i > 3 ? -1 : 1;
    const leg = map(L, [[bx, by], [bx + back * 0.05 + st, by + 0.15], [bx + back * 0.01 + st * 1.6, by + 0.27]]);
    inkLine(p, S + 10 + i, leg, {closed: false, weight: wl + 1.2, color: dark, curve: 0.15, ...still});
    inkLine(p, S + 20 + i, leg, {closed: false, weight: wl, color: warm, curve: 0.15, ...still});
  }
  // antennae: two pairs from the head, waving
  const hx = 0.5, hy = cl(1)[1];
  for (const [j, a] of [[0, [[hx, hy - 0.05], [hx + 0.14, hy - 0.2], [hx + 0.3, hy - 0.3], [hx + 0.46, hy - 0.28]]], [1, [[hx, hy], [hx + 0.14, hy - 0.06], [hx + 0.3, hy - 0.06], [hx + 0.4, hy + 0.02]]]] as const) {
    const w = 0.03 * Math.sin(t * 2.2 + j);
    inkLine(p, S + 30 + j, map(L, (a as unknown as [number, number][]).map(([x, y], i): [number, number] => [x, y + w * i])), {closed: false, weight: Math.max(1, wl * 0.8), color: rim, curve: 0.4, ...still});
  }
  const bodyPts = map(L, [...dorsal, [0.53, hy + 0.01], ...ventral.slice().reverse()]);
  hardFill(p, S + 40, cream, bodyPts);
  washAt(p, S + 41, warm, 150, map(L, [...ventral.map(([x, y]): [number, number] => [x, y - 0.04]), ...ventral.slice().reverse()]), 0.05, 0.1);
  washAt(p, S + 42, rim, 130, map(L, dorsal.slice(3, 15).map(([x, y]): [number, number] => [x, y + 0.03])), 0.05, 0.05);
  for (let i = 2; i < 15; i++) inkLine(p, S + 50 + i, map(L, [dorsal[i], [ (dorsal[i][0] + ventral[i][0]) / 2 + 0.01, (dorsal[i][1] + ventral[i][1]) / 2], ventral[i]]), {closed: false, weight: Math.max(0.8, wl * 0.5), color: mixColor(cream, '#8a7658', 0.5), curve: 0.3, ...still});
  for (let i = 0; i < 4; i++) { // coxal plates along the side
    const s = 0.5 + i * 0.1, [x, y] = ventral[Math.round(s * 16)];
    washAt(p, S + 70 + i, warm, 170, map(L, ring(x, y + 0.02, 0.045, 10, 0.05)), 0.05, 0.1);
  }
  // uropods at the tail
  const [tx, ty] = cl(0);
  for (const sd of [-1, 1]) inkLine(p, S + 80 + (sd > 0 ? 1 : 0), map(L, [[tx, ty], [tx - 0.1, ty + 0.06 + sd * 0.05]]), {closed: false, weight: wl, color: rim, curve: 0, ...still});
  inkLine(p, S + 82, bodyPts, {weight: Math.max(1, lenPx * 0.012), color: rim, curve: 0.3, ...still});
  // mouth parts: two short dark jaws (mandibles) opening and closing
  const jaw = 0.5 * clamp01(o.chew ?? 0) * (0.5 + 0.5 * Math.sin(6.2832 * t * 3.5)), m0: [number, number] = [0.48, hy + 0.1];
  for (const sd of [-1, 1]) inkLine(p, S + 90 + (sd > 0 ? 1 : 0), map(L, [m0, [m0[0] + 0.09 * Math.cos(sd * jaw + 0.2), m0[1] + 0.09 * Math.sin(sd * jaw + 0.2)]]), {closed: false, weight: Math.max(1.2, wl * 1.2), color: dark, curve: 0, ...still});
  const eye = L(0.45, hy - 0.02);
  hardFill(p, S + 95, mixColor('#3a2a1a', '#8a6038', k), pts(eye[0], eye[1], Math.max(1, lenPx * 0.02), Math.max(1, lenPx * 0.03), 8)); // small dim eye patch
  return {at, mouth: L(m0[0] + 0.07, m0[1] + 0.02), head: L(hx, hy)};
};
/** Amphipod at a world point, `len` m (real 2-5 cm; at the SET02-D glass 0.45 m from the lens 0.04 m reads about 115 px). */
export const paintAmphipod = (p: Painter, c: YCam, at: V3, len: number, o: AmphOpts = {}) => {
  const q = camPoint(c, at, 0.08);
  return q ? paintAmphipodPx(p, q, camUnit(c, at, 0.08) * len, o) : null;
};
/** Body centre that puts the amphipod's mouth on picture point `mouth` (C06-S02-SH03: `paintTwig(...).chew`). */
export const amphipodAt = (mouth: Pt, lenPx: number, dir = 1, ang = 0): Pt => {
  const m = frame([0, 0], lenPx, dir, ang)(0.55, 0.13);
  return [mouth[0] - m[0], mouth[1] - m[1]];
};
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const nrm = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/** Glass point under picture point `s` of camera `ref` (outer surface, bubble centre at the origin), or null when the ray misses. */
export const glassAt = (ref: YCam, s: Pt, R = BUBBLE_R + 0.012): V3 | null => {
  const o: V3 = [ref.x, ref.y, ref.z], d = nrm(sub(unproject(ref, s, 1), o)), b = o[0] * d[0] + o[1] * d[1] + o[2] * d[2], cc = o[0] ** 2 + o[1] ** 2 + o[2] ** 2 - R * R, disc = b * b - cc;
  if (disc < 0) return null;
  const sN = -b - Math.sqrt(disc);
  return sN > 0 ? [o[0] + d[0] * sN, o[1] + d[1] * sN, o[2] + d[2] * sN] : null;
};
/** C06-S02-SH01 default landing box (picture px of SET02-C): the upper glass, clear of the caption band and of Jo's face at the glass. */
export const GLASS_BOX_C: [number, number, number, number] = [300, 120, 1640, 760];
/** Amphipods landing on the outside of the glass one by one between `land` [t0, t1] s, then skittering in short hops on the surface.
 *  Paint after `paintBubbleFront`. `box` is a picture rectangle of `ref` (default SET02-C) where they land. Returns `{landed, drawn}`. */
export const paintAmphipodsOnGlass = (p: Painter, c: YCam, t: number, o: {n?: number; land?: [number, number]; box?: [number, number, number, number]; ref?: YCam; len?: number; lit?: number; S?: number} = {}) => {
  const n = o.n ?? 14, [t0, t1] = o.land ?? [0.8, 3.2], [bx0, by0, bx1, by1] = o.box ?? GLASS_BOX_C, ref = o.ref ?? SET02.C, S = o.S ?? 64200;
  let landed = 0, drawn = 0;
  for (let i = 0; i < n; i++) {
    const g = glassAt(ref, [bx0 + h01(S + i * 7) * (bx1 - bx0), by0 + h01(S + i * 7 + 1) * (by1 - by0)]);
    if (!g) continue;
    const nn = nrm(g), t1v = nrm(cross(nn, [0, 1, 0])), t2v = cross(nn, t1v), ti = t0 + (t1 - t0) * ((i + 0.3 * h01(S + i * 7 + 2)) / n), len = (o.len ?? 0.05) * (0.8 + 0.4 * h01(S + i * 7 + 3));
    if (t < ti - 0.9) continue;
    let v: V3 = g, step = 0, op = 1, dir = h01(S + i * 7 + 4) < 0.5 ? -1 : 1, ang = (h01(S + i * 7 + 5) - 0.5) * 1.4;
    if (t < ti) { const a = (ti - t) / 0.9; v = [g[0] + nn[0] * a * 0.5, g[1] + nn[1] * a * 0.5 + a * 0.15, g[2] + nn[2] * a * 0.5]; op = 1 - a; step = 2; }
    else { // hops: every 0.35-0.65 s a quick 1-2.5 cm dart, legs scrabbling during the hop
      landed++;
      let tt = ti, du = 0, dv = 0, hop = 0;
      while (hop < 40) {
        const per = 0.35 + 0.3 * h01(S + i * 97 + hop), hu = (h01(S + i * 97 + hop + 50) - 0.5) * 0.05, hv = (h01(S + i * 97 + hop + 100) - 0.5) * 0.04;
        if (t < tt + per) { const e = clamp01((t - tt - per + 0.12) / 0.12); du += hu * e; dv += hv * e; step = e > 0 && e < 1 ? 5 : 0.8; if (Math.abs(hu) > 0.004) dir = hu > 0 ? 1 : -1; break; }
        du += hu; dv += hv; tt += per; hop++;
      }
      v = nrm([g[0] + t1v[0] * du + t2v[0] * dv, g[1] + t1v[1] * du + t2v[1] * dv, g[2] + t1v[2] * du + t2v[2] * dv]).map((x) => x * (BUBBLE_R + 0.012)) as V3;
      ang += 0.2 * Math.sin(hop);
    }
    const q = camPoint(c, v, 0.08);
    if (!q || !onScreen(q, 80)) continue;
    const lp = camUnit(c, v, 0.08) * len;
    if (op < 1) washAt(p, S + 3000 + i, '#efe2c8', 200 * op, pts(q[0], q[1], lp * 0.45, lp * 0.22, 10, ang), 0.1, 0.1);
    else paintAmphipodPx(p, q, lp, {dir, ang, t, step, lit: o.lit ?? 1, S: S + 4000 + i * 100});
    drawn++;
  }
  return {landed, drawn};
};
/** The swarm around the bubble drifting off into the dark (C06-S02-SH05 "f0 swarm drifting off -> f27 water empty"): members on a shell
 *  1.3-2.4 m round the bubble swim away and down and fade between `leave` [t0, t1] s (default [0, 0.9]); before t0 they hover. In SET02-B
 *  they are pale specks (commas); in SET02-C full animals. Returns members drawn. */
export const paintAmphipodSwarm = (p: Painter, c: YCam, t: number, o: {n?: number; leave?: [number, number]; len?: number; S?: number; layer?: 'back' | 'front' | 'all'} = {}) => {
  const n = o.n ?? 90, [t0, t1] = o.leave ?? [0, 0.9], S = o.S ?? 64600, e = clamp01((t - t0) / Math.max(0.01, t1 - t0)), cd = camDepth(c, [0, 0, 0]);
  if (e >= 1) return 0;
  let drawn = 0;
  for (let i = 0; i < n; i++) {
    const a = h01(S + i * 5) * 6.2832, b = Math.acos(1 - 2 * h01(S + i * 5 + 1)), r = 1.3 + h01(S + i * 5 + 2) * 1.1;
    const d0: V3 = [Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)], go = e * e * (2.5 + h01(S + i * 5 + 3) * 2);
    const v: V3 = [d0[0] * (r + go) + 0.04 * Math.sin(t * 3 + i), d0[1] * (r + go) - go * 0.4, d0[2] * (r + go) + 0.04 * Math.cos(t * 2.6 + i)];
    const vd = camDepth(c, v);
    if (o.layer === 'back' && vd < cd) continue;
    if (o.layer === 'front' && vd >= cd) continue;
    const q = camPoint(c, v, 0.08);
    if (!q || !onScreen(q, 40)) continue;
    const lit = clamp01(1 - Math.hypot(v[0] - LAMP[0], v[1] - LAMP[1], v[2] - LAMP[2]) / 3.2) * (1 - e);
    if (lit < 0.05) continue;
    paintAmphipodPx(p, q, camUnit(c, v, 0.08) * (o.len ?? 0.04), {dir: Math.cos(a) > 0 ? 1 : -1, ang: (h01(S + i * 5 + 4) - 0.5) * 2, t, step: 4, lit, S: S + 500 + i * 100});
    drawn++;
  }
  return drawn;
};

// ================= xenophyophore mound (C06-S03-SH01, SH02; SET04-C) =================

/** Xenophyophore: one cell's fragile mound of folded, cemented-grit plates with holes, `size` m across (brief 0.10, "fist-sized"; real ones
 *  reach 0.2). `at` is the floor point under its centre. Seen from a low lens: scalloped folds, dark pores, grit grains and a contact shadow
 *  on the ooze; `lit` 0..1 the lamp on its top. Returns base, top (px) and the drawn height in px. */
export const paintXeno = (p: Painter, c: YCam, at: V3, size = 0.1, o: {lit?: number; S?: number} = {}) => {
  const q = camPoint(c, at);
  if (!q) return null;
  const S = o.S ?? 62800, k = clamp01(o.lit ?? 1), U = camUnit(c, at), w = U * size, h = w * 0.62, flat = Math.max(0.12, Math.min(0.5, (c.y - at[1]) / Math.max(0.3, camDepth(c, at))));
  if (!onScreen(q, w)) return null;
  const [x, y] = q, light = mixColor('#4a463e', '#ddd6c4', k), mid = mixColor('#34302a', '#a89f8a', k), deep = '#2a2620';
  hardFill(p, S, '#121110', pts(x, y + 2, w * 0.6, w * 0.6 * flat, 18)); // contact shadow on the ooze
  // a low rounded dome with a ruffled outline (the folded plates' edges), then ridges: each fold a lit wavy edge over a dark groove
  const halfW = (yy: number) => w * 0.5 * Math.sqrt(clamp01(1 - (yy / h) ** 2));
  const dome: Pt[] = Array.from({length: 33}, (_, j) => { const a = Math.PI + (j / 32) * Math.PI, rf = 1 + 0.07 * Math.sin(j * 2.6 + S) * Math.sin(a) ** 2; return [x + Math.cos(a) * w * 0.5 * rf, y + Math.sin(a) * h * rf]; });
  hardFill(p, S + 1, mid, dome);
  hardFill(p, S + 2, mixColor(mid, light, 0.7), dome.slice(6, 27).map(([px, py]): Pt => [x + (px - x) * 0.8, y - (y - py) * 0.97]));
  for (let j = 0; j < 6; j++) {
    const yy = h * (0.12 + j * 0.14), hw = halfW(yy) * 0.96, n = 14, amp = h * 0.05, fq = 3 + (j % 3);
    const edge: Pt[] = Array.from({length: n + 1}, (_, i) => { const e = -1 + (2 * i) / n; return [x + e * hw, y - yy - amp * Math.sin(e * fq * Math.PI + j * 1.7) * (1 - e * e * 0.6)]; });
    const groove: Pt[] = [...edge, ...edge.slice().reverse().map(([px, py]): Pt => [px, py + h * 0.07])];
    hardFill(p, S + 10 + j * 4, mixColor(deep, mid, 0.25), groove);
    inkLine(p, S + 11 + j * 4, edge, {closed: false, weight: Math.max(1.2, w * 0.013), color: mixColor(light, '#fbf7ea', 0.55 * k), curve: 0.4, ...still});
  }
  inkLine(p, S + 4, dome, {weight: Math.max(1, w * 0.008), color: deep, curve: 0.3, ...still});
  // pores (holes through the test) sit in the grooves; grit grains over the whole test
  for (let i = 0; i < 16; i++) {
    const yy = h * (0.12 + (i % 6) * 0.14) - h * 0.035, px = x + (h01(S + 100 + i) - 0.5) * 1.7 * halfW(yy), r = Math.max(1.2, w * (0.012 + h01(S + 140 + i) * 0.016));
    hardFill(p, S + 160 + i, '#14120e', pts(px, y - yy, r, r * 0.7, 8, i));
  }
  const grains = Math.min(160, Math.round(w * 0.9));
  for (let i = 0; i < grains; i++) {
    const yy = h * h01(S + 500 + i) * 0.95, px = x + (h01(S + 300 + i) - 0.5) * 1.9 * halfW(yy), r = Math.max(0.8, w * 0.006 * (0.5 + h01(S + 700 + i)));
    hardFill(p, S + 900 + i, h01(S + 800 + i) < 0.5 ? mixColor(light, '#ffffff', 0.25) : mixColor(deep, mid, 0.4), pts(px, y - yy, r, r, 5));
  }
  return {base: q, top: [x, y - h * 0.95] as Pt, h: h * 0.95, w};
};
