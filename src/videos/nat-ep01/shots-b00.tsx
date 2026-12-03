import {useCurrentFrame} from 'remotion';
import {byAnchor, EASE, googlyPop, sample} from '../../photo/kit/camera';
import {photoView} from '../../photo/kit/manifest';
import {PhotoAnimal} from '../../photo/kit/PhotoAnimal';
import {Bands, CaptionUnits, PhotoShot, Plate, PlateImage, WorldLayer} from '../../photo/kit/PhotoShot';
import {units, type ShotDef} from './common';

const OST = photoView('ostrich', 'face'), SHARK = photoView('shark-greenland', 'face'), BEE = photoView('beetle-dung', 'face');
/** Midpoint of the beetle's two real eyes (PNG px). */
const BEE_MID = {x: (BEE.eyes[0].x + BEE.eyes[1].x) / 2, y: (BEE.eyes[0].y + BEE.eyes[1].y) / 2};

/** B00-SH01 [0, 22): the hook frame. Crying googly eyes already at 1.15 on frame 0, settling to 1.0 at l5; camera 1.00 → 1.03. */
export const B00_SH01: ShotDef = {id: 'B00-SH01', from: 0, frames: 22, Shot: () => {
  const l = useCurrentFrame();
  const k = 1 + 0.15 * (1 - EASE.easeOutCubic(Math.min(1, l / 5)));
  return <PhotoShot frames={22} camera={{about: [600, 900], scale: {from: 1, to: 1.03, f0: 0, f1: 22}}}>
    <Plate id="savanna-day" zoom={1.05} top={-60} blur={10}/>
    <WorldLayer>
      <PhotoAnimal id="ostrich" view="face" {...byAnchor(OST, 1.2, OST.eyes[0], 600, 900)} motions={['idle']} shadow={false}
        eyes={{mood: 'crying', scale: k, look: {x: -0.2, y: 0.1}}}/>
    </WorldLayer>
    <CaptionUnits units={units(0, [['สัตว์ 3 ตัว', 0, 22]])}/>
  </PhotoShot>;
}};

/**
 * B00-SH02 [22, 110): three bands (A ostrich y 0–760, B shark 760–1340, C beetle 1340–1920) with 6 px white gutters. Band A forms
 * from the SH01 face over l0–8; B pops at l10, C at l20; all look down at l38 and cry (with the punch +0.12 about (540, 960)) at l57.
 * Band A (sheet: s 0.6, eye (560, 715), googly k 1) is s 0.5, eye (560, 705), googly k 0.85: at the sheet's numbers the googly was cut by the band edge
 * and, after the punch, rose into the caption block; here it is whole and its top is at y 618 after the punch.
 * Beetle eyes sit at y 1520 (sheet 1560): after the punch their centres are at 1587, above 1620.
 */
export const B00_SH02: ShotDef = {id: 'B00-SH02', from: 22, frames: 88, Shot: () => {
  const l = useCurrentFrame();
  const u = sample({from: 0, to: 1, f0: 0, f1: 8, ease: 'easeInOutCubic'}, l);
  const lerp = (a: number, b: number) => a + (b - a) * u;
  const down = l >= 38, cry = l >= 57;
  const look = {x: 0, y: down ? 0.5 : -0.6};
  const moodOf = (t: number) => (t >= 57 ? 'crying' as const : 'normal' as const);
  const sA = lerp(1.2, 0.5);
  return <PhotoShot frames={88} camera={{punches: [{at: 57, p: 0.12, about: [540, 960]}]}}>
    <WorldLayer>
      <Bands bands={[
        {y0: 0, y1: lerp(1920, 760), children: <>
          <PlateImage id="savanna-day" zoom={lerp(1.05, 1)} top={lerp(-60, 0)} blur={lerp(10, 8)} drift={-20} bleed={60}/>
          <PhotoAnimal id="ostrich" view="face" {...byAnchor(OST, sA, OST.eyes[0], lerp(600, 560), lerp(900, 705))} motions={['idle']} shadow={false}
            eyes={{mood: l < 8 || cry ? 'crying' : 'normal', scale: lerp(1, 0.85), look: l < 8 ? {x: -0.2, y: 0.1} : look}}/></>},
        {y0: 760, y1: 1340, popAt: 10, children: <>
          <PlateImage id="arctic-deep-blue" zoom={1} top={-700} blur={4} drift={20} bleed={60}/>
          <PhotoAnimal id="shark-greenland" view="face" {...byAnchor(SHARK, 0.42, SHARK.eyes[0], 800, 1050)} motions={['idle']} shadow={false}
            eyes={{mood: moodOf(l), scale: googlyPop(l, 10, 3), look}}/></>},
        {y0: 1340, y1: 1920, popAt: 20, children: <>
          <PlateImage id="night-sky-sand" zoom={1} top={-480} drift={-20} bleed={60}/>
          <PhotoAnimal id="beetle-dung" view="face" {...byAnchor(BEE, 0.34, BEE_MID, 540, 1520)} motions={['idle']} shadow={false}
            eyes={{mood: moodOf(l), scale: googlyPop(l, 20, 2), look}}/></>},
      ]}/>
    </WorldLayer>
    <CaptionUnits units={units(22, [['ได้พลังเทพ…', 24, 60], ['แต่ใช้แบบ', 60, 79], ['เสียของ', 79, 110]])}/>
  </PhotoShot>;
}};
