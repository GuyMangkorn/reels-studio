import {useCurrentFrame} from 'remotion';
import {byAnchor, googlyPop} from '../../photo/kit/camera';
import {photoView} from '../../photo/kit/manifest';
import {PhotoAnimal} from '../../photo/kit/PhotoAnimal';
import {CaptionUnits, PhotoShot, Plate, WorldLayer} from '../../photo/kit/PhotoShot';
import {SHARK_SIDE_C} from './measures';
import {units, type ShotDef} from './common';

const SIDE = photoView('shark-greenland', 'side-L'), FACE = photoView('shark-greenland', 'face');

/** B05-SH01 [679, 745): whip in [0, 4); the whole shark crosses right → left, bbox centre x 820 → 365, y 1150, sway ±1.5° at 0.5 Hz. No googly. */
export const B05_SH01: ShotDef = {id: 'B05-SH01', from: 679, frames: 66, Shot: () => {
  const l = useCurrentFrame();
  const cx = 820 + (365 - 820) * (l / 66);
  return <PhotoShot frames={66} whip={{in: true}} camera={{about: [540, 1150], scale: {from: 1, to: 1.02, f0: 4, f1: 66}, panX: {from: 0, to: -60, f0: 4, f1: 66}}}>
    <Plate id="arctic-deep-blue" zoom={1.05} top={-40} bleed={40}/>
    <WorldLayer>
      <PhotoAnimal id="shark-greenland" view="side-L" {...byAnchor(SIDE, 0.5, SHARK_SIDE_C, cx, 1150)} motions={[{type: 'sway', deg: 1.5, hz: 0.5}]}
        pivot={SHARK_SIDE_C} eyes={false} shadow={false}/>
    </WorldLayer>
    <CaptionUnits units={units(679, [['ตัวที่สอง…', 683, 719], ['ฉลามกรีนแลนด์', 719, 745]])}/>
  </PhotoShot>;
}};

/** B05-SH02 [745, 841): shark face close, snout in frame; googly (k 3, proud) pops at l70 on "อยากได้". */
export const B05_SH02: ShotDef = {id: 'B05-SH02', from: 745, frames: 96, Shot: () => {
  const l = useCurrentFrame();
  return <PhotoShot frames={96} camera={{about: [740, 1060], scale: {from: 1, to: 1.05, f0: 0, f1: 96}}}>
    <Plate id="arctic-deep-blue" zoom={1.05} top={-40} blur={4}/>
    <WorldLayer>
      <PhotoAnimal id="shark-greenland" view="face" {...byAnchor(FACE, 0.55, FACE.eyes[0], 740, 1060)} motions={['idle']} shadow={false}
        eyes={{mood: 'normal', scale: googlyPop(l, 70, 3), look: {x: -0.2, y: -0.3}}}/>
    </WorldLayer>
    <CaptionUnits units={units(745, [['เจ้าของสถิติ', 747, 789], ['ที่ใครก็', 789, 815], ['อยากได้', 815, 835]])}/>
  </PhotoShot>;
}};
