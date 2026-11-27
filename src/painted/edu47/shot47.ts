import {STILL_CAMERA} from '../kit/camera';
import type {Painter} from '../kit/painter';
import type {V3} from '../kit/space';
import type {YCam} from '../kit/ycam';
import type {PaintedShot} from '../shot';

// EDU-EP47-SHORT W5.2 shot helpers (Boss, 26 Nov 2026; EDU-EP47-BOARD-R5). Shared by the episode's shot files: the plate id, the shot-local
// frame clock, easing, keyed values and a look-at camera. Shot files keep their own staging, camera lines and timing.

/** Shot lengths in frames (BOARD-R5 ranges). */
export const N47: Record<string, number> = {
  'B01-SH01': 65, 'B01-SH02': 139, 'B02-SH01': 76, 'B02-SH02': 35, 'B02-SH03': 78, 'B02-SH04': 85, 'B02-SH05': 101,
  'B03-SH01': 56, 'B03-SH02': 94, 'B03-SH03': 90, 'B03-SH04': 118, 'B03-SH05': 75, 'B04-SH01': 123, 'B04-SH02': 57,
  'B04-SH03': 140, 'B04-SH04': 120, 'B05-SH01': 35, 'B05-SH02': 154,
};
/** Registered plate id of a shot: `EDU47-<shot>` (bare B01-SH01 ids are taken by earlier episodes in src/painted/registry.ts). */
export const plateId = (shot: string) => `EDU47-${shot}`;

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const lerp3 = (a: V3, b: V3, u: number): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
/** 0..1 over [f0, f1]. */
export const span = (f: number, f0: number, f1: number) => clamp01((f - f0) / (f1 - f0));
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 3;
export const easeIn = (u: number) => clamp01(u) ** 2;
export const easeInOut = (u: number) => { const x = clamp01(u); return x * x * (3 - 2 * x); };
/** Piecewise-linear keyed value: keys [frame, value] sorted by frame, eased in-out between neighbours. */
export const keyed = (f: number, keys: [number, number][]) => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (f <= keys[i][0]) return lerp(keys[i - 1][1], keys[i][1], easeInOut((f - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0])));
  return keys[keys.length - 1][1];
};
/** A shoulder-relative arm chain [elbow x, y, hand x, y] (m, card frame). */
export type A4 = [number, number, number, number];
/** Blend two arm chains by segment angle and length, so each segment keeps its length through the blend (AN04; was local to B02-SH01). */
export const polar = (a: A4, b: A4, u: number): A4 => {
  const seg = (v: A4) => [Math.atan2(v[1], v[0]), Math.hypot(v[0], v[1]), Math.atan2(v[3] - v[1], v[2] - v[0]), Math.hypot(v[2] - v[0], v[3] - v[1])];
  const A = seg(a), B = seg(b), ang = (x: number, y: number) => { let d = y - x; d -= Math.round(d / (2 * Math.PI)) * 2 * Math.PI; return x + d * u; };
  const e1 = ang(A[0], B[0]), l1 = lerp(A[1], B[1], u), e2 = ang(A[2], B[2]), l2 = lerp(A[3], B[3], u), ex = Math.cos(e1) * l1, ey = Math.sin(e1) * l1;
  return [ex, ey, ex + Math.cos(e2) * l2, ey + Math.sin(e2) * l2];
};
const DEG = Math.PI / 180;
/** Camera at `pos` aimed at `target` (kit ycam: forward = (sin yaw, 0, -cos yaw), + pitch looks up). */
export const camLook = (pos: V3, target: V3, f: number, hy: number, near?: number): YCam => {
  const dx = target[0] - pos[0], dy = target[1] - pos[1], dz = target[2] - pos[2];
  return {x: pos[0], y: pos[1], z: pos[2], yaw: Math.atan2(dx, -dz), pitch: Math.atan2(dy, Math.hypot(dx, dz)), f, hy, cx: 0, ...(near ? {near} : {})};
};
export const camYaw = (pos: V3, yawDeg: number, f: number, hy: number, pitchDeg = 0, near?: number): YCam =>
  ({x: pos[0], y: pos[1], z: pos[2], yaw: yawDeg * DEG, pitch: pitchDeg * DEG, f, hy, cx: 0, ...(near ? {near} : {})});

/** One EP47 plate: shot-local frame `f` (0..N-1) from the plate clock; camera transform identity (each shot projects with its own YCam). */
/** R4-07 (fix round 4): no caption-band shade; a card that fails the caption check gets Editor's caption-sized box (`chrome.tsx` `BOX_CARDS`). */
export const shot47 = (shot: string, paper: string, paint: (p: Painter, f: number) => void, extra: Partial<PaintedShot> = {}): PaintedShot => {
  return {
    id: plateId(shot), serves: [shot], paper, camera: () => STILL_CAMERA,
    paint: (p, {tl}) => { paint(p, frameOf(shot, tl)); },
    ...extra,
  };
};
export const frameOf = (shot: string, tl: number) => Math.max(0, Math.min((N47[shot] ?? 1) - 1, Math.round(tl * 30)));
