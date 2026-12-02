import {hardFill, inkLine, washAt} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camSpace, camUnit, type YCam} from '../kit/ycam';
import {circle3, circlePts, filler, lens56, paintHalo} from './cast56';
import {ZONES, type ZoneId} from './column';

// B56-02 the bubble (look-defining; Film W3.1, 30 Nov 2026; EDU-EP56-BRIEF-R1 "SET02 COLUMN"). A clear glass sphere, outer radius 1.20 m,
// a brass equator band at y 0, a brass hatch ring on top with the warm disc lamp under it and a pull chain, a flat glass floor disc at
// y -0.85 (radius 0.84); the band at y -0.35 (VD56-15). Painted as a depth sandwich around Jo: `paintBubbleBack` (glass tint, far band half, floor disc, hatch, lamp,
// chain) before the figure, `paintBubbleFront` (near band half, rim, edge thickness, sheen) after it. DF-20261030-painted-glass-sheen-veil
// (VD56-02): the sheen is a thin crescent on the rim, kept off the face (`sheenFrom`/`sheenTo` angles per shot). Coordinates in Oᵇ
// (bubble centre) plus an optional offset `o` for the sets where the bubble sits elsewhere (SET03, SET04).
// Boss A0 (W5.2, 30 Nov 2026; EDU-EP56-BOARD-R2): hardened in place, owner A0 only. Added the `J_BACK`/`J_CUP` marks, the SET02 camera
// setups `SET02` (brief "SET02 COLUMN"), `bubbleOf` (zone -> glass look), `logDisc`, `paintCaustics` (moved from look.tsx) and the lamp
// reach per zone `LAMP_REACH`. A later batch that needs a change here returns it to the coordinator.

export const BUBBLE_R = 1.2;
export const FLOOR_Y = -0.85, FLOOR_R = 0.84;
export const LAMP: V3 = [0, 1.1, 0];
export const CHAIN_END: V3 = [0.12, 0.7, 0.05];
/** VD56-15 (SP56-1 finding, Film 30 Nov 2026): the brass band sits 0.35 m below the equator, not at y 0. At y 0 it is edge-on at the SET02-A
 *  lens (eye 0.00) and crossed seated Jo's eyes (SP-A-Z4 v1-v4) and kneeling Jo's chin (LF56-06 v2-v4). The cup eyelet moves with it. */
export const BAND_Y = -0.35;
/** VD56-16 (fix R2, B2-01): the cup is always outside the glass. Eyelet on the band's right side, a taut 0.75 m string trailing up and out. */
export const EYELET: V3 = [1.14, BAND_Y, 0.1];
export const CUP_AT: V3 = [1.62, 0.25, 0.1];
/** VD56-16 read size (labelled design cheat): `paintCup` draws the 0.09 m cup at 1.5x in every setup but K (`paintCupD`, 1x). */
export const CUP_READ = 1.5;
/** Jo's marks (feet on the floor disc). */
export const J_STAND: V3 = [-0.45, FLOOR_Y, 0.1], J_GLASS: V3 = [-0.2, FLOOR_Y, 0.7], J_SIT: V3 = [-0.4, FLOOR_Y, 0.05];
/** `J-BACK` faces -z (back to SET02-E); `J-CUP` faces the cup (view `right` of A, cut-on-turn). */
export const J_BACK: V3 = [-0.1, FLOOR_Y, -0.7], J_CUP: V3 = [0.45, FLOOR_Y, 0.45];
/** Lamp pool reach in metres per zone (brief "Lamp pool": 25 % at 3.0 m; Z6 tightened to 2.5 m). The lamp is off before C04-S01-SH04. */
export const LAMP_REACH: Partial<Record<ZoneId, number>> = {Z4: 3, Z5: 3, Z6: 2.5};

/**
 * SET02 COLUMN camera setups at their shot-start positions (EDU-EP56-BRIEF-R2 "SET02 COLUMN"; EDU-EP56-BOARD-R2 "Projection"). Shot files
 * move from these with `camLine`/`mixYCam` (truck, dolly, push; yaw within +-25 deg). `D` (A0 build note, `estimated`): the brief's yaw 35
 * turns away from the cup under the kit convention (yaw +90 looks along +x), so -35; its eye 0.42 predates VD56-15 (the cup moved down
 * 0.35 m with the band), so 0.07: cup centre about (885, 612), 161 px tall, Jo's standing face about (550, 219). `G`: LF56-03 side-on at the glass (glass x 0.85,
 * creature x 1.52). `HD`: no bubble, Z1, 1.5 m under the surface, looking down. `HL`/`HH`: hero low and high.
 * Fix R2 (B2-01, EDU-EP56-BRIEF-R4): `K` cup close outside (VD56-16); `HL` from below with Jo whole (VD56-18); `E` behind Jo outside the
 * front glass (VD56-19).
 */
