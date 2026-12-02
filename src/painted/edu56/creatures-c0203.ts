import {hardFill, inkLine, washAt} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {SET02} from './bubble';
import {circlePts, h01, H56, paintHalo, W56} from './cast56';
import {paintGlow, REEF} from './column';

// EDU-EP56-LONG creatures for C02-C03 (Film W3.1 look pass, 30 Nov 2026: reef fish, glow critter, lanternfish; B56-06). Moved out of
// column.ts by Boss A0 (W5.2, EDU-EP56-BOARD-R2 "Boss batches"); owner from here: batch A4 (reef fish x3, glow critters, barreleye,
// siphonophore, swarm). Each creature is a pure function of its world position and `t` (seek-safe).
//
// Boss A4 (W5.2, 30 Nov 2026): every creature is drawn from a real-animal reference filed in the asset store before design (UT10, AQ06),
// `projects/edu/EDU/references/edu56/2026-11-30_a4-<name>.<ext>` + `.json` sidecar (source, author, licence):
//   reef fish   orange = sea goldie Pseudanthias squamipinnis (`reef-orange-anthias`), yellow = yellow tang Zebrasoma flavescens
//               (`reef-yellow-tang`), green = blue-green chromis Chromis viridis (`reef-green-chromis`)
//   lanternfish Myctophum punctatum (`lanternfish`): blunt head, big eye, belly photophore rows, adipose fin, forked tail
//   barreleye   Macropinna microstoma (`barreleye`): clear dome over the head, green barrel eyes inside, two nostrils that read as eyes
//   siphonophore Praya dubia chain (`siphonophore-praya`) and Apolemia close parts (`siphonophore-apolemia`)
//   swarm       northern krill Meganyctiphanes norvegica (`krill`) with lanternfish
//   whale line  blue whale Balaenoptera musculus (`blue-whale`), outline only (C03-S02-SH04 picture-stage comparison)
// Size rule (SP56 results, W5.1): in SET02-B a 0.15 m animal 3.6 m from the lens is about 55 px and hardly reads; small animals go within
// 2.5 m of the lens there (camera z 9, so world z >= 6.5) or are glows. `REEF_TRIO_B` and `GLOW_FIELD_B` carry placements that pass it.

type Loc = (dx: number, dy: number) => Pt;
/** Local fish space -> picture: units of `u` px, +x toward the nose, +y down; `dir` mirrors, `ang` turns the whole animal (rad, screen). */
const frame = ([x, y]: Pt, u: number, dir: number, ang = 0): Loc => {
  const co = Math.cos(ang), si = Math.sin(ang);
  return (dx, dy) => { const lx = dx * dir; return [x + u * (lx * co - dy * si), y + u * (lx * si + dy * co)]; };
};
const map = (L: Loc, a: [number, number][]): Pt[] => a.map(([dx, dy]) => L(dx, dy));
/** Turn local points about a root (tail wag, fin flap). */
const turn = (a: [number, number][], [rx, ry]: [number, number], k: number): [number, number][] =>
  a.map(([dx, dy]) => [rx + (dx - rx) * Math.cos(k) - (dy - ry) * Math.sin(k), ry + (dx - rx) * Math.sin(k) + (dy - ry) * Math.cos(k)]);
const ring = (cx: number, cy: number, r: number, n = 14, ry = r): [number, number][] =>
  Array.from({length: n}, (_, i) => [cx + r * Math.cos((i / n) * 6.2832), cy + ry * Math.sin((i / n) * 6.2832)]);
const onScreen = ([x, y]: Pt, m: number) => x > -m && x < W56 + m && y > -m && y < H56 + m;

/** World point seen at picture point `s` at view depth `d` m through camera `c` (inverse of `camPoint`; ignores `c.body`). */
export const unproject = (c: YCam, [sx, sy]: Pt, d: number): V3 => {
  const r = ((sx - 540 - (c.cx ?? 0)) * d) / c.f, u = ((c.hy - sy) * d) / c.f;
  let uu = u, dd = d;
  if (c.pitch) { const cs = Math.cos(c.pitch), sn = Math.sin(c.pitch); uu = u * cs + d * sn; dd = d * cs - u * sn; }
  const si = Math.sin(c.yaw), co = Math.cos(c.yaw);
  return [c.x + r * co + dd * si, c.y + uu, c.z + r * si - dd * co];
};
/** Where a field of animals lives: picture rectangle `x`, `y` (px) of the `ref` camera (the shot-start setup) and view depths `d` [near,
 *  far] m, sampled log-uniform so near animals are present but few. `layer` keeps world z < 0 ('back', paint before the bubble) or z >= 0
 *  ('front', after it). */
export type Field = {ref: YCam; x: [number, number]; y: [number, number]; d: [number, number]; layer?: 'back' | 'front' | 'all'};
/** Member i of a field at time t, rising at `rise` m/s; it wraps inside a band that runs past the frame top and bottom, so it never pops
 *  on screen. Its height is a phase in that band (the picture `y` range only sets the sampled depth line). Null when `layer` excludes it. */
const fieldAt = (fl: Field, S: number, i: number, t: number, rise: number): V3 | null => {
  const [x0, x1] = fl.x, [y0, y1] = fl.y, [n, f] = fl.d;
  const d = n * (f / n) ** h01(S + i * 5 + 1), p0 = unproject(fl.ref, [x0 + h01(S + i * 5) * (x1 - x0), y0 + h01(S + i * 5 + 2) * (y1 - y0)], d);
  if (fl.layer === 'back' && p0[2] >= 0) return null;
  if (fl.layer === 'front' && p0[2] < 0) return null;
  const top = unproject(fl.ref, [960, -200], d)[1], bot = unproject(fl.ref, [960, H56 + 200], d)[1];
  // a uniform phase in the band (not the sampled height), so the count on screen stays level over the shot
  const H = Math.abs(top - bot) * (fl.ref.pitch ? 2 : 1), lo = (top + bot) / 2 - H / 2;
  return [p0[0], lo + ((((h01(S + i * 5 + 2) * H + rise * t) % H) + H) % H), p0[2]];
};

// ---- reef fish (Z1-Z2) ----

