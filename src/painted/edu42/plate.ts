import {STILL_CAMERA, type Camera} from '../kit/camera';
import type {Painter} from '../kit/painter';
import type {V3} from '../kit/space';
import type {YCam} from '../kit/ycam';
import type {PaintedShot} from '../shot';
import {ycam} from './looks';

// EDU-EP42-SHORT W5.2 plate helpers (Boss, 2026-11-23). Shot-local frames L = round(tl x 30); camera lines from EDU-EP42-SCENE-R1.
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const span = (f: number, from: number, to: number) => Math.max(0, Math.min(1, (f - from) / (to - from)));
export const smooth = (u: number) => u * u * (3 - 2 * u);
export const easeOut = (u: number) => 1 - (1 - u) ** 2;
export const slide = (a: V3, b: V3, u: number): V3 => [mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], u)];

/** Scene-sheet camera mark: pos x, y, z, yaw deg, f, hy, pitch deg. */
export type CameraMark = [x: number, y: number, z: number, yaw: number, lens: number, horizon: number, pitch?: number];
export const cameraBetween = (a: CameraMark, b: CameraMark, u: number, near?: number): YCam => ({
  ...ycam(mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], u), mix(a[3], b[3], u), mix(a[4], b[4], u), mix(a[5], b[5], u), mix(a[6] ?? 0, b[6] ?? 0, u)),
  ...(near ? {near} : {}),
});

/** One EDU42 plate: `draw` gets the shot-local frame; `camera` (picture-plane push of a fixed plane) defaults to the still camera. */
export const plate = (id: string, paper: string, draw: (p: Painter, f: number) => void, camera?: (f: number) => Camera): PaintedShot =>
  ({id: `EDU42-${id}`, serves: [id], paper, camera: (tl) => camera?.(Math.round(tl * 30)) ?? STILL_CAMERA, paint: (p, {tl}) => draw(p, Math.round(tl * 30))});
