import {STILL_CAMERA} from '../kit/camera';
import type {Painter} from '../kit/painter';
import {mixYCam, type YCam} from '../kit/ycam';
import type {PaintedShot} from '../shot';
import {ycam} from './set';

// EDU-EP41-SHORT W5.2 shot helpers (Boss, 27 Nov 2026; EDU-EP41-BOARD-R2). Shared by the episode's shot files: plate id, shot-local clock,
// easing, keyed values and the board's `ycam(...)` camera lines. Shot files keep their own staging, camera values and timing.

/** Shot lengths in frames (BOARD-R2 ranges, 1887 frames). */
export const N41: Record<string, number> = {
  'B01-SH01': 63, 'B01-SH02': 50, 'B01-SH03': 117, 'B01-SH04': 103, 'B02-SH01': 122, 'B02-SH02': 69, 'B02-SH03': 79, 'B02-SH04': 96, 'B02-SH05': 87,
  'B03-SH01': 48, 'B03-SH02': 47, 'B03-SH03': 168, 'B03-SH04': 92, 'B04-SH01': 59, 'B04-SH02': 135, 'B04-SH03': 37, 'B05-SH01': 80, 'B05-SH02': 89,
  'B05-SH03': 56, 'B06-SH01': 41, 'B06-SH02': 37, 'B06-SH03': 62, 'B06-SH04': 150,
};
/** Shot start frames (composition), for the burned-in clock of QA labels. */
export const START41: Record<string, number> = Object.keys(N41).reduce((acc, k, i, ks) => ({...acc, [k]: i ? acc[ks[i - 1]] + N41[ks[i - 1]] : 0}), {} as Record<string, number>);
/** Registered plate id of a shot: `EDU41-<shot>`. */
export const plateId = (shot: string) => `EDU41-${shot}`;

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const span = (f: number, f0: number, f1: number) => clamp01((f - f0) / (f1 - f0));
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 3;
export const easeInOut = (u: number) => { const x = clamp01(u); return x * x * (3 - 2 * x); };
/** Keyed value: keys [frame, value] sorted by frame, eased in-out between neighbours. */
export const keyed = (f: number, keys: [number, number][]) => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (f <= keys[i][0]) return lerp(keys[i - 1][1], keys[i][1], easeInOut((f - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0])));
  return keys[keys.length - 1][1];
};
/** Stepped value: the value of the last key at or before `f` (levels after each gulp). */
export const stepped = (f: number, keys: [number, number][], ramp = 0) => {
  let v = keys[0][1];
  for (let i = 1; i < keys.length; i++) if (f >= keys[i][0]) v = ramp > 0 ? lerp(keys[i - 1][1], keys[i][1], span(f, keys[i][0], keys[i][0] + ramp)) : keys[i][1];
  return v;
};
/** A board camera line `ycam(x, y, z, yaw, f, hy[, pitch])` as a tuple. */
export type CamLine = [number, number, number, number, number, number, number?];
export const camOf = (l: CamLine, near = 0.05): YCam => ({...ycam(l[0], l[1], l[2], l[3], l[4], l[5], l[6] ?? 0), near});
/** The board's `A -> B` camera move at eased fraction `e`. */
export const camMove = (a: CamLine, b: CamLine, e: number, near = 0.05): YCam => mixYCam(camOf(a, near), camOf(b, near), e);
/** Seeded shake offset (px) for a camera: deterministic per frame. */
export const shake = (f: number, f0: number, f1: number, px: number) => (f < f0 || f > f1 ? [0, 0] : [px * Math.sin(f * 12.9898) * (1 - span(f, f0, f1)), px * Math.cos(f * 78.233) * (1 - span(f, f0, f1))]);

/** One EP41 plate: shot-local frame `f` (0..N-1) from the plate clock; camera transform identity (each shot projects with its own YCam). */
export const shot41 = (shot: string, paper: string, paint: (p: Painter, f: number) => void, extra: Partial<PaintedShot> = {}): PaintedShot => ({
  id: plateId(shot), serves: [shot], paper, camera: () => STILL_CAMERA,
  paint: (p, {tl}) => { paint(p, frameOf(shot, tl)); },
  ...extra,
});
export const frameOf = (shot: string, tl: number) => Math.max(0, Math.min((N41[shot] ?? 1) - 1, Math.round(tl * 30)));
