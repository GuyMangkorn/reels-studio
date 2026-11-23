import {createElement, type ReactNode} from 'react';
import {AbsoluteFill} from 'remotion';
import {STILL_CAMERA, type Camera} from '../kit/camera';
import type {Painter} from '../kit/painter';
import type {PaintedShot} from '../shot';
import {shotRange, type Edu35ShotId} from './timing';

// EDU-EP35-SHORT plate adapter (Boss W5.2 hard batch 1, 2026-11-22): one registered painted plate per shot from its shot file
// (src/painted/edu35/shots/<SHOT-ID>.tsx). Registry ID `EDU35-<shot id>`; shot-local frame L = round(tl * 30) clamped to [0, N - 1].
// The yaw camera is animated inside `paint` (painted 3D camera); `picture` is the optional picture-stage push of a flat shot (B01-SH01),
// applied to the canvas and, as one CSS transform, to the overlay. No Grade or Grain layer (VD35-01: the grain is painted in the canvas, as the
// look frames in look.tsx). Captions, the @TamMaiLa mark, the story label and sound are the Editor's timeline.

export type Ep35Plate = {
  paper: string;
  /** Paint shot-local frame L (world marks, screen px). */
  paint: (p: Painter, L: number) => void;
  /** Picture-stage push at frame L (flat shots only); absent = still. */
  picture?: (L: number) => Camera;
  /** DOM layers over the canvas at frame L (SVG hand, chat bubbles, chips, `Hands3D`), inside the picture push. */
  overlay?: (L: number) => ReactNode;
  /** DOM layers over the canvas at frame L that ignore the picture push (screen-space chips). */
  screen?: (L: number) => ReactNode;
};

/** Every built plate by shot ID (headless measure and QA scripts read it). */
export const EP35_PLATES: Partial<Record<Edu35ShotId, Ep35Plate>> = {};

export const frameOfShot = (tl: number, frames: number) => Math.max(0, Math.min(frames - 1, Math.round(tl * 30)));

export const defineEp35Plate = (id: Edu35ShotId, plate: Ep35Plate): PaintedShot => {
  const {frames} = shotRange(id);
  EP35_PLATES[id] = plate;
  const L = (tl: number) => frameOfShot(tl, frames);
  return {
    id: `EDU35-${id}`,
    serves: [id],
    paper: plate.paper,
    camera: (tl) => plate.picture?.(L(tl)) ?? STILL_CAMERA,
    paint: (p, {tl}) => plate.paint(p, L(tl)),
    Overlay: ({tl, camera}) => {
      const f = L(tl);
      const o = plate.overlay?.(f), s = plate.screen?.(f);
      if (!o && !s) return null;
      const push = camera.s !== 1 || camera.dx !== 0 || camera.dy !== 0;
      return createElement(AbsoluteFill, null,
        o ? createElement(AbsoluteFill, {style: push ? {transformOrigin: '0 0', transform: `translate(${camera.fx + camera.dx}px, ${camera.fy + camera.dy}px) scale(${camera.s}) translate(${-camera.fx}px, ${-camera.fy}px)`} : undefined}, o) : null,
        s ?? null);
    },
  };
};
