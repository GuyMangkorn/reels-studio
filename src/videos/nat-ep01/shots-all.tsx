import {AbsoluteFill, Sequence} from 'remotion';
import {Mark} from './common';
import {ALL_SHOTS} from './shots';

/**
 * NAT-EP01-SHOTS (Boss W5.2, review composition, not the episode cut): the 27 shots on the real composition clock g (shots back to
 * back from frame 0, 2155 frames, no audio). Editor assembles the delivery timeline from the same ShotDefs (`ALL_SHOTS`).
 */
export const NatEp01Shots = () => <AbsoluteFill style={{background: '#000'}}>
  {ALL_SHOTS.map(s => <Sequence key={s.id} from={s.from} durationInFrames={s.frames} name={s.id}><s.Shot/></Sequence>)}
  <Mark/>
</AbsoluteFill>;
