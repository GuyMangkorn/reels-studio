import {useId} from 'react';
import {useCurrentFrame} from 'remotion';
import type {PhotoEye} from './manifest';
import {blinkAmount, pupilOffset} from './motion';

export type EyeMood = 'normal' | 'bored' | 'scared' | 'sad' | 'crying';
export type Look = {x: number; y: number};

export type GooglyEyesProps = {
  /** The view's real eyes (manifest `eyes`, PNG px); one cartoon eye is drawn on each. */
  eyes: PhotoEye[];
  /** Pupil direction, x/y in -1..1 (+x screen right, +y down); a function of the frame to animate it. */
  look?: Look | ((frame: number) => Look);
  /** Frames at which a blink starts (6 frames each unless `blinkFrames` is set). */
  blink?: readonly number[];
  /** Blink length in frames (default 6; a slow blink is 12): closes over a third, shut 1 frame, then opens. */
  blinkFrames?: number;
  mood?: EyeMood;
  /** Multiplies the eye diameter (default 2.4 × the real eye radius). */
  scale?: number;
  /** Frame for the pure-frame drivers; defaults to the current (Sequence-local) frame. */
  frame?: number;
};

/**
 * Per-mood eye shape: size factor, pupil radius (× eye radius), pupil drop (+ down, − up), and the resting upper-lid edge
 * at the inner and outer side (eye-local y as a fraction of the radius; −1 = no lid, 0 = half shut). Bored is a flat
 * half lid; sad and crying are worried: the lid only cuts the outer top, slanting up toward the inner side.
 */
const MOOD: Record<EyeMood, {size: number; pupil: number; drop: number; inner: number; outer: number; gloss: boolean}> = {
  normal: {size: 1, pupil: 0.46, drop: 0, inner: -1, outer: -1, gloss: false},
  bored: {size: 1, pupil: 0.42, drop: 0.45, inner: 0, outer: 0, gloss: false},
  scared: {size: 1.14, pupil: 0.22, drop: 0, inner: -1, outer: -1, gloss: false},
  sad: {size: 1, pupil: 0.56, drop: -0.3, inner: -1, outer: -0.45, gloss: true},
  crying: {size: 1, pupil: 0.58, drop: -0.3, inner: -1, outer: -0.45, gloss: true},
};

const INK = '#111';
const LID = '#dccbbb';
const TEAR = '#3d9bff', TEAR_EDGE = '#1b5fc4';

const Tears = ({R, sw, outer, frame, phase}: {R: number; sw: number; outer: number; frame: number; phase: number}) => {
  const tw = 0.46 * R, x0 = outer * 0.28 * R, y0 = 0.78 * R;
  // Stream length breathes; drops fall from its end on a loop (period 20 frames), each eye on its own phase.
  const L = R * (1.9 + 0.3 * Math.sin((frame + phase) * 0.23));
  const wig = (y: number) => 0.06 * R * Math.sin(y / R * 2.4 + frame * 0.3 + phase);
  const P = 20;
  const drops = [0, P / 2].map(o => ((frame + phase + o) % P) / P);
  const pts = Array.from({length: 7}, (_, i) => y0 + (L * i) / 6);
  const left = pts.map(y => `${x0 - tw / 2 + wig(y)},${y}`).join(' L ');
  const right = [...pts].reverse().map(y => `${x0 + tw / 2 + wig(y)},${y}`).join(' L ');
  const end = y0 + L;
  return <g>
    <path d={`M ${left} L ${right} Z`} fill={TEAR} stroke={TEAR_EDGE} strokeWidth={sw * 0.45} strokeLinejoin="round"/>
    <circle cx={x0 + wig(end)} cy={end} r={tw * 0.62} fill={TEAR} stroke={TEAR_EDGE} strokeWidth={sw * 0.45}/>
    <path d={`M ${x0 - tw * 0.18 + wig(y0 + L * 0.2)},${y0 + L * 0.15} L ${x0 - tw * 0.18 + wig(y0 + L * 0.7)},${y0 + L * 0.7}`} stroke="#d6ecff" strokeWidth={tw * 0.16} strokeLinecap="round"/>
    {drops.map((u, i) => <circle key={i} cx={x0 + wig(end)} cy={end + tw * 0.5 + u * R * 2.2} r={tw * 0.42 * (1 - 0.35 * u)} fill={TEAR} stroke={TEAR_EDGE} strokeWidth={sw * 0.35} opacity={1 - u}/>)}
  </g>;
};

/**
 * Cartoon googly eyes over a photo animal's real eyes, in that view's PNG pixel space: render inside an SVG whose
 * viewBox is the PNG (PhotoAnimal does this), so the eyes follow every move and scale of the animal.
 */