export type ReefKind = 'anthias' | 'tang' | 'chromis';
/** Which reference species carries each REEF colour (C02-S02-SH06: orange, yellow, green). */
export const REEF_KIND: Record<keyof typeof REEF, ReefKind> = {orange: 'anthias', yellow: 'tang', green: 'chromis'};
type FishShape = {body: [number, number][]; tail: [number, number][]; fins: [number, number][][]; eye: [number, number, number]; root: [number, number]};
/** Side-view outlines traced from the references (nose +0.5, tail tip -0.5..-0.58, y down, units of body length). */
const REEF_SHAPE: Record<ReefKind, FishShape> = {
  // slim, pointed snout, long dorsal with a raised first spine, lyre tail with long lobes
  anthias: {
    body: [[0.5, 0.02], [0.44, -0.07], [0.3, -0.14], [0.05, -0.16], [-0.2, -0.12], [-0.34, -0.05], [-0.36, 0], [-0.34, 0.05], [-0.2, 0.1], [0.05, 0.14], [0.3, 0.12], [0.44, 0.07]],
    tail: [[-0.33, -0.04], [-0.6, -0.24], [-0.47, 0], [-0.6, 0.24], [-0.33, 0.04]],
    fins: [[[0.26, -0.14], [0.2, -0.3], [0.12, -0.2], [-0.05, -0.23], [-0.25, -0.15], [-0.2, -0.11]], [[0.15, 0.13], [0.06, 0.28], [0.01, 0.14]], [[-0.04, 0.13], [-0.16, 0.23], [-0.25, 0.1]]],
    eye: [0.36, -0.03, 0.05], root: [-0.33, 0],
  },
  // tall disc, protruding snout, tall dorsal and anal fins, small truncate tail, white scalpel spine at the tail root
  tang: {
    body: [[0.5, -0.02], [0.42, -0.1], [0.3, -0.2], [0.1, -0.26], [-0.12, -0.24], [-0.28, -0.12], [-0.34, -0.03], [-0.34, 0.03], [-0.28, 0.12], [-0.12, 0.24], [0.1, 0.26], [0.3, 0.18], [0.4, 0.07], [0.47, 0.02]],
    tail: [[-0.33, -0.04], [-0.5, -0.15], [-0.46, 0], [-0.5, 0.15], [-0.33, 0.04]],
    fins: [[[0.28, -0.21], [0.14, -0.42], [-0.06, -0.42], [-0.24, -0.3], [-0.31, -0.1], [-0.12, -0.24]], [[0.22, 0.21], [0.06, 0.4], [-0.18, 0.33], [-0.3, 0.11], [-0.12, 0.24]]],
    eye: [0.3, -0.08, 0.05], root: [-0.33, 0],
  },
  // small oval, big eye, deeply forked tail
  chromis: {
    body: [[0.5, 0], [0.42, -0.09], [0.25, -0.18], [0, -0.21], [-0.2, -0.15], [-0.32, -0.06], [-0.34, 0], [-0.32, 0.06], [-0.2, 0.13], [0, 0.19], [0.25, 0.16], [0.42, 0.08]],
    tail: [[-0.32, -0.04], [-0.6, -0.26], [-0.44, 0], [-0.6, 0.26], [-0.32, 0.04]],
    fins: [[[0.2, -0.19], [0.05, -0.3], [-0.15, -0.25], [-0.26, -0.12], [-0.15, -0.16]], [[0.05, 0.18], [-0.08, 0.28], [-0.22, 0.12]]],
    eye: [0.35, -0.04, 0.065], root: [-0.32, 0],
  },
};
const kindOf = (col: string): ReefKind => {
  const hex = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const d = (a: string) => hex(a).reduce((s, v, i) => s + (v - hex(col)[i]) ** 2, 0);
  return REEF_KIND[(Object.keys(REEF) as (keyof typeof REEF)[]).reduce((a, b) => (d(REEF[b]) < d(REEF[a]) ? b : a))];
};

export type ReefOpts = {kind: ReefKind; col?: string; dir?: number; t?: number; phase?: number; S?: number};
/** One reef fish, side view, `len` metres nose to tail; `col` defaults to the species' REEF colour (pass `drained(...)` for the L031
 *  drain, the whole fish drains with it). Tail beats at 2.2 Hz from `t`. Returns the nose, eye and the fish's length in px, or null. */
export const paintReefFish = (p: Painter, c: YCam, at: V3, len: number, o: ReefOpts) => {
  const q = camPoint(c, at, 0.3);
  if (!q) return null;
  const sh = REEF_SHAPE[o.kind], dir = o.dir ?? 1, t = o.t ?? 0, ph = o.phase ?? 0, S = o.S ?? 56700;
  const col = o.col ?? REEF[(Object.keys(REEF_KIND) as (keyof typeof REEF)[]).find((k) => REEF_KIND[k] === o.kind)!];
  const u = camUnit(c, at) * len, bob = 0.02 * Math.sin(6.2832 * (t * 0.7 + ph));
  const L = frame([q[0], q[1] + bob * u], u, dir), wag = 0.22 * Math.sin(6.2832 * (t * 2.2 + ph));
  const ink = mixColor(col, '#10202c', 0.55), fin = o.kind === 'tang' ? mixColor(col, '#8a6a00', 0.12) : mixColor(col, '#ffffff', 0.18);
  const tail = map(L, turn(sh.tail, sh.root, wag)), body = map(L, sh.body);
  hardFill(p, S, mixColor(col, '#3a1a00', 0.12), tail);
  sh.fins.forEach((f, i) => { const fp = map(L, f); hardFill(p, S + 10 + i, fin, fp); inkLine(p, S + 14 + i, fp, {weight: 1, color: ink, curve: 0.2, still: true}); });
  hardFill(p, S + 1, col, body);
  // top-lit water: a darker back, a light belly, both soft ellipses inside the body (no hard band)
  washAt(p, S + 2, mixColor(col, '#1a3550', 0.3), 120, map(L, ring(0.02, -0.08, 0.3, 14, 0.06)), 0.05, 0.05);
  washAt(p, S + 3, mixColor(col, '#ffffff', 0.45), 140, map(L, ring(0.05, 0.08, 0.28, 12, 0.05)), 0.05, 0.05);
  if (o.kind === 'tang') hardFill(p, S + 4, '#f8f8f0', map(L, [[-0.27, 0.01], [-0.31, 0.0], [-0.27, 0.03]]));
  inkLine(p, S + 5, tail, {weight: 1.2, color: ink, curve: 0.2, still: true});
  inkLine(p, S + 6, body, {weight: 1.6, color: ink, curve: 0.25, still: true});
  inkLine(p, S + 7, map(L, [[0.3, -0.1], [0.27, 0], [0.3, 0.09]]), {closed: false, weight: 1.2, color: ink, curve: 0.4, still: true}); // gill
  // pectoral fin flaps opposite the tail
  const pec = map(L, turn([[0.22, 0.03], [0.06, -0.02], [0.04, 0.08]], [0.22, 0.03], -wag * 0.8));
  washAt(p, S + 8, fin, 200, pec, 0.05, 0.05); inkLine(p, S + 9, pec, {weight: 1, color: ink, curve: 0.2, still: true});
  const [ex, ey, er] = sh.eye, eye = L(ex, ey);
  hardFill(p, S + 20, '#f4f0e0', map(L, ring(ex, ey, er, 12)));
  hardFill(p, S + 21, '#141414', map(L, ring(ex + 0.008, ey, er * 0.62, 10)));
  hardFill(p, S + 22, '#ffffff', map(L, ring(ex + 0.02, ey - 0.018, er * 0.22, 8)));
  return {nose: L(0.5, 0), eye, px: Math.round(u)};
};

