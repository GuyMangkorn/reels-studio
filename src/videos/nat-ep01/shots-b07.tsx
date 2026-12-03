import {useCurrentFrame} from 'remotion';
import {byAnchor, sample} from '../../photo/kit/camera';
import {photoView} from '../../photo/kit/manifest';
import {PhotoAnimal} from '../../photo/kit/PhotoAnimal';
import {CaptionUnits, PhotoShot, Plate, WorldLayer} from '../../photo/kit/PhotoShot';
import {CounterSticker} from '../../photo/kit/Stickers';
import {units, type ShotDef} from './common';

const FACE = photoView('shark-greenland', 'face');

/** B07-SH01 [1064, 1132): on "แต่…" the plate dims 0 → 10% (l3–9); the googly eyes go bored at l21 ("โต"). */
export const B07_SH01: ShotDef = {id: 'B07-SH01', from: 1064, frames: 68, Shot: () => {
  const l = useCurrentFrame();
  return <PhotoShot frames={68} camera={{about: [720, 1080], scale: {from: 1, to: 1.03, f0: 0, f1: 68}}}>
    <Plate id="arctic-deep-blue" zoom={1.05} top={-40} blur={4} dim={f => sample({from: 0, to: 0.1, f0: 3, f1: 9}, f)}/>
    <WorldLayer>
      <PhotoAnimal id="shark-greenland" view="face" {...byAnchor(FACE, 0.5, FACE.eyes[0], 720, 1080)} motions={['idle']} shadow={false}
        eyes={{mood: l >= 21 ? 'bored' : 'normal', scale: 3, look: {x: -0.2, y: 0.1}}}/>
    </WorldLayer>
    <CaptionUnits units={units(1064, [['แต่…', 1067, 1076], ['กว่าจะโตเต็มวัย', 1076, 1102], ['พร้อมมีลูก', 1102, 1131]])}/>
  </PhotoShot>;
}};

/** B07-SH02 [1132, 1224): LF-SEA. Counter sticker (y 745, sheet 730: the rotated corner and border then clear y 660) lands at l3 on "~0 ปี", rolls to "~150 ปี" over l3–48 and re-lands at l48; bored → crying at l48. */
export const B07_SH02: ShotDef = {id: 'B07-SH02', from: 1132, frames: 92, Shot: () => {
  const l = useCurrentFrame();
  return <PhotoShot frames={92} camera={{about: [758, 1050], scale: {from: 1, to: 1.04, f0: 0, f1: 92}}}>
    <Plate id="arctic-deep-blue" zoom={1.05} top={-40} blur={4} dim={0.1}/>
    <WorldLayer>
      <PhotoAnimal id="shark-greenland" view="face" {...byAnchor(FACE, 0.6, FACE.eyes[0], 758, 1050)} motions={['idle']} shadow={false}
        eyes={{mood: l >= 48 ? 'crying' : 'bored', scale: 3, look: {x: -0.2, y: 0.2}}}/>
    </WorldLayer>
    <CounterSticker x={330} y={745} rot={-6} at={3} from={0} to={150} rollFrom={3} rollUntil={48} relandAt={48}/>
    <CaptionUnits units={units(1132, [['ตัวเมีย', 1135, 1146], ['น่าจะต้องรอ', 1146, 1171], ['ราว 150 ปี', 1171, 1216]])}/>
  </PhotoShot>;
}};
