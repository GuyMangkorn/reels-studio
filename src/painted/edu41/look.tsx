import type {ReactNode} from 'react';
import {useCallback} from 'react';
import {AbsoluteFill, getInputProps} from 'remotion';
import {CAPTION_OUTLINE, channelLabelLook, defaultChrome} from '../../scenes/media';
import {Subtitles} from '../../scenes/Subtitles';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {makePainter} from '../kit/painter';
import {Grain} from '../kit/screen';
import {CupLayer} from './hand41';
import {InsertOverlay} from './insert41';
import {LOOK_DEFS as LOOK_BASE} from './looks';
import {SPIKE_DEFS} from './spikes41';

const LOOK_DEFS = {...LOOK_BASE, ...SPIKE_DEFS};

// EDU-EP41-SHORT W3.1 look frames (Boss, 27 Nov 2026; EDU-EP41-BRIEF-R1 "Look frames needed", VD41-09 chrome). One BrushCanvas per still, a
// light Grain, the edu outline caption at the EP26 size (scale 1.4, 71.4 px) with its bottom edge at y 1344, and the chrome: NG Story top-left
// with "เรื่องสมมุติ" under it. LF-STOP lays the SP41-1 cup, straw, forearm and five-finger hand (Three.js) over the canvas; LF-HEAD lays the
// SP41-3 SVG diagram marks over the painted head. Props: {"caption": false} drops caption and chrome; {"guides": true} adds the band 1090-1344.
// Render: sh scripts/edu-series/ep41/short/render-looks.sh <version> [IDs]

export const CAPTION_BOTTOM = 1344;
export const STORY_LABEL = 'เรื่องสมมุติ';

const Still = ({id}: {id: string}) => {
  const look = LOOK_DEFS[id]();
  const fn = useCallback(({brush, frame: f}: PaintContext) => look.paint(makePainter(brush, {t: look.t, frame: f, fade: '#2c2630'})), [look]);
  const props = getInputProps() as {caption?: boolean; guides?: boolean};
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#49445c')};
  return (
    <AbsoluteFill style={{background: look.paper}}>
      <BrushCanvas paint={fn} paper={look.paper} />
      {look.cup && <CupLayer cam={look.cup.cam} s={look.cup.s} />}
      {look.insert && <InsertOverlay s={look.insert} />}
      <Grain opacity={0.06} />
      {props.caption !== false && <>
        {look.caption && <Subtitles text={look.caption} style={{preset: 'outline', bottomEdgeY: CAPTION_BOTTOM, scale: 1.4, ...CAPTION_OUTLINE}} />}
        <span lang="th" style={{position: 'absolute', top: 128, left: 120, ...lab}}>{defaultChrome.channelLabel}</span>
        <span lang="th" style={{position: 'absolute', top: 158, left: 120, ...lab}}>{STORY_LABEL}</span>
      </>}
      {props.guides && <div style={{position: 'absolute', left: 0, right: 0, top: 1090, height: 254, borderTop: '2px dashed rgba(255,255,255,0.8)', borderBottom: '2px dashed rgba(255,255,255,0.8)'}} />}
    </AbsoluteFill>
  );
};

export const LOOKS = Object.fromEntries(Object.keys(LOOK_DEFS).map((id) => [id, () => <Still id={id} />])) as Record<string, () => ReactNode>;
