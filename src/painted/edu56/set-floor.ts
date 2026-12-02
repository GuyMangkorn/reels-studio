import {hardFill, inkLine, washAt} from '../kit/draw';
import type {Painter, Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {circle3, circlePts, filler, h01, lens56} from './cast56';

// EDU-EP56-LONG SET04 FLOOR (Oᶠ; Film W3.1 look pass, 30 Nov 2026; EDU-EP56-BRIEF-R2 "Set plans"). Split out of sets56.ts by Boss A0
// (W5.2, EDU-EP56-BOARD-R2 "Boss batches"); owner from here: batch A3. World metres, +x right as seen from setup A, +y up, +z toward setup A.

// Setups (A0 seeded B from the approved look frame LF56-06; A, B base, C, H by A3). SET04-D is the screen-space phone insert (ui56, no set plate).
/** SET04-B at its push end z 3.10 with hy 430: C06-S06-SH08 only (the look frame LF56-06). */
export const SET04_B = lens56(0.3, 1.15, 3.1, 0, 1300, 0, 430);
/** SET04-B for every other shot: z 3.40, level horizon. Push by z; SH08 eases from this to `SET04_B`'s z with hy 430 throughout. */
export const SET04_B0 = lens56(0.3, 1.15, 3.4, 0, 1300);
/** SET04-A: wide on the floor. Yaw -10 (the brief's "10" turns away from bubble and bag under the kit convention). Truck x 2.0→1.6, dolly z 6.5→7.0. */
export const SET04_A = lens56(2.0, 1.2, 6.5, -10, 1300);
/** SET04-C: low over the ooze outside the glass. Push by z; truck x -0.6→-0.9. Place floor things with `floorAt`. */
export const SET04_C = lens56(-0.6, 0.35, 3.0, 0, 1300);
/** SET04-H (hero): from above, pitch -65, crane y 8.0→7.0. */
export const SET04_H = lens56(0, 8.0, 3.5, 0, 1300, -65);
/** The floor point a level, yaw-0 camera sees at screen x `sx`, `d` m ahead. It lands at screen y = hy + f * c.y / d: for SET04-C keep d >= 1.42 to stay above the caption band. */
export const floorAt = (c: YCam, sx: number, d: number): V3 => [c.x + ((sx - 540 - (c.cx ?? 0)) * d) / c.f, 0, c.z - d];
/** Bubble centre in Oᶠ, resting on the floor (LF56-06). */
export const FLOOR_BUBBLE: V3 = [0, 1.15, 0];

// ---------------- SET04 FLOOR ----------------
/** The set's own mound (L114) in Oᶠ, as the look frame has it. */
export const FLOOR_MOUND: V3 = [0.9, 0, 0.9];
export const FLOOR = {ooze: '#9a9284', dark: '#1a1916', track: '#6f685c', bag: '#eef0ee', mound: '#c9bfa8'} as const;
/** SET04 plate: the ooze floor lit by the lamp pool (reach 2.5 m), tracks and the mound (`mound: false` when a shot draws its own). Silt drift is the caller's particles; the bag is the front layer `paintBag`. `t` is unused. */
export const paintFloor = (p: Painter, c: YCam, t = 0, S = 57800, o: {mound?: boolean} = {}) => {
  void t;
  const F = filler(p, c, S), above = (c.pitch ?? 0) < -0.5, low = c.y < 0.7, z1 = above || low ? 20 : 3.3;
  F.f(0, FLOOR.dark, [[-30, 0, -40], [30, 0, -40], [30, 0, z1], [-30, 0, z1]]);
  for (const [k, r, col, op] of [[0, 6, '#1f1d1a', 230], [1, 4.2, '#2c2925', 210], [2, 3, '#4a453d', 190], [3, 2, '#6f685c', 170], [4, 1.3, FLOOR.ooze, 150]] as const) F.w(10 + k, col, op, circle3([0, 0.002 * k, 0.2], r, 'y', 40).map(([x, y, z], i): V3 => { const j = 1 + 0.07 * Math.sin(i * 0.9 + k * 2) + 0.05 * Math.sin(i * 2.3 + k); return [x * j, y, 0.2 + (z - 0.2) * j]; }));
  for (let i = 0; i < 14; i++) { // tiny tracks
    const x = -2.5 + h01(S + 20 + i) * 5, z = -2 + h01(S + 40 + i) * 3.2, a = h01(S + 60 + i) * 3;
    F.ink(20 + i, Array.from({length: 5}, (_, k): V3 => [x + Math.cos(a) * k * 0.08, 0.003, z + Math.sin(a) * k * 0.08]), {color: FLOOR.track, weight: 1.2, closed: false});
  }
  if (low) { // close to the ooze: low hummocks and grains so the near floor has a surface
    for (let i = 0; i < 22; i++) {
      const x = -2.6 + h01(S + 130 + i) * 4.4, z = -0.4 + h01(S + 160 + i) * 2.9, r = 0.07 + h01(S + 190 + i) * 0.16;
      F.w(40 + i, i % 2 ? '#b4ac9c' : '#5c564b', i % 2 ? 80 : 95, circle3([x, 0.004, z], r, 'y', 14, r * 0.5));
    }
    for (let i = 0; i < 90; i++) {
      const x = -2.4 + h01(S + 220 + i) * 3.8, z = -0.2 + h01(S + 320 + i) * 3.0;
      F.f(130 + i, i % 3 ? '#6f685c' : '#c4bcaa', circle3([x, 0.006, z], 0.004 + h01(S + 420 + i) * 0.009, 'y', 7));
    }
  }
  // the plastic bag is a front layer now (`paintBag`): R1 read the small opaque shape behind him as a paper bag or basket
  // the mound (L114) at (0.9, 0, 0.9): porous sediment shell, 0.10 m
  const m: V3 = FLOOR_MOUND, mq = o.mound === false ? null : camPoint(c, m);
  if (mq) {
    const u = camUnit(c, m), dome: Pt[] = Array.from({length: 13}, (_, i) => { const a = Math.PI + (i / 12) * Math.PI; return [mq[0] + Math.cos(a) * 0.1 * u, mq[1] + Math.sin(a) * 0.1 * u * (0.9 + h01(S + 90 + i) * 0.2)] as Pt; });
    hardFill(p, S + 88, FLOOR.mound, dome);
    for (let i = 0; i < 7; i++) hardFill(p, S + 100 + i, '#6f6656', circlePts(mq[0] + (h01(S + 110 + i) - 0.5) * 0.14 * u, mq[1] - h01(S + 120 + i) * 0.07 * u, 0.008 * u, 0.006 * u, 6));
    inkLine(p, S + 89, dome, {closed: false, weight: 1.2, color: '#5a5244', curve: 0.2, still: true});
  }
};
/** Smooths a polygon (closed or open) with a Catmull-Rom spline, `n` steps per segment, so film edges and handles are curves, not facets. */
const soft = (q: Pt[], closed = true, n = 6): Pt[] => {
  const L = q.length, at = (i: number) => q[closed ? (i + L) % L : Math.max(0, Math.min(L - 1, i))], out: Pt[] = [];
  for (let i = 0; i < (closed ? L : L - 1); i++) for (let k = 0; k < n; k++) {
    const t = k / n, a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2);
    const f = (j: 0 | 1) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t);
    out.push([f(0), f(1)]);
  }
  if (!closed) out.push(q[L - 1]);
  return out;
};
/** A thin plastic carrier bag drifting mid-water (R1 fix; F23): a milky see-through film with two loop handles (the water shows through the
 *  loops), a sagging rounded belly, a dipped mouth and soft creases fanning from the handle roots; `h` px tall. Ref: store
 *  projects/edu/EDU/references/edu56/2026-11-30_p4-carrier-bag.jpg. */
