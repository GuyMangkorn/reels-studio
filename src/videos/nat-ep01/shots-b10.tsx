import {useCurrentFrame} from 'remotion';
import {byAnchor, sample} from '../../photo/kit/camera';
import {photoView} from '../../photo/kit/manifest';
import {PhotoAnimal} from '../../photo/kit/PhotoAnimal';
import {CaptionUnits, PhotoShot, Plate, WorldLayer} from '../../photo/kit/PhotoShot';
import {BEE_BBOX, beetleByBox} from './measures';
import {units, type ShotDef} from './common';

const BEE = photoView('beetle-dung', '3q-L');
/** B10-SH01 [1552, 1615): LF-NIGHT, low angle under the band; the googly eyes look up (0.25, −1). Camera 1.00 → 1.04. */
export const B10_SH01: ShotDef = {id: 'B10-SH01', from: 1552, frames: 63, Shot: () => {
  return <PhotoShot frames={63} camera={{about: [560, 1300], scale: {from: 1, to: 1.04, f0: 0, f1: 63}}}>
    <Plate id="night-sky-sand" zoom={1} top={-100}/>
    <WorldLayer>
      <PhotoAnimal id="beetle-dung" view="3q-L" x={560} floorY={1700} width={BEE.w * 0.5} motions={['idle']} eyes={{mood: 'normal', scale: 3, look: {x: 0.25, y: -1}}}/>
    </WorldLayer>
    <CaptionUnits units={units(1552, [['ด้วงชนิดนี้', 1555, 1585], ['เป็นสัตว์ชนิดแรก', 1585, 1615]])}/>
  </PhotoShot>;
}};

/**
 * B10-SH02 [1615, 1718): the beetle lifts its head 4° (a clockwise CSS rotation raises the left-facing head) about the rear-leg
 * contact over l10–30; pan +40. s 0.8, bbox centre x 800 (sheet 600: the head tip would sit 160 px off the left edge), floor 1820.
 */
export const B10_SH02: ShotDef = {id: 'B10-SH02', from: 1615, frames: 103, Shot: () => {
  const l = useCurrentFrame();
  const rear = {x: BEE_BBOX.x + BEE_BBOX.w * 0.85, y: BEE.ground_y};
  return <PhotoShot frames={103} camera={{panX: {from: 0, to: 40, f0: 0, f1: 103}}}>
    <Plate id="night-sky-sand" zoom={1.1} top={-60} bleed={30}/>
    <WorldLayer>
      <PhotoAnimal id="beetle-dung" view="3q-L" {...beetleByBox(0.8, 800, 1820)} motions={['idle']} pivot={rear}
        rotate={sample({from: 0, to: 4, f0: 10, f1: 30, ease: 'easeInOutSine'}, l)} eyes={{mood: 'normal', scale: 2.5, look: {x: 0.2, y: -1}}}/>
    </WorldLayer>
    <CaptionUnits units={units(1615, [['ที่พิสูจน์ได้ว่า', 1617, 1649], ['ใช้ทางช้างเผือก', 1649, 1685], ['นำทาง', 1685, 1718]])}/>
  </PhotoShot>;
}};

/** B10-SH03 [1718, 1824): LF-DOME. The dome plate is dimmed 0.35 and "turns on" over l70–82; beetle ≈ 10% H (s 0.141), googly k 4. */
export const B10_SH03: ShotDef = {id: 'B10-SH03', from: 1718, frames: 106, Shot: () => {
  return <PhotoShot frames={106} camera={{about: [540, 1450], scale: {from: 1, to: 1.08, f0: 0, f1: 106, ease: 'easeInOutSine'}}}>
    <Plate id="planetarium-dome" zoom={1} dim={f => sample({from: 0.35, to: 0, f0: 70, f1: 82}, f)}/>
    <WorldLayer>
      <PhotoAnimal id="beetle-dung" view="3q-L" x={540} floorY={1500} width={BEE.w * 0.141} motions={['idle']} eyes={{mood: 'normal', scale: 4, look: {x: 0.2, y: -1}}}/>
    </WorldLayer>
    <CaptionUnits units={units(1718, [['นักวิทยาศาสตร์', 1721, 1753], ['ถึงขั้นพามันไปทดลอง', 1753, 1787], ['ในท้องฟ้าจำลอง', 1787, 1824]])}/>
  </PhotoShot>;
}};
