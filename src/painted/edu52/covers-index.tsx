// Cover-only entry for EDU-EP52-SHORT (Cover, 29 Nov 2026): compositions `EDU-EP52-SHORT-PIC-COVERS` (pick 1) and `EDU-EP52-SHORT-COVERS`
// (pick 2), one 1 s scene per candidate, the cover at scene frame 15. EP52 shots are Look functions, not registry plates, so the covers cannot use
// `coversVideo`; this entry reframes episode looks (lens zoom and shift) and draws them with the shared `CoverOverlay`. Nothing imports it.
//   printf 'EDU-EP52-SHORT-PIC-COVERS 15 out/x.png\n' | node scripts/stills.mjs src/painted/edu52/covers-index.tsx --gl=angle
import {loadFont} from '@remotion/fonts';
import type {ReactNode} from 'react';
import {AbsoluteFill, Composition, registerRoot, staticFile, useCurrentFrame} from 'remotion';
import {type Cover, CoverOverlay, type CoverStyle} from '../../videos/cover-overlay';
import {EDU52_COVER_STYLE, EDU52_COVERS, EDU52_PICS} from '../../videos/covers/edu-ep52';
import {camOfLook, type Look, LookPicture} from './look';
import {b01sh03, b02sh05} from './shots-easy';
import {b01sh01, b02sh04, b02sh05a} from './shots-hard';

if (typeof document !== 'undefined') loadFont({family: 'Noto Sans Thai', url: staticFile('fonts/NotoSansThai.ttf'), weight: '100 900'});

/** Zoom a cab look by `k` so the picture point `from` lands on `to` (a lens change, so the set and cup repaint sharp). */
const reframe = (look: Look, k: number, from: [number, number], to: [number, number]): Look => {
  const c = camOfLook(look)!, cx = 540 + (c.cx ?? 0);
  return {...look, taxi: {...look.taxi!, yc: {...c, f: c.f * k, cx: to[0] - 540 - (from[0] - cx) * k, hy: to[1] - (from[1] - c.hy) * k}}};
};
const Pic = ({look, style}: {look: Look; style?: React.CSSProperties}) => <AbsoluteFill style={{background: look.paper, ...style}}><LookPicture look={look} /></AbsoluteFill>;
const push = (s: number, x: number, y: number): React.CSSProperties => ({transform: `scale(${s})`, transformOrigin: `${x}px ${y}px`});

/** B02-SH05 clench beat with the cup raised 0.16 m, so face, cup and belly hand fit one cover. */
const strain = (): Look => { const l = b02sh05(48); return {...l, taxi: {...l.taxi!, rig: {...l.taxi!.rig, cupGrip: [0.36, 0.96, -0.2]}}}; };
const gut = (): Look => { const l = b01sh03(66); return {...l, gut: {...l.gut!, win: {cx: 600, cy: 520, zoom: 1.15}, colonLit: 1, squeeze: 0.8, ripple: undefined, dispatcher: 'off'}}; };

export const PICTURES: Record<string, () => ReactNode> = {
  'P1-holding-it': () => <Pic look={reframe(strain(), 0.86, [540, 320], [540, 620])} />,
  // P2 is two painted parts stacked by render.sh (one BrushCanvas per frame): the countdown box on top, Non's strain face below.
  'P2-180-seconds': () => <Pic look={b02sh04(15)} style={push(1.12, 620, 800)} />,
  'P3-inside-gut': () => <Pic look={gut()} />,
  'P4-cup-and-belly': () => <Pic look={reframe(b01sh01(0), 1.75, [560, 1580], [540, 1180])} />,
  'P5-driver-eyes': () => <Pic look={b02sh05a(35)} style={push(1.28, 540, 760)} />,
};

const Sheet = ({covers, pictures, style}: {covers: Cover[]; pictures: (id: string) => ReactNode; style: CoverStyle}) => {
  const c = covers[Math.min(covers.length - 1, Math.floor(useCurrentFrame() / 30))];
  return <AbsoluteFill>{pictures(c.id)}<CoverOverlay covers={covers} style={style} /></AbsoluteFill>;
};
const settings = {width: 1080, height: 1920, fps: 30};

registerRoot(() => <>
  <Composition id="EDU-EP52-SHORT-P2-FACE" durationInFrames={30} {...settings} component={() => <Pic look={reframe(strain(), 1.0, [540, 780], [540, 1340])} />} />
  <Composition id="EDU-EP52-SHORT-PIC-COVERS" durationInFrames={30 * EDU52_PICS.length} {...settings}
    component={() => <Sheet covers={EDU52_PICS} pictures={(id) => PICTURES[id]()} style={EDU52_COVER_STYLE} />} />
  <Composition id="EDU-EP52-SHORT-COVERS" durationInFrames={30 * EDU52_COVERS.length} {...settings}
    component={() => <Sheet covers={EDU52_COVERS} pictures={() => PICTURES['P1-holding-it']()} style={EDU52_COVER_STYLE} />} />
</>);
