import type {ReactNode} from 'react';
import {useCurrentFrame} from 'remotion';
import {EASE} from '../../photo/kit/camera';
import {clamp01} from './hard-rig';

/** Small episode props of the NAT-EP02 hard batch (Boss W5.2): pop wrapper, sparkle, trophy, dirt spray. All pure functions of the shot-local frame. */

/** Pop (sheet conventions): scale 0 -> 1.15 -> 1.00 over 6 f (easeOutBack), dropping `drop` px (24 by default) onto the contact point (px, py) of its layer. */
export const Pop = ({at, px, py, drop = 24, children}: {at: number; px: number; py: number; drop?: number; children: ReactNode}) => {
  const l = useCurrentFrame() - at;
  if (l < 0) return null;
  const u = Math.min(1, l / 6);
  return <div style={{position: 'absolute', inset: 0, transformOrigin: `${px}px ${py}px`, transform: `translate(0px, ${-drop * (1 - EASE.easeOutCubic(u))}px) scale(${EASE.easeOutBack(u)})`}}>{children}</div>;
};

/** Four-point sparkle (white, `#ffd23f` core) blinking once from `at`: scale 0 -> 1.2 -> 0 over 8 f. `size` is the stage px diameter; `unit` converts into a view's PNG px. */
export const Sparkle = ({x, y, at, size = 70, unit = 1}: {x: number; y: number; at: number; size?: number; unit?: number}) => {
  const l = useCurrentFrame() - at;
  if (l < 0 || l >= 8) return null;
  const s = 1.2 * Math.sin(Math.PI * clamp01(l / 8)), R = (size / 2) * unit;
  return <g transform={`translate(${x} ${y}) rotate(${l * 6}) scale(${s})`} style={{filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.4))'}}>
    <path d={`M 0 ${-R} Q ${R * 0.14} ${-R * 0.14} ${R} 0 Q ${R * 0.14} ${R * 0.14} 0 ${R} Q ${-R * 0.14} ${R * 0.14} ${-R} 0 Q ${-R * 0.14} ${-R * 0.14} 0 ${-R} Z`} fill="#fff" stroke="#fff" strokeWidth={2 * unit} strokeLinejoin="round"/>
    <circle r={R * 0.26} fill="#ffd23f"/>
  </g>;
};

/** Generic gold cup (no engraving), ~240 px tall, white 10 px border; base bottom at (x, floorY). Lands at `at` with a 60 px drop (B05-SH01; B05-SH02 reuses it). */
export const Trophy = ({x, floorY, at, height = 240}: {x: number; floorY: number; at: number; height?: number}) => {
  const l = useCurrentFrame() - at;
  if (l < 0) return null;
  const u = Math.min(1, l / 6), k = height / 240;
  // Same drawing as the Trophy of shots-easy.tsx (B05-SH02), so the cup does not change between the two shots.
  const bowl = 'M -80 -240 H 80 Q 80 -110 0 -90 Q -80 -110 -80 -240 Z';
  const handles = 'M -80 -218 Q -128 -218 -118 -172 Q -108 -138 -68 -142 M 80 -218 Q 128 -218 118 -172 Q 108 -138 68 -142';
  return <div style={{position: 'absolute', inset: 0, transformOrigin: `${x}px ${floorY}px`, transform: `translate(0px, ${-60 * (1 - EASE.easeOutCubic(u))}px) scale(${EASE.easeOutBack(u)})`}}>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.45))'}}>
      <g transform={`translate(${x} ${floorY}) scale(${k})`}>
        <g stroke="#fff" strokeWidth={22} strokeLinejoin="round" strokeLinecap="round" fill="#fff">
          <path d={bowl}/><rect x={-12} y={-92} width={24} height={66}/><rect x={-52} y={-28} width={104} height={28} rx={6}/><path d={handles} fill="none" strokeWidth={30}/>
        </g>
        <path d={handles} stroke="#ffd23f" strokeWidth={12} fill="none" strokeLinecap="round"/>
        <path d={bowl} fill="#ffd23f"/><rect x={-12} y={-92} width={24} height={66} fill="#e8b82a"/><rect x={-52} y={-28} width={104} height={28} rx={6} fill="#ffd23f"/>
        <path d="M -56 -226 Q -58 -150 -22 -118" stroke="#fff6c8" strokeWidth={9} fill="none" strokeLinecap="round"/>
      </g>
    </svg>
  </div>;
};

/**
 * Seeded dirt spray (B06-SH03): one particle per `every` frames from `start` at (ox, oy) stage px, size 6-14, velocity (+520..760, -(240..420)) px/s
 * (backward = screen right, up), gravity 1800 px/s2, life 0.6-0.9 s. Positions come from the index, so a seek gives the same picture.
 */
const frac = (v: number) => v - Math.floor(v);
const rnd = (i: number, k: number) => frac(Math.sin(i * 127.1 + k * 311.7) * 43758.5453);
export const dirtParticle = (i: number, l: number, o: {start: number; every: number; ox: number; oy: number}) => {
  const born = o.start + i * o.every, life = 0.6 + 0.3 * rnd(i, 3), age = (l - born) / 30;
  if (age < 0 || age >= life) return null;
  const vx = 520 + 240 * rnd(i, 1), vy = -(240 + 180 * rnd(i, 2));
  return {x: o.ox + vx * age, y: o.oy + vy * age + 0.5 * 1800 * age * age, r: (6 + 8 * rnd(i, 4)) / 2, shade: rnd(i, 5), fade: age > life * 0.8 ? 1 - (age - life * 0.8) / (life * 0.2) : 1};
};
export const DirtSpray = ({l, start, every = 3, ox, oy, count}: {l: number; start: number; every?: number; ox: number; oy: number; count: number}) =>
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    {Array.from({length: count}, (_, i) => {
      const p = dirtParticle(i, l, {start, every, ox, oy});
      return p ? <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={p.shade > 0.5 ? '#6a4a2a' : '#4d3520'} opacity={p.fade}/> : null;
    })}
  </svg>;
