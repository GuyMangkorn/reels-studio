import type {ShotDef} from './common';
import {EPISODE_FRAMES, SCHEDULE} from './schedule';
import {B00_SH01, B00_SH02} from './shots-b00';
import {B01_SH01, B01_SH02} from './shots-b01';
import {B02_SH01, B02_SH02, B02_SH03} from './shots-b02';
import {B03_SH01, B03_SH02} from './shots-b03';
import {B04_SH01} from './shots-b04';
import {B05_SH01, B05_SH02} from './shots-b05';
import {B06_SH01, B06_SH02} from './shots-b06';
import {B07_SH01, B07_SH02} from './shots-b07';
import {B08_SH01, B08_SH02} from './shots-b08';
import {B09_SH01, B09_SH02} from './shots-b09';
import {B10_SH01, B10_SH02, B10_SH03} from './shots-b10';
import {B11_SH01, B11_SH02} from './shots-b11';
import {B12_SH01, B12_SH02} from './shots-b12';

/** The 27 runtime shots of NAT-EP01-SHORT (scene sheets NAT-EP01-SHEETS-R1), in order; `from` is the composition frame g. */
export const ALL_SHOTS: ShotDef[] = [
  B00_SH01, B00_SH02, B01_SH01, B01_SH02, B02_SH01, B02_SH02, B02_SH03, B03_SH01, B03_SH02, B04_SH01, B05_SH01, B05_SH02, B06_SH01, B06_SH02,
  B07_SH01, B07_SH02, B08_SH01, B08_SH02, B09_SH01, B09_SH02, B10_SH01, B10_SH02, B10_SH03, B11_SH01, B11_SH02, B12_SH01, B12_SH02,
];

// The ShotDefs must match the shot map (checked at load, so a drift fails loudly in Studio and in the stills run).
ALL_SHOTS.forEach((s, i) => {
  const [id, from, frames] = SCHEDULE[i];
  if (s.id !== id || s.from !== from || s.frames !== frames) throw new Error(`nat-ep01: ${s.id} [${s.from}, +${s.frames}) differs from the shot map ${id} [${from}, +${frames})`);
});
export {EPISODE_FRAMES};
