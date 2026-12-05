import type {ReactNode} from 'react';
import {useCallback, useMemo} from 'react';
import {AbsoluteFill, getInputProps} from 'remotion';
import {CAPTION_OUTLINE, channelLabelLook, defaultChrome} from '../../scenes/media';
import {Subtitles} from '../../scenes/Subtitles';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {type FigAnchors} from '../kit/cast';
import {paintFigureAt} from '../kit/figure-at';
import {makePainter, type Painter, type Pt} from '../kit/painter';
import {ell, washAt} from '../kit/draw';
import {Grain} from '../kit/screen';
import {mittenThumbSide} from '../kit/hand-gestures';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {AUTO_ALPHA, MILD, SKIN_MILD, lens, mildBag, paintAuto, paintFlipFlopFoot} from './cast62';
import {paintLab, LAB_PAL} from './set-lab';
import {MALL_PAL, SIGN_STAND_R, STAND_WORDS, paintMall, standGeom, type MallAnchors} from './set-mall';

// EDU-EP62-SHORT W3.1 look frames (Film, 4 Dec 2026; EDU-EP62-BRIEF-R1 "Look stills and look frames needed", EDU-EP62-BOARD-R1 shot blocks
// B01-SH01 f0, B03-SH01 mid, B04-SH03). Same still frame as EDU-EP55: one BrushCanvas per still, light Grain, the edu outline caption at
// scale 1.4 (71.4 px) with its bottom edge at y 1344, chrome (NG Story; label "เรื่องสมมุติ" under it unless `label: false`). Props:
// {"caption": false} drops caption and chrome; {"guides": true} adds the caption band 1090-1344. Anchors are logged as `LOOK62 <id> {...}`.
// AUTO (VD62-09, D3) is painted only in the BrushCanvas `layer` pass, shown at AUTO_ALPHA over the main pass (same set, no AUTO), so the
// steps show through it: an image composite, not ink alpha (DF-20261029-painted-timeline-dissolve). SH-CAST is a model still of Mild and
// AUTO front three-quarter on the landing (their faces are not seen in LF-AUTO, a back view; LF-MALL is a near profile since fix round 1, TH-MALL-C).

export const CAPTION_BOTTOM = 1344;
export const STORY_LABEL = 'เรื่องสมมุติ';
const K01 = 'บันไดเลื่อนดับ…', K12 = 'นักวิจัยให้คนเดินบนแท่นเลื่อน', K21 = 'บันไดเลื่อน! โน้มตัว! ก้าวไว!';

/** CAM-STEP-LOW start (BOARD-R1 B01-SH01): pos (0.60, 0.18, 0.45), yaw -25, pitch 0, f 660, hy 1380. */
/** LF62-02: x 0.60 -> 0.45 (at 0.60 the lens sat in the right balustrade; the rail crossed the frame as a vertical bar). */
export const CAM_STEP_LOW = lens(0.45, 0.18, 0.45, -25, 0, 660, 1380);
/** CAM-MALL-SIDE (fix round 1, TH-MALL-C, replaces CAM-STEP-LOW for B01-SH01): from the left of the STOP flight, a little up the flight so Mild
 *  is a near profile facing screen left (the flight rises to screen left), lens above the near handrail looking down onto the still treads;
 *  SIGN-STAND-R behind her on the right. Tuned by render (LF62-14). */
export const CAM_MALL_SIDE: YCam = {...lens(-2.3, 1.45, -0.12, 91, -13, 1550, 1040), cx: 60};
/** CAM-LAB-WIDE start (BOARD-R1 B03-SH01): pos (0.60, 1.25, 3.40), yaw 0, pitch -3, f 1000, hy 820. */
export const CAM_LAB_WIDE = lens(0.6, 1.25, 3.4, 0, -3, 1000, 820);
/** CAM-FLIGHT-LOW start (BOARD-R1 B04-SH03): pos (-0.70, 0.70, 2.30), yaw 8, pitch 16, f 1000, hy 800. */
/** LF62-07: x -0.70 -> -0.35, yaw 8 -> 6 (at -0.70 the lens sat behind the left newel: the rail end stood as a dark post beside Mild). */
export const CAM_FLIGHT_LOW = lens(-0.35, 0.7, 2.3, 6, 16, 1000, 800);
/** SH-CAST: the landing, eye level, Mild and AUTO side by side facing the lens three-quarter. */
export const CAM_CAST = lens(-0.6, 1.2, 4.2, 0, -2, 1150, 900);

