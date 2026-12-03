import type {ReactNode} from 'react';
import {useCurrentFrame} from 'remotion';
import {counterValue, EASE, stickerLand} from './camera';
import {WorldLayer} from './PhotoShot';

/**
 * Stickers (Boss build list 3; NAT-EP01 VD07-VD08): die-cut badge, fill #ffd23f, text #2b1a12 Noto Sans Thai 800 84 px, white
 * 10 px border, radius 28, soft drop shadow; screen-locked (place outside any WorldLayer). Frames are shot-local.
 */
const badge = (x: number, y: number, scale: number, rot: number): React.CSSProperties => ({
  position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${scale})`, background: '#ffd23f', color: '#2b1a12',
  border: '10px solid #fff', borderRadius: 28, padding: '6px 30px 10px', fontFamily: 'Noto Sans Thai', fontWeight: 800, fontSize: 84, lineHeight: 1.15,
  whiteSpace: 'nowrap', boxShadow: '0 10px 22px rgba(0,0,0,0.45)', fontVariantNumeric: 'tabular-nums',
});

/** Badge centred at (x, y): lands at `at` (scale 0 → 1.15 → 1.00 over 6 frames, rotation -14° → `rot`) and stays. */
export const Sticker = ({x, y, rot = 0, at = 0, children}: {x: number; y: number; rot?: number; at?: number; children: ReactNode}) => {
  const frame = useCurrentFrame();
  const l = stickerLand(frame, at, rot);
  if (l.scale <= 0) return null;
  return <div lang="th" style={badge(x, y, l.scale, l.rot)}>{children}</div>;
};

/**
 * Year counter "~N ปี": lands at `at` showing the first value, rolls to the last value, then re-lands (scale 1.15 → 1.00
 * over 6 frames) at `relandAt`. The text always starts with "~" (script rule: no bare number).
 */
export const CounterSticker = ({x, y, rot = 0, at, from, to, rollFrom, rollUntil, relandAt, unit = 'ปี'}: {x: number; y: number; rot?: number; at: number; from: number; to: number; rollFrom: number; rollUntil: number; relandAt: number; unit?: string}) => {
  const frame = useCurrentFrame();
  const land = stickerLand(frame, at, rot);
  if (land.scale <= 0) return null;
  const t = frame - relandAt;
  const scale = t >= 0 && t < 6 ? 1.15 - 0.15 * EASE.easeOutCubic(t / 6) : land.scale;
  return <div lang="th" style={badge(x, y, scale, land.rot)}>~{counterValue(frame, from, to, rollFrom, rollUntil)} {unit}</div>;
};

/**
 * Dotted path line (B11-SH02): white dots (14 px, 18 px gap) laid along y from `x0` toward the moving `head`; the dots stay
 * where they were drawn (world-locked, so it sits inside the camera). Draw it inside a PhotoShot.
 */
export const DottedPath = ({y, x0, head, dot = 14, gap = 18}: {y: number; x0: number; head: number; dot?: number; gap?: number}) => {
  if (Math.abs(head - x0) < 1) return null;
  const lo = Math.min(x0, head), hi = Math.max(x0, head), dir = head < x0 ? -1 : 1;
  const period = dot + gap, n = Math.floor((hi - lo) / period);
  return <WorldLayer>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', filter: 'drop-shadow(0 3px 4px rgba(0,0,0,0.45))'}}>
      {Array.from({length: n + 1}, (_, i) => <circle key={i} cx={x0 + dir * i * period} cy={y} r={dot / 2} fill="#fff"/>)}
    </svg>
  </WorldLayer>;
};
