import {hardFill, inkLine, washAt} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camSpace, camUnit, type YCam} from '../kit/ycam';
import {circlePts, h01, paintHalo} from './cast56';
import {paintGlow} from './column';

// EDU-EP56-LONG creatures for C04 (B56-06): sperm whale, anglerfish female + dwarf males. Boss W5.2 batch A5 (30 Nov 2026;
// EDU-EP56-BOARD-R2 "Boss batches" A5; EDU-EP56-BRIEF-R2 B56-06, scale baseline). Each creature is a pure function of its world position and
// `t` (seek-safe). Drawn from real-animal references filed in the asset store before design (UT10, AQ06),
// `projects/edu/EDU/references/edu56/2026-11-30_a5-<name>.jpg` + `.json` sidecar (source, author, licence):
//   sperm whale  Physeter macrocephalus (`sperm-whale`, G. Barathieu, CC BY-SA 2.0): box head about a third of the body, narrow underslung
//                lower jaw, small paddle flippers behind the jaw corner, wrinkled grey-brown skin with pale scars, low hump and knuckles,
//                broad notched flukes. Built as a 3D mesh (rings along a spine) so the HL hero (from below), the B wides (side) and the
//                tail shot all project through the shot's own `YCam`; lit by the bubble lamp in 3D (brief "Lamp pool": 25 % at 3 m).
//   anglerfish   Ceratias holboelli (`anglerfish-ceratias`, public-domain plate): round dark body, steep upturned fanged mouth, long rod
//                with a bulb lure, long-rayed fan tail; Cryptopsaras couesii with a fused male (`anglerfish-cryptopsaras-male`, R. Mintern,
//                public domain): the dwarf male hangs by his snout, no eyes (F009: he stays visible). Side-view painted card, like A4's fish.
// Scale (brief "Scale baseline"): whale 13 m (head 4 m), female 0.20 m, male 0.02 m. In SET02-C at the glass (z 1.25-1.45, about 1.2 m from
// the lens) the female is about 215 px; in SET02-B she must be within 1.5 m of the lens (world z >= 7.5 at cam z 9) to read (A4 size rule).

const D2R = Math.PI / 180;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: V3): V3 => { const n = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / n, a[1] / n, a[2] / n]; };

/** Corner cutting (Chaikin, closed), for the painted card outlines. */
const smooth = (a: [number, number][], n = 2): [number, number][] => {
  let r = a;
  for (let k = 0; k < n; k++) r = r.flatMap((v, i) => { const w = r[(i + 1) % r.length]; return [[0.75 * v[0] + 0.25 * w[0], 0.75 * v[1] + 0.25 * w[1]], [0.25 * v[0] + 0.75 * w[0], 0.25 * v[1] + 0.75 * w[1]]] as [number, number][]; });
  return r;
};

// =====================================================================================================================================
// Sperm whale (C04-S02-SH01 far pass unlit, SH02 HERO from below, SH04 tail leaving the light)
// =====================================================================================================================================

/** Body length in metres (brief scale baseline: 13 m, head 4 m). */
export const WHALE_LEN = 13;

export type WhaleOpts = {
  /** seconds; drives the fluke stroke (seek-safe) */ t?: number;
  /** swim heading in the horizontal plane, degrees: 0 = toward +x, 90 = toward +z (the lens of A/B/C), -90 = toward -z */ heading?: number;
  /** nose up (+) or down (-), degrees */ pitch?: number;
  /** roll about the body axis, degrees (+ turns the belly toward +heading-right) */ roll?: number;
  len?: number;
  /** fluke stroke amplitude (fraction of the length at the flukes, default 0.05) and rate (strokes per second, default 0.22) */ stroke?: number; rate?: number;
  /** the bubble lamp (world) and its reach; `null` = unlit (C04-S02-SH01) */ lamp?: V3 | null; reach?: number;
  /** water the body fades into with distance from the lens (zone mid colour) and the e-folding distance in m */ fog?: string; fogDist?: number;
  /** rim colour of the outline (cool haze by default, so the dark body separates from Z4 water) */ rim?: string;
  /** multiplier on the rim line weight (default 1) */ rimW?: number;
  S?: number;
};

