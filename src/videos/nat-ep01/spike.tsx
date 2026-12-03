import {AbsoluteFill, Sequence} from 'remotion';
import {Mark, type ShotDef} from './common';
import {B03_SH02} from './shots-b03';
import {B08_SH01, B08_SH02} from './shots-b08';
import {B09_SH01} from './shots-b09';
import {B11_SH02} from './shots-b11';

/**
 * NAT-EP01-SPIKE (Boss W5.2 spike, 3 Dec 2026): the smallest shots that prove the photo-shot kit before the full build:
 * B03-SH02 (two eyes vs one brain), B08-SH01 (copepod on the shark eye), B08-SH02 → B09-SH01 (the g1381 whip) and B11-SH02
 * (rolling ball). Shot-local timing as in the scene sheets; the composition clock is spike-local (shots back to back).
 */
export const SPIKE_SHOTS: ShotDef[] = [B03_SH02, B08_SH01, B08_SH02, B09_SH01, B11_SH02];
export const SPIKE_STARTS = SPIKE_SHOTS.reduce<number[]>((a, s, i) => [...a, i === 0 ? 0 : a[i - 1] + SPIKE_SHOTS[i - 1].frames], []);

export const NatEp01Spike = () => <AbsoluteFill style={{background: '#000'}}>
  {SPIKE_SHOTS.map((s, i) => <Sequence key={s.id} from={SPIKE_STARTS[i]} durationInFrames={s.frames} name={s.id}><s.Shot/></Sequence>)}
  <Mark/>
</AbsoluteFill>;