export const SET02 = {
  A: lens56(0.3, 0, 3.4, 0),
  B: lens56(2.2, 0, 9.0, 0),
  C: lens56(-0.15, 0.7, 2.55, 0),
  D: lens56(1.4, 0.07, 1.52, -35),
  E: {...lens56(0.55, 0.55, 1.85, 0, 1100), fitSil: true},
  G: lens56(0.72, 0.5, 2.5, 0),
  HD: lens56(0, 0, 0, 0, 1300, -60),
  HL: lens56(0.4, -2.2, 4.0, 0, 1300, 30),
  K: {...lens56(1.9, 0.3, 0.7, -50, 1000), fitSil: true},
  HH: lens56(0, 14, 3, 0, 1500, -75),
} as const;
export type Set02Setup = keyof typeof SET02;
/** SET02-K pushed along its lens-to-cup line to `s` of its start distance (0.66 m), so the cup stays on its picture point. */
export const camK = (s: number): YCam => ({...SET02.K, x: CUP_AT[0] + (SET02.K.x - CUP_AT[0]) * s, y: CUP_AT[1] + (SET02.K.y - CUP_AT[1]) * s, z: CUP_AT[2] + (SET02.K.z - CUP_AT[2]) * s});
/** SET02-G contact line and creature plane (LF56-03). */
export const GLASS_X = 0.85, CRIT_X = 1.52;

export type BubbleLook = {
  /** water tint seen through the glass, and its opacity (0..255) */
  glass: string; glassOp: number;
  brass: string; rim: string;
  lampOn?: boolean;
  /** Leave out the near half of the brass band (a frame where it would cross the pose's legs). */
  noFrontBand?: boolean;
  /** floor disc fill opacity 0..255 (default 120; VD56-18 from below: <= 64 so Jo's soles and shadow read through) */
  floorOp?: number;
  /** sheen crescent, picture angles in degrees (0 = screen right, 90 = down); absent = 200..245 (upper left) */
  sheenFrom?: number; sheenTo?: number; sheenOp?: number;
  /** offset of the bubble centre in the set's world (m) */
  o?: V3;
};
const add = (a: V3, b: V3 = [0, 0, 0]): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
/** The bubble's look in a zone (B56-05 keys in column.ts `ZONES`), with per-shot overrides. */
export const bubbleOf = (z: ZoneId, extra: Partial<BubbleLook> = {}): BubbleLook => ({glass: ZONES[z].glass, glassOp: ZONES[z].glassOp, brass: ZONES[z].brass, rim: ZONES[z].rim, ...extra});
/** Logs the bubble's picture disc (`paintBubbleBack` returns it) as `{bubble: {x, y, r, d}}`. */
export const logDisc = (log: (o: object) => void, d: {x: number; y: number; r: number}) =>
  log({bubble: {x: Math.round(d.x), y: Math.round(d.y), r: Math.round(d.r), d: Math.round(d.r * 2)}});