/** World frame of the whale: local (x forward, y up, z right) -> world, snout at `at`. */
const whaleFrame = (at: V3, o: WhaleOpts) => {
  const yaw = (o.heading ?? 0) * D2R, pit = (o.pitch ?? 0) * D2R, rol = (o.roll ?? 0) * D2R;
  const fwd: V3 = [Math.cos(yaw) * Math.cos(pit), Math.sin(pit), Math.sin(yaw) * Math.cos(pit)];
  const up0: V3 = unit([-Math.cos(yaw) * Math.sin(pit), Math.cos(pit), -Math.sin(yaw) * Math.sin(pit)]);
  const rt0 = unit(cross(fwd, up0));
  const up = unit([up0[0] * Math.cos(rol) - rt0[0] * Math.sin(rol), up0[1] * Math.cos(rol) - rt0[1] * Math.sin(rol), up0[2] * Math.cos(rol) - rt0[2] * Math.sin(rol)]);
  const rt = unit(cross(fwd, up));
  return (x: number, y: number, z: number): V3 => [at[0] + fwd[0] * x + up[0] * y + rt[0] * z, at[1] + fwd[1] * x + up[1] * y + rt[1] * z, at[2] + fwd[2] * x + up[2] * y + rt[2] * z];
};
/** Vertical spine offset (fraction of L) and its slope at station `s`: the up-down fluke stroke, growing toward the tail. */
const stroke = (s: number, o: WhaleOpts) => {
  const A = o.stroke ?? 0.05, ph = 2 * Math.PI * (o.rate ?? 0.22) * (o.t ?? 0), e = Math.max(0, s - 0.35) / 0.65;
  const y = A * e * e * Math.sin(ph - 2.4 * s), dy = A * (2 * e / 0.65) * Math.sin(ph - 2.4 * s) - A * e * e * 2.4 * Math.cos(ph - 2.4 * s);
  return {y, slope: dy};
};

/** A point on the whale's spine (station `s`, 0 snout .. 1 fluke notch) in world metres, plus a local offset (fractions of L: up, right).
 *  For shot files that plan a camera or a lamp hit along the body. */
export const whalePoint = (at: V3, s: number, o: WhaleOpts = {}, up = 0, right = 0): V3 => {
  const L = o.len ?? WHALE_LEN;
  return whaleFrame(at, o)(-s * L, (stroke(s, o).y + up) * L, right * L);
};

/**
 * Sperm whale as one opaque painted side profile in the whale's own vertical plane (fix R2 VD56-21, B2-03; replaces the flat-shaded 3D mesh
 * that read as a grey tiled airship). `at` is the snout tip in world metres; the body runs back along -heading. The reading cues: a boxy
 * head a third of the body with a blunt front, the blowhole at the front top, a narrow underslung lower jaw with a pale lip, soft long
 * wrinkles along the trunk, a small paddle flipper behind the jaw, a low hump and knuckles, broad flukes. Dark grey-brown, a warm lamp rim
 * on the belly and a cool rim on the back. Coordinates below are fractions of the length: (back from the snout, up). `roll` is ignored.
 */
