import type {CastDef} from '../kit/cast';
import {ell, hardFill, inkLine} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import {PEOPLE} from '../kit/people';
import type {V3} from '../kit/space';
import {dress} from '../kit/wardrobe';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {flatCircle, hull, paintBox, paintSorted, qx, qy, qz, wFill, wInk, type Item} from '../kit/world';
import {washAt, wWash} from './wash';

// EDU-EP41-SHORT sets and cast (Boss W3.1, 27 Nov 2026; EDU-EP41-BRIEF-R1 set plans, metres, kit ycam: +y up, yaw 0 looks toward -z).
// SET-STOP: origin on the pavement at the kerb edge, centred on the shelter front; +x right as seen from the road, +z toward the road.
// SET-BUS: the minibus's own frame, origin on the floor at the front of the aisle; +x toward the door (kerb) side, +z toward the windscreen.
// `busToStop` places the bus frame in SET-STOP (stopped beyond the shelter, door at stop x +8.1 ... +8.9), so the street seen from inside the
// bus is painted from SET-STOP's own coordinates with the same sun. React-free (the measure script runs headless).

export const C = {
  sky: '#bfe3ea', haze: '#f4ecd2', pave: '#e8d8b0', paveShade: '#6f7aa6', asphalt: '#8a8178', kerbW: '#ece6d8', kerbG: '#a8a39a',
  tin: '#a9b0b4', tinShade: '#7c8590', panel: '#b9d3b4', post: '#8d9a9e', bench: '#a8774c', slush: '#e8243a', mint: '#3fa39a', butter: '#f2c84b',
  shutter: '#a9b6c2', shophouse: '#e4d6bd', ink: '#2c2a30', busCream: '#efe6cf', busBlue: '#5f9fd0', busIn: '#7f8f86', vinyl: '#3e6fa8',
  dash: '#4a4f52', skinPao: '#d4a073',
};
const DEG = Math.PI / 180;
export const ycam = (x: number, y: number, z: number, yaw: number, f: number, hy: number, pitch = 0): YCam => ({x, y, z, yaw: yaw * DEG, pitch: pitch * DEG, f, hy, cx: 0});
export const W = (c: YCam, v: V3): Pt => camPoint(c, v) ?? [-9999, -9999];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sky = (p: Painter, seed: number, y0: number, y1: number, top: string, bot: string, n = 24) => {
  for (let i = 0; i < n; i++) { const a = y0 + ((y1 - y0) * i) / n - 2, b = y0 + ((y1 - y0) * (i + 1)) / n + 2; hardFill(p, seed + i, mixColor(top, bot, i / (n - 1)), [[-10, a], [1090, a], [1090, b], [-10, b]]); }
};

// ------------------------------------------------------------------------------------------------------------------- cast (brief cast table)
/** PAO `boy-school` + `student-th-trousers` + `new: teen-height`: the same head on a 1.55 m teen card (head 0.92, arms 0.86 of the adult rig,
 *  so the hanging wrist stays at the crotch: AN01, AN14). Episode variant; kit intake decides on a `boy-teen` entry. */
export const PAO: CastDef = dress({...PEOPLE['boy-school'], height: 1.55, headScale: 0.92, armScale: 0.86}, 'student-th-trousers');
const yaiBase = PEOPLE['woman-elder'];
/** F-42: the leg cloth, one step off the skirt's hex so `lapSkirt` can tell her leg fills from the kit's skirt polygon. */
export const YAI_LAP = '#5a2f49';
/** The `shorts.sock` part only exists to switch the kit to a skin shin; this off-skin key lets `bareAnkle` drop its fill and outline. */
export const YAI_SOCK = mixColor(yaiBase.head.skin, '#ffffff', 0.02);
/** YAI `woman-elder` + `new: yai-blouse` (short-sleeve pale pink blouse, plum wrap skirt, brown sandals). W5.4 F-42: seated, the kit paints
 *  her legs over the skirt, so the thighs were bare; `pants` is the skirt's maroon and `shorts` leaves the shins and ankles skin, which puts
 *  the cloth on both thighs from the hip to just below the knee in every view. */
export const YAI: CastDef = {...yaiBase, outfit: {...yaiBase.outfit, shirt: '#f3c4cb', sleeve: '#f3c4cb', longSleeves: false, jacket: undefined, skirt: '#5a2f48', pants: YAI_LAP, shorts: {sock: YAI_SOCK}, shoes: '#7a5236'}};
const drvBase = PEOPLE['man-elder'];
/** DRIVER `man-elder` + `new: driver-shirt` (light blue short-sleeve shirt, dark grey trousers; the neck towel is painted in looks.ts). */
export const DRIVER: CastDef = {...drvBase, outfit: {...drvBase.outfit, shirt: '#a9cbe6', sleeve: '#a9cbe6', longSleeves: false, jacket: undefined, pants: '#4a4c52'}};

// ------------------------------------------------------------------------------------------------------------------- SET-STOP
export const STOP = {shelter: {x0: -1.5, x1: 1.5, z0: -1.6, z1: -0.2, roof: 2.5}, bench: {x0: -1.2, x1: 1.2, z0: -1.3, z1: -0.9, seat: 0.45}, shop: -4.0, shade: -0.5};
export const PAO_AT: V3 = [0.55, 0, -0.25];
export const YAI_AT: V3 = [-0.55, 0, -0.85];
/** Sun from high +x: shadows fall toward -x and slightly +z. Shadow offset per metre of height. */
const SUN: [number, number] = [-0.42, 0.12];
const shadowOf = (v: V3): V3 => [v[0] + SUN[0] * v[1], 0.003, v[2] + SUN[1] * v[1]];

