import type {ReactNode} from 'react';
import {useCallback} from 'react';
import {AbsoluteFill, getInputProps} from 'remotion';
import {CAPTION_OUTLINE, channelLabelLook, defaultChrome} from '../../scenes/media';
import {Subtitles} from '../../scenes/Subtitles';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {makePainter} from '../kit/painter';
import {LOOK_DEFS} from './looks';

// EDU-EP35-SHORT W3.1 group 1 element stills (Film, 2026-11-22). One BrushCanvas per still, no Grade or Grain layer (the flat engine: VD35-01, the
// plaster grain is painted in the canvas), the edu outline caption at bottomEdgeY 1232 (inside the text band, R1.1), scale 1.4 (71.4 px, EP26 default) when the still has a
// caption, and the chrome of VD35-12 R1.1: @TamMaiLa top-left with "แต่งเติมจากเรื่องจริง · ภาพจำลอง" under it at 28 px (R2.2.1) (on screen for about 3 s from
// frame 0, then it fades; a still shows the opening state). Props: {"caption": false} drops caption and chrome; {"guides": true} adds the band.
// Render: sh scripts/edu-series/ep35/short/render-looks.sh <version> [IDs]

/** Caption bottom edge for this deliverable (brief VD35-02 R1.1): inside the text band (y 860–1248), above the safe-box limit 1344. */
export const CAPTION_BOTTOM = 1232;
/** R2.4.1 (user, 22 Nov 2026): the story label shows only in the opening (about 4 s, f0-132, faded by f147), so only a still of B01-SH01/B01-SH02 draws it. */
export const OPENING_SHOTS = ['B01-SH01', 'B01-SH02'];
export const STORY_LABEL = 'แต่งเติมจากเรื่องจริง · ภาพจำลอง';

const Still = ({id}: {id: string}) => {
  const look = LOOK_DEFS[id]();
  const fn = useCallback(({brush, frame: f}: PaintContext) => look.paint(makePainter(brush, {t: look.t, frame: f, fade: '#2c2630'})), [look]);
  const props = getInputProps() as {caption?: boolean; guides?: boolean};
  return (
    <AbsoluteFill style={{background: look.paper}}>
      <BrushCanvas paint={fn} paper={look.paper} />
      {look.overlay?.()}
      {look.texts?.map((q, i) => <span key={i} lang="th" style={{position: 'absolute', left: q.box[0], top: q.box[1], width: q.box[2] - q.box[0], height: q.box[3] - q.box[1], display: 'flex', alignItems: 'center', justifyContent: q.align === 'left' ? 'flex-start' : 'center', fontFamily: 'Noto Sans Thai', fontWeight: q.weight ?? 600, fontSize: q.size, color: q.color, lineHeight: 1}}>{q.text}</span>)}
      {props.caption !== false && <>
        {look.caption && <Subtitles text={look.caption} style={{preset: 'outline', bottomEdgeY: CAPTION_BOTTOM, scale: 1.4, ...CAPTION_OUTLINE}} />}
        <span lang="th" style={{position: 'absolute', top: 128, left: 120, fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#49445c')}}>{defaultChrome.channelLabel}</span>
        {look.label !== false && OPENING_SHOTS.includes(look.shot) && <span lang="th" style={{position: 'absolute', top: 160, left: 120, fontSize: 28, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#49445c')}}>{STORY_LABEL}</span>}
      </>}
      {props.caption !== false && look.chip && <span lang="th" style={{position: 'absolute', left: look.chip.box[0], top: look.chip.box[1], width: look.chip.box[2] - look.chip.box[0], height: look.chip.box[3] - look.chip.box[1], display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#ffffff', border: '3px solid #2c2630', borderRadius: 18, fontFamily: 'Noto Sans Thai', fontWeight: 700, fontSize: 46, color: '#2c2630', boxSizing: 'border-box'}}>{look.chip.text}</span>}
      {props.guides && <div style={{position: 'absolute', left: 0, right: 0, top: 860, height: 388, borderTop: '2px dashed rgba(255,255,255,0.75)', borderBottom: '2px dashed rgba(255,255,255,0.75)'}} />}
    </AbsoluteFill>
  );
};

export const LOOKS = Object.fromEntries(Object.keys(LOOK_DEFS).map((id) => [id, () => <Still id={id} />])) as Record<string, () => ReactNode>;
