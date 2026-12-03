import {useCurrentFrame} from 'remotion';
import {byAnchor, EASE, sample} from '../../photo/kit/camera';
import {photoView} from '../../photo/kit/manifest';
import {PhotoAnimal} from '../../photo/kit/PhotoAnimal';
import {CaptionUnits, PhotoShot, Plate, WorldLayer} from '../../photo/kit/PhotoShot';
import {PropOnAnchor} from '../../photo/kit/PropOnAnchor';
import {BBOX} from './measures';
import {units, type ShotDef} from './common';

const SHARK = photoView('shark-greenland', 'face'), COPE = photoView('copepod-ommatokoita', 'front');
const EYE0 = SHARK.eyes[0];
const shark = (s: number, ex: number, ey: number) => byAnchor(SHARK, s, EYE0, ex, ey);

/**
 * The copepod hangs from the googly eye's lower rim (not the real eye's, as the sheet writes it): eyes[0] + (0, R) with R = 1.2 x real
 * radius x the googly scale `k`, so it stays clear of the pupil. Length 1.2 x the real eye diameter, in shark-PNG px.
 */
const Copepod = ({popAt, k}: {popAt: number; k: number}) => <PropOnAnchor file={COPE.file} png={{w: COPE.w, h: COPE.h, top: BBOX.copepod.top}} bottom={BBOX.copepod.bottom}
  length={1.2 * 2 * EYE0.r} attach={{x: EYE0.x, y: EYE0.y + 1.2 * EYE0.r * k}} popAt={popAt}/>;

/** Pupil look of B08-SH01: (0.1, 0), toward the copepod (0, 0.6) from l45 for 20 frames, then relaxed (0.1, 0.1). */
const look1 = (f: number) => {
  const to = EASE.easeOutCubic(Math.min(1, Math.max(0, (f - 45) / 4))), back = EASE.easeInOutQuad(Math.min(1, Math.max(0, (f - 65) / 5)));
  const u = to * (1 - back);
  return {x: 0.1 * (1 - u), y: 0.6 * u + 0.1 * back};
};

/** B08-SH01 [1224, 1327): the copepod pops on at l41 and sways; googly looks at it from l45; `sad` from l66. Shark face s 1.6. */
export const B08_SH01: ShotDef = {id: 'B08-SH01', from: 1224, frames: 103, Shot: () => {
  const l = useCurrentFrame();
  return <PhotoShot frames={103} camera={{about: [560, 1020], scale: {from: 1, to: 1.04, f0: 0, f1: 103}}}>
    <Plate id="arctic-deep-blue" zoom={1.15} top={-100} blur={6} dim={0.05}/>
    <WorldLayer>
      <PhotoAnimal id="shark-greenland" view="face" {...shark(1.6, 560, 1020)} motions={['idle']} shadow={false}
        eyes={{mood: l >= 66 ? 'sad' : 'normal', scale: 2, look: look1}} front={<Copepod popAt={41} k={2}/>}/>
    </WorldLayer>
    <CaptionUnits units={units(1224, [['แถมที่ตา', 1227, 1246], ['มักมีปรสิต', 1246, 1280], ['ตัวเล็กๆ', 1280, 1296], ['เกาะห้อยอยู่', 1296, 1327]])}/>
  </PhotoShot>;
}};

/** B08-SH02 [1327, 1381): plate blur 4 → 10 over [23, 35); pupils wander; `sad`; whip out [50, 54). Shark face s 0.6. */
export const B08_SH02: ShotDef = {id: 'B08-SH02', from: 1327, frames: 54, Shot: () => {
  return <PhotoShot frames={54} whip={{out: true}} camera={{about: [758, 1050], scale: {from: 1, to: 1.03, f0: 0, f1: 54}}}>
    <Plate id="arctic-deep-blue" zoom={1.05} top={-40} blur={f => sample({from: 4, to: 10, f0: 23, f1: 35, ease: 'easeInOutQuad'}, f)} dim={0.05}/>
    <WorldLayer>
      <PhotoAnimal id="shark-greenland" view="face" {...shark(0.6, 758, 1050)} motions={['idle']} shadow={false}
        eyes={{mood: 'sad', scale: 3, look: f => ({x: 0.5 * Math.sin((2 * Math.PI * f) / 40), y: 0.1})}} front={<Copepod popAt={-10} k={3}/>}/>
    </WorldLayer>
    <CaptionUnits units={units(1327, [['อาจทำให้', 1330, 1345], ['มองไม่ค่อยชัด', 1345, 1381]])}/>
  </PhotoShot>;
}};
