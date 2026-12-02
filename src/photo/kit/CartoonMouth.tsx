import {useId} from 'react';
import {useCurrentFrame} from 'remotion';
import type {PhotoMouth} from './manifest';

export type MouthShape = 'smile' | 'open-scream' | 'flat';

export type CartoonMouthProps = {
  shape: MouthShape;
  /** The view's manifest `mouth` (PNG px); when null the `at`/`width` props place it. */
  mouth?: PhotoMouth | null;
  /** Fallback centre in PNG px when the manifest has no mouth for this view. */
  at?: {x: number; y: number};
  /** Fallback width in PNG px (default 90). */
  width?: number;
  /** Multiplies the width. */
  scale?: number;
  /** Frame for the scream quiver; defaults to the current frame. */
  frame?: number;
};

const INK = '#111';

/** A cartoon mouth in the view's PNG pixel space (render inside PhotoAnimal's SVG so it moves with the animal). */
export const CartoonMouth = ({shape, mouth, at, width = 90, scale = 1, frame: frameProp}: CartoonMouthProps) => {
  const current = useCurrentFrame();
  const frame = frameProp ?? current;
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const c = mouth ?? (at ? {...at, w: width} : null);
  if (!c) return null;
  const W = c.w * scale, sw = Math.max(2, W * 0.07);
  if (shape === 'flat') return <line x1={c.x - W / 2} x2={c.x + W / 2} y1={c.y} y2={c.y} stroke={INK} strokeWidth={sw * 1.2} strokeLinecap="round"/>;
  if (shape === 'smile') return <path d={`M ${c.x - W / 2} ${c.y} Q ${c.x} ${c.y + W * 0.5} ${c.x + W / 2} ${c.y}`} fill="none" stroke={INK} strokeWidth={sw * 1.2} strokeLinecap="round"/>;
  // open-scream: a tall oval that quivers (pure function of the frame), top teeth and a tongue inside.
  const rx = W / 2 * (1 + 0.03 * Math.sin(frame * 2.3)), ry = W * 0.62 * (1 + 0.06 * Math.sin(frame * 1.7 + 0.5));
  const id = `cm-${uid}`;
  return <g transform={`translate(${c.x} ${c.y})`}>
    <clipPath id={id}><ellipse rx={rx} ry={ry}/></clipPath>
    <ellipse rx={rx} ry={ry} fill="#6e0b12"/>
    <g clipPath={`url(#${id})`}>
      <rect x={-rx} y={-ry} width={2 * rx} height={ry * 0.32} fill="#fff"/>
      <ellipse cy={ry * 0.85} rx={rx * 0.72} ry={ry * 0.48} fill="#ff6b7a"/>
    </g>
    <ellipse rx={rx} ry={ry} fill="none" stroke={INK} strokeWidth={sw}/>
  </g>;
};
