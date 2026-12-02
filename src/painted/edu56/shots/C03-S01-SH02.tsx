// EDU-EP56-LONG C03-S01-SH02 [4487, 4811), SET02-B, Z3, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C03-S01-SH02.md).
// Boss G05 (30 Nov 2026). Indigo water full of blinking living lights, cyan and green (A4 `paintGlowField`, near ones lanternfish, far
// ones lights), all round the bubble; f81 the cyan group blinks on together, f298 the green group answers (each flash starts 2 frames early so it is lit on
// the cue frame). Each group flash also lifts
// the water in its colour for the flash (the A4 note: a flash alone read as "more lights on" at 270 px). Jo P01 happy in the bubble,
// near-black tee; his eyes follow the lights and at f298 he turns (front three-quarter toward screen right) to watch the green answer.
// Truck x 2.20 -> 1.70. L036, L037.
// Fields: animals inside the sphere's depth slab are left out (front 1.6-7.6 m, back 10.4-18 m from the SET02-B lens at z 9), so no light
// sits inside the bubble with Jo.
import {washAt} from '../../kit/draw';
import type {Painter} from '../../kit/painter';
import {bubbleOf, J_STAND, logDisc, paintBubbleBack, paintBubbleFront, paintCup, SET02} from '../bubble';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import type {V3} from '../../kit/space';
import {h01, H56, jo, JO_TEE, paintHalo, W56} from '../cast56';
import {paintParticles, paintWater, ZONES} from '../column';
import {GLOW_FIELD_B_ALL, paintGlowField, unproject, type Field, type GlowFlash} from '../creatures-c0203';
import {paintPosed56} from '../poses56';
import {bump, easeIO, mix, seg, type Pic56} from '../shots56';

const N = 324, LOOK = bubbleOf('Z3');
export const FLASH_SH02: GlowFlash[] = [{at: 79 / 30, group: 'cyan', dur: 0.9}, {at: 296 / 30, group: 'green', dur: 0.9}];
export const FIELD_B_BACK: Field = {...GLOW_FIELD_B_ALL, d: [10.4, 18], layer: 'all'};
export const FIELD_B_FRONT: Field = {...GLOW_FIELD_B_ALL, d: [1.6, 7.6], layer: 'all'};

/** A full-frame lift of the water in a flashing group's colour (rises in 3 frames, fades over the flash). */
export const flashLift = (p: Painter, local: number, at: number, col: string, S: number, peak = 45, len = 27) => {
  const k = Math.min(seg(local, at, at + 3), 1 - seg(local, at + 3, at + len));
  if (k > 0.02) washAt(p, S, col, peak * k, [[-20, -20], [W56 + 20, -20], [W56 + 20, H56 + 20], [-20, H56 + 20]], 0.05, 0.05);
};

/** Member `i` of an A4 glow field at `t` (a copy of the private `fieldAt` in creatures-c0203.ts; change request to A4: a `bloom` option). */
const memberAt = (fl: Field, S: number, i: number, t: number, rise: number): V3 | null => {
  const [x0, x1] = fl.x, [y0, y1] = fl.y, [n, f] = fl.d;
  const d = n * (f / n) ** h01(S + i * 5 + 1), p0 = unproject(fl.ref, [x0 + h01(S + i * 5) * (x1 - x0), y0 + h01(S + i * 5 + 2) * (y1 - y0)], d);
  if ((fl.layer === 'back' && p0[2] >= 0) || (fl.layer === 'front' && p0[2] < 0)) return null;
  const top = unproject(fl.ref, [960, -200], d)[1], bot = unproject(fl.ref, [960, H56 + 200], d)[1];
  const H = Math.abs(top - bot) * (fl.ref.pitch ? 2 : 1), lo = (top + bot) / 2 - H / 2;
  return [p0[0], lo + ((((h01(S + i * 5 + 2) * H + rise * t) % H) + H) % H), p0[2]];
};
/** The flash made legible: a coloured bloom round every member of the flashing group (same membership, timing and sweep as
 *  `paintGlowField`), drawn over the field. Returns how many bloomed. */
export const flashBloom = (p: Painter, c: YCam, t: number, fl: Field, n: number, flash: readonly GlowFlash[], S = 59000, len = 0.09, rise = 0.25) => {
  let on = 0;
  for (let i = 0; i < n; i++) {
    const green = h01(S + i * 5 + 3) < 0.38;
    let k = 0;
    for (const f of flash) {
      if (f.group && f.group !== 'all' && f.group !== (green ? 'green' : 'cyan')) continue;
      const v0 = memberAt(fl, S, i, t, rise);
      const s = f.at + (f.sweep && v0 ? (v0[0] - fl.ref.x + 4) * f.sweep : 0), d = f.dur ?? 0.5;
      if (t >= s && t < s + d) k = Math.max(k, Math.min(1, (t - s) / 0.08) * (1 - (t - s) / d));
    }
    if (k <= 0.02) continue;
    const v = memberAt(fl, S, i, t, rise), q = v && camPoint(c, v, 0.3);
    if (!v || !q || q[0] < -60 || q[0] > W56 + 60 || q[1] < -60 || q[1] > H56 + 60) continue;
    const r = Math.max(12, camUnit(c, v) * len * 0.5);
    paintHalo(p, S + 30000 + i * 4, q, r, green ? '#8dff9a' : '#6ff3ff', 210 * k, 3);
    on++;
  }
  return on;
};

export const shot = (local: number): Pic56 => {
  const t = local / 30, z = ZONES.Z3, c = {...SET02.B, x: mix(2.2, 1.7, easeIO(local / (N - 1)))};
  // eyes: drift over the lights, snap toward the cyan flash, then the turn at the green answer
  const turn = seg(local, 294, 306), lookX = local < 81 ? 0.4 * Math.sin(t * 0.9) : local < 120 ? 0.6 : mix(0.2 * Math.sin(t * 0.7), 0.7, turn);
  return {paper: z.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintWater(p, z);
    flashLift(p, local, 79, '#2f8fb8', 56960); flashLift(p, local, 296, '#3f9a6a', 56961);
    paintParticles(p, c, z, {n: 110, t, box: [[-8, -5, -14], [10, 5, 4]]});
    const back = paintGlowField(p, c, t, {field: FIELD_B_BACK, n: 80, flash: FLASH_SH02});
    const bloomBack = flashBloom(p, c, t, FIELD_B_BACK, 80, FLASH_SH02);
    logDisc(log, paintBubbleBack(p, c, LOOK));
    const pl = {c, def: jo(JO_TEE.black), at: J_STAND};
    const fig = turn > 0 ? {quarter: 'right' as const, quarterDeg: mix(15, 40, turn)} : {};
    paintPosed56(p, pl, {pose: 'P01', view: 'front', fig: {...fig, nod: [0, -0.04 * bump(local, 84, 10)]}, faceState: {look: [lookX, -0.2]}, arms: {}, marks: {}},
      {face: 'happy', S: 56040, t, tint: {to: '#0b1024', u: 0.3}}, log);
    paintBubbleFront(p, c, LOOK); paintCup(p, c, [0, 0, 0], 1, 56300, 0.6, t);
    const front = paintGlowField(p, c, t, {field: FIELD_B_FRONT, n: 60, flash: FLASH_SH02, S: 59500});
    const bloom = bloomBack + flashBloom(p, c, t, FIELD_B_FRONT, 60, FLASH_SH02, 59500);
    return {...L, back, front, bloom, turn: Math.round(turn * 100) / 100, camX: Math.round(c.x * 100) / 100};
  }};
};