export const paintSpermWhale = (p: Painter, c: YCam, at: V3, o: WhaleOpts = {}) => {
  const L = o.len ?? WHALE_LEN, S = o.S ?? 57400, W = whaleFrame(at, o), lit = o.lamp !== null && o.lamp !== undefined;
  const fog = o.fog ?? '#070a12', fogDist = o.fogDist ?? 14, rim = o.rim ?? '#6f86ac';
  const mid = camSpace(c, W(-0.45 * L, 0, 0)).d, haze = Math.min(0.35, clamp01(1 - Math.exp(-mid / fogDist)) * 0.5);
  const col = (h: string) => mixColor(h, fog, haze);
  const P = ([s, y]: [number, number]) => camPoint(c, W(-s * L, (stroke(Math.min(1, s), o).y + y) * L, 0), 0.3);
  const poly = (pts: [number, number][]) => pts.map(P).filter((q): q is Pt => !!q);
  const back: [number, number][] = [[0, 0.05], [0.006, 0.08], [0.022, 0.094], [0.06, 0.1], [0.15, 0.102], [0.25, 0.099], [0.31, 0.09], [0.38, 0.096],
    [0.47, 0.099], [0.56, 0.09], [0.605, 0.091], [0.63, 0.098], [0.665, 0.07], [0.7, 0.071], [0.73, 0.052], [0.755, 0.058], [0.785, 0.041],
    [0.81, 0.045], [0.845, 0.029], [0.9, 0.02], [0.95, 0.015]];
  const belly: [number, number][] = [[0.95, -0.015], [0.88, -0.03], [0.78, -0.054], [0.66, -0.08], [0.55, -0.096], [0.44, -0.1], [0.35, -0.09],
    [0.3, -0.072], [0.26, -0.052], [0.15, -0.048], [0.05, -0.05], [0.012, -0.046], [0, -0.03]];
  const fluke: [number, number][] = [[0.93, 0.016], [0.975, 0.045], [1.02, 0.095], [1.075, 0.11], [1.055, 0.05], [1.032, 0.002], [1.055, -0.045], [1.07, -0.1],
    [1.015, -0.085], [0.972, -0.042], [0.93, -0.016]];
  const jaw: [number, number][] = [[0.045, -0.064], [0.14, -0.063], [0.24, -0.062], [0.29, -0.062], [0.28, -0.078], [0.2, -0.082], [0.1, -0.08], [0.048, -0.074]];
  const body = poly([...back, ...belly]), flk = poly(fluke), jw = poly(jaw);
  if (body.length < 8) return {snout: camPoint(c, at, 0.3), flukes: null, bbox: null, quads: 0, lampK: 0, headPx: null};
  const u = camUnit(c, W(-0.4 * L, 0, 0)) * L, wt = Math.max(1.4, u * 0.0022) * (o.rimW ?? 1);
  const line = (n: number, pts: [number, number][], color: string, weight: number, curve = 0.4) => {
    const q = poly(pts);
    if (q.length > 1) inkLine(p, S + n, q, {closed: false, weight, color, curve, still: true});
  };
  // mouth gap behind the jaw first, so the jaw hangs under the head as its own narrow bar
  hardFill(p, S, col('#0b0a0c'), poly([[0.03, -0.046], [0.27, -0.048], [0.31, -0.068], [0.24, -0.07], [0.05, -0.068]]));
  hardFill(p, S + 1, col('#2b2a2e'), flk);
  hardFill(p, S + 2, col('#2b2a2e'), body);
  hardFill(p, S + 3, col(lit ? '#6a5a4c' : '#34343c'), jw);
  // soft form: a lighter flank band and a lamp-warm belly (washes inside the outline)
  washAt(p, S + 4, col('#45424a'), 120, poly([[0.03, 0.062], [0.2, 0.072], [0.42, 0.062], [0.62, 0.052], [0.8, 0.022], [0.62, 0.02], [0.4, 0.02], [0.2, 0.03], [0.03, 0.025]]), 0.05, 0.1);
  if (lit) washAt(p, S + 5, col('#8a6a4c'), 130, poly([[0.012, -0.044], [0.15, -0.046], [0.26, -0.05], [0.35, -0.086], [0.46, -0.096], [0.6, -0.083], [0.76, -0.05], [0.6, -0.052], [0.45, -0.062], [0.34, -0.052], [0.26, -0.022], [0.12, -0.022]]), 0.05, 0.1);
  // long soft wrinkles along the trunk (never a grid)
  [[0.052, 0.36, 0.66], [0.026, 0.4, 0.8], [0.0, 0.36, 0.74], [-0.028, 0.44, 0.8], [-0.052, 0.4, 0.68], [0.072, 0.44, 0.58]].forEach(([y, s0, s1], i) =>
    line(10 + i, Array.from({length: 9}, (_, k): [number, number] => [s0 + ((s1 - s0) * k) / 8, y * (1 - 0.25 * (k / 8)) + 0.0045 * Math.sin(k * 2.1 + i)]), col(mixColor('#2b2a2e', '#77716e', 0.55)), Math.max(1, wt * 0.8)));
  // squid scars on the head, the blowhole bump and slit at the front top, the head/jaw lip, the eye
  [[0.05, 0.04], [0.09, -0.005], [0.14, 0.05], [0.19, 0.012]].forEach(([s, y], i) => line(20 + i, [[s, y], [s + 0.025, y + 0.012], [s + 0.05, y + 0.008]], col('#6d6866'), Math.max(0.8, wt * 0.45)));
  hardFill(p, S + 30, col('#2b2a2e'), poly([[0.008, 0.08], [0.016, 0.108], [0.04, 0.106], [0.052, 0.096]]));
  line(31, [[0.016, 0.104], [0.028, 0.108], [0.042, 0.103]], col('#b9c6dc'), wt, 0.3);
  line(32, [[0.012, -0.047], [0.1, -0.05], [0.2, -0.05], [0.27, -0.052], [0.3, -0.066]], col('#e6ded2'), wt * 1.1, 0.2);
  line(33, [[0.047, -0.065], [0.14, -0.064], [0.26, -0.063]], col('#e6ded2'), wt * 0.8, 0.2);
  const eye = P([0.305, -0.04]);
  if (eye) {
    const r = Math.max(1.5, u * 0.0065);
    hardFill(p, S + 34, col('#060506'), circlePts(eye[0], eye[1], r * 1.5, r, 14));
    hardFill(p, S + 35, '#cfc6b8', circlePts(eye[0] - r * 0.4, eye[1] - r * 0.3, r * 0.35, r * 0.35, 8));
    line(36, [[0.285, -0.028], [0.305, -0.022], [0.325, -0.03]], col('#5d5859'), Math.max(0.8, wt * 0.6));
  }
  // small paddle flipper behind the jaw
  const fin = poly([[0.335, -0.062], [0.37, -0.07], [0.43, -0.122], [0.425, -0.145], [0.39, -0.14], [0.345, -0.095]]);
  if (fin.length > 2) { hardFill(p, S + 40, col('#3a373b'), fin); inkLine(p, S + 41, fin, {weight: wt * 0.8, color: col(lit ? '#b98f68' : rim), curve: 0.4, still: true}); }
  // rims: cool along the back (and the blunt front), warm along the belly; the flukes carry both
  line(50, [[0, -0.03], [0, 0.02], ...back], col(rim), wt, 0.25);
  line(51, [...belly].reverse().concat([[0.96, -0.017]]), col(lit ? '#d6a874' : mixColor('#8a6a4c', rim, 0.3)), wt * (lit ? 1.1 : 0.7), 0.25);
  line(52, fluke.slice(0, 6), col(rim), wt, 0.2);
  line(53, fluke.slice(5), col(lit ? '#b98f68' : '#5a5560'), wt * 0.8, 0.2);
  const all = [...body, ...flk, ...jw, ...fin];
  const bbox = [Math.min(...all.map((v) => v[0])), Math.min(...all.map((v) => v[1])), Math.max(...all.map((v) => v[0])), Math.max(...all.map((v) => v[1]))];
  const hTop = P([0.15, 0.102]), hBot = P([0.15, -0.08]);
  return {snout: camPoint(c, at, 0.3), flukes: P([0.99, 0]), bbox, quads: 0, lampK: lit ? 1 : 0, headPx: hTop && hBot ? Math.round(Math.hypot(hTop[0] - hBot[0], hTop[1] - hBot[1])) : null};
};

