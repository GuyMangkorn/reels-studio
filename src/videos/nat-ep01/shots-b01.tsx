import {useCurrentFrame} from 'remotion';
import {byAnchor, googlyPop} from '../../photo/kit/camera';
import {photoView} from '../../photo/kit/manifest';
import {PhotoAnimal} from '../../photo/kit/PhotoAnimal';
import {CaptionUnits, PhotoShot, Plate, WorldLayer} from '../../photo/kit/PhotoShot';
import {units, type ShotDef} from './common';

const SIDE = photoView('ostrich', 'side-L'), FACE = photoView('ostrich', 'face');

/** B01-SH01 [110, 174): profile, no googly; pan −32 (subject +32 px on screen), punch +0.12 at l26 ("นกกระจอกเทศ"). */
export const B01_SH01: ShotDef = {id: 'B01-SH01', from: 110, frames: 64, Shot: () => {
  return <PhotoShot frames={64} camera={{about: [400, 900], scale: {from: 1, to: 1.03, f0: 0, f1: 64}, panX: {from: 0, to: -32, f0: 0, f1: 64}, punches: [{at: 26, p: 0.12, about: [400, 770]}]}}>
    <Plate id="savanna-day" zoom={1} top={-320} bleed={30}/>
    <WorldLayer>
      <PhotoAnimal id="ostrich" view="side-L" {...byAnchor(SIDE, 1.15, SIDE.eyes[0], 400, 770)} motions={['idle']} shadow={false} eyes={false}/>
    </WorldLayer>
    <CaptionUnits units={units(110, [['ตัวแรก…', 113, 136], ['นกกระจอกเทศ', 136, 171]])}/>
  </PhotoShot>;
}};

/** B01-SH02 [174, 265): LF-SAV, the real eye first, googly pops at l65 on "ตาการ์ตูน" (k 1.0, look (−0.35, 0.1)). Idle at half amplitude. */
export const B01_SH02: ShotDef = {id: 'B01-SH02', from: 174, frames: 91, Shot: () => {
  const l = useCurrentFrame();
  return <PhotoShot frames={91} camera={{about: [560, 980], scale: {from: 1, to: 1.05, f0: 0, f1: 91, ease: 'easeInOutSine'}}}>
    <Plate id="savanna-day" zoom={1.05} top={-60} blur={10}/>
    <WorldLayer>
      <PhotoAnimal id="ostrich" view="face" {...byAnchor(FACE, 2.2, FACE.eyes[0], 560, 980)} motions={[{type: 'idle', amount: 0.007}]} shadow={false}
        eyes={{mood: 'normal', scale: googlyPop(l, 65, 1), look: {x: -0.35, y: 0.1}}}/>
    </WorldLayer>
    <CaptionUnits units={units(174, [['ดูตาคู่นี้สิ…', 177, 223], ['สวยยังกับ', 223, 239], ['ตาการ์ตูน', 239, 265]])}/>
  </PhotoShot>;
}};
