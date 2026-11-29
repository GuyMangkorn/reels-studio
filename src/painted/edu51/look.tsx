import type {ReactNode} from 'react';
import {useCallback} from 'react';
import {AbsoluteFill, getInputProps} from 'remotion';
import {CAPTION_OUTLINE, channelLabelLook, defaultChrome} from '../../scenes/media';
import {Subtitles} from '../../scenes/Subtitles';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {makePainter} from '../kit/painter';
import {Grain} from '../kit/screen';
import {ClipBall} from './clip-ball';
import {ClipCat} from './clip-cat';
import {InsertBrain} from './insert-brain';
import {AdultTorso, InsertTorso} from './insert-torso';
import {LOOK_DEFS, type Card, type Insert, type LookDef} from './looks';
import {PhoneCard} from './phone-ui';

// EDU-EP51-SHORT W3.1 look stills, thumbnails and look frames (Film, 28 Nov 2026), on the EDU-EP47..50 look-still frame: one BrushCanvas per still (the
// painted room), the SVG layers over it (PHONE-UI card, inserts), a light Grain, the edu outline caption at the EP26 size (scale 1.4, 71.4 px) with its
// bottom edge at y 1344, the chrome (NG Story top-left, the story label "เรื่องสมมุติ" under it from frame 0, off for INSERT-TORSO: VD51-04).
// Props: {"caption": false} drops caption and chrome; {"guides": true} adds the caption band 1090-1344 as dashed lines.

export const CAPTION_BOTTOM = 1344;
export const STORY_LABEL = 'เรื่องสมมุติ';

const Painted = ({look}: {look: LookDef}) => {
  const fn = useCallback(({brush, frame: f}: PaintContext) => { look.paint?.(makePainter(brush, {t: 0, frame: f, fade: look.paper})); }, [look]);
  return <BrushCanvas paint={fn} paper={look.paper} />;
};
const CardLayer = ({card}: {card: Card}) => (
  <PhoneCard scale={card.scale} origin={card.origin} box={card.box} tilt={card.tilt}>
    {card.kind === 'ball' ? <ClipBall state={card.state as 'freeze'} /> : <ClipCat state={card.state as 'perch'} />}
  </PhoneCard>
);
const InsertLayer = ({ins}: {ins: Insert}) => ins.kind === 'brain' ? <InsertBrain {...ins} /> : ins.kind === 'torso' ? <InsertTorso {...ins} /> : <AdultTorso />;

const Still = ({id}: {id: string}) => {
  const look = LOOK_DEFS[id]();
  const props = getInputProps() as {caption?: boolean; guides?: boolean};
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#2f4a2a')};
  return (
    <AbsoluteFill style={{background: look.paper}}>
      {look.paint && <Painted look={look} />}
      {look.insert && <InsertLayer ins={look.insert} />}
      {look.card && <CardLayer card={look.card} />}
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

export const LOOKS = Object.fromEntries(Object.keys(LOOK_DEFS).map((id) => [id, () => <Still id={id} />])) as Record<string, () => ReactNode>;