/** A small reef fish (Z1): `dir` +1 swims screen right. Film's W3.1 call; now the reference species picked by colour (`kind` overrides). */
export const paintFish = (p: Painter, c: YCam, at: V3, len: number, col: string, dir = 1, S = 56700, kind?: ReefKind, t = 0) =>
  paintReefFish(p, c, at, len, {kind: kind ?? kindOf(col), col, dir, t, S});

/** C02-S02-SH06 (SET02-B, truck x 2.20 -> 2.60): the three fish 1.1-1.4 m from the lens (picture x about 1000-1600, y 330-760, above the
 *  caption band, clear of the bubble), drifting right a little faster than the camera trucks so they swim through the shot. 0.20 m long:
 *  about 190-240 px. `at(t)` is the world position at shot time `t` s. A default for G04; the shot owns staging. */
export const REEF_TRIO_B = [
  {name: 'orange', kind: 'anthias', len: 0.2, at: (t: number): V3 => [2.25 + 0.085 * t, 0.15 + 0.015 * Math.sin(t * 1.3), 7.75], phase: 0},
  {name: 'yellow', kind: 'tang', len: 0.2, at: (t: number): V3 => [2.62 + 0.075 * t, -0.03 + 0.015 * Math.sin(t * 1.1 + 1), 7.6], phase: 0.33},
  {name: 'green', kind: 'chromis', len: 0.18, at: (t: number): V3 => [2.42 + 0.08 * t, -0.2 + 0.015 * Math.sin(t * 1.5 + 2), 7.9], phase: 0.66},
] as const satisfies readonly {name: keyof typeof REEF; kind: ReefKind; len: number; at: (t: number) => V3; phase: number}[];

// ---- glow critter (CL04), Film's approved LF56-03 look, unchanged ----

/** Glow critter (CL04): small, cool, rectangular-ish phone-coloured light, `size` m across; it faces screen left. R1 fix: a big eye, mouth,
 *  tail, fins and two lure feelers so it reads as an animal, not a lamp. */
export const paintCritter = (p: Painter, c: YCam, at: V3, size: number, S = 56800, blink = 1) => {
  const q = camPoint(c, at, 0.3);
  if (!q) return null;
  const u = camUnit(c, at) * size, [x, y] = q;
  const P = (a: [number, number][]): Pt[] => a.map(([dx, dy]) => [x + dx * u, y + dy * u]);
  paintHalo(p, S, q, u * 1.1, '#7fd8ff', 110, 5, 0.8);
  const tail = P([[0.42, 0], [0.8, -0.3], [0.68, 0], [0.8, 0.3]]);
  const fin = P([[-0.1, -0.3], [0.12, -0.55], [0.3, -0.3]]), fin2 = P([[0.0, 0.28], [0.2, 0.5], [0.28, 0.26]]);
  const body = P([[-0.52, -0.18], [-0.38, -0.31], [0.22, -0.33], [0.46, -0.14], [0.46, 0.14], [0.22, 0.31], [-0.38, 0.29], [-0.52, 0.16]]);
  for (const [k, part] of [tail, fin, fin2].entries()) { hardFill(p, S + 8 + k, '#5fb8f0', part); inkLine(p, S + 20 + k, part, {weight: 2, color: '#1b4a70', curve: 0.1, still: true}); }
  hardFill(p, S + 11, '#d8f6ff', body);
  washAt(p, S + 12, '#6fc8f0', 150, P([[-0.46, 0.06], [0.44, 0.02], [0.22, 0.3], [-0.38, 0.28]]), 0.05, 0.05);
  inkLine(p, S + 13, body, {weight: 2.5, color: '#1b4a70', curve: 0.25, still: true});
  hardFill(p, S + 14, '#ffffff', P(Array.from({length: 18}, (_, i): [number, number] => [-0.28 + 0.15 * Math.cos(i / 18 * 6.283), -0.07 + 0.15 * Math.sin(i / 18 * 6.283)])));
  inkLine(p, S + 15, P(Array.from({length: 18}, (_, i): [number, number] => [-0.28 + 0.15 * Math.cos(i / 18 * 6.283), -0.07 + 0.15 * Math.sin(i / 18 * 6.283)])), {weight: 2, color: '#1b4a70', curve: 0.1, still: true});
  if (blink > 0) hardFill(p, S + 16, '#071020', P(Array.from({length: 12}, (_, i): [number, number] => [-0.32 + 0.08 * Math.cos(i / 12 * 6.283), -0.06 + 0.08 * blink * Math.sin(i / 12 * 6.283)])));
  inkLine(p, S + 17, P([[-0.52, 0.09], [-0.34, 0.15], [-0.2, 0.11]]), {closed: false, weight: 2.5, color: '#1b4a70', curve: 0.4, still: true});
  for (let i = 0; i < 4; i++) paintGlow(p, [x + u * (-0.08 + i * 0.14), y + u * 0.17], u * 0.025, '#6ff3ff', S + 40 + i * 12);
  for (const [k, d] of [[0, -1], [1, 1]] as const) {
    const f = P([[-0.4, -0.28 - k * 0.02], [-0.55 - k * 0.06, -0.6 + k * 0.1], [-0.72 + d * 0.04, -0.52 + k * 0.2]]);
    inkLine(p, S + 90 + k, f, {closed: false, weight: 2.5, color: '#a8e8ff', curve: 0.6, still: true});
    paintGlow(p, f[2], u * 0.035, '#8dff9a', S + 100 + k * 12);
  }
  return q;
};

