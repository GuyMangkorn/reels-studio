import {motionPose, type MotionSpec} from './motion';
import type {PhotoView} from './manifest';

/**
 * Where a PNG point lands on the stage (PhotoAnimal's transform chain, without the animal-level push-in): scale about
 * the squash/rotation pivot, rotate, lift/shake offset, then the placement. Used to keep attached things glued and to
 * measure gaps (the googly-on-eye offset, the beetle-to-ball contact) as numbers instead of by eye.
 */
export type Placement = {x: number; floorY: number; width: number};
export const stagePoint = (
  v: Pick<PhotoView, 'w' | 'h' | 'ground_y'>,
  at: Placement,
  p: {x: number; y: number},
  frame: number,
  motions: MotionSpec[] = ['idle'],
  opts: {pivot?: {x: number; y: number}; rotate?: number; fps?: number} = {},
): {x: number; y: number} => {
  const s = at.width / v.w, left = at.x - (v.w / 2) * s, top = at.floorY - v.ground_y * s;
  const ox = opts.pivot?.x ?? v.w / 2, oy = opts.pivot?.y ?? v.ground_y;
  const m = motionPose(motions, frame, v.h, opts.fps ?? 30);
  const qx = (p.x - ox) * m.sx, qy = (p.y - oy) * m.sy;
  const r = ((m.rot + (opts.rotate ?? 0)) * Math.PI) / 180, c = Math.cos(r), sn = Math.sin(r);
  return {x: left + (ox + m.dx + qx * c - qy * sn) * s, y: top + (oy + m.dy + qx * sn + qy * c) * s};
};