type Kind = 'mall' | 'lab' | 'auto' | 'cast';
export type Look = {paper: string; caption?: string; label?: boolean; kind: Kind; cam: YCam};
export const LOOK_DEFS: Record<string, Look> = {
  'LF-MALL': {paper: MALL_PAL.paper, caption: K01, label: false, kind: 'mall', cam: CAM_MALL_SIDE},
  'LF-LAB': {paper: LAB_PAL.paper, caption: K12, kind: 'lab', cam: CAM_LAB_WIDE},
  'LF-AUTO': {paper: MALL_PAL.paper, caption: K21, kind: 'auto', cam: CAM_FLIGHT_LOW},
  'SH-CAST': {paper: MALL_PAL.paper, kind: 'cast', cam: CAM_CAST},
};

const r = (n: number) => Math.round(n);
const box = (a: FigAnchors | null) => a && {rHand: a.rHand.map(r), lHand: a.lHand.map(r), rSh: a.rShoulder.map(r), lSh: a.lShoulder.map(r), top: r(a.top), bottom: r(a.bottom), h: r(a.bottom - a.top), head: a.head.map(r), headTop: r(a.headTop), chin: r(a.chin)};

/** LF-MALL (B01-SH01 f0, fix round 1): Mild in near profile from the left, pitched forward over her planted RIGHT foot on flat step 1
 *  (P39 side), the hero flip-flop under that foot, the near (LEFT) handrail painted over her, SIGN-STAND-R behind her. */
export const MALL_MILD = {at: [0.22, 0, 0.1] as V3, heel: [0.3, 0, -0.1] as V3, rail: [0.42, 0.9, -0.62] as V3};
const lfMall = (p: Painter, c: YCam) => {
  const m = paintMall(p, {cam: c, deferNearRail: true});
  const {at, heel, rail} = MALL_MILD, rp = camPoint(c, rail)!, g = camPoint(c, at)!, u = camUnit(c, at);
  // LEFT (near) arm swung back at shoulder height for balance: pitch forward + one arm forward + one back is the stumble silhouette (arms up read as cheering, r2 viewer check)
  const a = paintFigureAt(p, c, MILD, {at, facing: [0, -1], pose: 'P39', face: 'surprised', t: 0.3, seed: 62100,
    fig: {rArm: {to: rp, exact: true, open: mittenThumbSide('right', 'back')},
      lArm: {to: [g[0] + 0.3 * u, g[1] - 1.22 * u], via: [g[0] + 0.02 * u, g[1] - 1.02 * u], exact: true, open: mittenThumbSide('left', 'back')}},
    held: (q, an, uu) => mildBag(q, an, uu, 62400, 0.08)});
  console.log(`LOOK62 mall-at ${JSON.stringify({g: g.map(r), u: r(u), rail: rp.map(r)})}`);
  // contact shadow under the hero foot on the step (AN10), then the foot over the card's RIGHT shoe
  const hp = camPoint(c, [heel[0], 0, heel[2] - 0.14])!, uh = camUnit(c, heel);
  washAt(p, 62590, '#3b3226', 60, ell(hp[0], hp[1] + 0.01 * uh, 0.2 * uh, 0.045 * uh, 18), 0.2, 0.2);
  const f = paintFlipFlopFoot(p, c, heel, [0, -1], 62600);
  m.nearRail?.();
  return {m, a, foot: f};
};

