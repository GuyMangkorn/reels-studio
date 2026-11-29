// Cover-only entry for EDU-EP54-SHORT (Cover, 29 Nov 2026): compositions `EDU-EP54-SHORT-PIC-COVERS` (pick 1) and `EDU-EP54-SHORT-COVERS`
// (pick 2), one 1 s scene per candidate, the cover at scene frame 15. EP54 shots are `Pic` functions, not registry plates, so the covers cannot
// use `coversVideo`; this entry reframes episode shots (lens zoom and shift where the shot takes a camera) and draws them with the shared
// `CoverOverlay`. Nothing imports it, and no episode file changes.
//   sh scripts/edu-series/ep54/short/cover/render.sh pic|text
import {loadFont} from '@remotion/fonts';
import {useCallback} from 'react';
import {AbsoluteFill, Composition, registerRoot, staticFile, useCurrentFrame} from 'remotion';
import {type Cover, CoverOverlay, type CoverStyle} from '../../videos/cover-overlay';
import {EDU54_COVER_STYLE, EDU54_COVERS, EDU54_PICK, EDU54_PICS} from '../../videos/covers/edu-ep54';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {Hands3D} from '../kit/hand3d';
import {makePainter} from '../kit/painter';
import {Grain} from '../kit/screen';
import type {YCam} from '../kit/ycam';
import {figHands3D, paintMirrorSide, paintOts} from './lift-world';
import {LIFT_PAL_WARM, type LiftPal} from './set-lift';
import {teeHair} from './shots/B01-SH01';
import {shot as sh0102} from './shots/B01-SH02';
import {teeTap} from './shots/B01-SH03';
import {shot as sh0202} from './shots/B02-SH02';
import {shot as sh0205} from './shots/B02-SH05';
import {CAM, PAPER, type Pic} from './shots54';

if (typeof document !== 'undefined') loadFont({family: 'Noto Sans Thai', url: staticFile('fonts/NotoSansThai.ttf'), weight: '100 900'});

/** Zoom a lens by `k` so the picture point `from` lands on `to` (a lens change, so the picture repaints sharp). */
const reframe = (c: YCam, k: number, from: [number, number], to: [number, number]): YCam =>
  ({...c, f: c.f * k, cx: to[0] - 540 - (from[0] - 540 - (c.cx ?? 0)) * k, hy: to[1] - (from[1] - c.hy) * k});

/** P1 light (cover only): the warm car two stops down, so the face and white shirt are the brightest blob (CV03). */
const dim = (hex: string, k: number) => `#${[1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('')}`;
const DIM_PAL = Object.fromEntries(Object.entries(LIFT_PAL_WARM).map(([k, v]) => [k, typeof v === 'string' ? dim(v, k === 'light' || k === 'ceil' ? 0.5 : 0.56) : v])) as LiftPal;
/** P1: B01-SH02 (mirror's side), hand in hair at the smug beat, face lowered under the headline band. */
const face = (): Pic => {
  const base = sh0102(10), c = reframe(CAM.CLOSE0, 1.04, [540, 640], [545, 1000]);
  const tee = {...teeHair(), pose: undefined, mid: {r: {gesture: 'relaxed' as const, w: [0.05, 0.4, -0.03] as [number, number, number], f: [-0.5, 0.85, 0] as [number, number, number], b: [0.6, 0.2, 0.75] as [number, number, number]}}, three: true};
  return {...base, paint: (p) => paintMirrorSide(p, c, {floor: '2', doors: 0, tee, pal: DIM_PAL}), hands3d: {cam: c, arms: figHands3D(c, tee)}};
};
/** P2: B01-SH01 (over the shoulder), pushed in until the giant mirror fills the frame. */
const mirror = (): Pic => {
  const c = reframe(CAM.OTS0, 1.72, [610, 700], [540, 1060]);
  return {paper: PAPER, label: false, paint: (p) => paintOts(p, c, {floor: '2', doors: 0, tee: teeHair()})};
};
/** P5: B01-SH03 (angry watch tap), pushed in. */
const tap = (): Pic => {
  const c = reframe(CAM.MED0, 1.3, [880, 800], [580, 1060]), tee = teeTap(11);
  return {paper: PAPER, label: false, paint: (p) => paintMirrorSide(p, c, {floor: '2', doors: 0, tee}), hands3d: {cam: c, arms: figHands3D(c, tee)}};
};

/** Picture id -> shot picture and an optional CSS push (shots that build their own lens). */
export const PICTURES: Record<string, {pic: () => Pic; push?: [number, number, number]}> = {
  'P1-vain-face': {pic: face},
  'P2-giant-mirror': {pic: mirror},
  'P3-side-eye': {pic: () => sh0205(80), push: [1.16, 540, 800]},
  'P4-sell-the-building': {pic: () => sh0202(80), push: [1.55, 590, 1010]},
  'P5-slow-lift': {pic: tap},
};

const Painted = ({pic}: {pic: Pic}) => {
  const fn = useCallback(({brush, frame}: PaintContext) => {
    pic.paint(makePainter(brush, {t: 0, frame, seedBase: 54000, fade: pic.paper}));
  }, [pic]);
  return <BrushCanvas paint={fn} paper={pic.paper} />;
};
const Picture = ({id}: {id: string}) => {
  const {pic: make, push} = PICTURES[id], pic = make();
  return <AbsoluteFill style={{background: pic.paper, ...(push && {transform: `scale(${push[0]})`, transformOrigin: `${push[1]}px ${push[2]}px`})}}>
    <Painted pic={pic} />
    {pic.hands3d && pic.hands3d.arms.length > 0 && <Hands3D cam={pic.hands3d.cam} arms={pic.hands3d.arms} ink={pic.hands3d.ink} />}
    <Grain opacity={0.05} />
  </AbsoluteFill>;
};

const Sheet = ({covers, picture, style}: {covers: Cover[]; picture: (id: string) => string; style: CoverStyle}) => {
  const c = covers[Math.min(covers.length - 1, Math.floor(useCurrentFrame() / 30))];
  return <AbsoluteFill><Picture key={picture(c.id)} id={picture(c.id)} /><CoverOverlay covers={covers} style={style} /></AbsoluteFill>;
};
const settings = {width: 1080, height: 1920, fps: 30};

registerRoot(() => <>
  <Composition id="EDU-EP54-SHORT-PIC-COVERS" durationInFrames={30 * EDU54_PICS.length} {...settings}
    component={() => <Sheet covers={EDU54_PICS} picture={(id) => id} style={EDU54_COVER_STYLE} />} />
  <Composition id="EDU-EP54-SHORT-COVERS" durationInFrames={30 * Math.max(1, EDU54_COVERS.length)} {...settings}
    component={() => <Sheet covers={EDU54_COVERS} picture={() => EDU54_PICK} style={EDU54_COVER_STYLE} />} />
</>);