/** `shade` 0..1 (fix r1 F-11): the shelter's back panel and bench mixed into the cool blue-violet shade family; `pre` paints after the set
 *  and before the haze (`soft`) and the `extra` items. */
export type StopOpts = {extra?: Item[]; soft?: number; noYai?: boolean; yaiDraw?: Item['draw']; shade?: number; pre?: (q: Painter) => void;
  /** W5.2 (B01-SH03): the wall clock's second hand, in ticks (one per 30 frames); absent = no second hand. `road` paints after the road (ENV-HEAT, the bus). */
  clockSec?: number; road?: (q: Painter) => void};
/** SET-STOP from any camera: sky, road, kerb, pavement, shelter with its cool shade and bench, stop pole, the invented shop "เย็นใจ" with its
 *  wall clock and slush machine, the shophouse and bougainvillea, the far wall and rain tree across the road. `soft` 0..1 lays a hot haze over
 *  the set before `extra` items (a shallow-focus background behind a close figure). */
export const paintStop = (p: Painter, c: YCam, o: StopOpts = {}) => {
  const S = STOP, sh = S.shelter;
  sky(p, 4100, -20, c.hy + 30, C.sky, C.haze);
  // Hook close (F-11 (4)): the sky beyond the shelter's end white-hot toward the top right.
  if ((o.shade ?? 0) > 0) washAt(p, 4099, '#fffbea', 0.8, [[600, -20], [1100, -20], [1100, c.hy * 0.55], [600, c.hy * 0.25]], 0.3, 0.2);
  // Across the road (seen in reverse views): low wall and a rain tree.
  wFill(p, c, 4130, '#cfc3a6', qz(9.0, -30, 30, -0.15, 1.4));
  for (let i = 0; i < 3; i++) { const t: V3 = [-6 + i * 9, 0, 10]; const q = flatCircle(c, add(t, [0, 4.2, 0]), 3.2, 16); if (q.length > 2) washAt(p, 4131 + i, '#6f8f58', 0.9, hull(q), 0.2, 0.4); }
  // Road and centre line, far shimmer band.
  wFill(p, c, 4140, C.asphalt, qy(-0.15, -90, 90, 0, 9.0));
  wInk(p, c, 4141, [[-90, -0.149, 3.5], [90, -0.149, 3.5]], {color: '#e9e4d6', weight: 1.2});
  wWash(p, c, 4142, '#f4ecd2', 0.35, qy(-0.149, -90, -25, 0, 9));
  o.road?.(p);
  // Kerb face in alternate white and grey blocks, pavement slabs.
  for (let i = -30; i < 30; i++) wFill(p, c, 4150 + i + 30, i % 2 ? C.kerbW : C.kerbG, qz(0, i * 0.5, i * 0.5 + 0.5, -0.15, 0));
  wFill(p, c, 4215, C.pave, qy(0, -30, 30, -4.0, 0));
  for (let i = -20; i <= 20; i++) wInk(p, c, 4216 + i + 20, [[i * 0.8, 0.002, -4.0], [i * 0.8, 0.002, 0]], {color: '#cdbb94', weight: 0.5});
  for (let j = 1; j < 5; j++) wInk(p, c, 4260 + j, [[-30, 0.002, -j * 0.8], [30, 0.002, -j * 0.8]], {color: '#cdbb94', weight: 0.5});
  // Shophouse (+x) with a closed roller shutter, potted bougainvillea; the invented shop "เย็นใจ" (-x).
  wFill(p, c, 4270, C.shophouse, qz(S.shop, -2.0, 6.0, 0, 3.6));
  wFill(p, c, 4271, C.shutter, qz(S.shop + 0.01, -1.2, 2.6, 0, 2.6));
  for (let i = 0; i < 14; i++) wInk(p, c, 4272 + i, [[-1.2, 0.18 * i + 0.1, S.shop + 0.012], [2.6, 0.18 * i + 0.1, S.shop + 0.012]], {color: '#8b98a5', weight: 0.5});
  // M3 (STOP-R2-M3, W5.2): the bougainvillea pot as an irregular cluster of small magenta dabs among leaves on a terracotta pot, lower contrast
  // than Pao (was one flat pink octagon).
  const pot = W(c, [3.0, 0.6, -3.6]), pu = camUnit(c, [3.0, 0.6, -3.6]);
  if (pot[0] > -200 && pot[0] < 1280) {
    hardFill(p, 4290, '#b8775a', [[pot[0] - 0.18 * pu, pot[1] + 0.05 * pu], [pot[0] + 0.18 * pu, pot[1] + 0.05 * pu], [pot[0] + 0.14 * pu, pot[1] + 0.6 * pu], [pot[0] - 0.14 * pu, pot[1] + 0.6 * pu]]);
    for (let i = 0; i < 26; i++) {
      const a = i * 2.399, rr = 0.34 * Math.sqrt(((i * 37) % 100) / 100), x = pot[0] + Math.cos(a) * rr * pu, y = pot[1] - 0.2 * pu + Math.sin(a) * rr * 0.75 * pu, k = 0.035 + 0.02 * (i % 3);
      washAt(p, 4600 + i, i % 3 === 0 ? '#7d9a62' : i % 3 === 1 ? '#c25a8a' : '#b8608c', 0.55, ell(x, y, k * pu, k * 0.8 * pu, 7, a), 0.15, 0.2);
    }
  }
  // The shophouse row runs on past the stop (seen through the bus door, fix r1 F-27).
  wFill(p, c, 4297, mixColor(C.shophouse, '#ffffff', 0.15), qz(S.shop, 6.0, 18.0, 0, 3.6));
  wFill(p, c, 4298, C.shutter, qz(S.shop + 0.01, 7.2, 10.6, 0, 2.6));
  for (let i = 0; i < 12; i++) wInk(p, c, 4380 + i, [[7.2, 0.2 * i + 0.1, S.shop + 0.012], [10.6, 0.2 * i + 0.1, S.shop + 0.012]], {color: '#8b98a5', weight: 0.5});
  wFill(p, c, 4300, '#f2efe6', qz(S.shop, -8.0, -2.0, 0, 3.6));
  wFill(p, c, 4301, '#bcd8dc', qz(S.shop + 0.01, -4.6, -3.4, 0, 2.4));
  wFill(p, c, 4302, '#9fb9bf', qz(S.shop + 0.012, -5.6, -4.8, 0.2, 2.2));
  paintBox(p, c, 4303, {x0: -5.4, x1: -5.0, y0: 0.9, y1: 1.5, z0: -3.9, z1: -3.6}, '#d24a4a', {top: 0.1});
  wFill(p, c, 4305, C.mint, [[-8, 2.6, S.shop], [-2, 2.6, S.shop], [-2, 2.9, S.shop + 1.0], [-8, 2.9, S.shop + 1.0]]);
  wFill(p, c, 4306, C.mint, qz(S.shop + 0.02, -8.0, -2.0, 3.0, 3.5));
  const clock = W(c, [-4.0, 3.1, -3.95]), cr = Math.max(4, 0.225 * c.f / Math.max(0.3, Math.hypot(-4 - c.x, -3.95 - c.z)));
  hardFill(p, 4307, '#ffffff', ell(clock[0], clock[1], cr, cr, 18)); inkLine(p, 4308, ell(clock[0], clock[1], cr, cr, 18), {weight: 0.8, color: C.ink});
  inkLine(p, 4309, [[clock[0], clock[1]], [clock[0] - cr * 0.08, clock[1] - cr * 0.8]], {closed: false, weight: 1, color: C.ink});
  if (o.clockSec !== undefined) {
    // Hour hand at twelve (one minute before the hour) and the red second hand stepping once per tick.
    inkLine(p, 4310, [[clock[0], clock[1]], [clock[0] - cr * 0.02, clock[1] - cr * 0.5]], {closed: false, weight: 1.6, color: C.ink});
    const a = ((o.clockSec % 60) / 60) * Math.PI * 2;
    inkLine(p, 4311, [[clock[0], clock[1]], [clock[0] + Math.sin(a) * cr * 0.85, clock[1] - Math.cos(a) * cr * 0.85]], {closed: false, weight: 0.8, color: '#d8262f'});
  }
  // Shelter: back panel, posts, bench, tin roof with scalloped fringe; the roof's cool shade on the pavement.
  const sd = o.shade ?? 0;
  if (sd > 0) {
    // Hook close (fix r1 F-11): the sunlit pavement and the shophouse right of the shelter's end bleached, a faint heat shimmer on the wall,
    // all painted before the shelter so the panel, bench and posts stay in front of it.
    wFill(p, c, 4860, mixColor(C.pave, '#fffaf0', 0.45 * sd), qy(0.003, sh.x1 - 0.2, 8, -4.0, 0));
    wWash(p, c, 4862, '#fffaf0', 0.65 * sd, qz(S.shop + 0.02, sh.x1, 7, 0, 3.6));
    for (let k = 0; k < 4; k++) wWash(p, c, 4870 + k, '#ffffff', 0.25 * sd, qz(S.shop + 0.03, 2.2, 6.5, 0.6 + k * 0.45, 0.63 + k * 0.45));
  }
  wFill(p, c, 4320, mixColor(C.panel, C.paveShade, 0.55 * sd), qz(sh.z0, sh.x0, sh.x1, 0, 2.2));
  if (sd > 0) {
    // Sun-faded panel with stains (UT11), under the figure's values.
    const pb = mixColor(C.panel, C.paveShade, 0.55 * sd);
    wear(p, c, 4800, mixColor(pb, '#ffffff', 0.12), 0.35, qz(sh.z0 + 0.006, sh.x0, sh.x1, 0, 2.2), 18);
    wear(p, c, 4830, mixColor(pb, '#3a3550', 0.25), 0.25, qz(sh.z0 + 0.007, sh.x0, sh.x1, 0, 1.0), 10);
    // The roof's hard shadow edge across the pavement behind the figure (the sun from high +x throws it toward -x).
    wFill(p, c, 4861, mixColor(C.pave, C.paveShade, 0.5), qy(0.004, sh.x0 - 1.0, sh.x1 - 0.2, sh.z0, -0.35));
  }
  wWash(p, c, 4321, C.paveShade, 0.75, qy(0.004, sh.x0 - 0.9, sh.x1 - 0.6, sh.z0, S.shade));
  wWash(p, c, 4322, C.paveShade, 0.35, qz(sh.z0 + 0.005, sh.x0, sh.x1, 0, 2.2));
  // W5.4 F-43: the bench is one long box, so depth-sorting it by one point could put the plank in front of YAI's torso (B05-SH01). With her
  // on it the bench paints first inside her own item, so no bench pixel lies over her.
  const yai = o.noYai ? undefined : o.yaiDraw;
  const items: Item[] = [
    {at: yai ? YAI_AT : [0, 0.45, -1.1], draw: (q, cc) => {
      paintBox(q, cc, 4330, {x0: S.bench.x0, x1: S.bench.x1, y0: S.bench.seat - 0.05, y1: S.bench.seat, z0: S.bench.z0, z1: S.bench.z1}, mixColor(C.bench, C.paveShade, 0.35 + 0.3 * sd), {front: 0.15});
      for (const x of [S.bench.x0 + 0.1, S.bench.x1 - 0.15]) paintBox(q, cc, 4331 + x * 10, {x0: x, x1: x + 0.05, y0: 0, y1: S.bench.seat - 0.05, z0: S.bench.z0 + 0.05, z1: S.bench.z1 - 0.05}, '#5d4a3a');
      yai?.(q, cc);
    }},
    ...[-1.4, 1.4].map((x, i): Item => ({at: [x, 1.2, -0.3], draw: (q, cc) => paintBox(q, cc, 4340 + i, {x0: x - 0.04, x1: x + 0.04, y0: 0, y1: sh.roof, z0: -0.34, z1: -0.26}, C.post, {right: -0.1})})),
    {at: [1.9, 1.3, -0.2], draw: (q, cc) => {
      paintBox(q, cc, 4345, {x0: 1.88, x1: 1.92, y0: 0, y1: 2.6, z0: -0.22, z1: -0.18}, '#9aa3a8');
      const s = W(cc, [1.9, 2.45, -0.17]), r = 0.2 * cc.f / Math.max(0.3, Math.hypot(1.9 - cc.x, -0.2 - cc.z));
      hardFill(q, 4346, C.busBlue, ell(s[0], s[1], r, r, 18)); hardFill(q, 4347, '#ffffff', [[s[0] - r * 0.5, s[1] - r * 0.25], [s[0] + r * 0.5, s[1] - r * 0.25], [s[0] + r * 0.5, s[1] + r * 0.2], [s[0] - r * 0.5, s[1] + r * 0.2]]);
    }},
    {at: [0, sh.roof, -0.9], bias: -5, draw: (q, cc) => {
      wFill(q, cc, 4350, C.tinShade, qy(sh.roof, sh.x0 - 0.15, sh.x1 + 0.15, sh.z0 - 0.1, sh.z1 + 0.25));
      wFill(q, cc, 4351, C.tin, qz(sh.z1 + 0.25, sh.x0 - 0.15, sh.x1 + 0.15, sh.roof - 0.12, sh.roof + 0.05));
      for (let i = 0; i < 12; i++) { const x = sh.x0 - 0.15 + i * 0.275; wFill(q, cc, 4352 + i, mixColor(C.tin, C.tinShade, 0.3), [[x, sh.roof - 0.12, sh.z1 + 0.25], [x + 0.275, sh.roof - 0.12, sh.z1 + 0.25], [x + 0.1375, sh.roof - 0.2, sh.z1 + 0.25]]); }
    }},
  ];
  paintSorted(p, c, items);
  o.pre?.(p);
  if (o.soft) washAt(p, 4390, C.haze, o.soft, [[-10, -10], [1090, -10], [1090, 1930], [-10, 1930]], 0.1, 0.25);
  if (o.extra) paintSorted(p, c, o.extra);
};
/** Ground contact shadow for a standing figure in the sun (falls toward -x). */
export const sunShadow = (p: Painter, c: YCam, seed: number, at: V3, h: number, w = 0.35) => {
  const a = shadowOf([at[0], 0, at[2]]), b = shadowOf([at[0], h, at[2]]);
  wWash(p, c, seed, '#7a6a55', 0.45, [[a[0], 0.003, a[2] - w / 2], [a[0], 0.003, a[2] + w / 2], [b[0], 0.003, b[2] + w / 4], [b[0], 0.003, b[2] - w / 4]]);
};