/** LF-AUTO (B04-SH03): AUTO surging up step 6, Mild yanked onto incline step 1 with both hands on the RIGHT rail. `auto` = the layer pass. */
const lfAuto = (p: Painter, c: YCam, auto: boolean) => {
  const m = paintMall(p, {cam: c});
  let A: FigAnchors | null = null;
  if (auto) {
    /* LF62-08: AUTO in the left half of the steps (x 0.12 -> -0.15), so it clears Mild's head from the centred lens */
    const at: V3 = [-0.15, 1.41, -2.95], g = camPoint(c, at)!, u = camUnit(c, at);
    A = paintAuto(p, c, {at, facing: [0, -1], pose: 'P01', face: 'happy', t: 0.2, seed: 62800, whistleAt: 'mouth',
      fig: {walk: 0.27, stride: 1, lean: 0.05, rArm: {to: [g[0] + 0.12 * u, g[1] - 1.42 * u], via: [g[0] + 0.24 * u, g[1] - 1.12 * u], exact: true, fist: mittenThumbSide('right', 'back')}, lArm: undefined}});
  }
  const at: V3 = [0.25, 0.235, -1.0], u = camUnit(c, at);
  /* LF62-09: RIGHT hand grips the rail beside her hip (0.60, 1.07, -1.0: rail top over incline step 1 = nosing 0.12 + 0.95), the LEFT hand
     joins it across the front of her body, hidden by her torso from this lens (hidden-limb rule: only the upper arm shows). The board's
     (0.62, 1.30, -1.20) is above the rail line and sits straight behind her shoulder from CAM-FLIGHT-LOW. */
  const rR = camPoint(c, [0.6, 1.07, -1.0])!, rL = camPoint(c, [0.55, 1.12, -1.12])!;
  const a = paintFigureAt(p, c, MILD, {at, facing: [0, -1], pose: 'P01', face: 'scared', t: 0.5, seed: 62100,
    fig: {lean: 0.14, nod: [0.04, 0.1], rArm: {to: rR, exact: true, fist: mittenThumbSide('right', 'back')}, lArm: {to: [rL[0] - 0.1 * u, rL[1]], exact: true, fist: mittenThumbSide('left', 'back'), behind: 'all'}}, held: (q, an, uu) => mildBag(q, an, uu, 62400, -0.03)});
  console.log(`LOOK62 targets ${JSON.stringify({rR: rR.map(r), rL: rL.map(r)})}`);
  return {m, a, A};
};

/** SH-CAST: Mild (front three-quarter, `happy`) and AUTO beside her (tinted, hat, whistle at the mouth) on the landing. */
const shCast = (p: Painter, c: YCam, auto: boolean) => {
  paintMall(p, {cam: c});
  const a = paintFigureAt(p, c, MILD, {at: [-1.2, 0, 1.6], facing: [0.5, 1], pose: 'P01', face: 'happy', t: 0.5, seed: 62100, held: (q, an, uu) => mildBag(q, an, uu)});
  let A: FigAnchors | null = null;
  if (auto) A = paintAuto(p, c, {at: [-0.15, 0, 1.6], facing: [-0.5, 1], pose: 'P08', face: 'happy', t: 0.5, seed: 62800, whistleAt: 'mouth'});
  return {a, A};
};

const Painted = ({id, look}: {id: string; look: Look}) => {
  const run = useCallback((auto: boolean) => ({brush, frame: fr}: PaintContext) => {
    const p = makePainter(brush, {t: 0, frame: fr, seedBase: 62000, fade: look.paper});
    const log = (o: unknown) => { if (!auto || look.kind === 'auto' || look.kind === 'cast') console.log(`LOOK62 ${id}${auto ? ' layer' : ''} ${JSON.stringify(o)}`); };
    if (look.kind === 'mall') { const x = lfMall(p, look.cam); log({mild: box(x.a), toe: x.foot.toe?.map(r), heel: x.foot.heel?.map(r), signs: x.m.signs.map((s) => [...s.at.map(r), r(s.w)])}); }
    if (look.kind === 'lab') { const x = paintLab(p, {cam: look.cam, sled: 0.15, vx: 0.05, walk: 0.32}); log({vol: box(x.vol), res: box(x.res), sledEnd: x.sledEnd?.map(r)}); }
    if (look.kind === 'auto') { const x = lfAuto(p, look.cam, auto); log({mild: box(x.a), auto: box(x.A)}); }
    if (look.kind === 'cast') { const x = shCast(p, look.cam, auto); log({mild: box(x.a), auto: box(x.A)}); }
  }, [id, look]);
  const main = useMemo(() => run(false), [run]);
  const layer = useMemo(() => (look.kind === 'auto' || look.kind === 'cast' ? {paint: run(true), opacity: AUTO_ALPHA} : undefined), [run, look.kind]);
  return <BrushCanvas paint={main} paper={look.paper} layer={layer} />;
};