// =====================================================================================================================================
// Anglerfish female + dwarf males (C04-S03-SH03 lure and jaws, SH04 bumps the glass, C04-S04-SH01 the first male, SH04 eight males)
// =====================================================================================================================================

/** Female 0.20 m, male 0.02 m (brief scale baseline). The drawn male is `MALE_K` of her length (0.12: the 0.10 of the baseline reads as a
 *  speck in SET02-B; still clearly a dwarf). */
export const ANGLER_LEN = 0.2, MALE_LEN = 0.02, MALE_K = 0.24; // MALE_K is picture-stage, 2x (F20)
/** Lure blue-white (brief light arc Z4). */
export const LURE_COL = '#cfe8ff';
/** Where the eight males hang along her belly (local units of her length, nose +x, +y down); index 0 is the first male (C04-S04-SH01). */
export const MALE_ANCHORS: [number, number][] = [[0.02, 0.285], [0.12, 0.262], [-0.08, 0.276], [0.2, 0.215], [-0.17, 0.245], [0.07, 0.278], [-0.24, 0.2], [-0.03, 0.283]];

export type AnglerOpts = {
  /** +1 nose to screen right, -1 left */ dir?: number;
  /** side squash for a turn: 1 full side, toward 0 nose-on (clamped at 0.4); flip `dir` at the middle of a turn */ side?: number;
  /** whole-body tilt in the picture, radians (+ nose down) */ ang?: number;
  /** seconds: fin and tail wag, lure sway, male sway */ t?: number;
  /** lower jaw 0 closed .. 1 wide open (about 60 deg) */ jaw?: number;
  /** extra lure swing, -1..1 (the rod swings about its base; C04-S03-SH03 f0) */ swing?: number;
  /** males on her belly: a count (all full size) or per-male pop scale 0..1 (overshoot allowed, see `malePop`) */ males?: number | number[];
  /** warm lamp light on the side facing it, 0..1, and the screen point of the lamp (the rim goes on that side) */ lit?: number; lampAt?: Pt;
  /** lure glow 0..1 */ glow?: number;
  /** drawn male length as a fraction of hers (default `MALE_K`) */ maleK?: number;
  S?: number;
};

