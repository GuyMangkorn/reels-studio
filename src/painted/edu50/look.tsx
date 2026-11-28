import type {ReactNode} from 'react';
import {useCallback} from 'react';
import {AbsoluteFill, getInputProps} from 'remotion';
import {CAPTION_OUTLINE, channelLabelLook, defaultChrome} from '../../scenes/media';
import {Subtitles} from '../../scenes/Subtitles';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {makePainter} from '../kit/painter';
import {Grain} from '../kit/screen';
import {LOOK_DEFS, paintLook, type LookDef} from './looks';
import {SkinDiagram} from './skin-diagram';

// EDU-EP50-SHORT W3.1 look stills (Film, 28 Nov 2026), following the EDU-EP47/48 look-still frame: one BrushCanvas per still, a light Grain, the edu outline
// caption at the EP26 size (scale 1.4, 71.4 px) with its bottom edge at y 1344, the chrome (NG Story top-left, the story label "เรื่องสมมุติ" under it).
// Props: {"caption": false} drops caption and chrome; {"guides": true} adds the caption band 1090-1344 as dashed lines.

export const CAPTION_BOTTOM = 1344;
export const STORY_LABEL = 'เรื่องสมมุติ';

const Painted = ({look}: {look: LookDef}) => {
  const fn = useCallback(({brush, frame: f}: PaintContext) => { paintLook(makePainter(brush, {t: look.t, frame: f, fade: look.paper}), look); }, [look]);
  return <BrushCanvas paint={fn} paper={look.paper} />;
};

const Still = ({id}: {id: string}) => {
  const look = LOOK_DEFS[id]();
  const props = getInputProps() as {caption?: boolean; guides?: boolean};
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#2f4a2a')};
  return (
    <AbsoluteFill style={{background: look.paper}}>
      <Painted look={look} />
      <Grain opacity={0.05} />
      {props.caption !== false && <>
        {look.caption && <Subtitles text={look.caption} style={{preset: 'outline', bottomEdgeY: CAPTION_BOTTOM, scale: 1.4, ...CAPTION_OUTLINE}} />}
        <span lang="th" style={{position: 'absolute', top: 128, left: 120, ...lab}}>{defaultChrome.channelLabel}</span>
        {look.label !== false && <span lang="th" style={{position: 'absolute', top: 158, left: 120, ...lab}}>{STORY_LABEL}</span>}
      </>}
      {props.guides && <div style={{position: 'absolute', left: 0, right: 0, top: 1090, height: 254, borderTop: '2px dashed rgba(255,255,255,0.8)', borderBottom: '2px dashed rgba(255,255,255,0.8)'}} />}
    </AbsoluteFill>
  );
};

// LF-SKIN (B03-SH04, rest state at the end of the shot: yellow layer, crystals at pitch 70, white ray in, blue ray bounced, chips yellow + blue = green,
// push 1.06). The "at first" inset is LS-KHIAO-REST painted at full size and scaled into the Ø140 circle (the page's one BrushCanvas). Label off (VD50-09).
const INSET = {s: 0.25, cx: 590, cy: 735};
const SkinStill = ({push = 1.06, pitch = 70, spread = 0, caption = 'ที่ผลึกจิ๋วใต้ผิวสะท้อน'}: {push?: number; pitch?: number; spread?: number; caption?: string}) => {
  const props = getInputProps() as {caption?: boolean; guides?: boolean};
  const rest = LOOK_DEFS['LS-KHIAO-REST']();
  const d = 140 * push, k = INSET.s * push;
  const inset = <div style={{position: 'absolute', left: d / 2 - INSET.cx * k, top: d / 2 - INSET.cy * k, width: 1080, height: 1920, transform: `scale(${k})`, transformOrigin: '0 0'}}><Painted look={rest} /></div>;
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#2f4a2a')};
  return (
    <AbsoluteFill style={{background: '#22382a'}}>
      <SkinDiagram push={push} pitch={pitch} spread={spread} inset={inset} />
      <Grain opacity={0.05} />
      {props.caption !== false && <>
        <Subtitles text={caption} style={{preset: 'outline', bottomEdgeY: CAPTION_BOTTOM, scale: 1.4, ...CAPTION_OUTLINE}} />
        <span lang="th" style={{position: 'absolute', top: 128, left: 120, ...lab}}>{defaultChrome.channelLabel}</span>
      </>}
      {props.guides && <div style={{position: 'absolute', left: 0, right: 0, top: 1090, height: 254, borderTop: '2px dashed rgba(255,255,255,0.8)', borderBottom: '2px dashed rgba(255,255,255,0.8)'}} />}
    </AbsoluteFill>
  );
};

export const LOOKS = {
  ...Object.fromEntries(Object.keys(LOOK_DEFS).map((id) => [id, () => <Still id={id} />])),
  'LF-SKIN': () => <SkinStill />,
} as Record<string, () => ReactNode>;
