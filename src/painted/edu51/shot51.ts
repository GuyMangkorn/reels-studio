import {STILL_CAMERA} from '../kit/camera';
import type {Painter} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, type YCam} from '../kit/ycam';
import type {PaintedShot} from '../shot';
import {orbit} from './set';

// EDU-EP51-SHORT W5.2 shot helpers (Boss, G1, 28 Nov 2026; EDU-EP51-BOARD-R3). Shared by the episode's shot files: shot ranges, the shot-local
// clock, easing, keyed values and the board's orbit camera lines (`cam: orbit pivot, yaw a→b, r a→b, eye, pitch, f`, eased in-out over a
// local range). Shot files keep their own staging, camera values and timing.

/** BOARD-R3 shot map: composition [start, endExclusive). 1765 frames (B05-SH02 holds 30 f more for the ending button, W6). */
export const RANGE51: Record<string, [number, number]> = {
  'B01-SH01': [0, 55], 'B01-SH02': [55, 112], 'B02-SH01': [112, 185], 'B02-SH02': [185, 313], 'B02-SH03': [313, 440], 'B02-SH04': [440, 642],
  'B03-SH01': [642, 769], 'B03-SH02': [769, 835], 'B03-SH03': [835, 946], 'B03-SH04': [946, 1017], 'B04-SH01': [1017, 1132], 'B04-SH02': [1132, 1211],
  'B04-SH03': [1211, 1294], 'B04-SH04': [1294, 1393], 'B04-SH05': [1393, 1507], 'B05-SH01': [1507, 1592], 'B05-SH02': [1592, 1765],
};
export const lengthOf = (shot: string) => { const r = RANGE51[shot]; return r ? r[1] - r[0] : 1; };

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const span = (f: number, f0: number, f1: number) => clamp01((f - f0) / (f1 - f0));
export const easeIn = (u: number) => clamp01(u) ** 2;
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 2;
/** The board's `a→b` ease (smoothstep). */
export const smooth = (u: number) => { const x = clamp01(u); return x * x * (3 - 2 * x); };
/** Keyed value: [frame, value] sorted by frame, smoothstep between neighbours. */
export const keyed = (f: number, keys: [number, number][]) => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (f <= keys[i][0]) return lerp(keys[i - 1][1], keys[i][1], smooth((f - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0])));
  return keys[keys.length - 1][1];
};
/** Seeded value in -1..1 for an integer step (tremble, shiver): deterministic per frame. */
export const jitter = (k: number, seed: number) => { const x = Math.sin(k * 127.1 + seed * 311.7) * 43758.5453; return (x - Math.floor(x)) * 2 - 1; };

/** One board camera line: orbit pivot, r, yaw (deg), eye, f, pitch (deg); `hy` the horizon row (760; a picture jolt shifts it). */
export type Orbit = {pivot: V3; r: number; yaw: number; eye: number; f: number; pitch: number; hy?: number; /** Picture shift, px (Round 6 `waistUp`). */ cx?: number};
export const camOf = (o: Orbit): YCam => ({...orbit(o.pivot, o.r, o.yaw, o.eye, o.f, o.pitch, o.hy ?? 760), cx: o.cx ?? 0});
/** Orbit parameters mixed at `e` (the board interpolates the line's values, not the camera matrices). */
export const orbitMix = (a: Orbit, b: Orbit, e: number): Orbit => ({
  pivot: [lerp(a.pivot[0], b.pivot[0], e), lerp(a.pivot[1], b.pivot[1], e), lerp(a.pivot[2], b.pivot[2], e)],
  r: lerp(a.r, b.r, e), yaw: lerp(a.yaw, b.yaw, e), eye: lerp(a.eye, b.eye, e), f: lerp(a.f, b.f, e), pitch: lerp(a.pitch, b.pitch, e), hy: lerp(a.hy ?? 760, b.hy ?? 760, e),
  cx: lerp(a.cx ?? 0, b.cx ?? 0, e),
});

/** Round 6 W1 (Film, 29 Nov 2026; user chose "ครึ่งตัว" after rejecting the seated legs, out/edu51/r5/legs-check.png): Jay's waist point,
 *  the front of the cardigan hem over his belt (world m; JAY_HIP 0.45 m seat, shoulders about 0.94 m). */
export const WAIST: V3 = [0.30, 0.63, -0.26];
/** The waist on the picture's bottom edge. */
export const WAIST_ROW_DEFAULT = 1920;
/** Round 6 waist-up lens (1.55x) and waist column, kept in Round 9 only by the shots the user passed as they were (B04-SH02, B04-SH03 0-23). */
export const WAIST_S = 1.55, WAIST_ROW = 1920, WAIST_COL = 720;
/** Waist-up reframe of a sofa orbit: the same camera position and direction (perspective, set and light unchanged) with the lens `s` times
 *  longer (f x s), the picture shifted so the waist point `W` lands on picture row `row` (1920 = bottom edge) and stays on its column `col`
 *  (default: where the unzoomed lens puts it). Applied per frame after `orbitMix`, so the waist stays on that row through every push and yaw
 *  and no thigh, knee or shin enters the frame. A picture jolt is added to the returned `hy` afterwards. */
export const waistUp = (o: Orbit, s: number, row = 1920, col?: number, W: V3 = WAIST): Orbit => {
  const c = camOf(o), q = camPoint(c, W);
  if (!q) return o;
  const cx = c.cx ?? 0, k = q[0] - 540 - cx;
  return {...o, f: o.f * s, hy: row - s * (q[1] - c.hy), cx: (col ?? q[0]) - 540 - s * k};
};

/** Shot-local frame from the plate clock, clamped to the shot. */
export const frameOf = (shot: string, tl: number) => Math.max(0, Math.min(lengthOf(shot) - 1, Math.round(tl * 30)));
/** One EP51 plate: shot-local frame `f`; camera transform identity (each shot projects with its own YCam). */
export const shot51 = (shot: string, paper: string, paint: (p: Painter, f: number) => void, extra: Partial<PaintedShot> = {}): PaintedShot => ({
  id: `EDU51-${shot}`, serves: [shot], paper, camera: () => STILL_CAMERA,
  paint: (p, {tl}) => { paint(p, frameOf(shot, tl)); },
  ...extra,
});
