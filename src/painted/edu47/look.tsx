import type {ReactNode} from 'react';
import {useCallback} from 'react';
import {AbsoluteFill, getInputProps} from 'remotion';
import {CAPTION_OUTLINE, channelLabelLook, defaultChrome} from '../../scenes/media';
import {Subtitles} from '../../scenes/Subtitles';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {makePainter} from '../kit/painter';
import {Grain} from '../kit/screen';
import {SpoonLayer} from './hand47';
import {LF_SHOP_CAM, LOOK_DEFS} from './looks-b';
import {SPOON_SHOP} from './spoon47';

// EDU-EP47-SHORT W3.1 look frames, group A (Boss, 26 Nov 2026; EDU-EP47-BRIEF-R1 "Look frames needed", VD47-11 chrome). One BrushCanvas per
// still, a light Grain screen layer, the edu outline caption at the EP26 size (scale 1.4, 71.4 px) with its bottom edge at y 1344, and the
// chrome: NG Story top-left with "แต่งเติมจากเรื่องจริง" under it on every still. LF-SHOP lays the SP47-1 spoon and five-finger hand (Three.js)
// over the canvas. The MUMIA jar lettering is a DOM text at the projected label (prop lettering, Latin; the painter has no text).
// Props: {"caption": false} drops caption and chrome; {"guides": true} adds the caption band 1090-1344 as dashed lines.
// Render: sh scripts/edu-series/ep47/short/render-looks.sh <version> [IDs]

export const CAPTION_BOTTOM = 1344;
export const STORY_LABEL = 'แต่งเติมจากเรื่องจริง';
const OVERLAY: Record<string, () => ReactNode> = {'LF-SHOP': () => <SpoonLayer cam={LF_SHOP_CAM} s={SPOON_SHOP} />};

const Still = ({id}: {id: string}) => {
  const look = LOOK_DEFS[id]();
  const fn = useCallback(({brush, frame: f}: PaintContext) => look.paint(makePainter(brush, {t: look.t, frame: f, fade: '#2c2630'})), [look]);
  const props = getInputProps() as {caption?: boolean; guides?: boolean};
  const chrome = props.caption !== false && !look.sheet;
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#49445c')};
  return (
    <AbsoluteFill style={{background: look.paper}}>
      <BrushCanvas paint={fn} paper={look.paper} />
      {look.label && <span style={{position: 'absolute', left: look.label.x, top: look.label.y, transform: 'translate(-50%, -50%)', fontFamily: 'Georgia, serif', fontStyle: 'italic', fontWeight: 700, fontSize: look.label.size, color: look.label.color ?? '#2c3e66', letterSpacing: 1}}>{look.label.text}</span>}
      {OVERLAY[id]?.()}
      <Grain opacity={0.06} />
      {chrome && <>
        {look.caption && <Subtitles text={look.caption} style={{preset: 'outline', bottomEdgeY: CAPTION_BOTTOM, scale: 1.4, ...CAPTION_OUTLINE}} />}
        <span lang="th" style={{position: 'absolute', top: 128, left: 120, ...lab}}>{defaultChrome.channelLabel}</span>
        <span lang="th" style={{position: 'absolute', top: 158, left: 120, ...lab}}>{STORY_LABEL}</span>
      </>}
      {props.guides && <div style={{position: 'absolute', left: 0, right: 0, top: 1090, height: 254, borderTop: '2px dashed rgba(255,255,255,0.8)', borderBottom: '2px dashed rgba(255,255,255,0.8)'}} />}
    </AbsoluteFill>
  );
};

export const LOOKS = Object.fromEntries(Object.keys(LOOK_DEFS).map((id) => [id, () => <Still id={id} />])) as Record<string, () => ReactNode>;
