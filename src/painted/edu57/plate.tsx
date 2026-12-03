import {createElement, type ReactNode} from 'react';
import {AbsoluteFill} from 'remotion';
import {STILL_CAMERA, type Camera} from '../kit/camera';
import type {Painter, Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, type YCam} from '../kit/ycam';
import type {PaintedShot} from '../shot';
import {ycam} from './looks';

// EDU-EP57-SHORT plate adapter (Boss W5.2 easy batches A-C, 2026-12-03; pattern of src/painted/edu44/plate.tsx): one registered painted plate per shot file (src/painted/edu57/shots/<SHOT-ID>.tsx),
// registry ID `EDU57-<shot id>`, shot-local frame L = round(tl * 30) clamped to [0, N - 1]. The yaw camera moves inside `paint` (painted 3D
// camera); `picture` is the picture-stage snap-in of a shot (B02-SH02, B02-SH04), applied to the canvas and, as one CSS transform, to the overlay
// (`Hands3D` + slice meshes). Captions, the channel mark, the story label and sound belong to the Editor's timeline (EDU-EP57 timeline).

/** EDU-EP57-BOARD-R2 shot map on the 30 fps clock (composition-global = scene-local, offset 0); each row is [ID, start, end). */
export const EDU57_TIMING = [
  ['B01-SH01', 0, 44], ['B01-SH02', 44, 94], ['B01-SH03', 94, 230], ['B01-SH04', 230, 322], ['B01-SH05', 322, 426], ['B01-SH06', 426, 540],
  ['B02-SH01', 540, 672], ['B02-SH02', 672, 706], ['B02-SH03', 706, 835],
  ['B03-SH01', 835, 941], ['B03-SH02', 941, 1013], ['B03-SH03', 1013, 1157], ['B03-SH04', 1157, 1284],
  ['B04-SH01', 1284, 1415], ['B04-SH02', 1415, 1479], ['B04-SH03', 1479, 1554], ['B04-SH04', 1554, 1631], ['B04-SH05', 1631, 1696],
  ['B05-SH01', 1696, 1780], ['B05-SH02', 1780, 1872], ['B05-SH03', 1872, 1910], ['B05-SH04', 1910, 1980],
] as const;
export type Edu57ShotId = (typeof EDU57_TIMING)[number][0];
export const shotRange = (id: Edu57ShotId) => { const [, start, end] = EDU57_TIMING.find(([s]) => s === id)!; return {start, end, frames: end - start}; };

export type Ep57Plate = {
  paper: string;
  /** Paint shot-local frame L (world marks). */
  paint: (p: Painter, L: number) => void;
  /** Picture-stage snap-in at frame L; absent = none. */
  picture?: (L: number) => Camera;
  /** DOM layers over the canvas at frame L (`Hands3D`, slice meshes), inside the picture push. */
  overlay?: (L: number) => ReactNode;
};
export const EP57_PLATES: Partial<Record<Edu57ShotId, Ep57Plate>> = {};
export const frameOfShot = (tl: number, frames: number) => Math.max(0, Math.min(frames - 1, Math.round(tl * 30)));

export const defineEp57Plate = (id: Edu57ShotId, plate: Ep57Plate): PaintedShot => {
  const {frames} = shotRange(id);
  EP57_PLATES[id] = plate;
  const L = (tl: number) => frameOfShot(tl, frames);
  return {
    id: `EDU57-${id}`,
    serves: [id],
    paper: plate.paper,
    camera: (tl) => plate.picture?.(L(tl)) ?? STILL_CAMERA,
    paint: (p, {tl}) => plate.paint(p, L(tl)),
    Overlay: ({tl, camera}) => {
      const o = plate.overlay?.(L(tl));
      if (!o) return null;
      const push = camera.s !== 1 || camera.dx !== 0 || camera.dy !== 0;
      return createElement(AbsoluteFill, {style: push ? {transformOrigin: '0 0', transform: `translate(${camera.fx + camera.dx}px, ${camera.fy + camera.dy}px) scale(${camera.s}) translate(${-camera.fx}px, ${-camera.fy}px)`} : undefined}, o);
    },
  };
};

/** Picture-stage snap-in about the frame centre: scale s (1 = none). */
export const snapIn = (s: number): Camera => ({...STILL_CAMERA, s, fx: 540, fy: 960, dx: 0, dy: 0});

// ------------------------------------------------------------------------------------------------------------------- clocks and paths
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const span = (f: number, from: number, to: number) => Math.max(0, Math.min(1, (f - from) / (to - from)));
export const smooth = (u: number) => u * u * (3 - 2 * u);
export const ease = (f: number, from: number, to: number) => smooth(span(f, from, to));
export const lerp3 = (a: V3, b: V3, u: number): V3 => [mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], u)];
/** Camera mark as the sheets write it: (x, y, z, yaw, f, hy[, pitch][, cx]). */
export type CamMark = [number, number, number, number, number, number, number?, number?];
export const camAt = (a: CamMark, b: CamMark, u: number): YCam =>
  ycam(mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], u), mix(a[3], b[3], u), mix(a[4], b[4], u), mix(a[5], b[5], u), mix(a[6] ?? 0, b[6] ?? 0, u), mix(a[7] ?? 0, b[7] ?? 0, u));
/** Ease-in-out camera move from mark a to b over the shot (frames 0 .. n - 1). */
export const camMove = (a: CamMark, b: CamMark, n: number) => (L: number) => camAt(a, b, ease(L, 0, n - 1));
/** Piecewise key track: [[frame, value], ...] with smooth steps between keys; held outside. */
export const track = (keys: [number, number][], f: number) => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (f <= keys[i][0]) return mix(keys[i - 1][1], keys[i][1], smooth(span(f, keys[i - 1][0], keys[i][0])));
  return keys[keys.length - 1][1];
};
export const track3 = (keys: [number, V3][], f: number): V3 => [0, 1, 2].map((k) => track(keys.map(([t, v]) => [t, v[k]]), f)) as V3;

/** Chew: jaw open 0..max per chew of `per` frames inside [from, to). */
export const chew = (f: number, from: number, to: number, per = 8, max = 0.25) => (f < from || f >= to ? 0 : max * Math.sin(Math.PI * (((f - from) % per) / per)) ** 2);
/** Speech mouth 0..1 inside [from, to) from the kit syllable envelope (seconds since the line start). */
export {syllableOpen} from '../kit/activity-mouths';

/** World point at screen x/y on the plane z = `z` (yaw-0 cameras): bisection on each axis. */
export const unproject = (c: YCam, px: Pt, z: number): V3 => {
  const solve = (k: 0 | 1, other: number) => {
    let lo = -5, hi = 5;
    for (let i = 0; i < 40; i++) {
      const m = (lo + hi) / 2, v: V3 = k === 0 ? [m, other, z] : [other, m, z], q = camPoint(c, v);
      if (!q) return m;
      const grow = k === 0 ? q[0] < px[0] : q[1] > px[1];
      if (grow) lo = m; else hi = m;
    }
    return (lo + hi) / 2;
  };
  const y = solve(1, 0), x = solve(0, y);
  return [x, solve(1, x), z];
};
