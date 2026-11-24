import type {ReactNode} from 'react';
import {useCallback} from 'react';
import {AbsoluteFill, getInputProps} from 'remotion';
import {CAPTION_OUTLINE, channelLabelLook, defaultChrome} from '../../scenes/media';
import {Subtitles} from '../../scenes/Subtitles';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {makePainter} from '../kit/painter';
import {Grain} from '../kit/screen';
import {LOOK_DEFS} from './looks';

// EDU-EP44-SHORT W3.1 look frames (Boss, 2026-11-23; EDU-EP44-BRIEF-R1 "Look check and look frames"). One BrushCanvas per still, a light Grain
// screen layer, the edu outline caption at the EP26 size (scale 1.4, 71.4 px) with its bottom edge at y 1344 (VD44-05), and the VD44-05 chrome:
// NG Story top-left with "เรื่องสมมุติ" under it, on every still. The insert adds "ภาพจำลอง" right-aligned at about (920, 300) (VD44-09, set
// plan INSERT-*). Element sheets (CK-*) carry no caption and no chrome. Props: {"caption": false} drops caption and chrome; {"guides": true}
// adds the caption band 1090-1344 as dashed lines. Render: sh scripts/edu-series/ep44/short/render-looks.sh <version> [IDs]

export const CAPTION_BOTTOM = 1344;
export const STORY_LABEL = 'เรื่องสมมุติ';

const Still = ({id}: {id: string}) => {
  const look = LOOK_DEFS[id]();
  const fn = useCallback(({brush, frame: f}: PaintContext) => look.paint(makePainter(brush, {t: look.t, frame: f, fade: '#2c2630'})), [look]);
  const props = getInputProps() as {caption?: boolean; guides?: boolean};
  const chrome = props.caption !== false && !look.sheet;
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#49445c')};
  return (
    <AbsoluteFill style={{background: look.paper}}>
      <BrushCanvas paint={fn} paper={look.paper} />
      <Grain opacity={0.06} />
      {chrome && <>
        {look.caption && <Subtitles text={look.caption} style={{preset: 'outline', bottomEdgeY: CAPTION_BOTTOM, scale: 1.4, ...CAPTION_OUTLINE}} />}
        <span lang="th" style={{position: 'absolute', top: 128, left: 120, ...lab}}>{defaultChrome.channelLabel}</span>
        <span lang="th" style={{position: 'absolute', top: 158, left: 120, ...lab}}>{STORY_LABEL}</span>
        {look.insertLabel && <span lang="th" style={{position: 'absolute', top: 284, right: 160, ...lab, fontSize: 30}}>{look.insertLabel}</span>}
      </>}
      {look.sheet && look.labels?.map((q, i) => <span key={i} style={{position: 'absolute', left: q.x, top: q.y, fontFamily: 'Noto Sans Thai', fontSize: 24, fontWeight: 600, color: '#3a3330'}}>{q.text}</span>)}
      {props.guides && <div style={{position: 'absolute', left: 0, right: 0, top: 1090, height: 254, borderTop: '2px dashed rgba(255,255,255,0.8)', borderBottom: '2px dashed rgba(255,255,255,0.8)'}} />}
    </AbsoluteFill>
  );
};

export const LOOKS = Object.fromEntries(Object.keys(LOOK_DEFS).map((id) => [id, () => <Still id={id} />])) as Record<string, () => ReactNode>;
