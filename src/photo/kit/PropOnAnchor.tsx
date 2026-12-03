import {Img, staticFile, useCurrentFrame} from 'remotion';
import {EASE} from './camera';

/**
 * A prop attached to a point of an animal's PNG (Boss build list 4; NAT-EP01 copepod on the shark's eye). Render it as a child
 * (below the cartoon eyes) or as `front` of PhotoAnimal, so it lives in the animal's own pixel space and follows its body
 * motion and the shot camera. It hangs from `attach` (PNG px of the animal) with the prop PNG's `top` point on it, swings
 * ±`swayDeg` at `swayHz` about that point, and pops on at `popAt` (scale 0 → 1.1 → 1.0 over 6 frames from the attach point).
 */
export type PropOnAnchorProps = {
  /** Prop file, public path (animals.json `file`). */
  file: string;
  /** Prop PNG size and the point of it that sits on the attach point (its top end), prop PNG px. */
  png: {w: number; h: number; top: {x: number; y: number}};
  /** Length of the prop from its attach point to its far end (prop PNG px along y `bottom`), in the animal's PNG px. */
  bottom: number;
  length: number;
  attach: {x: number; y: number};
  popAt?: number;
  swayDeg?: number;
  swayHz?: number;
  frame?: number;
  fps?: number;
};

export const PropOnAnchor = ({file, png, bottom, length, attach, popAt = 0, swayDeg = 6, swayHz = 0.6, frame: frameProp, fps = 30}: PropOnAnchorProps) => {
  const current = useCurrentFrame();
  const frame = frameProp ?? current;
  const t = frame - popAt;
  if (t < 0) return null;
  const k = length / (bottom - png.top.y);
  const pop = t >= 6 ? 1 : t < 4 ? 1.1 * EASE.easeOutCubic(t / 4) : 1.1 - 0.1 * EASE.easeInOutQuad((t - 4) / 2);
  const sway = swayDeg * Math.sin(2 * Math.PI * swayHz * (frame / fps));
  return <div style={{position: 'absolute', left: attach.x, top: attach.y, width: 0, height: 0, transform: `rotate(${sway}deg) scale(${pop})`, transformOrigin: '0 0'}}>
    <Img src={staticFile(file)} style={{position: 'absolute', left: -png.top.x * k, top: -png.top.y * k, width: png.w * k, height: png.h * k, maxWidth: 'none'}}/>
  </div>;
};