// ------------------------------------------------------------------------------------------------------------------- SET-BUS
/** Bus frame -> SET-STOP: bus +z = stop +x (front of the bus), bus +x = stop -z (door / kerb side), floor 0.60 above the pavement plane. */
export const BUS_O: V3 = [7.7, 0.6, 1.45];
export const busToStop = ([x, y, z]: V3): V3 => [BUS_O[0] + z, BUS_O[1] + y, BUS_O[2] - x];
export const busCamToStop = (c: YCam): YCam => { const v = busToStop([c.x, c.y, c.z]); return {...c, x: v[0], y: v[1], z: v[2], yaw: c.yaw - 90 * DEG}; };
export const BUS = {wall: 1.15, wallR: -1.15, roof: 1.95, front: 1.25, door: {x: 1.05, z0: 0.4, z1: 1.2}, win: {y0: 0.95, y1: 1.65}, dash: 0.8, screen: {y0: 0.92, y1: 1.82}};
/** The cheat of DF-20261116-painted-seated-card-low-in-cabin for the old front (windscreen) lens. The AISLE lens of fix r1 (F-02) sees the
 *  driver from behind over his seat back, so no leg shows and the wheel and dash stand at the brief's real heights (drop 0). */
export const CAB_DROP = 0;
/** The crossed-cup sticker (Ø 0.16 m, brief R1.2 / M5) on the folded front door leaf's upper glass (bus frame; fix r1 F-27). */
export const STICKER: V3 = [1.0, 1.45, 1.09];
export const STICKER_R = 0.08;
export const WHEEL: {c: V3; r: number} = {c: [-0.45, 0.85 - CAB_DROP, 0.98], r: 0.24};
/** The driver's seat back (blue vinyl, a towel over it), between the AISLE lens and the driver: it covers him below the shoulders. */
export const DRIVER_SEAT = {x0: -0.7, x1: -0.2, z: 0.5, y0: 0.42, y1: 0.92};
/** The rear door post's handrail (F-20): the only pole at the door, at the opening's rear edge. */
export const RAIL = {x: 1.1, z: 0.42, y0: 0.2, y1: 1.6};