/** Picture circle of the sphere's silhouette (centre projected, radius f R / sqrt(d^2 - R^2)). */
export const bubbleDisc = (c: YCam, o: V3 = [0, 0, 0]) => {
  const q = camSpace(c, o), cen = camPoint(c, o, 0.01) ?? [960, 540];
  // B2-01: a close, strongly off-axis lens (`fitSil`, SET02-K) puts the sphere's real outline well inside that circle (about 150 px at the
  // cup's row), so the drawn circle is fitted to the real outline's picture left and right (the tangent circle, projected).
  if ((c as YCam & {fitSil?: boolean}).fitSil) {
    const v: V3 = [o[0] - c.x, o[1] - c.y, o[2] - c.z], D = Math.hypot(...v), n = v.map((a) => a / D), l = Math.hypot(n[0], n[2]);
    const e1 = [-n[2] / l, 0, n[0] / l], e2 = [n[1] * e1[2], n[2] * e1[0] - n[0] * e1[2], -n[1] * e1[0]];
    const h = (BUBBLE_R * BUBBLE_R) / D, rr = BUBBLE_R * Math.sqrt(1 - (BUBBLE_R / D) ** 2);
    const xs = Array.from({length: 96}, (_, i) => {
      const t = (i / 96) * Math.PI * 2;
      return camPoint(c, [0, 1, 2].map((k) => o[k] - n[k] * h + rr * (e1[k] * Math.cos(t) + e2[k] * Math.sin(t))) as unknown as V3, 0.01)?.[0];
    }).filter((x): x is number => x !== undefined);
    const x0 = Math.min(...xs), x1 = Math.max(...xs);
    return {x: (x0 + x1) / 2, y: cen[1], r: (x1 - x0) / 2};
  }
  return {x: cen[0], y: cen[1], r: (c.f * BUBBLE_R) / Math.sqrt(Math.max(0.05, q.d * q.d - BUBBLE_R * BUBBLE_R))};
};
const arc = (x: number, y: number, r: number, a0: number, a1: number, n = 14): Pt[] =>
  Array.from({length: n + 1}, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; return [x + r * Math.cos(a), y + r * Math.sin(a)] as Pt; });

/** The band half nearer (front) or farther (back) than the bubble centre, as a picture polyline. */
const bandHalf = (c: YCam, o: V3, front: boolean): Pt[] => {
  const ring = circle3(add([0, BAND_Y, 0], o), Math.sqrt(BUBBLE_R * BUBBLE_R - BAND_Y * BAND_Y) + 0.005, 'y', 48).filter((v) => (camSpace(c, v).d < camSpace(c, o).d) === front);
  // order along the ring so the polyline does not jump across the gap
  const ang = (v: V3) => Math.atan2(v[2] - o[2], v[0] - o[0]);
  const sorted = ring.sort((a, b) => ang(a) - ang(b));
  const gap = sorted.findIndex((v, i) => i > 0 && ang(v) - ang(sorted[i - 1]) > 0.3);
  const run = gap > 0 ? [...sorted.slice(gap), ...sorted.slice(0, gap)] : sorted;
  return run.map((v) => camPoint(c, v, 0.01)).filter((q): q is Pt => !!q);
};

export const paintBubbleBack = (p: Painter, c: YCam, b: BubbleLook, S = 56100) => {
  const o = b.o ?? [0, 0, 0], d = bubbleDisc(c, o), F = filler(p, c, S);
  washAt(p, S, b.glass, b.glassOp, circlePts(d.x, d.y, d.r, d.r, 48), 0.05, 0.1);
  // the lower inside of the far glass catches a little more colour (thickness seen through)
  washAt(p, S + 1, mixColor(b.glass, b.rim, 0.4), b.glassOp * 0.7, [...arc(d.x, d.y, d.r * 0.985, 20, 160), ...arc(d.x, d.y - d.r * 0.08, d.r * 0.9, 160, 20)], 0.05, 0.1);
  const back = bandHalf(c, o, false);
  if (back.length > 1) inkLine(p, S + 2, back, {closed: false, weight: Math.max(2, camUnit(c, o) * 0.045), color: mixColor(b.brass, b.glass, 0.45), curve: 0.1, still: true});
  // floor disc: pale glass with a thin brass rim
  const floor = circle3(add([0, FLOOR_Y, 0], o), FLOOR_R, 'y', 40);
  F.w(3, mixColor(b.glass, '#ffffff', 0.35), b.floorOp ?? 120, floor);
  F.ink(4, floor, {color: b.brass, weight: Math.max(1.5, camUnit(c, o) * 0.012)});
  // hatch ring and lamp under it
  const hatch = circle3(add([0, 1.17, 0], o), 0.28, 'y', 28);
  F.w(5, mixColor(b.brass, '#3a2a10', 0.25), 230, hatch);
  F.ink(6, hatch, {color: '#5a3d12', weight: 2});
  const lamp = circle3(add(LAMP, o), 0.11, 'y', 24);
  F.f(7, b.lampOn ? '#fff0d6' : '#8f8a80', lamp);
  if (b.lampOn) { const lp = camPoint(c, add(LAMP, o), 0.01); if (lp) paintHalo(p, S + 20, lp, camUnit(c, o) * 0.35, '#fff0d6', 170, 4, 0.7); }
  const ch0 = camPoint(c, add(LAMP, o), 0.01), ch1 = camPoint(c, add(CHAIN_END, o), 0.01);
  if (ch0 && ch1) {
    inkLine(p, S + 8, [ch0, ch1], {closed: false, weight: 2, color: b.lampOn ? '#e7c27a' : '#8a6a2e', curve: 0, still: true});
    hardFill(p, S + 9, b.brass, circlePts(ch1[0], ch1[1], Math.max(3, camUnit(c, o) * 0.02), undefined, 10));
  }
  return d;
};

