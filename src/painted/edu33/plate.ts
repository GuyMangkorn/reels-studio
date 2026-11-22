import {createElement, Fragment, type ComponentType, type CSSProperties} from 'react';
import {STILL_CAMERA} from '../kit/camera';
import {Grain} from '../kit/screen';
import type {PaintedShot} from '../shot';
import {drawAnimal, type AnimalAnchors, type AnimalPose} from '../kit/animals';
import {ramp, type Painter} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, mixYCam, type YCam} from '../kit/ycam';
import {K, KHAOTU, S, SOM} from './cast';
import {EDU33_TIMING, type Edu33ShotId} from './timing';

type ShotPlate = {
  paper?: string;
  paint: (p: Painter, frame: number) => void;
  clock?: (frame: number) => number;
  canvasStyle?: (frame: number) => CSSProperties;
  Overlay?: ComponentType<{frame: number}>;
};

export const ease = ramp;
export const radians = (degrees: number) => degrees * Math.PI / 180;
export const shotCamera = (from: YCam, to: YCam, frame: number, start: number, end: number) =>
  mixYCam(from, to, ease(frame, start, end));
export const position = (a: V3, b: V3, t: number): V3 =>
  [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

export const LINEUP_CAM: YCam = {x: 0, y: .55, z: 1.60, yaw: 0, pitch: radians(-2), f: 1160, hy: 640};

export const paintPet = (p: Painter, c: YCam, pet: 'khaotu' | 'som', pose: Partial<AnimalPose> = {},
  at: V3 = pet === 'khaotu' ? K : S, clock = p.t): AnimalAnchors | undefined => {
  const ground = camPoint(c, at);
  if (!ground) return;
  const anchors: AnimalAnchors = {};
  const dog = pet === 'khaotu';
  drawAnimal(p, dog ? 33004 : 33005, dog ? KHAOTU : SOM, ground, camUnit(c, at) * (dog ? 1 : 1.6),
    {view: 'front', state: 'sit', seatedFinish: true, contact: .65, ...(dog ? {} : {lid: .5}), ...pose}, clock, anchors);
  return anchors;
};


export const defineEp33Plate = (id: Edu33ShotId, plate: ShotPlate): PaintedShot => {
  const [, start, end] = EDU33_TIMING.find(([shot]) => shot === id)!;
  const frames = end - start;
  const local = (tl: number) => Math.max(0, Math.min(frames - 1, Math.round(tl * 30)));
  const {clock, canvasStyle, Overlay} = plate;
  return {
    id: `EDU33-${id}`,
    serves: [id],
    paper: plate.paper ?? '#b9aa91',
    camera: () => STILL_CAMERA,
    ...(clock ? {clock: (tl: number) => clock(local(tl)) / 30} : {}),
    ...(canvasStyle ? {canvasStyle: ({tl}: {tl: number}) => canvasStyle(local(tl))} : {}),
    paint: (p, {tl}) => plate.paint(p, local(tl)),
    Overlay: ({tl}) => createElement(Fragment, null,
      Overlay ? createElement(Overlay, {frame: local(tl)}) : null,
      canvasStyle ? null : createElement(Grain, {opacity: .07})),
  };
};