/** Dry-brush wear over a world quad: short strokes and soft blots in `color` (UT11; kept under the figures' values, UT12a). */
export function wear(p: Painter, c: YCam, seed: number, color: string, op: number, q: V3[], n: number) {
  const at = (u: number, v: number): V3 => { const a = q[0], b = q[1], d = q[3]; return [a[0] + (b[0] - a[0]) * u + (d[0] - a[0]) * v, a[1] + (b[1] - a[1]) * u + (d[1] - a[1]) * v, a[2] + (b[2] - a[2]) * u + (d[2] - a[2]) * v]; };
  for (let i = 0; i < n; i++) {
    const u = ((i * 61 + seed) % 97) / 97, v = ((i * 37 + seed * 7) % 89) / 89, du = 0.04 + ((i * 13) % 7) * 0.012;
    wWash(p, c, seed + i, color, op, [at(u, v), at(Math.min(1, u + du), v), at(Math.min(1, u + du), Math.min(1, v + du * 0.5)), at(u, Math.min(1, v + du * 0.5))]);
  }
};

/** A point on the wheel at angle `a` (radians from bus +x, counter-clockwise seen from behind the wheel) and radius `r`; the rim's top tilts 35 deg away from the driver. */
export const wheelPt = (a: number, r = WHEEL.r): V3 => { const tilt = 35 * DEG; return [WHEEL.c[0] + Math.cos(a) * r, WHEEL.c[1] + Math.sin(a) * r * Math.cos(tilt), WHEEL.c[2] + Math.sin(a) * r * Math.sin(tilt)]; };
export type BusOpts = {extra?: Item[]; street?: (q: Painter) => void; front?: Item[]};
/** SET-BUS from a camera in the bus frame (fix r1: the AISLE family looking forward, F-02): the street first (SET-STOP through the stop-frame
 *  twin of the camera, `street`), then the cabin: ceiling panels with rivet lines, the driver-side wall with its windows, the windscreen frame,
 *  the kerb-side wall with the open door (rear post handrail, two steps with worn treads and yellow nosing, the folded leaves at the front edge
 *  with the crossed-cup sticker), the ribbed floor mat with the door's sun patch, the dash (instrument hood, fan, mirror garland, the school
 *  sign's white back), the wheel on its column, `extra` items depth sorted with the seats, then the driver's seat back and `front` items. */