export const paintBubbleFront = (p: Painter, c: YCam, b: BubbleLook, S = 56200) => {
  const o = b.o ?? [0, 0, 0], d = bubbleDisc(c, o), u = camUnit(c, o);
  const front = b.noFrontBand ? [] : bandHalf(c, o, true);
  if (front.length > 1) {
    inkLine(p, S, front, {closed: false, weight: Math.max(3, u * 0.06), color: b.brass, curve: 0.1, still: true});
    inkLine(p, S + 1, front.map(([x, y]) => [x, y - Math.max(1, u * 0.018)] as Pt), {closed: false, weight: Math.max(1, u * 0.012), color: mixColor(b.brass, '#fff4cf', 0.6), curve: 0.1, still: true});
  }
  // edge thickness: a crescent of denser glass along the bottom and a thin one at the top
  washAt(p, S + 2, b.rim, 110, [...arc(d.x, d.y, d.r, 15, 165), ...arc(d.x, d.y - d.r * 0.05, d.r * 0.95, 165, 15)], 0.05, 0.1);
  washAt(p, S + 3, b.rim, 70, [...arc(d.x, d.y, d.r, 195, 345), ...arc(d.x, d.y + d.r * 0.03, d.r * 0.97, 345, 195)], 0.05, 0.1);
  inkLine(p, S + 4, circlePts(d.x, d.y, d.r, d.r, 64), {weight: Math.max(1.6, u * 0.012), color: mixColor(b.rim, '#ffffff', 0.3), curve: 0, still: true});
  // sheen (VD56-02: off the face)
  const a0 = b.sheenFrom ?? 200, a1 = b.sheenTo ?? 245, op = b.sheenOp ?? 150;
  washAt(p, S + 5, '#ffffff', op, [...arc(d.x, d.y, d.r * 0.93, a0, a1), ...arc(d.x, d.y, d.r * 0.86, a1 - 4, a0 + 4)], 0.05, 0.1);
  washAt(p, S + 6, '#ffffff', op * 0.7, [...arc(d.x, d.y, d.r * 0.93, a1 + 8, a1 + 14, 4), ...arc(d.x, d.y, d.r * 0.885, a1 + 13, a1 + 9, 4)], 0.05, 0.1);
  washAt(p, S + 7, '#ffffff', op * 0.5, [...arc(d.x, d.y, d.r * 0.95, 30, 52), ...arc(d.x, d.y, d.r * 0.91, 50, 32)], 0.05, 0.1);
  return d;
};

/** Gap in px from the bubble's picture silhouette to a picture box `[x0, y0, x1, y1]` (VD56-16/17 accept measure; negative = overlaps). */
export const silhouetteGap = (c: YCam, [x0, y0, x1, y1]: readonly number[], o: V3 = [0, 0, 0]) => {
  const d = bubbleDisc(c, o);
  return Math.hypot(Math.min(x1, Math.max(x0, d.x)) - d.x, Math.min(y1, Math.max(y0, d.y)) - d.y) - d.r;
};
/** The picture box lies wholly outside the silhouette by at least `min` px. */
export const outsideBubble = (c: YCam, box: readonly number[], o: V3 = [0, 0, 0], min = 20) => silhouetteGap(c, box, o) >= min;
/** Set by a measuring bench only: receives every `paintCup` box and its silhouette gap. Never read by a shot. */
export const cupProbe: {on?: (box: number[], gap: number) => void} = {};

/** The foam cup on its string, outside the glass (VD56-16). Paint it AFTER `paintBubbleFront`: the glass tint never washes it.
 *  `scale` 1 = the full cup, 0.5 = the shot glass; both drawn `CUP_READ` times larger. `t` (s) swings it +-4 deg about the eyelet. */
