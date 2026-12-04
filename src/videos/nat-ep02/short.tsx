import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {CAPTION_FONT_PORTRAIT, CAPTION_LINE_HEIGHT} from '../../scenes/captionLayout';
import {outlineLook} from '../../scenes/media';
import type {CaptionStyle} from '../../scenes/types';
import {CAPTION_UNITS} from './captions';
import {ShortOwnsCaptions} from './shot-caps';
import {NatEp02Shots} from './shots-all';

/** Caption look of NAT-EP02-SHORT (nature NE05; NAT-EP02-SHEETS-R1 "Captions"): outline preset, block bottom edge y 620, scale 1.8 (EP02 override; EP01 keeps 1.4; Fixlist round 1 #2: 71.4 -> 91.8 px, +28.6 %), one unit at a time, no box. */
export const CAPTION_STYLE: CaptionStyle = {preset: 'outline', bottomEdgeY: 620, scale: 1.8};
/** Per-unit pop (NE05, sheets): 0.85 -> 1.08 -> 1.00 over 6 frames from the unit's first frame; hard swap, no exit. */
export const popScale = (local: number) => interpolate(local, [0, 3, 6], [0.85, 1.08, 1.0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
export const captionAt = (g: number) => {
  const u = CAPTION_UNITS.find(([, a, b]) => g >= a && g < b);
  return u ? {text: u[0], local: g - u[1]} : null;
};

/** Same block as the shared `Subtitles` (outline preset, bottom edge CAPTION_STYLE.bottomEdgeY, scale, Noto Sans Thai 700; the font is loaded by the scene renderer's `Subtitles` import), inlined because that module loads its font at import and the node registry tests import this overlay. */
const CaptionBlock = ({text}: {text: string}) => <div lang="th" style={{position: 'absolute', bottom: 1920 - (CAPTION_STYLE.bottomEdgeY ?? 620), left: '6%', width: '88%', textAlign: 'center', fontFamily: 'Noto Sans Thai', fontWeight: 700,
  fontSize: CAPTION_FONT_PORTRAIT * (CAPTION_STYLE.scale ?? 1), lineHeight: CAPTION_LINE_HEIGHT, overflowWrap: 'anywhere', whiteSpace: 'pre-line'}}><span style={{color: '#fff', ...outlineLook(CAPTION_STYLE)}}>{text}</span></div>;

/**
 * NAT-EP02-SHORT overlay on the composition clock (Editor, W5.3): the 23 shots (`NatEp02Shots`, Boss) with the channel mark, then the captions
 * (a `Subtitles`-equivalent block inside a pop transform; `Subtitles` has no entrance, so the pop lives here). Timeline scenes are empty (one per shot, for the scene cache).
 */
export const NatEp02Short = () => {
  const g = useCurrentFrame();
  const cap = captionAt(g);
  return <AbsoluteFill>
    <ShortOwnsCaptions.Provider value><NatEp02Shots/></ShortOwnsCaptions.Provider>
    {cap && <AbsoluteFill style={{transform: `scale(${popScale(cap.local)})`, transformOrigin: '50% 560px'}}><CaptionBlock text={cap.text}/></AbsoluteFill>}
  </AbsoluteFill>;
};
