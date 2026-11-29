// EDU-EP51-SHORT feed filler clips and quick-settings panel (Boss, W5.2 G4, 28 Nov 2026; EDU-EP51-BOARD-R3 B02-SH02 and B04-SH01). Flat vector
// in the PHONE-UI screen viewbox (432 x 790): a cooking clip (an egg in a pan), a scenery clip, the feed flick (old slides up, new follows), and
// the quick panel with the pairing tile (generic `PairIcon`, no brand, no device name).
import type {ReactNode} from 'react';
import {SCREEN} from './phone-ui';
import {PairIcon, TOAST} from './toast';

const S = {stroke: '#2b211c', strokeWidth: 4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

/** A fried egg in a pan on a stove, two steam curls. */
export const ClipCook = () => (
  <g>
    <rect width={SCREEN.w} height={SCREEN.h} fill="#ffd9a0" />
    <rect y={520} width={SCREEN.w} height={SCREEN.h - 520} fill="#a86b3c" />
    <rect x={300} y={398} width={150} height={34} rx={17} fill="#3b3f46" {...S} transform="rotate(-12 300 415)" />
    <ellipse cx={188} cy={450} rx={158} ry={92} fill="#3b3f46" {...S} />
    <ellipse cx={188} cy={440} rx={132} ry={70} fill="#565c66" />
    <path d="M 100 436 Q 96 392 160 396 Q 200 370 246 402 Q 296 420 270 462 Q 240 496 180 482 Q 108 492 100 436 Z" fill="#ffffff" {...S} />
    <ellipse cx={190} cy={434} rx={40} ry={30} fill="#ffb31f" {...S} />
    <path d="M 140 330 q -26 -36 0 -66 q 26 -30 0 -60 M 232 330 q -26 -36 0 -66 q 26 -30 0 -60" fill="none" stroke="#ffffff" strokeWidth={12} strokeLinecap="round" />
  </g>
);

/** A plain scenery clip: sun, two hills, water. */
export const ClipView = () => (
  <g>
    <rect width={SCREEN.w} height={SCREEN.h} fill="#bfe6f7" />
    <circle cx={312} cy={190} r={58} fill="#ffe14d" {...S} />
    <path d="M -10 470 Q 110 250 250 470 Z" fill="#5aa86a" {...S} />
    <path d="M 150 470 Q 320 300 460 470 Z" fill="#3f8c57" {...S} />
    <rect y={466} width={SCREEN.w} height={SCREEN.h - 466} fill="#4a9fd0" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${50 + i * 90} ${530 + (i % 2) * 70} q 24 -14 48 0`} fill="none" stroke="#ffffff" strokeWidth={8} strokeLinecap="round" />)}
  </g>
);

/** The feed flick: `from` slides up and out while `to` follows from below, `e` 0..1. */
export const Flick = ({e, from, to}: {e: number; from: ReactNode; to: ReactNode}) => {
  if (e <= 0) return <g>{from}</g>;
  if (e >= 1) return <g>{to}</g>;
  const d = SCREEN.h * (1 - (1 - e) ** 2);
  return <g><g transform={`translate(0 ${-d})`}>{from}</g><g transform={`translate(0 ${SCREEN.h - d})`}>{to}</g></g>;
};

/** Quick-settings panel over the clip. `down` 0..1 (slid in), `on` = the pairing tile lit blue, `ripple` 0..1 the tap ring on that tile. */
export const QuickPanel = ({down, on, ripple}: {down: number; on: boolean; ripple: number}) => {
  if (down <= 0.01) return null;
  const H = 470, tx = 120, ty = 150;
  return (
    <g transform={`translate(0 ${-H * (1 - down)})`}>
      <rect x={0} y={-40} width={SCREEN.w} height={H + 40} rx={36} fill="rgba(24,27,34,0.94)" />
      <rect x={SCREEN.w / 2 - 46} y={H - 26} width={92} height={10} rx={5} fill="#8b929e" />
      {/* the pairing tile: big, centred */}
      <rect x={tx} y={ty - 60} width={192} height={192} rx={48} fill={on ? TOAST.blue : '#59606b'} />
      <PairIcon cx={tx + 96} cy={ty + 36} s={66} color={on ? '#ffffff' : '#a7adb7'} />
      {/* three unrelated tiles: sun, moon, torch */}
      {[60, 216, 372].map((x) => <circle key={x} cx={x} cy={360} r={46} fill="#434a56" />)}
      <circle cx={60} cy={360} r={17} fill="#e8ebef" />
      <path d="M 226 336 a 26 26 0 1 0 14 40 a 22 22 0 0 1 -14 -40 z" fill="#e8ebef" />
      <path d="M 358 338 h 28 l -6 14 v 30 h -16 v -30 z" fill="#e8ebef" />
      {ripple > 0 && ripple < 1 && <circle cx={tx + 96} cy={ty + 36} r={30 + 110 * ripple} fill="none" stroke="#ffffff" strokeWidth={10} opacity={1 - ripple} />}
    </g>
  );
};