/** Blink curve for the critter's `blink` input (1 open, 0 shut): shut for 0.2 s around each time in `at` (s). C03-S01-SH04 f123, f133. */
export const blinkAt = (t: number, at: readonly number[]) => Math.min(1, ...at.map((b) => Math.min(1, Math.abs(t - b) / 0.1)));

// ---- lanternfish (Z3) ----

/** A cheap living light: `k` 0..1 brightness (halo opacity and core), radius in px. */
const glowDot = (p: Painter, [x, y]: Pt, r: number, col: string, S: number, k = 1) => {
  if (k <= 0.02) return;
  const rr = r * (0.7 + 0.6 * k);
  paintHalo(p, S, [x, y], rr * 3.2, col, 150 * k, 3);
  if (k > 0.25) hardFill(p, S + 9, mixColor(col, '#f4ffff', 0.4 + 0.5 * k), circlePts(x, y, Math.max(1.4, rr * 0.7), undefined, 8));
};

/** Lanternfish (Z3): blunt head, big silver eye, dark back, belly rows of photophores (`glow` colour), adipose fin, forked tail; `dir` +1
 *  swims screen right, `ang` turns it (rad, screen; negative noses up). Level of detail by size: under 10 px a single glow, under 34 px
 *  a dark sliver with three lights, else the whole fish. `k` dims the lights (blinking). */
export const paintLanternfish = (p: Painter, c: YCam, at: V3, len: number, dir = 1, S = 56900, t = 0, ang = 0, glow = '#6ff3ff', k = 1) => {
  const q = camPoint(c, at, 0.3);
  if (!q) return null;
  const u = camUnit(c, at) * len;
  if (u < 10) { glowDot(p, q, Math.max(2.4, u * 0.3), glow, S, k); return q; }
  const L = frame(q, u, dir, ang), wag = 0.18 * Math.sin(6.2832 * (t * 1.8 + h01(S)));
  const body: [number, number][] = [[0.5, 0.02], [0.46, -0.07], [0.35, -0.12], [0.1, -0.13], [-0.2, -0.09], [-0.33, -0.04], [-0.35, 0], [-0.33, 0.04], [-0.2, 0.08], [0.1, 0.12], [0.35, 0.11], [0.46, 0.07]];
  if (u < 34) {
    hardFill(p, S, '#1b2440', map(L, body));
    for (let i = 0; i < 3; i++) glowDot(p, L(0.25 - i * 0.22, 0.09), Math.max(2, u * 0.05), glow, S + 10 + i * 12, k);
    return q;
  }
  const tail = map(L, turn([[-0.33, -0.03], [-0.56, -0.18], [-0.45, 0], [-0.56, 0.18], [-0.33, 0.03]], [-0.33, 0], wag));
  hardFill(p, S, '#1b2440', tail);
  hardFill(p, S + 1, '#1b2440', map(L, [[0.08, -0.12], [0, -0.23], [-0.1, -0.11]]));
  hardFill(p, S + 2, '#1b2440', map(L, [[-0.19, -0.085], [-0.24, -0.15], [-0.27, -0.065]])); // adipose fin
  hardFill(p, S + 3, '#26335a', map(L, body));
  washAt(p, S + 4, '#5a6c98', 170, map(L, [[0.45, 0.04], [0.2, 0.03], [-0.3, 0.01], [-0.2, 0.08], [0.1, 0.12], [0.35, 0.11]]), 0.05, 0.05); // silver belly
  inkLine(p, S + 5, map(L, body), {weight: 1.4, color: '#7d97cf', curve: 0.25, still: true});
  inkLine(p, S + 6, tail, {weight: 1.1, color: '#7d97cf', curve: 0.2, still: true});
  inkLine(p, S + 7, map(L, [[0.5, 0.03], [0.4, 0.06], [0.3, 0.05]]), {closed: false, weight: 1.1, color: '#7d97cf', curve: 0.3, still: true}); // wide mouth
  hardFill(p, S + 8, '#cfe0ff', map(L, ring(0.38, -0.025, 0.075, 12)));
  hardFill(p, S + 9, '#0a0f1e', map(L, ring(0.385, -0.025, 0.045, 10)));
  for (let i = 0; i < 7; i++) glowDot(p, L(0.3 - i * 0.095, 0.085 - i * 0.004), Math.max(1.5, u * 0.02), glow, S + 20 + i * 12, k);
  for (let i = 0; i < 4; i++) glowDot(p, L(0.22 - i * 0.1, 0.035), Math.max(1.3, u * 0.016), glow, S + 110 + i * 12, k * 0.8);
  return q;
};

// ---- glow critters field (C03-S01-SH02, SH05) ----

export type GlowFlash = {at: number; group?: 'cyan' | 'green' | 'all'; dur?: number; sweep?: number};
/** C03-S01 "indigo water full of blinking living lights, cyan and green": `n` small lanternfish-like critters (`len` m) placed in the
 *  picture of the shot-start camera (`field`, default `GLOW_FIELD_B`), drifting up past the bubble at `rise` m/s. Each twinkles on its own
 *  slow phase; a `flash` lights a group together at `at` s for `dur` s (SH02 f81 cyan, f298 green); `sweep` (s per metre along +x) turns
 *  a flash into a wave across the group (SH05 f52 "blinks in sequence"). Near ones draw as fish, far ones as lights (`paintLanternfish`
 *  detail levels). Call twice with `layer` 'back' (before the bubble) and 'front' (after it). Returns how many were drawn and how many
 *  read as animals (>= 34 px). */
