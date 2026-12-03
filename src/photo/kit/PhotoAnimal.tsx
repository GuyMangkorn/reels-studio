import type {ReactNode} from 'react';
import {Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {CartoonMouth, type CartoonMouthProps} from './CartoonMouth';
import {GooglyEyes, type GooglyEyesProps} from './GooglyEyes';
import {eyeCentroid, photoView, type PhotoViewName} from './manifest';
import {motionPose, type MotionSpec} from './motion';

export type PhotoAnimalProps = {
  /** Manifest ID (src/photo/kit/animals.json). */
  id: string;
  view: PhotoViewName;
  /** Stage x (px) of the PNG's horizontal centre. */
  x: number;
  /** Stage y (px) of the floor line; the view's `ground_y` stands on it. */
  floorY: number;
  /** Displayed width of the whole PNG in stage px (the PNG keeps its aspect). */
  width: number;
  motions?: MotionSpec[];
  /** Cartoon eyes on the real eyes; `false` for none. */
  eyes?: Omit<GooglyEyesProps, 'eyes' | 'frame'> | false;
  /** Cartoon mouth at the manifest mouth (or its own `at`); omitted = none. */
  mouth?: Omit<CartoonMouthProps, 'mouth' | 'frame'>;
  /** Soft contact shadow on the floor line (default on; every animal needs one). */
  shadow?: boolean;
  /** Rotation/scale pivot in PNG px (default the ground point: x centre, ground_y); a floating prop pivots on its centre. */
  pivot?: {x: number; y: number};
  /** Props drawn in the PNG's own pixel space, above the photo and below the cartoon eyes: they follow body motion (see PropOnAnchor). */
  children?: ReactNode;
  /** Drawn above the cartoon eyes and mouth, same PNG space (a prop hanging over the googly eye). */
  front?: ReactNode;
  /** Extra rotation in degrees about the pivot (a rolling ball); added to the motions' rotation. */
  rotate?: number;
  /** Frame for every driver; defaults to the current (Sequence-local) frame. */
  frame?: number;
};

/**
 * One photoreal cutout view with cartoon eyes and mouth in the same transform. Every overlay is drawn in the PNG's own
 * pixel space (an SVG with the PNG's viewBox), so the eyes stay on the real eyes through motion, scale and push-in.
 * Transform chain (one owner): camera push-in about the face, then PNG→stage placement, then body motion about the
 * ground point (x centre, ground_y).
 */
export const PhotoAnimal = ({id, view, x, floorY, width, motions = ['idle'], eyes = {}, mouth, shadow = true, pivot, children, front, rotate = 0, frame: frameProp}: PhotoAnimalProps) => {
  const current = useCurrentFrame();
  const {fps} = useVideoConfig();
  const frame = frameProp ?? current;
  const v = photoView(id, view);
  const s = width / v.w;
  const left = x - (v.w / 2) * s, top = floorY - v.ground_y * s;
  const ox = pivot?.x ?? v.w / 2, oy = pivot?.y ?? v.ground_y;
  const p = motionPose(motions, frame, v.h, fps);
  const face = eyeCentroid(v);
  const fx = left + face.x * s, fy = top + face.y * s;
  const camera = `translate(${fx}px, ${fy}px) scale(${p.zoom}) translate(${-fx}px, ${-fy}px)`;
  const place = `translate(${left}px, ${top}px) scale(${s}) translate(${ox}px, ${oy}px)`;
  const body = `${camera} ${place} translate(${p.dx}px, ${p.dy}px) rotate(${p.rot + rotate}deg) scale(${p.sx}, ${p.sy}) translate(${-ox}px, ${-oy}px)`;
  const box = {position: 'absolute', left: 0, top: 0, transformOrigin: '0 0'} as const;
  // Shadow stays on the floor: it follows dx and the camera, shrinks and fades as the body lifts.
  const lift = Math.min(1, p.lift / (v.h * 0.25));
  return <>
    {shadow ? <svg style={{...box, overflow: 'visible', transform: `${camera} ${place} translate(${p.dx}px, 0px)`}} width={1} height={1}>
      <defs><radialGradient id={`pa-sh-${id}-${view}`}><stop offset="0" stopColor="#000" stopOpacity={0.5}/><stop offset="1" stopColor="#000" stopOpacity={0}/></radialGradient></defs>
      <ellipse cx={v.w / 2 - ox} cy={v.ground_y - oy} rx={v.w * 0.44 * (1 - 0.3 * lift)} ry={v.w * 0.045 * (1 - 0.3 * lift)} fill={`url(#pa-sh-${id}-${view})`} opacity={1 - 0.5 * lift}/>
    </svg> : null}
    <div style={{...box, width: v.w, height: v.h, transform: body}}>
      <Img src={staticFile(v.file)} style={{width: v.w, height: v.h, display: 'block'}}/>
      {children}
      <svg style={{position: 'absolute', inset: 0, overflow: 'visible'}} width={v.w} height={v.h} viewBox={`0 0 ${v.w} ${v.h}`}>
        {mouth ? <CartoonMouth {...mouth} mouth={v.mouth} frame={frame}/> : null}
        {eyes ? <GooglyEyes {...eyes} eyes={v.eyes} frame={frame}/> : null}
      </svg>
      {front}
    </div>
  </>;
};
