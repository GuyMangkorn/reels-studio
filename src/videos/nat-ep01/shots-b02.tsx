import {useCurrentFrame} from 'remotion';
import {byAnchor, sample} from '../../photo/kit/camera';
import {photoView} from '../../photo/kit/manifest';
import {PhotoAnimal} from '../../photo/kit/PhotoAnimal';
import {CaptionUnits, PhotoShot, Plate, WorldLayer} from '../../photo/kit/PhotoShot';
import {BBOX, CMP, EYEBALL_SPHERE, SPHERE_PX} from './measures';
import {units, type ShotDef} from './common';

const SIDE = photoView('ostrich', 'side-L'), FACE = photoView('ostrich', 'face');
const SPHERE_C = {x: EYEBALL_SPHERE.cx, y: EYEBALL_SPHERE.cy};
const EYE = photoView('ostrich-eyeball-model', '3q-L'), PONG = photoView('ping-pong-ball', 'front');

/** B02-SH01 [265, 314): proud profile against the sky, googly k 3 on from l0 (popped in B01-SH02), looking up. */
export const B02_SH01: ShotDef = {id: 'B02-SH01', from: 265, frames: 49, Shot: () => {
  return <PhotoShot frames={49} camera={{about: [430, 900], scale: {from: 1, to: 1.02, f0: 0, f1: 49}, panX: {from: 0, to: -25, f0: 0, f1: 49}}}>
    <Plate id="savanna-day" zoom={1} top={0} bleed={30}/>
    <WorldLayer>
      <PhotoAnimal id="ostrich" view="side-L" {...byAnchor(SIDE, 1.0, SIDE.eyes[0], 430, 820)} motions={['idle']} shadow={false}
        eyes={{mood: 'normal', scale: 3, look: {x: 0, y: -0.5}}}/>
    </WorldLayer>
    <CaptionUnits units={units(265, [['วิวัฒนาการ', 268, 295], ['ให้ตามัน', 295, 314]])}/>
  </PhotoShot>;
}};

/** B02-SH02 [314, 369): push 1.00 → 1.65 to the eye over [0, 34), punch +0.12 at l34 ("สัตว์บก"): real eye 235 → 434 px. */
export const B02_SH02: ShotDef = {id: 'B02-SH02', from: 314, frames: 55, Shot: () => {
  return <PhotoShot frames={55} camera={{about: [560, 980], scale: {from: 1, to: 1.65, f0: 0, f1: 34, ease: 'easeInOutCubic'}, punches: [{at: 34, p: 0.12, about: [560, 980]}]}}>
    <Plate id="savanna-day" zoom={1.05} top={-60} blur={10}/>
    <WorldLayer>
      <PhotoAnimal id="ostrich" view="face" {...byAnchor(FACE, 1.2, FACE.eyes[0], 560, 980)} motions={['idle']} shadow={false}
        eyes={{mood: 'normal', scale: 1, look: {x: -0.3, y: -0.2}}}/>
    </WorldLayer>
    <CaptionUnits units={units(314, [['ใหญ่ที่สุด', 316, 335], ['ในบรรดา', 335, 348], ['สัตว์บก', 348, 369]])}/>
  </PhotoShot>;
}};

/** The eyeball model by its sphere centre (not the alpha bbox, which includes the optic-nerve stub). */
export const eyeballAtCentre = (cx: number, cy: number) => byAnchor(EYE, CMP.eye, SPHERE_C, cx, cy);
/** Ping-pong ball sized to the eyeball's sphere diameter; placed by its bbox centre. */
export const PONG_S = SPHERE_PX / BBOX.pingpong.w;
export const pongAtCentre = (cx: number, cy: number) => byAnchor(PONG, PONG_S, {x: BBOX.pingpong.x + BBOX.pingpong.w / 2, y: BBOX.pingpong.y + BBOX.pingpong.h / 2}, cx, cy);

/** Ball centre y in B02-SH03: enters from −250 at l8, lands at l14 (1000), bounces 60 px (l14–20) and 18 px (l20–24), rests from l26. */
export const pongY = (l: number): number => {
  if (l < 8) return -250 - 400;
  if (l < 14) return sample({from: -250, to: 1000, f0: 8, f1: 14, ease: 'easeInQuad'}, l);
  const arc = (t: number, h: number) => 1000 - h * 4 * t * (1 - t);
  if (l < 20) return arc((l - 14) / 6, 60);
  if (l < 24) return arc((l - 20) / 4, 18);
  return 1000;
};

/** B02-SH03 [369, 416): the eyeball model floats (sway ±3° at 0.5 Hz); the ping-pong ball drops in and bounces to rest beside it. */
export const B02_SH03: ShotDef = {id: 'B02-SH03', from: 369, frames: 47, Shot: () => {
  const l = useCurrentFrame();
  return <PhotoShot frames={47} camera={{about: [540, 1000], scale: {from: 1, to: 1.03, f0: 0, f1: 47}}}>
    <Plate id="savanna-day" zoom={1.1} top={-200} blur={22} dim={0.08}/>
    <WorldLayer>
      <PhotoAnimal id="ostrich-eyeball-model" view="3q-L" {...eyeballAtCentre(330, 1000)} motions={[{type: 'sway', deg: 3, hz: 0.5}]} pivot={SPHERE_C} eyes={false} shadow={false}/>
      {l >= 8 ? <PhotoAnimal id="ping-pong-ball" view="front" {...pongAtCentre(760, pongY(l))} motions={[]} eyes={false} shadow={false}/> : null}
    </WorldLayer>
    <CaptionUnits units={units(369, [['กว้างเกือบ', 372, 383], ['4 เซนติเมตร', 383, 414]])}/>
  </PhotoShot>;
}};