export const GooglyEyes = ({eyes, look = {x: 0, y: 0}, blink = [], blinkFrames = 6, mood = 'normal', scale = 1, frame: frameProp}: GooglyEyesProps) => {
  const current = useCurrentFrame();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const frame = frameProp ?? current;
  const m = MOOD[mood];
  const lk = typeof look === 'function' ? look(frame) : look;
  const off = pupilOffset({x: lk.x, y: Math.min(1, lk.y + m.drop)});
  const shut = blinkAmount(blink, frame, blinkFrames);
  const tearsOn = mood === 'crying';
  if (scale <= 0.001) return null;
  const cx0 = eyes.reduce((s, e) => s + e.x, 0) / Math.max(1, eyes.length);
  return <g>
    {eyes.map((e, i) => {
      const R = e.r * 1.2 * scale * m.size, sw = Math.max(2, R * 0.1), pr = R * m.pupil;
      const travel = Math.max(0, R - sw / 2 - pr - R * 0.05);
      // Scared pupils tremble (pure function of the frame).
      const jx = mood === 'scared' ? 0.04 * R * Math.sin(frame * 3.1 + i) : 0, jy = mood === 'scared' ? 0.03 * R * Math.sin(frame * 4.3 + i * 2) : 0;
      const px = off.x * travel + jx, py = off.y * travel + jy;
      // Outer side: away from the eyes' centre; a lone eye uses its manifest side.
      const outer = eyes.length > 1 ? Math.sign(e.x - cx0) || 1 : e.side === 'screen-left' ? -1 : 1;
      // Lid edges in eye-local px: the mood's resting edge, closed toward the middle by a blink; the lower lid rises to
      // meet it, and a closing eye bends the edge into a dark lash curve.
      const id = `ge-${uid}-${i}`;
      const mix = (y: number) => (y + (0 - y) * shut) * R;
      const yIn = mix(m.inner), yOut = mix(m.outer);
      const yL = outer < 0 ? yOut : yIn, yR = outer < 0 ? yIn : yOut;
      const bend = 0.24 * R * shut, mid = (yL + yR) / 2 + bend;
      const lidOn = Math.max(yL, yR) > -R * 0.98;
      const curveAt = (t: number) => ({x: -R + 2 * R * t, y: (1 - t) ** 2 * yL + 2 * t * (1 - t) * mid + t * t * yR});
      const lash = shut > 0.75 ? (shut - 0.75) / 0.25 : 0;
      return <g key={i} transform={`translate(${e.x} ${e.y})`}>
        <clipPath id={id}><circle r={R - sw / 2}/></clipPath>
        {tearsOn ? <Tears R={R} sw={sw} outer={outer} frame={frame} phase={i * 7}/> : null}
        <circle r={R} fill="#fff" stroke={INK} strokeWidth={sw}/>
        <g clipPath={`url(#${id})`}>
          <circle cx={px} cy={py} r={pr} fill={INK}/>
          <circle cx={px - pr * 0.35} cy={py - pr * 0.38} r={pr * (m.gloss ? 0.36 : 0.3)} fill="#fff"/>
          {m.gloss ? <circle cx={px + pr * 0.4} cy={py + pr * 0.35} r={pr * 0.14} fill="#fff"/> : null}
          {tearsOn ? <rect x={-R} y={R * 0.5} width={2 * R} height={R} fill={TEAR} opacity={0.9}/> : null}
          {lidOn ? <path d={`M ${-2 * R} ${-2 * R} H ${2 * R} V ${yR} H ${R} Q 0 ${mid} ${-R} ${yL} H ${-2 * R} Z`} fill={LID}/> : null}
          {shut > 0 ? <rect x={-2 * R} y={R - R * shut} width={4 * R} height={2 * R} fill={LID}/> : null}
        </g>
        {lidOn ? <path d={`M ${-R} ${yL} Q 0 ${mid} ${R} ${yR}`} fill="none" stroke={INK} strokeWidth={sw * (1.1 + 0.4 * shut)} strokeLinecap="round" clipPath={`url(#${id})`}/> : null}
        {shut > 0 && shut < 1 ? <line x1={-R} x2={R} y1={R - R * shut} y2={R - R * shut} stroke={INK} strokeWidth={sw * 0.8} clipPath={`url(#${id})`}/> : null}
        {lash > 0 ? [0.3, 0.5, 0.7].map(t => {
          const c = curveAt(t), dx = (t - 0.5) * 0.5 * R;
          return <line key={t} x1={c.x} y1={c.y} x2={c.x + dx} y2={c.y + 0.24 * R} stroke={INK} strokeWidth={sw * 0.9} strokeLinecap="round" opacity={lash}/>;
        }) : null}
      </g>;
    })}
  </g>;
};