export const paintGlowField = (p: Painter, c: YCam, t: number, o: {n?: number; field?: Field; len?: number; rise?: number; flash?: readonly GlowFlash[]; S?: number} = {}) => {
  const fl = o.field ?? GLOW_FIELD_B, n = o.n ?? 90, len = o.len ?? 0.09, rise = o.rise ?? 0.25, S = o.S ?? 59000;
  let drawn = 0, animals = 0;
  for (let i = 0; i < n; i++) {
    const v = fieldAt(fl, S, i, t, rise);
    if (!v) continue;
    const q = camPoint(c, v, 0.3);
    if (!q || !onScreen(q, 60)) continue;
    const green = h01(S + i * 5 + 3) < 0.38, group = green ? 'green' : 'cyan';
    let k = 0.3 + 0.4 * (0.5 + 0.5 * Math.sin(6.2832 * (t * (0.2 + 0.3 * h01(S + i * 5 + 4)) + h01(S + i * 7))));
    for (const f of o.flash ?? []) {
      if (f.group && f.group !== 'all' && f.group !== group) continue;
      const s = f.at + (f.sweep ? (v[0] - fl.ref.x + 4) * f.sweep : 0), d = f.dur ?? 0.5;
      if (t >= s && t < s + d) k = Math.max(k, 1 - 0.3 * ((t - s) / d));
    }
    const dir = h01(S + i * 11) < 0.5 ? -1 : 1;
    paintLanternfish(p, c, v, len, dir, S + 200 + i * 160, t, 0, green ? '#8dff9a' : '#6ff3ff', k);
    drawn++; if (camUnit(c, v) * len >= 34) animals++;
  }
  return {drawn, animals};
};
/** SET02-B: the creature room right of the bubble (picture x 900-1880, the brief's 1000-1800 plus drift) and above the caption band,
 *  from 1.3 m (critters read as fish, about 90 px) to 16 m (lights). */
export const GLOW_FIELD_B: Field = {ref: SET02.B, x: [880, 1880], y: [40, 850], d: [1.3, 16]};
/** SET02-B, the whole frame (SH02 opening: water full of lights all round the bubble). */
export const GLOW_FIELD_B_ALL: Field = {ref: SET02.B, x: [-40, 1960], y: [20, 860], d: [1.6, 18]};

// ---- barreleye (C03-S02-SH01, SH02) ----

/** Picture-stage size of the barreleye over its real length (F19). */
const BARRELEYE_K = 1.4;
export type BarreleyeOpts = {dir?: number; look?: number; t?: number; S?: number};
/** Barreleye, side view, `len` m (real ones 0.15 m; at the glass in SET02-C, z 1.25-1.45, 0.15 m reads about 160 px). Dark brown body,
 *  big rayed pectoral fins, a clear fluid dome over the head with two green barrel eyes inside; two dark nostrils at the snout read as fake
 *  eyes. `look` turns the barrel eyes: 0 forward-up (rest, 25 deg above the snout line), 1 straight up (L044 "eyes roll up"). Returns the
 *  snout, the dome (centre, radius px) and the two eye-lens points. */
