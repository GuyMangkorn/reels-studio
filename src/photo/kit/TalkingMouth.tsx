import {useId} from 'react';
import type {PhotoMouth} from './manifest';

/**
 * Talking cartoon mouth (Boss demo, 3 Dec 2026; status Design/proposed): a viseme set drawn in the view's PNG pixel space at
 * the manifest mouth anchor, so it rides through idle, bob and squash with the animal. Put it in an SVG whose viewBox is the
 * PNG (PhotoAnimal's `children` slot). Drive it from `open`/`tone` (scripts/mouth-envelope.mjs) or force one viseme.
 */
export type Viseme = 'closed' | 'o' | 'ah' | 'wide' | 'ee' | 'ee-open';
/** w: half-width factor (× anchor w), h: opening height (× anchor w), k: corner roundness (1 = round O), tongue/teeth 0..1. */
type Shape = {w: number; h: number; k: number; tongue: number; teeth: number; smile: number};
export const VISEMES: Record<Viseme, Shape> = {
  closed: {w: 1, h: 0, k: 0.5, tongue: 0, teeth: 0, smile: 1},
  o: {w: 0.42, h: 0.5, k: 1, tongue: 0.3, teeth: 0, smile: 0},
  ah: {w: 0.78, h: 0.62, k: 0.7, tongue: 0.8, teeth: 0, smile: 0.1},
  wide: {w: 1, h: 0.95, k: 0.5, tongue: 1, teeth: 0.6, smile: 0.15},
  ee: {w: 1.12, h: 0.14, k: 0.45, tongue: 0, teeth: 1, smile: 0.5},
  'ee-open': {w: 1.1, h: 0.4, k: 0.45, tongue: 0.4, teeth: 1, smile: 0.4},
};
const mix = (a: Shape, b: Shape, t: number): Shape => Object.fromEntries((Object.keys(a) as (keyof Shape)[]).map(k => [k, a[k] + (b[k] - a[k]) * t])) as Shape;

/** Continuous shape from the loudness `open` (0..1) and brightness `tone` (0 low vowel .. 1 bright): blends the viseme ladder. */
export const shapeFromAudio = (open: number, tone: number): Shape => {
  const ladder = (names: Viseme[]) => {
    const u = Math.min(0.999, Math.max(0, open)) * (names.length - 1), i = Math.floor(u);
    return mix(VISEMES[names[i]], VISEMES[names[i + 1]], u - i);
  };
  const low = ladder(['closed', 'o', 'ah', 'wide']), high = ladder(['closed', 'ee', 'ee-open', 'wide']);
  return mix(low, high, Math.min(1, Math.max(0, (tone - 0.25) / 0.4)));
};

const INK = '#2a1214', INSIDE = '#5b1420', TONGUE = '#ff7f8f', TONGUE_DARK = '#e0566c';

export type TalkingMouthProps = {
  mouth: PhotoMouth;
  open?: number;
  tone?: number;
  viseme?: Viseme;
  /** Multiplies the manifest width (default 1). */
  scale?: number;
  /** Beat squash 0..1 (head-bob beats): the mouth pops 8% wider. */
  stress?: number;
};

export const TalkingMouth = ({mouth, open = 0, tone = 0, viseme, scale = 1, stress = 0}: TalkingMouthProps) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const s = viseme ? VISEMES[viseme] : shapeFromAudio(open, tone);
  const W = mouth.w * scale * (1 + 0.08 * stress), a = (W / 2) * s.w, H = W * s.h * 0.5;
  const sw = Math.max(2.5, W * 0.04);
  // Corners sit slightly lifted in a smile; the closed mouth is a smile curve, so the middle drops while the lips are shut.
  const lift = W * 0.07 * s.smile, drop = W * 0.2 * s.smile * (1 - Math.min(1, s.h * 3));
  const top = -H * 0.3 + drop, bot = H * 0.7 + drop, cy = -lift;
  const kx = a * s.k;
  const up = `M ${-a} ${cy} C ${-kx} ${top / 0.75 + cy * 0.33} ${kx} ${top / 0.75 + cy * 0.33} ${a} ${cy}`;
  const lo = `C ${kx} ${bot / 0.75 + cy * 0.33} ${-kx} ${bot / 0.75 + cy * 0.33} ${-a} ${cy} Z`;
  const shape = `${up} ${lo}`;
  const id = `tm-${uid}`;
  const opened = s.h > 0.06;
  return <g transform={`translate(${mouth.x} ${mouth.y})`} strokeLinejoin="round" strokeLinecap="round">
    {opened ? <>
      <clipPath id={id}><path d={shape}/></clipPath>
      <path d={shape} fill={INSIDE}/>
      <g clipPath={`url(#${id})`}>
        {s.teeth > 0.05 ? <rect x={-a} y={top - H * 0.1} width={2 * a} height={H * 0.34 * s.teeth + H * 0.1} rx={W * 0.03} fill="#fff"/> : null}
        <ellipse cx={0} cy={bot * 0.96} rx={a * 0.62} ry={Math.max(1, (bot - top) * 0.36 * s.tongue)} fill={TONGUE}/>
        {s.tongue > 0.5 ? <path d={`M 0 ${bot * 0.96 - (bot - top) * 0.3 * s.tongue} V ${bot * 0.96 - (bot - top) * 0.1}`} stroke={TONGUE_DARK} strokeWidth={sw * 0.4} fill="none"/> : null}
      </g>
      <path d={shape} fill="none" stroke={INK} strokeWidth={sw}/>
    </> : <path d={`M ${-a} ${cy} Q 0 ${cy + W * 0.34 * s.smile + sw * 0.4} ${a} ${cy}`} fill="none" stroke={INK} strokeWidth={sw * 1.15}/>}
  </g>;
};
