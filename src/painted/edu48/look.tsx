import type {ReactNode} from 'react';
import {useCallback} from 'react';
import {AbsoluteFill, getInputProps} from 'remotion';
import {channelLabelLook, defaultChrome} from '../../scenes/media';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {Hands3D} from '../kit/hand3d';
import {makePainter} from '../kit/painter';
import {Grain} from '../kit/screen';
import {Ep48Caption} from './caption';
import {STANDARD} from './inserts';
import {BAY_HAND, HALL_REST, HALL_WRITE, LF_BAY_CAM, LF_HALL_CAM, LOOK_DEFS} from './looks';

// EDU-EP48-SHORT W3.1 look frames, group A (Boss, 27 Nov 2026; EDU-EP48-BRIEF-R1 "Look frames needed", VD48-09 chrome). One BrushCanvas per
// still, a light Grain layer, the edu outline caption at the EP26 size (scale 1.4, 71.4 px) with its bottom edge at y 1344, and the chrome:
// NG Story top-left with "เรื่องสมมุติ" under it on every story still (VD48-09: from Beam's first frame). Five-finger hands (Hands3D, hand-drawing
// section 4) over the canvas: LF-HALL Beam's writing RIGHT hand over the painted 825-shape pen (r2: the kit `pen` mesh is a plain blue rod) and his LEFT hand flat on the paper (`handOnly`: the rig
// paints the arm to the wrist); LF-BAY the doctor's RIGHT pinch on the painted forceps.
// Props: {"caption": false} drops caption and chrome; {"guides": true} adds the caption band 1090-1344 as dashed lines; {"boxOpacity": n}
// overrides the box; {"captionText": false} keeps the box and chrome without glyphs (measurement).

/** EC02 box opacity per still (r3, measured on the box area with scripts/caption-zone.py); absent = 0, stroke alone (EC01). */
export const BOX_OPACITY: Record<string, number> = {'LF-HALL': 0.6, 'CK-PROCTOR': 0.6, 'LF-CORRIDOR': 0.6, 'LF-BAY': 0.6};
export const STORY_LABEL = 'เรื่องสมมุติ';
const OVERLAY: Record<string, () => ReactNode> = {
  'LF-HALL': () => <Hands3D cam={LF_HALL_CAM} arms={[{...HALL_WRITE.arm, handOnly: true}, {...HALL_REST, handOnly: true}]} />,
  'LF-BAY': () => <Hands3D cam={LF_BAY_CAM} arms={[{...BAY_HAND.arm, handOnly: true}]} />,
  // LF-STANDARD heading (VD48-05): "ISO 11540" in Latin capitals, 72 px grey-blue at (540, 360), turned with the card about its centre.
  'LF-STANDARD': () => (
    <div style={{position: 'absolute', inset: 0, transform: `rotate(${STANDARD.tilt}deg)`, transformOrigin: `${STANDARD.centre[0]}px ${STANDARD.centre[1]}px`}}>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 360 - 50, height: 100, lineHeight: '100px', textAlign: 'center', fontFamily: 'Noto Sans Thai', fontWeight: 700, fontSize: 72, letterSpacing: 6, color: STANDARD.ink}}>ISO 11540</div>
    </div>
  ),
};

const Still = ({id}: {id: string}) => {
  const look = LOOK_DEFS[id]();
  const fn = useCallback(({brush, frame: f}: PaintContext) => look.paint(makePainter(brush, {t: look.t, frame: f, fade: '#2c2630'})), [look]);
  const props = getInputProps() as {caption?: boolean; guides?: boolean; boxOpacity?: number; captionText?: boolean};
  const chrome = props.caption !== false;
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#49445c')};
  return (
    <AbsoluteFill style={{background: look.paper}}>
      <BrushCanvas paint={fn} paper={look.paper} />
      {OVERLAY[id]?.()}
      <Grain opacity={0.06} />
      {chrome && <>
        {look.caption && <Ep48Caption text={look.caption} box={props.boxOpacity ?? BOX_OPACITY[id] ?? 0} showText={props.captionText !== false} />}
        <span lang="th" style={{position: 'absolute', top: 128, left: 120, ...lab}}>{defaultChrome.channelLabel}</span>
        {look.label && <span lang="th" style={{position: 'absolute', top: 158, left: 120, ...lab}}>{STORY_LABEL}</span>}
      </>}
      {props.guides && <div style={{position: 'absolute', left: 0, right: 0, top: 1090, height: 254, borderTop: '2px dashed rgba(255,255,255,0.8)', borderBottom: '2px dashed rgba(255,255,255,0.8)'}} />}
    </AbsoluteFill>
  );
};

export const LOOKS = Object.fromEntries(Object.keys(LOOK_DEFS).map((id) => [id, () => <Still id={id} />])) as Record<string, () => ReactNode>;