export const paintBus = (p: Painter, c: YCam, o: BusOpts = {}) => {
  const B = BUS, d = B.door, w = B.win, sc = B.screen;
  o.street?.(p);
  const wall = C.busIn, wallLit = mixColor(C.busIn, '#ffffff', 0.18), ceil = mixColor(C.busIn, '#ffffff', 0.3);
  // Ceiling: panels between ribs, rivet lines.
  wFill(p, c, 4500, ceil, qy(B.roof, B.wallR, B.wall, -4, B.front));
  for (let i = 0; i < 9; i++) { const z = -3.6 + i * 0.55; wFill(p, c, 4700 + i, mixColor(ceil, '#000000', 0.08), qy(B.roof - 0.001, B.wallR, B.wall, z, z + 0.04)); for (let k = 0; k < 8; k++) { const x = B.wallR + 0.15 + k * 0.3, r = W(c, [x, B.roof - 0.002, z + 0.02]); hardFill(p, 4710 + i * 8 + k, mixColor(ceil, '#000000', 0.2), ell(r[0], r[1], 1.6, 1.2, 6)); } }
  // Driver-side wall with a window strip (the street across shows through it as a pale haze).
  wFill(p, c, 4501, wall, qx(B.wallR, 0, B.roof, -4, B.front));
  wFill(p, c, 4502, '#e6eef0', qx(B.wallR + 0.01, w.y0, w.y1, -3.2, 0.25));
  for (const z of [-2.4, -1.5, -0.6]) wFill(p, c, 4505 + z, wall, qx(B.wallR + 0.012, w.y0, w.y1, z, z + 0.08));
  // Front wall around the windscreen: header, the two pillars.
  wFill(p, c, 4503, mixColor(wall, '#000000', 0.12), qz(B.front, B.wallR, B.wall, sc.y1, B.roof));
  wFill(p, c, 4504, mixColor(wall, '#000000', 0.12), qz(B.front, B.wallR, B.wallR + 0.12, 0, sc.y1));
  wFill(p, c, 4506, mixColor(wall, '#000000', 0.12), qz(B.front, B.wall - 0.1, B.wall, 0, sc.y1));
  // The school sign's plain white back in the windscreen's door-side corner.
  const sg = W(c, [0.98, 1.72, B.front - 0.01]), sr = Math.max(8, 0.11 * camUnit(c, [0.98, 1.72, B.front]));
  // M5 (BUS-R2-M7, W5.2): a grey mount bracket from the sign's foot down to the dash top and a thin dark rim, so it reads attached.
  const sf = W(c, [0.98, B.dash + 0.02, B.front - 0.02]);
  inkLine(p, 4509, [[sg[0], sg[1] + sr * 0.9], [sf[0], sf[1]]], {closed: false, weight: Math.max(2, sr * 0.14), color: '#6c716e'});
  hardFill(p, 4507, '#f4f2ec', ell(sg[0], sg[1], sr, sr, 20)); inkLine(p, 4508, ell(sg[0], sg[1], sr, sr, 20), {weight: Math.max(1.6, sr * 0.08), color: '#4e5450'});
  // Kerb-side wall (+x): solid below the windows and between them (window openings unpainted), the door opening z0..z1.
  wFill(p, c, 4510, wallLit, qx(B.wall, 0, w.y0, -4, d.z0));
  wFill(p, c, 4511, wallLit, qx(B.wall, w.y1, B.roof, -4, d.z0));
  for (const z of [-4, -3.0, -1.6, 0.1]) wFill(p, c, 4512 + z, wallLit, qx(B.wall, w.y0, w.y1, z, z + 0.3));
  wFill(p, c, 4520, wallLit, qx(B.wall, 1.9, B.roof, d.z0, d.z1));
  wFill(p, c, 4521, wallLit, qx(B.wall, 0, B.roof, d.z1, B.front));
  // Floor: a ribbed grey-green rubber mat with scuffs.
  wFill(p, c, 4530, '#5a6660', qy(0, B.wallR, B.wall, -4, B.front));
  for (let i = 0; i < 30; i++) wInk(p, c, 4720 + i, [[-0.55, 0.001, -2.0 + i * 0.1], [0.5, 0.001, -2.0 + i * 0.1]], {color: '#4c5752', weight: 0.8});
  wear(p, c, 4760, '#77827c', 0.35, qy(0.002, -0.6, 0.55, -1.5, 1.1), 14);
  // Door well: the floor steps down 0.30 and 0.60 (worn black rubber treads, yellow nosing on each edge), sunlit pavement below.
  wFill(p, c, 4531, '#33393a', qy(-0.3, 0.55, d.x + 0.1, d.z0, d.z1));
  wFill(p, c, 4532, '#4b5254', qx(0.55, -0.3, 0, d.z0, d.z1));
  wFill(p, c, 4533, '#2c3132', qy(-0.6, 0.85, d.x + 0.1, d.z0, d.z1));
  wFill(p, c, 4534, '#454c4e', qx(0.85, -0.6, -0.3, d.z0, d.z1));
  for (const [x, y] of [[0.55, 0], [0.85, -0.3]] as const) { wFill(p, c, 4535 + x * 10, '#e3b734', qy(y + 0.003, x - 0.05, x, d.z0, d.z1)); wear(p, c, 4537 + x * 10, '#8a7a4a', 0.5, qy(y + 0.004, x - 0.05, x, d.z0 + 0.15, d.z1 - 0.2), 4); }
  for (let i = 0; i < 6; i++) wInk(p, c, 4740 + i, [[0.6 + i * 0.07, -0.299, d.z0 + 0.05], [0.6 + i * 0.07, -0.299, d.z1 - 0.05]], {color: '#262b2c', weight: 0.8});
  // Warm sun patch from the door across the top step and the aisle floor.
  // M6 (BUS-R2-M6, W5.2): each patch as three nested washes shrinking toward its centre, so the edges feather instead of a hard sheet.
  const feather = (seed: number, op: number, q: V3[]) => { const m = q.reduce((a, v) => add(a, v), [0, 0, 0] as V3).map((v) => v / q.length) as V3;
    for (let k = 0; k < 3; k++) wWash(p, c, seed + k * 7, '#ffd98a', op / 2.2, q.map((v) => [v[0] + (m[0] - v[0]) * k * 0.18, v[1], v[2] + (m[2] - v[2]) * k * 0.18] as V3)); };
  feather(4546, 0.55, [[d.x, -0.297, d.z0 + 0.1], [d.x, -0.297, d.z1 - 0.1], [0.55, -0.297, d.z1 - 0.05], [0.55, -0.297, d.z0 + 0.15]]);
  feather(4547, 0.45, [[0.55, 0.003, d.z0 + 0.15], [0.55, 0.003, d.z1 - 0.05], [-0.15, 0.003, d.z1 - 0.3], [-0.15, 0.003, d.z0 + 0.25]]);
  // Folded door leaves at the front edge of the opening, glass toward the lens, the sticker on the upper glass.
  // M5: the front leaf 0.22 m wide (was 0.12), so the Ø 0.16 sticker sits inside its glass with a frame margin.
  wFill(p, c, 4540, '#8c9590', qx(d.x - 0.03, -0.55, 1.9, d.z1 - 0.22, d.z1));
  wFill(p, c, 4541, '#d6e7ec', qx(d.x - 0.035, 0.95, 1.78, d.z1 - 0.205, d.z1 - 0.015));
  wWash(p, c, 4542, '#ffffff', 0.35, qx(d.x - 0.036, 1.3, 1.75, d.z1 - 0.19, d.z1 - 0.16));
  const st = W(c, STICKER), srr = Math.max(6, STICKER_R * camUnit(c, STICKER));
  sticker(p, 4545, st, srr);
  // Dash along the windscreen base (warm dark grey, a dusty lighter top plane), the instrument hood, the fan, the column into the dash.
  const dash = '#7a706a', dy = B.dash - CAB_DROP;
  wFill(p, c, 4580, dash, qz(1.05, B.wallR, 0.55, 0, dy));
  wFill(p, c, 4581, mixColor(dash, '#d8cbb8', 0.35), qy(dy, B.wallR, 0.55, 1.05, B.front));
  wear(p, c, 4582, '#e2d6c2', 0.3, qy(dy + 0.001, B.wallR, 0.55, 1.06, B.front - 0.02), 10);
  paintBox(p, c, 4583, {x0: -0.66, x1: -0.24, y0: dy, y1: dy + 0.1, z0: 1.02, z1: 1.18}, mixColor(dash, '#000000', 0.25), {top: 0.15});
  const fan = W(c, [0.1, dy + 0.11, 1.15]), fr = Math.max(6, 0.075 * camUnit(c, [0.1, dy + 0.11, 1.15]));
  hardFill(p, 4584, '#efe6cf', [[fan[0] - fr * 0.25, fan[1]], [fan[0] + fr * 0.25, fan[1]], [fan[0] + fr * 0.4, fan[1] + fr * 1.4], [fan[0] - fr * 0.4, fan[1] + fr * 1.4]]);
  hardFill(p, 4585, '#efe6cf', ell(fan[0], fan[1], fr, fr, 16));
  inkLine(p, 4586, ell(fan[0], fan[1], fr, fr, 16), {weight: 2, color: '#3f7fb8'});
  for (let k = 0; k < 4; k++) inkLine(p, 4587 + k, [[fan[0] - fr * Math.cos(k * 0.785), fan[1] - fr * Math.sin(k * 0.785)], [fan[0] + fr * Math.cos(k * 0.785), fan[1] + fr * Math.sin(k * 0.785)]], {closed: false, weight: 1, color: '#3f7fb8'});
  // Rear-view mirror at the top centre with a cloth garland (marigold and jasmine) hanging from it.
  const mi = W(c, [0.0, 1.78, 1.18]), mu = camUnit(c, [0.0, 1.78, 1.18]);
  hardFill(p, 4600, '#2f3133', [[mi[0] - 0.13 * mu, mi[1] - 0.03 * mu], [mi[0] + 0.13 * mu, mi[1] - 0.03 * mu], [mi[0] + 0.12 * mu, mi[1] + 0.04 * mu], [mi[0] - 0.12 * mu, mi[1] + 0.04 * mu]]);
  for (let k = 0; k < 7; k++) { const t = k / 6, gx = mi[0] - 0.06 * mu + t * 0.12 * mu, gy = mi[1] + 0.06 * mu + Math.sin(t * Math.PI) * 0.11 * mu; hardFill(p, 4601 + k, k % 2 ? '#f6f0e0' : '#f0a020', ell(gx, gy, 0.016 * mu, 0.016 * mu, 8)); }
  inkLine(p, 4609, [[mi[0], mi[1] + 0.27 * mu], [mi[0], mi[1] + 0.2 * mu]], {closed: false, weight: 2, color: '#d23a3a'});
  // Wheel (beyond the driver from this lens): column into the dash, thick rim, three spokes.
  const wpt = wheelPt;
  // W5.2 batch B (B06-SH04 REVERSE): the wheel is beside and behind that lens; W() sends behind-camera points to -9999 and the column, spokes
  // and rim became black wedges across the frame. Paint the wheel only when every rim point is in front of the lens.
  const wheelSeen = Array.from({length: 12}, (_, i) => camPoint(c, wpt((i / 12) * Math.PI * 2, WHEEL.r))).every(Boolean) && !!camPoint(c, WHEEL.c);
  if (wheelSeen) {
  inkLine(p, 4589, [W(c, WHEEL.c), W(c, [WHEEL.c[0], dy - 0.05, 1.08])], {closed: false, weight: Math.max(6, 0.05 * camUnit(c, WHEEL.c)), color: '#2b2c30'});
  const rim = Array.from({length: 36}, (_, i) => W(c, wpt((i / 36) * Math.PI * 2, WHEEL.r)));
  for (const a of [-Math.PI / 2, Math.PI / 6, (5 * Math.PI) / 6]) inkLine(p, 4592 + a, [W(c, wpt(a, 0.03)), W(c, wpt(a, WHEEL.r))], {closed: false, weight: 6, color: '#2b2c30'});
  hardFill(p, 4590, '#2b2c30', ell(W(c, WHEEL.c)[0], W(c, WHEEL.c)[1], 12, 9, 12));
  inkLine(p, 4591, rim, {weight: Math.max(6, 0.03 * camUnit(c, WHEEL.c)), color: '#26272b'});
  inkLine(p, 4594, rim, {weight: 2, color: '#5a5d63'});
  }
  // Seats: driver-side rows, row 1 nearest the lens; the door side keeps a standing space from the door back to z -1.20.
  const seat = (seed: number, x0: number, x1: number, z: number, wearK: number): Item => ({at: [(x0 + x1) / 2, 0.7, z - 0.25], draw: (q, cc) => {
    paintBox(q, cc, seed, {x0, x1, y0: 0.42, y1: 0.5, z0: z - 0.45, z1: z}, C.vinyl, {top: 0.15});
    const back = {x0, x1, y0: 0.5, y1: 1.08, z0: z - 0.5, z1: z - 0.42};
    paintBox(q, cc, seed + 1, back, mixColor(C.vinyl, '#000', 0.12 + wearK * 0.05), {top: 0.2});
    wWash(q, cc, seed + 2, '#9fc0e6', 0.35, qz(back.z0 - 0.001, x0 + 0.05, x1 - 0.05, 0.95, 1.04));
    wInk(q, cc, seed + 3, [[x0 + 0.04, 0.78, back.z0 - 0.002], [x1 - 0.04, 0.78, back.z0 - 0.002]], {color: '#2a4f7c', weight: 0.8});
    if (wearK > 0.5) wFill(q, cc, seed + 4, '#c9c2a8', qz(back.z0 - 0.003, x0 + 0.12, x0 + 0.24, 0.86, 0.9));
  }});
  const items: Item[] = [
    seat(4560, -1.05, -0.3, -0.25, 1), seat(4566, -1.05, -0.3, -1.05, 0), seat(4572, -1.05, -0.3, -1.85, 0.7),
    seat(4578, 0.3, 1.05, -1.4, 0.3), seat(4590 + 100, 0.3, 1.05, -2.2, 0.8),
    {at: [RAIL.x, 0.9, RAIL.z], draw: (q, cc) => { paintBox(q, cc, 4550, {x0: RAIL.x - 0.02, x1: RAIL.x + 0.02, y0: RAIL.y0, y1: RAIL.y1, z0: RAIL.z - 0.02, z1: RAIL.z + 0.02}, '#d6dadb', {right: -0.15}); }},
  ];
  paintSorted(p, c, [...items, ...(o.extra ?? [])]);
  // The driver's seat back with the towel over its top, then the near items.
  const ds = DRIVER_SEAT;
  paintBox(p, c, 4620, {x0: ds.x0, x1: ds.x1, y0: ds.y0, y1: ds.y1, z0: ds.z - 0.08, z1: ds.z}, C.vinyl, {top: 0.2});
  wWash(p, c, 4621, '#9fc0e6', 0.4, qz(ds.z - 0.081, ds.x0 + 0.06, ds.x0 + 0.16, ds.y0 + 0.1, ds.y1 - 0.12));
  wInk(p, c, 4622, [[ds.x0 + 0.05, ds.y0 + 0.3, ds.z - 0.082], [ds.x1 - 0.05, ds.y0 + 0.3, ds.z - 0.082]], {color: '#2a4f7c', weight: 1});
  // Towel folded over the top of the seat back: a short band with a fold line and a hanging corner.
  wFill(p, c, 4623, '#f1ede2', [[ds.x0 + 0.06, ds.y1 + 0.015, ds.z - 0.085], [ds.x1 - 0.08, ds.y1 + 0.015, ds.z - 0.085], [ds.x1 - 0.08, ds.y1 - 0.11, ds.z - 0.085], [ds.x0 + 0.2, ds.y1 - 0.13, ds.z - 0.085], [ds.x0 + 0.14, ds.y1 - 0.2, ds.z - 0.085], [ds.x0 + 0.06, ds.y1 - 0.12, ds.z - 0.085]]);
  wInk(p, c, 4624, [[ds.x0 + 0.08, ds.y1 - 0.045, ds.z - 0.086], [ds.x1 - 0.1, ds.y1 - 0.04, ds.z - 0.086]], {color: '#c9b9a0', weight: 1.2});
  for (let k = 0; k < 2; k++) wInk(p, c, 4625 + k, [[ds.x0 + 0.1 + k * 0.05, ds.y1 - 0.09, ds.z - 0.087], [ds.x0 + 0.12 + k * 0.05, ds.y1 - 0.17, ds.z - 0.087]], {color: '#d8cdb8', weight: 1});
  if (o.front) paintSorted(p, c, o.front);
};
/** The crossed-cup sticker (CL01): red ring, a cup pictogram, a slash; no text. */
export const sticker = (p: Painter, seed: number, at: Pt, r: number) => {
  hardFill(p, seed, '#ffffff', ell(at[0], at[1], r, r, 20));
  const cup: Pt[] = [[at[0] - r * 0.3, at[1] - r * 0.4], [at[0] + r * 0.3, at[1] - r * 0.4], [at[0] + r * 0.2, at[1] + r * 0.5], [at[0] - r * 0.2, at[1] + r * 0.5]];
  hardFill(p, seed + 1, '#4a4a4a', cup);
  inkLine(p, seed + 2, [[at[0] + r * 0.05, at[1] - r * 0.4], [at[0] + r * 0.2, at[1] - r * 0.75]], {closed: false, weight: Math.max(1, r * 0.08), color: '#4a4a4a'});
  inkLine(p, seed + 3, ell(at[0], at[1], r * 0.9, r * 0.9, 20), {weight: Math.max(1.5, r * 0.18), color: '#d8262f'});
  inkLine(p, seed + 4, [[at[0] - r * 0.64, at[1] - r * 0.64], [at[0] + r * 0.64, at[1] + r * 0.64]], {closed: false, weight: Math.max(1.5, r * 0.18), color: '#d8262f'});
};
