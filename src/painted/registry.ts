import type {Camera} from './kit/camera';
import type {PaintedShot} from './shot';
import {alvarengaShots} from './shots/alvarenga';
import {edu01Shots} from './shots/edu01';
import {edu02Shots} from './shots/edu02';
import {edu04Shots} from './shots/edu04';
import {edu05Shots} from './shots/edu05';
import {edu06Shots} from './shots/edu06';
import {edu03Shots} from './shots/edu03';
import {everyoneGoneShots} from './shots/everyone-gone';
import {everyoneGoneEp02Shots} from './shots/everyone-gone-ep02';
import {hanakoShots} from './shots/hanako';
import {kitShots} from './shots/kit';
import {kuchisakeShots} from './shots/kuchisake';
import {bloopShots} from './shots/bloop';
import {shipwreckShots} from './shots/shipwreck';
import {wendigoShots} from './shots/wendigo';
import {worldfogShots} from './shots/worldfog';
import {zc2Shots} from './shots/zc2';
import {zcpaintShots} from './shots/zcpaint';
import {edu07Shots} from './shots/edu07';
import {edu08Shots} from './shots/edu08';
import {edu09Shots} from './shots/edu09';
import {edu11Shots} from './shots/edu11';
import {edu14Shots} from './shots/edu14';
import {edu15Shots} from './shots/edu15';
import {edu13Shots} from './shots/edu13';
import {edu17Shots} from './shots/edu17';
import {edu18Shots} from './shots/edu18';
import {edu16Shots} from './shots/edu16';
import {edu22Shots} from './shots/edu22';
import {edu19Shots} from './shots/edu19';
import {edu20Shots} from './shots/edu20';
import {edu20CoverShots} from './shots/edu20-covers';
import {edu19CoverShots} from './shots/edu19-covers';
import {edu21Shots} from './shots/edu21';
import {edu21CoverShots} from './shots/edu21-covers';
import {edu22CoverShots} from './shots/edu22-covers';
import {edu33Shots} from './shots/edu33';
import {edu35Shots} from './shots/edu35';
import {edu32Shots} from './shots/edu32';
import {edu32CoverShots} from './shots/edu32-covers';
import {edu30Shots} from './shots/edu30';
import {edu31Shots} from './shots/edu31';
import {edu26Shots} from './shots/edu26';
import {edu26CoverShots} from './shots/edu26-covers';
import {edu38Shots} from './shots/edu38';
import {edu38CoverShots} from './shots/edu38-covers';
import {edu44Shots} from './shots/edu44';
import {edu42Shots} from './shots/edu42';
import {edu47Shots} from './shots/edu47';
import {edu41Shots} from './shots/edu41';
import {edu48Shots} from './shots/edu48';
import {edu49Shots} from './shots/edu49';
import {edu50Shots} from './shots/edu50';
import {edu51Shots} from './shots/edu51';
import {edu57Shots} from './shots/edu57';
import {edu67Shots} from './shots/edu67';

/**
 * Painted plates by stable ID. A timeline selects them with `scene.painted.shots[].shot`; the validator rejects unknown
 * IDs. Add an episode's plates by appending its list here (one owner module per episode under `src/painted/shots/`).
 */
const all: PaintedShot[] = [...edu67Shots, ...edu57Shots, ...edu51Shots, ...edu50Shots, ...edu49Shots, ...edu48Shots, ...edu41Shots, ...edu47Shots, ...edu44Shots, ...edu42Shots, ...edu38Shots, ...edu38CoverShots, ...edu35Shots, ...edu33Shots, ...edu32Shots, ...edu31Shots, ...edu32CoverShots, ...edu30Shots, ...edu26Shots, ...edu26CoverShots, ...edu22Shots, ...edu22CoverShots, ...edu21Shots, ...edu21CoverShots, ...edu20CoverShots, ...edu20Shots, ...edu19Shots, ...edu19CoverShots, ...edu18Shots, ...edu17Shots, ...edu16Shots, ...edu07Shots, ...edu08Shots, ...edu09Shots, ...edu11Shots, ...edu13Shots, ...edu14Shots, ...edu15Shots, ...shipwreckShots, ...worldfogShots, ...zcpaintShots, ...bloopShots, ...hanakoShots, ...kuchisakeShots, ...wendigoShots, ...kitShots, ...alvarengaShots, ...everyoneGoneShots, ...everyoneGoneEp02Shots, ...zc2Shots, ...edu01Shots, ...edu02Shots, ...edu03Shots, ...edu04Shots, ...edu05Shots, ...edu06Shots];

export const paintedShots: Readonly<Record<string, PaintedShot>> = Object.freeze(Object.fromEntries(all.map((shot) => [shot.id, shot])));
if (Object.keys(paintedShots).length !== all.length) throw new Error('Duplicate painted shot ID in src/painted/registry.ts');

export const paintedShotIds = Object.keys(paintedShots);

/** The shared camera of one plate at shot-local `tl` (unmapped clock): what the canvas and its glow layers use. */
export const cameraAt = (shotId: string, tl: number): Camera => {
  const shot = paintedShots[shotId];
  return shot.camera(shot.clock ? shot.clock(tl) : tl);
};
