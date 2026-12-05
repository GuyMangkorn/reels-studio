import type {ReactNode} from 'react';
import {useCallback} from 'react';
import {AbsoluteFill} from 'remotion';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {paintFigureAt} from '../kit/figure-at';
import {makePainter} from '../kit/painter';
import {BANK_DEF, LUNG, whistleBite} from './figs67';
import {ycam} from './looks';

// EDU-EP67-SHORT cover art for the Nature-EP02 style covers (Cover, 5 Dec 2026, user ask "Nature EP02 cover style, 3 versions"; CV07 cover-only painted
// heads, no text). Cover-only module: no episode shot file imports it, so no per-scene key changes. Each still is ONE kit figure (BANK = man-spiky,
// LUNG = man-elder + guard, the film's own cast and faces) squared to a near lens so the head fills the frame, on a flat KEY colour that
// an SVG colour-matrix key turns into a transparent cut-out (the sticker look of NAT-EP02 D1 is built from that cut-out in
// src/videos/edu-ep67/cover-nat.tsx). Render: sh scripts/edu-series/ep67/short/cover/render-art.sh
export const KEY = '#00e676';
type Art = {at: [number, number, number]; cam: ReturnType<typeof ycam>; paint: (p: ReturnType<typeof makePainter>) => void};

const head = (def: typeof BANK_DEF, face: Parameters<typeof paintFigureAt>[3]['face'], faceState: Parameters<typeof paintFigureAt>[3]['faceState'], cx: number, hy: number, f = 3000, seed = 6701): Art => {
  const cam = ycam(cx, 1.5, 1.2, 0, f, hy);
  return {at: [0, 0, 0], cam, paint: (p) => { paintFigureAt(p, cam, def, {at: [0, 0, 0], view: 'front', pose: 'P01', face, faceState, t: 0.3, seed, shadow: false}); }};
};

export const ARTS: Record<string, () => Art> = {
  // V1 BOSS smug (B01 L01, his shine habit): half-lidded, looking down screen right at the brush
  'ART-BOSS-SMUG': () => head(BANK_DEF, 'smug', {look: [0.9, 0.8]}, 0.0, 1065, 2209),
  // V2 LUNG with the whistle in his teeth (B01-SH03 L02), eyes on the brush
  'ART-LUNG-WHISTLE': () => head(LUNG, 'tired', {mouth: 'clench', bite: whistleBite(-1, 6), look: [0.9, 0.8], sweat: false}, 0.0, 925, 2209, 6702),
  // V3 BOSS shocked (B02-SH05 L06 startle), looking down at the brush
  'ART-BOSS-SHOCK': () => head(BANK_DEF, 'shock', {look: [-0.9, 0.8]}, 0.0, 1065, 2209, 6703),
};

const Still = ({id}: {id: string}) => {
  const art = ARTS[id]();
  const fn = useCallback(({brush, frame: f}: PaintContext) => art.paint(makePainter(brush, {t: 0.3, frame: f, fade: KEY})), [art]);
  return <AbsoluteFill style={{background: KEY}}><BrushCanvas paint={fn} paper={KEY} /></AbsoluteFill>;
};
export const COVER_ARTS = Object.fromEntries(Object.keys(ARTS).map((id) => [id, () => <Still id={id} />])) as Record<string, () => ReactNode>;
