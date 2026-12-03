import {byAnchor, googlyPop, sample} from '../../photo/kit/camera';
import {photoView} from '../../photo/kit/manifest';
import {PhotoAnimal} from '../../photo/kit/PhotoAnimal';
import {CaptionUnits, PhotoShot, Plate, WorldLayer} from '../../photo/kit/PhotoShot';
import {useCurrentFrame} from 'remotion';
import {units, type ShotDef} from './common';

const BEETLE = photoView('beetle-dung', 'face');
/** Midpoint of the two real eyes (PNG px). */
const MID = {x: (BEETLE.eyes[0].x + BEETLE.eyes[1].x) / 2, y: (BEETLE.eyes[0].y + BEETLE.eyes[1].y) / 2};

/** B09-SH01 [1381, 1455): whip in [0, 4); beetle face head-on on the night sand; googly pops at l28 on "ด้วงกลิ้งขี้". */
export const B09_SH01: ShotDef = {id: 'B09-SH01', from: 1381, frames: 74, Shot: () => {
  const l = useCurrentFrame();
  return <PhotoShot frames={74} whip={{in: true}} camera={{about: [540, 1150], scale: {from: 1, to: 1.05, f0: 4, f1: 74}}}>
    <Plate id="night-sky-sand" zoom={1} top={-480}/>
    <WorldLayer>
      <PhotoAnimal id="beetle-dung" view="face" {...byAnchor(BEETLE, 0.5, MID, 540, 1150)} motions={['idle']}
        eyes={{mood: 'normal', scale: googlyPop(l, 28, 2), look: {x: 0, y: 0}}}/>
    </WorldLayer>
    <CaptionUnits units={units(1381, [['ตัวสุดท้าย…', 1385, 1409], ['ด้วงกลิ้งขี้', 1409, 1455]])}/>
  </PhotoShot>;
}};

const BEE3Q = photoView('beetle-dung', '3q-L');

/**
 * B09-SH02 [1455, 1552): tilt up from the sand to the Milky Way band (SHEETS-R2 R2-07): plate top −480 → 0 over l0–65
 * easeInOutSine; the beetle, nearer the lens, moves with tilt parallax 1.25 (floor 1650 → 2320 by coordinator decision, ruled 2250: the camera tilt gives 480, its own
 * track the extra 190), off frame by l60. After l65 the plate holds and the camera scales 1.00 → 1.02 about (540, 400) to l97.
 * Beetle 3q-L s 0.25, translation only; googly k 3 looks up from l20.
 */
export const B09_SH02: ShotDef = {id: 'B09-SH02', from: 1455, frames: 97, Shot: () => {
  const l = useCurrentFrame();
  const up = sample({from: 0, to: 1, f0: 20, f1: 26}, l);
  const extra = sample({from: 0, to: 190, f0: 0, f1: 65, ease: 'easeInOutSine'}, l); // R2 ruled 2250 (extra 120); 2320 (extra 190) so the 341 px body is off by l60
  return <PhotoShot frames={97} camera={{about: [540, 400], scale: {from: 1, to: 1.02, f0: 65, f1: 97}, tilt: {from: 0, to: -480, f0: 0, f1: 65, ease: 'easeInOutSine'}}}>
    <Plate id="night-sky-sand" zoom={1} top={-480}/>
    <WorldLayer>
      <PhotoAnimal id="beetle-dung" view="3q-L" x={540} floorY={1650 + extra} width={BEE3Q.w * 0.25} motions={['idle']}
        eyes={{mood: 'normal', scale: 3, look: {x: 0.2 * up, y: -up}}}/>
    </WorldLayer>
    <CaptionUnits units={units(1455, [['ตัวจิ๋วๆ', 1458, 1480], ['กับพลัง', 1480, 1507], ['ระดับกาแล็กซี', 1507, 1552]])}/>
  </PhotoShot>;
}};