export const paintBarreleye = (p: Painter, c: YCam, at: V3, len: number, o: BarreleyeOpts = {}) => {
  const q = camPoint(c, at, 0.3);
  if (!q) return null;
  const dir = o.dir ?? 1, t = o.t ?? 0, S = o.S ?? 57100, look = Math.min(1, Math.max(0, o.look ?? 0));
  // picture-stage size (F19): drawn 1.4x so the eye roll reads (0.15 m in SET02-C is about 340 px)
  const u = camUnit(c, at) * len * BARRELEYE_K, L = frame(q, u, dir), wag = 0.12 * Math.sin(6.2832 * t * 1.1);
  const rim = '#a9cdf0', ink = '#d7ecff';
  const body: [number, number][] = [[0.5, 0.06], [0.44, -0.02], [0.32, -0.08], [0.12, -0.15], [-0.12, -0.15], [-0.3, -0.08], [-0.35, -0.02], [-0.35, 0.03], [-0.3, 0.08], [-0.12, 0.15], [0.12, 0.17], [0.32, 0.15], [0.45, 0.1]];
  // value lift behind the silhouette so the dark fish reads on Z3 water (DF-20261031-painted-opaque-cast)
  paintHalo(p, S, L(0.05, 0), u * 0.55, '#33507f', 90, 4, 0.55);
  const tail = map(L, turn([[-0.34, -0.04], [-0.55, -0.16], [-0.5, 0], [-0.55, 0.16], [-0.34, 0.04]], [-0.34, 0], wag));
  const dors = map(L, [[-0.1, -0.14], [-0.17, -0.25], [-0.26, -0.11]]), anal = map(L, [[-0.12, 0.14], [-0.2, 0.24], [-0.28, 0.08]]);
  for (const [i, f] of [tail, dors, anal].entries()) { washAt(p, S + 10 + i, '#8a7a6a', 190, f, 0.05, 0.05); inkLine(p, S + 13 + i, f, {weight: 1.2, color: rim, curve: 0.2, still: true}); }
  hardFill(p, S + 1, '#5e4230', map(L, body));
  washAt(p, S + 2, '#8a6448', 200, map(L, [[0.42, 0.08], [0.1, 0.06], [-0.3, 0.03], [-0.12, 0.15], [0.12, 0.17], [0.32, 0.15]]), 0.05, 0.05);
  for (let i = 0; i < 5; i++) inkLine(p, S + 20 + i, map(L, [[0.12 - i * 0.09, -0.11], [0.08 - i * 0.09, -0.04], [0.12 - i * 0.09, 0.04]]), {closed: false, weight: 1, color: '#8d6b52', curve: 0.4, still: true}); // scale rows
  inkLine(p, S + 3, map(L, body), {weight: 1.8, color: rim, curve: 0.25, still: true});
  // big wing-like pectoral fin with rays, flapping slowly
  const pec = turn([[0.16, 0.06], [-0.02, 0.24], [-0.2, 0.24], [-0.04, 0.1]], [0.16, 0.06], 0.08 * Math.sin(6.2832 * t * 0.6));
  washAt(p, S + 4, '#c9b9a0', 150, map(L, pec), 0.05, 0.05);
  for (let i = 0; i < 4; i++) inkLine(p, S + 30 + i, map(L, [pec[0], [pec[1][0] + (pec[2][0] - pec[1][0]) * (i / 3), pec[1][1] + (pec[2][1] - pec[1][1]) * (i / 3)]]), {closed: false, weight: 0.9, color: '#e8dcc8', curve: 0, still: true});
  inkLine(p, S + 5, map(L, pec), {weight: 1.1, color: rim, curve: 0.2, still: true});
  // snout: tiny mouth, two dark nostrils (the "fake eyes")
  inkLine(p, S + 6, map(L, [[0.5, 0.06], [0.46, 0.075]]), {closed: false, weight: 1.2, color: '#2a1a12', curve: 0, still: true});
  hardFill(p, S + 7, '#120c08', map(L, ring(0.43, 0.0, 0.022, 8)));
  hardFill(p, S + 8, '#120c08', map(L, ring(0.38, -0.01, 0.018, 8)));
  // the barrel eyes inside the dome: pivot low in the head, tube length 0.13, green lens at the tip
  const a = (-25 - 65 * look) * Math.PI / 180, eyes: Pt[] = [];
  for (const [k, ox] of [[0, 0.0], [1, 0.035]] as const) {
    const bx = 0.24 + ox, by = -0.04, tx = bx + 0.12 * Math.cos(a), ty = by + 0.12 * Math.sin(a), nx = -Math.sin(a) * 0.028, ny = Math.cos(a) * 0.028;
    const tube = map(L, [[bx + nx, by + ny], [tx + nx, ty + ny], [tx - nx, ty - ny], [bx - nx, by - ny]]);
    hardFill(p, S + 40 + k * 5, k ? '#2f6a4a' : '#3f8a5c', tube);
    inkLine(p, S + 41 + k * 5, tube, {weight: 1, color: '#173a28', curve: 0.1, still: true});
    const tip = L(tx, ty); eyes.push(tip);
    glowDot(p, tip, u * 0.022, '#5dff7a', S + 42 + k * 5 + 200, k ? 0.35 : 0.5);
    hardFill(p, S + 43 + k * 5, '#a6ffb4', map(L, ring(tx, ty, 0.038, 12)));
    inkLine(p, S + 44 + k * 5, map(L, ring(tx, ty, 0.038, 12)), {weight: 1, color: '#173a28', curve: 0.2, still: true});
  }
  // the clear dome (drawn over the eyes): pale fluid, bright rim, one highlight
  // upper half of an ellipse whose ends sit on the head line (snout top 0.47, nape 0.07)
  const arc = Array.from({length: 17}, (_, i): [number, number] => { const a2 = Math.PI * (1 - i / 16); return [0.27 + 0.2 * Math.cos(a2), -0.06 - 0.18 * Math.sin(a2)]; });
  const domePts = map(L, arc);
  washAt(p, S + 50, '#c8f2ff', 60, domePts, 0.05, 0.05);
  inkLine(p, S + 51, domePts, {closed: false, weight: 2, color: ink, curve: 0.4, still: true});
  inkLine(p, S + 52, map(L, [[0.2, -0.22], [0.3, -0.235], [0.38, -0.2]]), {closed: false, weight: 2.5, color: '#ffffff', curve: 0.5, still: true});
  const dc = L(0.27, -0.1);
  return {snout: L(0.5, 0.06), dome: [dc[0], dc[1], u * 0.2] as [number, number, number], eyes, px: Math.round(u)};
};

// ---- siphonophore (C03-S02-SH03, SH04, SH06) ----

export type SiphOpts = {dir?: number; length?: number; spacing?: number; stem?: number; t?: number; pulse?: number; curl?: (i: number) => number; bells?: boolean; S?: number};
/** Giant siphonophore chain (Praya dubia): two clear swim bells at the head, then a broomstick-thin stem (`stem` m, default 0.03) carrying
 *  a feeding part every `spacing` m (clear leaf bract, pale polyp with a red tip, dangling tentacles), with a faint blue glow; `length` m
 *  of chain trails behind `head` (default 40, longer than any frame). The chain sways from `t`. `pulse` 0..1 squeezes the bells (default a
 *  0.8 Hz beat); `curl(i)` 0..1 curls part i's tentacles (default: alternate parts take turns, SH06 "working in turns"). Draws only what is
 *  on screen; far parts become glow points. Returns the head's picture point and the number of parts drawn. */
