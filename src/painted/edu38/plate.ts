import {STILL_CAMERA} from '../kit/camera';
import type {Painter} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, type YCam} from '../kit/ycam';
import type {PaintedShot} from '../shot';
import {ycam} from './looks';

export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const span = (f: number, from: number, to: number) => Math.max(0, Math.min(1, (f - from) / (to - from)));
export const smooth = (u: number) => u * u * (3 - 2 * u);
export const easeOut = (u: number) => 1 - (1 - u) ** 2;
export const slide = (a: V3, b: V3, u: number): V3 => [mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], u)];

type CameraMark = [x: number, y: number, z: number, yaw: number, lens: number, horizon: number, pitch?: number];
export const cameraBetween = (a: CameraMark, b: CameraMark, u: number): YCam =>
  ycam(mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], u), mix(a[3], b[3], u), mix(a[4], b[4], u), mix(a[5], b[5], u), mix(a[6] ?? 0, b[6] ?? 0, u));

export const plate = (id: string, paper: string, draw: (p: Painter, f: number) => void): PaintedShot =>
  ({id: `EDU38-${id}`, serves: [id], paper, camera: () => STILL_CAMERA, paint: (p, {tl}) => draw(p, Math.round(tl * 30))});

export const armTo = (c: YCam, at: V3, via?: V3) => {
  const to = camPoint(c, at);
  if (!to) return undefined;
  return {to, via: via ? camPoint(c, via) ?? undefined : undefined};
};

/**
 * A hand on a world point with the elbow solved in 3D (W5.2 fix round 2, Boss, 23 Nov 2026): `pole` is the world direction the elbow bends
 * toward (e.g. [0, -1, 0.3] down and to one side). `castAt` finds the drawn shoulder (dry run), solves the two-bone elbow in world space and
 * projects it as the arm's `via`, so the elbow keeps the bone length, folds the forearm to the front and travels smoothly as the hand moves.
 */
export type ArmIK = {hand: V3; pole: V3};
export const armPole = (c: YCam, hand: V3, pole: V3) => {
  const a = armTo(c, hand);
  return a && {...a, ik: {hand, pole} as ArmIK};
};