/** Pop scale of male `i` (0-based) at shot-local frame `f`: male i appears at `f0 + i*step` frames and overshoots to 1.25 for a beat
 *  (C04-S04-SH04: male 2 at f4, males 3-8 at 6-frame steps -> `malePop(f, 1, 4, 6)` for i >= 1, male 1 is already on). */
export const malePop = (f: number, i: number, f0: number, step = 6, dur = 5) => {
  const u = (f - (f0 + (i - 1) * step)) / dur;
  if (u <= 0) return 0;
  if (u >= 1.6) return 1;
  return u < 1 ? 1.25 * Math.sin((u * Math.PI) / 2) : 1.25 - 0.25 * ((u - 1) / 0.6);
};

/**
 * Female deep-sea anglerfish, side view, painted card at world point `at` (body centre), `len` m nose to tail tip. Near-black opaque body
 * with a cool value lift behind it (DF-20261031-painted-opaque-cast), spinule speckles, steep fanged mouth whose lower jaw opens on `jaw`
 * (the inside dark red, the fangs lit), small eye, a rod from the head with the glowing bulb lure, two warts in front of the soft dorsal fin,
 * small pectoral fan, a long-rayed fan tail, and the dwarf males hanging by the snout from her belly (pale small fish with eye and tail, drawn 2x for the picture). Returns the lure, the
 * mouth, the males' picture points and the body length in px.
 */