export const paintBag = (p: Painter, [cx, cy]: Pt, h: number, t = 0, S = 59600) => {
  const k = h / 300, a = -0.17 + Math.sin(t * 0.8) * 0.05, co = Math.cos(a), si = Math.sin(a), br = Math.sin(t * 0.9) * 3;
  const R = (q: Pt[]) => q.map(([x, y]): Pt => [cx + (x * co - y * si) * k, cy + (x * si + y * co) * k]);
  const line = (n: number, q: Pt[], w: number, color: string, closed = false) => inkLine(p, S + n, R(soft(q, closed)), {closed, weight: Math.max(0.8, w * k), color, curve: 0.1, still: true});
  // belly: the mouth dips between the handle roots, the sides swell out and the bottom sags round (corners tucked in, a little uneven)
  const mouth: Pt[] = [[-84, -56], [-60, -60], [-36, -54], [-8, -30], [18, -34], [40, -56], [64, -64], [86, -58]];
  const sides: Pt[] = [[98, -22], [116 + br, 36], [112, 90], [88, 128], [60, 130], [20, 146], [-30, 148], [-70, 132], [-96, 136], [-116, 96], [-114 - br, 30], [-98, -18]];
  const belly = R(soft([...mouth, ...sides]));
  washAt(p, S, '#d8e4e6', 134, belly, 0.02, 0.08);
  washAt(p, S + 1, '#e9f2f3', 70, R(soft([[-80, -40], [-30, -24], [-44, 40], [-26, 100], [-76, 118], [-100, 60]])), 0.04, 0.1);
  washAt(p, S + 2, '#7f949c', 70, R(soft([[-92, 112], [-40, 120], [10, 112], [60, 106], [100, 80], [86, 124], [20, 144], [-40, 146], [-86, 134]])), 0.04, 0.1);
  // handles: two flat loops (arch bands), each open down to the mouth, so the water shows through
  const handle = (n: number, outer: Pt[], inner: Pt[]) => {
    const o = soft(outer, false), i = soft(inner, false);
    washAt(p, S + n, '#d6e3e6', 150, R([...o, ...i.slice().reverse()]), 0.01, 0.06);
    line(n + 1, outer, 4, '#f2f8f8'); line(n + 2, inner, 3.2, '#e2eef0');
  };
  handle(10, [[-84, -54], [-86, -112], [-72, -154], [-52, -164], [-34, -146], [-30, -96], [-26, -50]], [[-62, -58], [-66, -104], [-60, -130], [-52, -136], [-45, -122], [-44, -90], [-46, -56]]);
  handle(20, [[34, -52], [34, -108], [44, -150], [64, -162], [80, -142], [86, -100], [86, -58]], [[50, -58], [50, -100], [56, -128], [63, -134], [68, -118], [68, -88], [66, -62]]);
  line(30, [...mouth], 4, '#f2f8f8');
  line(31, [[86, -58], ...sides, [-84, -56]], 3.2, '#e6f0f2');
  // soft creases: short, nearly straight folds fanning from the handle roots and one above the bottom seam, thin and quiet
  for (const [i, q] of ([[[-72, -48], [-62, -12], [-60, 30]], [[-40, -42], [-22, -8], [-14, 28]], [[48, -48], [40, -10], [38, 36]], [[76, -48], [88, -14], [92, 22]], [[-60, -50], [-30, 8], [-20, 66]], [[26, 112], [62, 100], [92, 104]], [[-92, 106], [-62, 116], [-32, 112]]] as Pt[][]).entries()) {
    line(40 + i, q, 1.6, '#e8f1f2'); if (i % 2 === 0) line(50 + i, q.map(([x, y]): Pt => [x + 5, y + 2]), 1.2, '#93a6ac');
  }
};
/** Silt ring where the bubble's base sinks into the ooze (front layer, over the glass bottom). */
export const paintSilt = (p: Painter, c: YCam, o: V3, S = 57950) => {
  const F = filler(p, c, S);
  F.w(0, '#8a8274', 200, circle3([o[0], 0.01, o[2]], 0.55, 'y', 30));
  F.w(1, '#b3aa98', 120, circle3([o[0], 0.03, o[2] + 0.1], 0.35, 'y', 24));
};
/** The silt ring blooming as the bubble touches down (C06-S04-SH01): `u` 0 (contact) to 1 (spread and thinning), under the glass. */
export const paintSiltBloom = (p: Painter, c: YCam, o: V3, u: number, S = 58000) => {
  if (u <= 0) return;
  const F = filler(p, c, S), k = Math.min(1, u), e = 1 - (1 - k) * (1 - k);
  for (let i = 0; i < 46; i++) {
    const a = (i / 46) * Math.PI * 2 + h01(S + i) * 0.14, R = 0.55 + e * (0.9 + h01(S + 60 + i) * 0.5), r = 0.1 + e * (0.12 + h01(S + 120 + i) * 0.2);
    F.w(i, i % 3 ? '#b3aa98' : '#d0c8b6', Math.round((i % 3 ? 120 : 95) * (1 - k * 0.65)), circle3([o[0] + Math.cos(a) * R, 0.03 + h01(S + 180 + i) * 0.08 * e, o[2] + Math.sin(a) * R], r, 'y', 12, r * (0.75 + h01(S + 240 + i) * 0.4)));
  }
};
