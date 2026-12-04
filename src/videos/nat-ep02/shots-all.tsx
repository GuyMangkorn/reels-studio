import {AbsoluteFill, Sequence} from 'remotion';
import type {ShotDef} from '../nat-ep01/common';
import {Mark} from '../nat-ep01/common';
import {EPISODE_FRAMES, SCHEDULE} from './hard-schedule';
import {easyShots} from './shots-easy';
import {hardShots} from './shots-hard';

/** The 23 runtime shots of NAT-EP02-SHORT (scene sheets NAT-EP02-SHEETS-R1), in order: easy batch (boss-apply) and hard batch (Boss). */
const ALL: Record<string, ShotDef> = {...(easyShots as Record<string, ShotDef>), ...hardShots};
export const ALL_SHOTS: ShotDef[] = SCHEDULE.map(([id, from, frames]) => {
  const s = ALL[id];
  if (!s) throw new Error(`nat-ep02: shot ${id} is not built`);
  // The ShotDefs must match the shot map (checked at load, so a drift fails loudly in Studio and in the stills run).
  if (s.from !== from || s.frames !== frames) throw new Error(`nat-ep02: ${id} [${s.from}, +${s.frames}) differs from the shot map [${from}, +${frames})`);
  return s;
});
export {EPISODE_FRAMES};

/**
 * NAT-EP02-SHOTS (Boss W5.2, review composition, not the episode cut): the 23 shots on the real composition clock g (back to back from frame 0,
 * 2187 frames, no audio). Editor assembles the delivery timeline (narration at g0, sound stem) from the same ShotDefs (`ALL_SHOTS`).
 */
export const NatEp02Shots = () => <AbsoluteFill style={{background: '#000'}}>
  {ALL_SHOTS.map(s => <Sequence key={s.id} from={s.from} durationInFrames={s.frames} name={s.id}><s.Shot/></Sequence>)}
  <Mark/>
</AbsoluteFill>;
