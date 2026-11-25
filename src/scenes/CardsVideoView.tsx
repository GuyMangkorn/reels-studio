import {useContext} from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {Film16Layer, TimecodeLayer, VhsStamp} from '../kit/cards/sets/crime/screen';
import {cardsShotAt, shotClock, stampScaleAt, steppedFrame, timecodeAt, type CardsShot} from '../kit/cards/shot';
import {StageSetsContext, StampLayer, TagLayer} from '../kit/cards/shot-view';
import {MediaLayer} from './MediaLayers';

/** A cards shot whose picture was rendered in Blender EEVEE (`Scene.cardsVideo`), under the same DOM layers as the kit's
 * `CardsShotView`. The grade is already in the video. */
export const CardsVideoView = ({shot, src, frame}: {shot: CardsShot; src: string; frame: number}) => {
  const sets = useContext(StageSetsContext);
  const {fps} = useVideoConfig();
  const l = shot.layers, set = sets.get(shot.set);
  if (!set) throw new Error(`cards3d ${shot.id}: unknown set "${shot.set}"`);
  const rec = steppedFrame(shotClock(shot, frame), shot.step, fps);
  const tags = l?.tags?.length ? cardsShotAt(shot, set, frame, fps).tags : [];
  const stamp = l?.stamp && stampScaleAt(l.stamp, rec);
  return <AbsoluteFill>
    <MediaLayer clips={[{kind: 'video', src}]} layer="back" frame={frame}/>
    {!!l?.bandShade && <AbsoluteFill style={{background: `linear-gradient(to bottom, rgba(0,0,0,0) 38%, rgba(0,0,0,${l.bandShade}) 47%, rgba(0,0,0,${l.bandShade}) 66%, rgba(0,0,0,0) 76%)`}}/>}
    {l?.film16 !== undefined && <Film16Layer frame={rec} grain={l.film16}/>}
    {l?.grain !== undefined && l.film16 === undefined && <Film16Layer frame={rec} grain={l.grain} scratches={false}/>}
    {l?.vhsStamp && <VhsStamp text={l.vhsStamp} frame={shotClock(shot, frame)}/>}
    {l?.timecode && <TimecodeLayer label={l.timecode.label} date={l.timecode.date} time={timecodeAt(l.timecode, rec, fps)}/>}
    {tags.length > 0 && <TagLayer tags={tags}/>}
    {l?.stamp && stamp !== undefined && <StampLayer stamp={l.stamp} scale={stamp as number}/>}
  </AbsoluteFill>;
};