export const paintAnglerfish = (p: Painter, c: YCam, at: V3, len = ANGLER_LEN, o: AnglerOpts = {}) => {
  const q = camPoint(c, at, 0.1);
  if (!q) return null;
  const S = o.S ?? 57800, t = o.t ?? 0, dir = o.dir ?? 1, side = Math.max(0.4, Math.min(1, o.side ?? 1)), ang = o.ang ?? 0;
  const u = camUnit(c, at) * len, co = Math.cos(ang), si = Math.sin(ang);
  const L = (dx: number, dy: number): Pt => { const lx = dx * dir * side; return [q[0] + u * (lx * co - dy * si), q[1] + u * (lx * si + dy * co)]; };
  const map = (a: [number, number][]) => a.map(([x, y]) => L(x, y));
  const rot = (a: [number, number][], [rx, ry]: [number, number], k: number): [number, number][] =>
    a.map(([x, y]) => [rx + (x - rx) * Math.cos(k) - (y - ry) * Math.sin(k), ry + (x - rx) * Math.sin(k) + (y - ry) * Math.cos(k)]);
  const lit = clamp01(o.lit ?? 0.5), jaw = clamp01(o.jaw ?? 0), glow = clamp01(o.glow ?? 1);
  const bodyC = '#2a201d', rimC = mixColor('#6e7d99', '#e2c49a', lit), litC = '#7a5a44', finC = '#4b3a32';
  const wag = 0.18 * Math.sin(2 * Math.PI * t * 0.9), fin = 0.12 * Math.sin(2 * Math.PI * t * 1.3);
  // value lift behind the dark body so it reads on Z4 water
  paintHalo(p, S, L(0.02, 0.02), u * 0.5, '#3a465e', 80, 4, 0.75);
  // tail fan (long rays, Ceratias) and the soft dorsal and anal fins near the tail
  const tailRoot: [number, number] = [-0.37, 0];
  const tail = rot([[-0.37, -0.05], [-0.5, -0.17], [-0.6, -0.15], [-0.63, -0.04], [-0.63, 0.05], [-0.6, 0.15], [-0.5, 0.17], [-0.37, 0.05]], tailRoot, wag);
  washAt(p, S + 10, mixColor(finC, '#a08a78', 0.3 * lit), 190, map(tail), 0.05, 0.08);
  for (let i = 0; i < 7; i++) {
    const e = -0.16 + i * 0.053, tip = rot([[-0.62 - 0.05 * Math.cos(e * 6), e * 1.15]], tailRoot, wag)[0];
    inkLine(p, S + 20 + i, map([[-0.37, e * 0.25], tip]), {closed: false, weight: Math.max(0.6, u * 0.004), color: mixColor('#8f7d70', rimC, 0.3), curve: 0, still: true});
  }
  const dors = rot([[-0.22, -0.2], [-0.3, -0.27], [-0.37, -0.2], [-0.35, -0.08]], [-0.22, -0.2], fin * 0.5), anal = rot([[-0.22, 0.17], [-0.3, 0.24], [-0.37, 0.17], [-0.35, 0.07]], [-0.22, 0.17], -fin * 0.5);
  for (const [k, f] of [dors, anal].entries()) { washAt(p, S + 30 + k, finC, 200, map(f), 0.05, 0.06); inkLine(p, S + 32 + k, map(f), {weight: Math.max(0.7, u * 0.004), color: rimC, curve: 0.2, still: true}); }
  // the lower jaw (hinge at the mouth corner), drawn under the head so the head's lip overlaps it
  const hinge: [number, number] = [0.25, 0.07], ja = jaw * 1.05;
  const jawPts = rot([[0.25, 0.07], [0.27, 0.19], [0.4, 0.1], [0.49, -0.04], [0.53, -0.17], [0.49, -0.17], [0.41, -0.05], [0.31, 0.03]], hinge, ja);
  const upperLip: [number, number][] = [[0.43, -0.2], [0.41, -0.14], [0.37, -0.07], [0.31, 0.0], [0.26, 0.05]];
  const jawEdge: [number, number][] = rot([[0.31, 0.03], [0.41, -0.05], [0.49, -0.17]], hinge, ja);
  if (jaw > 0.05) hardFill(p, S + 40, '#2a0a0c', map([...upperLip, ...jawEdge]));
  if (jaw > 0.05) washAt(p, S + 41, '#5a1418', 120 * jaw, map([[0.4, -0.15], [0.32, -0.02], ...jawEdge.slice(0, 2)] as [number, number][]), 0.1, 0.2);
  hardFill(p, S + 42, bodyC, map(smooth(jawPts, 1)));
  // body (head and trunk, mouth corner cut in)
  const body: [number, number][] = [[0.43, -0.2], [0.36, -0.27], [0.22, -0.31], [0.05, -0.33], [-0.12, -0.3], [-0.25, -0.2], [-0.33, -0.1], [-0.38, -0.05], [-0.38, 0.05],
    [-0.31, 0.12], [-0.2, 0.22], [-0.04, 0.29], [0.1, 0.28], [0.2, 0.22], [0.25, 0.1], [0.26, 0.05], [0.31, 0.0], [0.37, -0.07], [0.41, -0.14]];
  hardFill(p, S + 50, bodyC, map(smooth(body)));
  // lamp-lit side: a warm wash on the back and flank, plus a lighter belly
  washAt(p, S + 51, litC, 150 * lit, map(smooth([[0.36, -0.25], [0.15, -0.31], [-0.1, -0.29], [-0.27, -0.16], [-0.12, -0.12], [0.1, -0.15], [0.3, -0.18]])), 0.15, 0.3);
  washAt(p, S + 52, '#4a3a34', 160, map(smooth([[0.2, 0.2], [0.05, 0.27], [-0.18, 0.2], [-0.05, 0.13], [0.14, 0.14]])), 0.15, 0.3);
  // spinule speckles (the skin of the plate), seeded so they stay put
  for (let i = 0; i < 26; i++) {
    const x = -0.3 + h01(S + 100 + i) * 0.62, y = -0.26 + h01(S + 200 + i) * 0.48;
    if ((x / 0.36) ** 2 + (y / 0.3) ** 2 > 0.9) continue;
    const v = L(x, y), r = Math.max(0.8, u * 0.006);
    hardFill(p, S + 300 + i, mixColor('#7d6a5e', rimC, 0.25 * lit), circlePts(v[0], v[1], r, r, 6));
  }
  // two warts in front of the dorsal fin (Cryptopsaras "triplewart"; Ceratias two)
  for (const [k, [x, y]] of [[-0.12, -0.31], [-0.19, -0.27]].entries()) { const v = L(x, y), r = u * 0.022; hardFill(p, S + 60 + k, '#5c4a40', circlePts(v[0], v[1], r, r * 0.8, 10)); }
  // pectoral fan
  const pec = rot([[0.04, 0.04], [-0.08, -0.03], [-0.12, 0.05], [-0.07, 0.12]], [0.04, 0.04], fin);
  washAt(p, S + 64, '#6b5a50', 170, map(smooth(pec, 1)), 0.05, 0.06);
  inkLine(p, S + 65, map(pec), {weight: Math.max(0.6, u * 0.004), color: rimC, curve: 0.25, still: true});
  // fangs: long needles on the upper lip pointing down and on the lower jaw pointing up; lit by the lamp
  const tooth = mixColor('#c9bfae', '#fff6e6', lit);
  const fang = (s: number, a: [number, number], b: [number, number], ln: number, toward: number, k: number) => {
    const bx = a[0] + (b[0] - a[0]) * s, by = a[1] + (b[1] - a[1]) * s, ex = b[0] - a[0], ey = b[1] - a[1], el = Math.hypot(ex, ey) || 1;
    const nx = (-ey / el) * toward, ny = (ex / el) * toward, w = 0.008;
    hardFill(p, S + 400 + k, tooth, map([[bx - (ex / el) * w, by - (ey / el) * w], [bx + nx * ln, by + ny * ln], [bx + (ex / el) * w, by + (ey / el) * w]]));
  };
  const lipA = upperLip[0], lipB = upperLip[upperLip.length - 2];
  for (let i = 0; i < 6; i++) fang(0.08 + i * 0.16, lipA, lipB, (i % 2 ? 0.035 : 0.06) * (0.6 + 0.4 * jaw), -1, i);
  const jA = jawEdge[2], jB = jawEdge[0];
  for (let i = 0; i < 6; i++) fang(0.08 + i * 0.16, jA, jB, (i % 2 ? 0.04 : 0.065) * (0.6 + 0.4 * jaw), 1, 10 + i);
  inkLine(p, S + 70, map(upperLip), {closed: false, weight: Math.max(0.8, u * 0.006), color: rimC, curve: 0.2, still: true});
  inkLine(p, S + 71, map(smooth(jawPts, 1)), {weight: Math.max(0.8, u * 0.006), color: rimC, curve: 0.2, still: true});
  // body outline (not across the mouth)
  inkLine(p, S + 72, map(body.slice(0, 16)), {closed: false, weight: Math.max(0.9, u * 0.007), color: rimC, curve: 0.25, still: true});
  // small eye above the mouth corner
  const eye = L(0.24, -0.15), er = u * 0.022;
  hardFill(p, S + 80, '#0b0807', circlePts(eye[0], eye[1], er, er, 10));
  hardFill(p, S + 81, '#d8e6f2', circlePts(eye[0] - er * 0.35 * dir, eye[1] - er * 0.35, er * 0.35, er * 0.35, 8));
  // the rod (illicium) from the head top, curving forward over the mouth, and the bulb lure with its glow
  const sw = (o.swing ?? 0) * 0.3 + 0.08 * Math.sin(2 * Math.PI * t * 0.5);
  const rod = rot([[0.16, -0.31], [0.22, -0.48], [0.36, -0.6], [0.52, -0.6], [0.62, -0.53]], [0.16, -0.31], sw);
  inkLine(p, S + 90, map(rod), {closed: false, weight: Math.max(1.2, u * 0.016), color: mixColor('#8a7466', rimC, 0.5), curve: 0.5, still: true});
  const lureL: [number, number] = [rod[4][0] + 0.01, rod[4][1] + 0.04], lure = L(lureL[0], lureL[1]), lr = u * 0.04;
  paintGlow(p, lure, lr * 1.1 * (0.4 + 0.6 * glow), LURE_COL, S + 91, '#ffffff');
  hardFill(p, S + 95, mixColor('#7f95ad', LURE_COL, glow), circlePts(lure[0], lure[1], lr, lr * 1.15, 14));
  hardFill(p, S + 96, '#ffffff', circlePts(lure[0] - lr * 0.2, lure[1] - lr * 0.25, lr * 0.4, lr * 0.4, 10));
  for (let k = 0; k < 3; k++) inkLine(p, S + 97 + k, map([[lureL[0], lureL[1] + 0.03], [lureL[0] + (k - 1) * 0.025 + 0.01 * Math.sin(t * 3 + k), lureL[1] + 0.085]]), {closed: false, weight: Math.max(0.6, u * 0.004), color: '#b8d4f0', curve: 0.3, still: true});
  // dwarf males hanging by the snout from her belly
  const pops = typeof o.males === 'number' ? Array.from({length: Math.min(8, o.males)}, () => 1) : (o.males ?? []).slice(0, 8);
  const males: Pt[] = [], reach: Pt[] = [];
  pops.forEach((k, i) => {
    if (k <= 0.01) return;
    const [ax, ay] = MALE_ANCHORS[i], m = (o.maleK ?? MALE_K) * k, sway = 0.14 * Math.sin(2 * Math.PI * t * 0.7 + i * 1.7), a = Math.PI / 2 - 2.2 * (ax - MALE_ANCHORS[0][0]) + 0.2 * (h01(S + 500 + i) - 0.5) + sway * 0.25; // tails fan out so eight 2x males stay countable
    const ca = Math.cos(a), sa = Math.sin(a), M = (x: number, y: number): [number, number] => [ax + m * (x * ca - y * sa), ay + m * (x * sa + y * ca)];
    // a small fish (F20): spindle body from the fused snout (x 0), forked tail, back fin, dark outline and an eye so it never reads as a speck
    const mb = [M(0, 0), M(0.12, -0.12), M(0.4, -0.18), M(0.66, -0.12), M(0.82, -0.04), M(0.82, 0.04), M(0.66, 0.12), M(0.4, 0.16), M(0.12, 0.11)];
    const mt = [M(0.8, -0.035), M(1.1, -0.18), M(1.0, 0), M(1.1, 0.18), M(0.8, 0.035)];
    const md = [M(0.42, -0.17), M(0.62, -0.27), M(0.68, -0.11)];
    const body = mixColor('#a8998c', '#e8d6c0', 0.4 * lit), line = '#241914', wt = Math.max(1, u * 0.006);
    reach.push(L(...M(1.1, -0.2)), L(...M(1.1, 0.2)), L(...M(0.4, -0.2)), L(...M(0.4, 0.2)));
    for (const [j, f] of [mt, md].entries()) { hardFill(p, S + 600 + i * 6 + j, mixColor(body, '#6a574c', 0.45), map(f)); inkLine(p, S + 604 + i * 6 + j, map(f), {weight: wt * 0.8, color: line, curve: 0.1, still: true}); }
    hardFill(p, S + 602 + i * 6, body, map(mb));
    inkLine(p, S + 603 + i * 6, map(mb), {weight: wt, color: line, curve: 0.3, still: true});
    // VD56-20 (B2-04): his jaws are grown into her skin: a collar of her skin rises over his snout, no thread and no gap
    const collar = map([[ax - m * 0.34, ay - 0.016], [ax - m * 0.1, ay + m * 0.06], M(0.17, -0.1), M(0.22, 0), M(0.17, 0.1), [ax + m * 0.1, ay + m * 0.06], [ax + m * 0.34, ay - 0.016]]);
    hardFill(p, S + 750 + i * 2, mixColor(bodyC, '#7a5a48', 0.35 + 0.25 * lit), collar);
    inkLine(p, S + 751 + i * 2, collar.slice(0, 7), {closed: false, weight: wt, color: rimC, curve: 0.4, still: true});
    const e = L(...M(0.2, -0.04)), er = Math.max(1.5, u * m * 0.055);
    hardFill(p, S + 700 + i * 2, '#f4efe4', circlePts(e[0], e[1], er * 1.5, er * 1.5, 10));
    hardFill(p, S + 701 + i * 2, '#140d0a', circlePts(e[0], e[1], er, er, 8));
    males.push(L(...M(0.5, 0)));
  });
  const ext = [...map(tail), ...map(dors), ...map(anal), ...map(body), ...map(jawPts), ...map(rod), [lure[0] - lr, lure[1] - lr] as Pt, [lure[0] + lr, lure[1] + lr] as Pt, ...reach];
  const box = [Math.min(...ext.map((v) => v[0])), Math.min(...ext.map((v) => v[1])), Math.max(...ext.map((v) => v[0])), Math.max(...ext.map((v) => v[1]))];
  return {lure, lurePx: Math.round(lr), mouth: L(0.42, -0.08), nose: L(0.53, -0.08), eye, males, px: Math.round(u), box};
};