/** The two `ปิดปรับปรุง` signs as Remotion text on the painted cards (projected centres; Boat checked the wording, Q5). */
const signText = (look: Look): MallAnchors['signs'] => {
  if (look.kind !== 'mall' && look.kind !== 'auto') return [];
  const out: MallAnchors['signs'] = [];
  const fits = (q: Pt | null, w: number) => q && q[0] - w / 2 > 0 && q[0] + w / 2 < 1080;
  if (look.kind === 'mall') {
    // LF-MALL (TH-MALL-C): the rail card is edge-on from the side lens, so only SIGN-STAND-R gets its words (LF62-13)
    const {at, hw, H} = standGeom(SIGN_STAND_R), o = 0.12 - 0.17 * STAND_WORDS + 0.02;
    const q = camPoint(look.cam, at(0, H * STAND_WORDS, o), 0.05), e0 = camPoint(look.cam, at(-hw * 0.9, H * STAND_WORDS, o), 0.05), e1 = camPoint(look.cam, at(hw * 0.9, H * STAND_WORDS, o), 0.05);
    const w = q && e0 && e1 ? Math.abs(e1[0] - e0[0]) : 0;
    if (q && fits(q, w)) out.push({at: q, w, h: 0, rot: 0});
    return out;
  }
  // LF-AUTO: the rail card is behind Mild (a Remotion layer is never occluded by paint), so only the A-frame gets its words; a sign cut by
  // the frame edge gets no words (LF-AUTO r2: the A-frame is half out of frame from the centred lens)
  const [cA, wA]: [V3, number] = [[-1.15, 0.53, 0.42], 0.4];
  const q = camPoint(look.cam, cA, 0.05), w = wA * camUnit(look.cam, cA);
  if (fits(q, w)) out.push({at: q!, w, h: 0, rot: 0});
  return out;
};

const Still = ({id}: {id: string}) => {
  const look = LOOK_DEFS[id];
  const props = getInputProps() as {caption?: boolean; guides?: boolean};
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#2f4a2a')};
  return (
    <AbsoluteFill style={{background: look.paper}}>
      <Painted id={id} look={look} />
      {signText(look).map((s, i) => { const fs = Math.max(8, Math.round(s.w / 5.2)); return (
        <span key={i} lang="th" style={{position: 'absolute', left: s.at[0] - s.w / 2, top: s.at[1] - fs * 0.75, width: s.w, textAlign: 'center', fontSize: fs, fontWeight: 800,
          fontFamily: 'Noto Sans Thai', color: MALL_PAL.signRed, lineHeight: `${Math.round(fs * 1.4)}px`, whiteSpace: 'nowrap'}}>ปิดปรับปรุง</span>); })}
      <Grain opacity={0.05} />
      {props.caption !== false && look.caption && <>
        <Subtitles text={look.caption} style={{preset: 'outline', bottomEdgeY: CAPTION_BOTTOM, scale: 1.4, ...CAPTION_OUTLINE}} />
        <span lang="th" style={{position: 'absolute', top: 128, left: 120, ...lab}}>{defaultChrome.channelLabel}</span>
        {look.label !== false && <span lang="th" style={{position: 'absolute', top: 158, left: 120, ...lab}}>{STORY_LABEL}</span>}
      </>}
      {props.guides && <div style={{position: 'absolute', left: 0, right: 0, top: 1090, height: 254, borderTop: '2px dashed rgba(255,255,255,0.8)', borderBottom: '2px dashed rgba(255,255,255,0.8)'}} />}
    </AbsoluteFill>
  );
};

export const LOOKS = Object.fromEntries(Object.keys(LOOK_DEFS).map((id) => [id, () => <Still id={id} />])) as Record<string, () => ReactNode>;
export {SKIN_MILD};