export const paintSiphonophore = (p: Painter, c: YCam, head: V3, o: SiphOpts = {}) => {
  const dir = o.dir ?? 1, len = o.length ?? 40, sp = o.spacing ?? 0.35, stem = o.stem ?? 0.03, t = o.t ?? 0, S = o.S ?? 57300;
  const pulse = o.pulse ?? 0.5 + 0.5 * Math.sin(6.2832 * t * 0.8);
  const curl = o.curl ?? ((i: number) => 0.5 + 0.5 * Math.sin(6.2832 * t * 0.35 + (i % 2) * Math.PI));
  const at = (s: number): V3 => [head[0] - dir * s, head[1] + 0.1 * Math.sin(0.55 * s - 1.2 * t), head[2] + 0.08 * Math.sin(0.4 * s + 0.6 * t)];
  // stem: one polyline per on-screen run
  const n = Math.ceil(len / 0.25);
  // the stem: a clear ribbon `stem` m wide (translucent wash) with a thin bright core line, one per on-screen run
  let run: Pt[] = [], wid: number[] = [], runs = 0;
  const flush = () => {
    if (run.length > 1) {
      const side = (sg: number) => run.map(([x, y], i): Pt => { const a = run[Math.max(0, i - 1)], b = run[Math.min(run.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        return [x - ((b[1] - a[1]) / l) * sg * wid[i] / 2, y + ((b[0] - a[0]) / l) * sg * wid[i] / 2]; });
      if (Math.max(...wid) > 3) washAt(p, S + 1 + runs * 2, '#bfe6ff', 90, [...side(1), ...side(-1).reverse()], 0.05, 0.05);
      inkLine(p, S + 2 + runs * 2, run, {closed: false, weight: Math.max(1.2, Math.min(3, Math.max(...wid) * 0.25)), color: '#e6f8ff', curve: 0.3, still: true});
      runs++;
    }
    run = []; wid = [];
  };
  for (let i = 0; i <= n; i++) {
    const v = at(i * 0.25), q = camPoint(c, v, 0.3);
    if (!q || !onScreen(q, 200)) { flush(); continue; }
    run.push(q); wid.push(camUnit(c, v) * stem);
  }
  flush();
  let parts = 0;
  for (let i = 1; i * sp <= len; i++) {
    const v = at(i * sp), q = camPoint(c, v, 0.3);
    if (!q || !onScreen(q, 120)) continue;
    const u = camUnit(c, v), s = S + 100 + i * 14;
    parts++;
    if (u * 0.08 < 5) { glowDot(p, q, Math.max(1.2, u * 0.012), '#7fc8ff', s, 0.55); continue; }
    const P = (a: [number, number][]): Pt[] => a.map(([dx, dy]) => [q[0] + dx * dir * u, q[1] + dy * u]);
    paintHalo(p, s, q, u * 0.08, '#5fa8ff', 70, 2);
    const bract = P([[0.0, -0.01], [-0.06, -0.06], [-0.12, -0.04], [-0.1, 0.0]]);
    washAt(p, s + 3, '#d8f4ff', 70, bract, 0.05, 0.05); inkLine(p, s + 4, bract, {weight: 1, color: '#bfe6ff', curve: 0.3, still: true});
    const polyp = P([[-0.01, 0.0], [-0.03, 0.04], [-0.02, 0.07], [0.0, 0.07], [0.01, 0.03]]);
    hardFill(p, s + 5, '#f0e6dc', polyp);
    hardFill(p, s + 6, '#e0503c', P(ring(-0.01, 0.07, 0.012, 8) as [number, number][]));
    if (u * 0.25 >= 14) {
      const k = Math.min(1, Math.max(0, curl(i)));
      for (let j = 0; j < 2; j++) {
        const L0 = 0.22 + 0.06 * j, pts: [number, number][] = [];
        for (let m = 0; m <= 8; m++) { // hangs straight, its last third rolls into a hook as k rises
          const f = m / 8, sway = 0.02 * Math.sin(6.2832 * (t * 0.4 + f) + j);
          const bend = k * Math.max(0, f - 0.55) * 7;
          pts.push([-0.01 + j * 0.015 + sway + 0.05 * Math.sin(bend) * dir, 0.07 + L0 * f * (1 - 0.35 * k) - 0.05 * (1 - Math.cos(bend))]);
        }
        inkLine(p, s + 7 + j, P(pts), {closed: false, weight: Math.max(0.8, u * 0.004), color: '#bfe6ff', curve: 0.4, still: true});
      }
    }
  }
  const hq = camPoint(c, head, 0.3);
  if (hq && o.bells !== false && onScreen(hq, 200)) {
    const u = camUnit(c, head), sq = 1 - 0.22 * pulse;
    // two smooth oval swim bells, one above and one below the stem's end, overlapping; a canal arc and the bell mouth toward the tail
    for (const [k, ox, oy] of [[0, 0.1, -0.045], [1, 0.13, 0.05]] as const) {
      const cx = hq[0] + dir * ox * u, cy = hq[1] + oy * u, rx = 0.11 * u * sq, ry = 0.065 * u * (1 + 0.1 * pulse);
      const b = circlePts(cx, cy, rx, ry, 24);
      washAt(p, S + 60 + k * 4, '#dff6ff', 70, b, 0.05, 0.05);
      inkLine(p, S + 61 + k * 4, b, {weight: Math.max(1, u * 0.005), color: '#e6fbff', curve: 0.35, still: true});
      inkLine(p, S + 62 + k * 4, [[cx - dir * rx * 0.75, cy], [cx - dir * rx * 0.1, cy - ry * 0.45], [cx + dir * rx * 0.55, cy - ry * 0.2]], {closed: false, weight: Math.max(0.8, u * 0.0035), color: '#a8dcff', curve: 0.4, still: true});
      inkLine(p, S + 63 + k * 4, circlePts(cx - dir * rx * 0.85, cy, rx * 0.12, ry * 0.45, 10), {weight: Math.max(0.8, u * 0.003), color: '#cfefff', curve: 0.3, still: true});
    }
  }
  return {head: hq, parts};
};

/** Blue whale outline for the C03-S02-SH04 size comparison: a dashed pale picture-stage line (not a creature), `len` m long (default 25)
 *  centred on `at` along world x, drawn on from the snout as `draw` goes 0 -> 1 (the board: 18 frames). Returns snout and fluke points. */
export const paintWhaleOutline = (p: Painter, c: YCam, at: V3, o: {len?: number; draw?: number; dir?: number; S?: number; col?: string} = {}) => {
  const len = o.len ?? 25, dir = o.dir ?? 1, draw = Math.min(1, Math.max(0, o.draw ?? 1)), S = o.S ?? 57900;
  const outline: [number, number][] = [[0.5, 0.0], [0.47, -0.03], [0.38, -0.05], [0.2, -0.06], [0, -0.06], [-0.2, -0.05], [-0.25, -0.055], [-0.29, -0.075], [-0.3, -0.05],
    [-0.38, -0.03], [-0.44, -0.012], [-0.48, -0.045], [-0.505, -0.05], [-0.475, 0.0], [-0.505, 0.05], [-0.48, 0.045], [-0.44, 0.012], [-0.38, 0.025], [-0.2, 0.055],
    [0, 0.07], [0.14, 0.07], [0.1, 0.13], [0.085, 0.14], [0.12, 0.075], [0.3, 0.065], [0.42, 0.045], [0.48, 0.02], [0.5, 0.0]];
  const pts = outline.map(([dx, dy]) => camPoint(c, [at[0] + dir * dx * len, at[1] - dy * len, at[2]], 0.3));
  if (pts.some((q) => !q)) return null;
  const P = pts as Pt[], seg = P.slice(1).map((q, i) => Math.hypot(q[0] - P[i][0], q[1] - P[i][1])), total = seg.reduce((a, b) => a + b, 0);
  const dash = 22, gap = 14, end = total * draw;
  let s = 0, id = 0;
  const pointAt = (d: number): Pt => { let acc = 0; for (let i = 0; i < seg.length; i++) { if (acc + seg[i] >= d) { const f = (d - acc) / (seg[i] || 1); return [P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f]; } acc += seg[i]; } return P[P.length - 1]; };
  while (s < end) {
    const e = Math.min(end, s + dash), a: Pt[] = [];
    for (let d = s; d <= e; d += 4) a.push(pointAt(d));
    a.push(pointAt(e));
    inkLine(p, S + id++, a, {closed: false, weight: 3, color: o.col ?? '#d6ebff', curve: 0, still: true});
    s += dash + gap;
  }
  return {snout: P[0], fluke: P[13]};
};

// ---- migration swarm (C03-S03) ----

/** Krill, side view (`len` m), curved shrimp body with long antennae, red gut and blue light organs; noses along `ang`. */
const paintKrill = (p: Painter, q: Pt, u: number, dir: number, ang: number, S: number) => {
  const L = frame(q, u, dir, ang);
  const body = map(L, [[0.5, 0], [0.3, -0.08], [0, -0.1], [-0.3, -0.05], [-0.5, 0.06], [-0.44, 0.11], [-0.2, 0.05], [0.1, 0.07], [0.36, 0.06]]);
  washAt(p, S, '#e9c8b8', 140, body, 0.05, 0.05);
  hardFill(p, S + 1, '#d8402c', map(L, ring(0.12, -0.01, 0.1, 10, 0.045)));
  inkLine(p, S + 2, body, {weight: 1, color: '#f6e2d8', curve: 0.3, still: true});
  inkLine(p, S + 3, map(L, [[0.48, -0.02], [0.75, -0.12], [1.0, -0.1]]), {closed: false, weight: 0.8, color: '#f6e2d8', curve: 0.4, still: true});
  hardFill(p, S + 4, '#101010', map(L, ring(0.42, -0.03, 0.035, 8)));
  for (let i = 0; i < 3; i++) glowDot(p, L(0.25 - i * 0.2, 0.08), Math.max(1.2, u * 0.03), '#6fd8ff', S + 10 + i * 12);
};

/** The nightly migration (C03-S03-SH01, SH03, SH04): krill and lanternfish rushing up at `rise` m/s, placed in `field`'s picture (default:
 *  the whole frame of SET02-B). `density` 0..1 draws that share of `n` (ramp it for SH01 "thickens to a river"); each glow trails a short
 *  streak (`streak` s of travel). Near animals draw as krill (>= 16 px, nosing up) or lanternfish (`fish` share). Call with `layer` 'back'
 *  before the bubble and 'front' after it. Returns how many were drawn and how many read as animals. */
export const paintSwarm = (p: Painter, c: YCam, t: number, o: {n?: number; field?: Field; rise?: number; density?: number; streak?: number; fish?: number; S?: number;
  /** fix R2 (B2-05, VD56-17): leave out a member by its picture point (kept off Jo / outside the silhouette) */ skip?: (q: Pt, i: number) => boolean;
  /** smallest glow-dot radius in px (default 2.2) */ minR?: number} = {}) => {
  const fl = o.field ?? SWARM_FIELD_B, n = Math.round((o.n ?? 260) * Math.min(1, Math.max(0, o.density ?? 1)));
  const rise = o.rise ?? 1.2, streak = o.streak ?? 0.12, S = o.S ?? 58000;
  let drawn = 0, animals = 0;
  for (let i = 0; i < n; i++) {
    const sp = rise * (0.8 + 0.4 * h01(S + i * 5 + 4)), v = fieldAt(fl, S, i, t, sp);
    if (!v) continue;
    const q = camPoint(c, v, 0.3);
    if (!q || !onScreen(q, 60) || o.skip?.(q, i)) continue;
    const u = camUnit(c, v), fish = h01(S + i * 9) < (o.fish ?? 0.15), dir = h01(S + i * 13) < 0.5 ? -1 : 1, s = S + 400 + i * 40;
    const tail = camPoint(c, [v[0], v[1] - sp * streak, v[2]], 0.3);
    // the up-direction on screen, so swimmers nose up whatever the camera pitch
    const up = tail ? Math.atan2(q[1] - tail[1], q[0] - tail[0]) : -Math.PI / 2, ang = dir > 0 ? up : up - Math.PI;
    if (fish && u * 0.07 >= 10) { paintLanternfish(p, c, v, 0.07, dir, s, t, ang, '#8dff9a'); animals += u * 0.07 >= 34 ? 1 : 0; drawn++; continue; }
    if (!fish && u * 0.045 >= 16) { paintKrill(p, q, u * 0.045, dir, ang, s); animals++; drawn++; continue; }
    const r = Math.max(o.minR ?? 2.2, u * 0.012), col = fish ? '#8dff9a' : '#6ff3ff';
    if (tail) inkLine(p, s, [tail, q], {closed: false, weight: Math.max(1, r * 0.55), color: mixColor(col, '#0b1024', 0.45), curve: 0, still: true});
    glowDot(p, q, r, col, s + 1, 0.6 + 0.4 * h01(S + i * 17));
    drawn++;
  }
  return {drawn, animals};
};
/** SET02-B whole frame, 1 m to 20 m (SH04 "river of glows going up"); SET02-HL looks up past the underside (SH01). */
export const SWARM_FIELD_B: Field = {ref: SET02.B, x: [-40, 1960], y: [-40, 1120], d: [1.0, 20]};
export const SWARM_FIELD_HL: Field = {ref: SET02.HL, x: [-40, 1960], y: [-40, 1120], d: [0.7, 14]};
