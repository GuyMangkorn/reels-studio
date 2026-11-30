// Cover-only entry for EDU-EP55-SHORT (Cover, 30 Nov 2026): compositions `EDU-EP55-SHORT-PIC-COVERS` (pick 1) and `EDU-EP55-SHORT-COVERS`
// (pick 2), one 1 s scene per candidate, the cover at scene frame 15. EP55 shots are `Pic55` functions, not registry plates, so the covers
// cannot use `coversVideo`; this entry pushes into episode shots at a chosen local frame and draws them with the shared `CoverOverlay`.
// Nothing imports it, and no episode file changes.
//   sh scripts/edu-series/ep55/short/cover/render.sh pic|text
import {loadFont} from '@remotion/fonts';
import {useCallback} from 'react';
import {AbsoluteFill, Composition, registerRoot, staticFile, useCurrentFrame} from 'remotion';
import {type Cover, CoverOverlay, type CoverStyle} from '../../videos/cover-overlay';
import {EDU55_COVER_STYLE, EDU55_COVERS, EDU55_PICK, EDU55_PICS} from '../../videos/covers/edu-ep55';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {Hands3D} from '../kit/hand3d';
import {makePainter} from '../kit/painter';
import {Grain} from '../kit/screen';
import {SHOT_FNS55} from './registry55';
import type {Pic55, Shot55, Vec55} from './shots55';

if (typeof document !== 'undefined') loadFont({family: 'Noto Sans Thai', url: staticFile('fonts/NotoSansThai.ttf'), weight: '100 900'});

/** Push by `k` so the shot's picture point (sx, sy) lands on (dx, dy). */
type Push = {k: number; from: [number, number]; to: [number, number]};
export const PICTURES: Record<string, {shot: Shot55; local: number; push: Push}> = {
  'P1-panic-keys': {shot: 'B01-SH06', local: 90, push: {k: 1.15, from: [365, 760], to: [388, 870]}},
  'P2-pee-dance-door': {shot: 'B01-SH03', local: 50, push: {k: 1.36, from: [490, 1100], to: [540, 1150]}},
  'P3-keyhole-miss': {shot: 'B01-SH05', local: 20, push: {k: 1.14, from: [570, 960], to: [540, 1040]}},
  'P4-brain-alarm': {shot: 'B03-SH03', local: 50, push: {k: 1.4, from: [660, 720], to: [600, 880]}},
  'P5-endless-hall': {shot: 'B05-SH03', local: 80, push: {k: 1.12, from: [540, 960], to: [510, 980]}},
};

const Painted = ({pic}: {pic: Pic55}) => {
  const fn = useCallback(({brush, frame}: PaintContext) => {
    pic.paint(makePainter(brush, {t: 0, frame, seedBase: 55000, fade: pic.paper}));
  }, [pic]);
  return <BrushCanvas paint={fn} paper={pic.paper} />;
};
const Vecs = ({items}: {items: Vec55[]}) => items.length ? <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
  {items.map((v, i) => v.closed === false || !v.fill
    ? <polyline key={i} points={v.pts.map((q) => q.join(',')).join(' ')} fill="none" stroke={v.stroke ?? '#000'} strokeWidth={v.w ?? 2} strokeLinecap="round" strokeLinejoin="round" />
    : <polygon key={i} points={v.pts.map((q) => q.join(',')).join(' ')} fill={v.fill} stroke={v.stroke} strokeWidth={v.w ?? 0} strokeLinejoin="round" />)}
</svg> : null;

const Picture = ({id}: {id: string}) => {
  const {shot, local, push: {k, from, to}} = PICTURES[id], pic = SHOT_FNS55[shot](local);
  const h = pic.hands3d, vec = pic.vec ?? [];
  // the shot's own sign text is left out: a pick-1 picture carries no words
  return <AbsoluteFill style={{background: pic.paper, transformOrigin: '0 0', transform: `translate(${to[0] - from[0] * k}px, ${to[1] - from[1] * k}px) scale(${k})`}}>
    <Painted pic={pic} />
    <Vecs items={vec.filter((v) => v.under)} />
    {h && (h.arms.length > 0 || (h.props?.length ?? 0) > 0) && <Hands3D cam={h.cam} arms={h.arms} props={h.props} occluders={h.occluders} ink={h.ink} />}
    <Vecs items={vec.filter((v) => !v.under)} />
    <Grain opacity={0.05} />
  </AbsoluteFill>;
};

const Sheet = ({covers, picture, style}: {covers: Cover[]; picture: (id: string) => string; style: CoverStyle}) => {
  const c = covers[Math.min(covers.length - 1, Math.floor(useCurrentFrame() / 30))];
  return <AbsoluteFill><Picture key={picture(c.id)} id={picture(c.id)} /><CoverOverlay covers={covers} style={style} /></AbsoluteFill>;
};
const settings = {width: 1080, height: 1920, fps: 30};

registerRoot(() => <>
  <Composition id="EDU-EP55-SHORT-PIC-COVERS" durationInFrames={30 * EDU55_PICS.length} {...settings}
    component={() => <Sheet covers={EDU55_PICS} picture={(id) => id} style={EDU55_COVER_STYLE} />} />
  <Composition id="EDU-EP55-SHORT-COVERS" durationInFrames={30 * Math.max(1, EDU55_COVERS.length)} {...settings}
    component={() => <Sheet covers={EDU55_COVERS} picture={() => EDU55_PICK} style={EDU55_COVER_STYLE} />} />
</>);
