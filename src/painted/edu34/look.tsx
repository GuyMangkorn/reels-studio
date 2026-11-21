import type {ReactNode} from 'react';
import {useCallback} from 'react';
import {AbsoluteFill, getInputProps} from 'remotion';
import {CAPTION_OUTLINE, channelLabelLook, defaultChrome} from '../../scenes/media';
import {Subtitles} from '../../scenes/Subtitles';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {makePainter} from '../kit/painter';
import {Grade, Grain} from '../kit/screen';
import {LOOK_DEFS} from './looks';

// EDU-EP34-SHORT W3 group 1 element stills (Film, 2026-11-21). One BrushCanvas per still, Grade + Grain screen layers, the edu outline caption
// at bottomEdgeY 1344, scale 1.4 (71.4 px, EP26 default since 2026-11-21) when the still has a caption, and the chrome of VD34-13: @TamMaiLa top-left
// with "เรื่องสมมุติ · ภาพจำลอง" small under it. Props: {"caption": false} drops caption and chrome; {"guides": true} adds the dashed caption band.
// Render: sh scripts/edu-series/ep34/short/render-looks.sh <version> [IDs]

const Still = ({id}: {id: string}) => {
  const look = LOOK_DEFS[id]();
  const fn = useCallback(({brush, frame: f}: PaintContext) => look.paint(makePainter(brush, {t: look.t, frame: f, fade: '#2c2630'})), [look]);
  const props = getInputProps() as {caption?: boolean; guides?: boolean};
  return (
    <AbsoluteFill style={{background: look.paper}}>
      <BrushCanvas paint={fn} paper={look.paper} />
      <Grade />
      <Grain opacity={0.08} />
      {props.caption !== false && look.caption && <>
        <Subtitles text={look.caption} style={{preset: 'outline', bottomEdgeY: 1344, scale: 1.4, ...CAPTION_OUTLINE}} />
        <span lang="th" style={{position: 'absolute', top: 128, left: 120, fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#49445c')}}>{defaultChrome.channelLabel}</span>
        <span lang="th" style={{position: 'absolute', top: 160, left: 120, fontSize: 18, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#49445c')}}>เรื่องสมมุติ · ภาพจำลอง</span>
      </>}
      {props.guides && <div style={{position: 'absolute', left: 0, right: 0, top: 860, height: 388, borderTop: '2px dashed rgba(255,255,255,0.75)', borderBottom: '2px dashed rgba(255,255,255,0.75)'}} />}
    </AbsoluteFill>
  );
};

export const LOOKS = Object.fromEntries(Object.keys(LOOK_DEFS).map((id) => [id, () => <Still id={id} />])) as Record<string, () => ReactNode>;
