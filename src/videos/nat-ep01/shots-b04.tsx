import {useCurrentFrame} from 'remotion';
import {byAnchor, googlyGrow} from '../../photo/kit/camera';
import {photoView} from '../../photo/kit/manifest';
import {PhotoAnimal} from '../../photo/kit/PhotoAnimal';
import {CaptionUnits, PhotoShot, Plate, WorldLayer} from '../../photo/kit/PhotoShot';
import {units, type ShotDef} from './common';

const FACE = photoView('ostrich', 'face');

/** B04-SH01 [583, 679): bored googly eyes, grow ×1.2 at l64 ("มากกว่าสมอง"), one slow 12-frame blink from l74; whip out [92, 96). */
export const B04_SH01: ShotDef = {id: 'B04-SH01', from: 583, frames: 96, Shot: () => {
  const l = useCurrentFrame();
  return <PhotoShot frames={96} whip={{out: true}} camera={{about: [600, 1000], scale: {from: 1, to: 1.05, f0: 0, f1: 92}}}>
    <Plate id="savanna-day" zoom={1.05} top={-60} blur={10}/>
    <WorldLayer>
      <PhotoAnimal id="ostrich" view="face" {...byAnchor(FACE, 1.4, FACE.eyes[0], 600, 1000)} motions={['idle']} shadow={false}
        eyes={{mood: 'bored', scale: googlyGrow(l, 64, 1), look: {x: -0.1, y: 0}, blink: [74], blinkFrames: 12}}/>
    </WorldLayer>
    <CaptionUnits units={units(583, [['สรุปในหัวมัน…', 586, 621], ['ตากินที่', 621, 647], ['มากกว่าสมอง', 647, 679]])}/>
  </PhotoShot>;
}};