export const paintCup = (p: Painter, c: YCam, o: V3 = [0, 0, 0], scale = 1, S = 56300, tint = 0, t = 0) => {
  const a = ((4 * Math.PI) / 180) * Math.sin(t * 1.6 + 0.7) * (t ? 1 : 0), dx = CUP_AT[0] - EYELET[0], dy = CUP_AT[1] - EYELET[1];
  const at = add([EYELET[0] + dx * Math.cos(a) - dy * Math.sin(a), EYELET[1] + dx * Math.sin(a) + dy * Math.cos(a), CUP_AT[2]], o), k = scale * CUP_READ;
  const ey = camPoint(c, add(EYELET, o), 0.01), top = camPoint(c, add(at, [0, 0.045 * k, 0]), 0.01), bot = camPoint(c, add(at, [0, -0.045 * k, 0]), 0.01);
  if (!ey || !top || !bot) return null;
  const u = camUnit(c, at), wT = 0.04 * k * u, wB = 0.028 * k * u;
  inkLine(p, S, [ey, [bot[0], bot[1]]], {closed: false, weight: Math.max(1.6, u * 0.004), color: mixColor('#e8e2d0', '#0b1024', tint * 0.5), curve: 0, still: true});
  const body: Pt[] = [[top[0] - wT, top[1]], [top[0] + wT, top[1]], [bot[0] + wB, bot[1]], [bot[0] - wB, bot[1]]];
  hardFill(p, S + 1, mixColor('#f4f1ea', '#1b2a40', tint), body);
  washAt(p, S + 2, mixColor('#cfc9bb', '#0b1024', tint), 150, [[top[0] + wT * 0.2, top[1]], [top[0] + wT, top[1]], [bot[0] + wB, bot[1]], [bot[0] + wB * 0.2, bot[1]]], 0.05, 0.1);
  hardFill(p, S + 3, mixColor('#2f6fd0', '#0b1024', tint), [[top[0] - wT * 0.5, top[1] + (bot[1] - top[1]) * 0.4], [top[0] + wT * 0.4, top[1] + (bot[1] - top[1]) * 0.38], [top[0] + wT * 0.4, top[1] + (bot[1] - top[1]) * 0.5], [top[0] - wT * 0.5, top[1] + (bot[1] - top[1]) * 0.52]]);
  inkLine(p, S + 4, body, {weight: 1.2, color: '#5f5a4e', curve: 0, still: true});
  const xs = body.map((q) => q[0]), ys = body.map((q) => q[1]), box = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  const gap = silhouetteGap(c, box, o);
  cupProbe.on?.(box, gap);
  return {top, bot, box: box.map(Math.round), gap: Math.round(gap)};
};

/** The lamp pool (Z4-Z6): warm light around the lamp, falling to 25 % at `reach` m; drawn after the water, before the bubble. */
export const paintLampPool = (p: Painter, c: YCam, o: V3 = [0, 0, 0], reach = 3, col = '#fff0d6', peak = 95, S = 56400) => {
  const lp = camPoint(c, add(LAMP, o), 0.01);
  if (!lp) return null;
  const u = camUnit(c, add(LAMP, o));
  // v2: warm amber outer rings into the warm-white core (v1 cream at low opacity read grey over the dark water)
  const rings = ['#24180e', '#3d2612', '#6a4220', '#9c6a34', '#d09a58', col];
  for (let i = 0; i < 6; i++) {
    const r = u * reach * (1.0 - i * 0.15);
    washAt(p, S + i, rings[i], (peak / 100) * [45, 55, 60, 65, 75, 90][i], circlePts(lp[0], lp[1] + r * 0.12, r, r * 0.9, 40), 0.08, 0.1);
  }
  return lp;
};

/** Caustic light lines on the floor disc (Z1; moved from look.tsx LF56-02 by A0). */
export const paintCaustics = (p: Painter, c: YCam, S: number, o: V3 = [0, 0, 0]) => {
  const F = filler(p, c, S);
  for (let i = 0; i < 7; i++) F.ink(i, Array.from({length: 6}, (_, k): V3 => add([-0.7 + k * 0.28, -0.845, -0.6 + i * 0.2 + Math.sin(k * 1.7 + i) * 0.06], o)), {color: '#f4ffff', weight: 1.6, closed: false});
};
