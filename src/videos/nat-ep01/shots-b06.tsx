import {useCurrentFrame} from 'remotion';
import {byAnchor} from '../../photo/kit/camera';
import {photoView} from '../../photo/kit/manifest';
import {PhotoAnimal} from '../../photo/kit/PhotoAnimal';
import {CaptionUnits, PhotoShot, Plate, WorldLayer} from '../../photo/kit/PhotoShot';
import {Sticker} from '../../photo/kit/Stickers';
import {SHARK_SIDE_BBOX, SHARK_SIDE_C} from './measures';
import {units, type ShotDef} from './common';

const SIDE = photoView('shark-greenland', 'side-L'), FACE = photoView('shark-greenland', 'face');

/**
 * B06-SH01 [841, 953): the shark drifts right → left, alpha-bbox left edge x 300 → 76 over the shot (s 0.75, eye y ≈ 1100), pan −80,
 * punch +0.10 at l43 ("อายุยืนที่สุด"). Googly k 3 looking left.
 */
export const B06_SH01: ShotDef = {id: 'B06-SH01', from: 841, frames: 112, Shot: () => {
  const l = useCurrentFrame();
  const s = 0.75, left = 300 + (76 - 300) * (l / 112);
  // The eye is placed at y 1100; x follows the bbox left edge.
  const ex = left + (SIDE.eyes[0].x - SHARK_SIDE_BBOX.x) * s;
  return <PhotoShot frames={112} camera={{panX: {from: 0, to: -80, f0: 0, f1: 112}, punches: [{at: 43, p: 0.1, about: [ex, 1100]}]}}>
    <Plate id="arctic-deep-blue" zoom={1.1} top={-120} bleed={40}/>
    <WorldLayer>
      <PhotoAnimal id="shark-greenland" view="side-L" {...byAnchor(SIDE, s, SIDE.eyes[0], ex, 1100)} motions={[{type: 'sway', deg: 1, hz: 0.4}]}
        pivot={SHARK_SIDE_C} shadow={false} eyes={{mood: 'normal', scale: 3, look: {x: -0.4, y: 0}}}/>
    </WorldLayer>
    <CaptionUnits units={units(841, [['สัตว์มีกระดูกสันหลัง', 844, 877], ['ที่อายุยืนที่สุด', 877, 913], ['เท่าที่เคยพบ', 913, 950]])}/>
  </PhotoShot>;
}};

/** B06-SH02 [953, 1064): shark face hangs almost still; the "~400 ปี" sticker lands at l67 at (330, 770), −6°, screen-locked. */
export const B06_SH02: ShotDef = {id: 'B06-SH02', from: 953, frames: 111, Shot: () => {
  return <PhotoShot frames={111} camera={{about: [600, 1100], scale: {from: 1, to: 1.06, f0: 0, f1: 111}}}>
    <Plate id="arctic-deep-blue" zoom={1.05} top={-40} blur={4}/>
    <WorldLayer>
      <PhotoAnimal id="shark-greenland" view="face" {...byAnchor(FACE, 0.45, FACE.eyes[0], 700, 1150)} motions={['idle']} shadow={false}
        eyes={{mood: 'normal', scale: 3, look: {x: -0.3, y: -0.2}}}/>
    </WorldLayer>
    <Sticker x={330} y={770} rot={-6} at={67}>~400 ปี</Sticker>
    <CaptionUnits units={units(953, [['ตัวที่แก่สุด', 956, 981], ['ที่วัดได้…', 981, 1001], ['ประมาณ', 1001, 1020], ['400 ปี', 1020, 1060]])}/>
  </PhotoShot>;
}};
