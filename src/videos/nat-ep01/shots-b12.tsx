import {useCurrentFrame} from 'remotion';
import {sample} from '../../photo/kit/camera';
import {PhotoAnimal} from '../../photo/kit/PhotoAnimal';
import {CaptionUnits, PhotoShot, Plate, WorldLayer} from '../../photo/kit/PhotoShot';
import {rollDeg} from '../../photo/kit/roll';
import {BALL_C, rollingGroup} from './rolling';
import {beetleByBox, BEE_BBOX} from './measures';
import {units, type ShotDef} from './common';

/**
 * B12-SH01 [1948, 2021): the hero group at 0.8 × B11-SH02 (ball 288, body 240) keeps rolling left (−2.5 px/f, then −5 px/f from l20);
 * a rival `beetle-dung` 3q-L (same body length, no mirror) peeks in from the right (bbox left edge 1180 → 960 over l15–23, easeOutBack);
 * the hero's googly goes scared at l17 looking at it; pan −40 from l20; punch +0.12 at l40.
 */
const G1 = rollingGroup({d: 288, body: 240, floor: 1480});
const ballX1 = (l: number) => (l < 20 ? 700 - 2.5 * l : 650 - 5 * (l - 20));
export const B12_SH01: ShotDef = {id: 'B12-SH01', from: 1948, frames: 73, Shot: () => {
  const l = useCurrentFrame();
  const bx = ballX1(l), b = G1.beetle(bx, l);
  const left = sample({from: 1180, to: 960, f0: 15, f1: 23, ease: 'easeOutBack'}, l);
  const rival = beetleByBox(240 / BEE_BBOX.w, left + 120, 1480);
  return <PhotoShot frames={73} camera={{panX: {from: 0, to: -40, f0: 20, f1: 73}, punches: [{at: 40, p: 0.12, about: [600, 1300]}]}}>
    <Plate id="night-sky-sand" zoom={1.1} top={-720} bleed={30}/>
    <WorldLayer>
      <PhotoAnimal id="dung-ball" view="front" {...G1.ball(bx)} motions={[]} eyes={false} pivot={BALL_C} rotate={rollDeg(bx, ballX1(0), G1.r)}/>
      <PhotoAnimal id="beetle-dung-roll" view="side-R" x={b.x} floorY={b.floorY} width={b.width} motions={['idle']}
        eyes={{mood: l >= 17 ? 'scared' : 'normal', scale: 2.5, look: {x: l >= 17 ? 1 : 0.5, y: l >= 17 ? 0 : 0.3}}}/>
      {l >= 15 ? <PhotoAnimal id="beetle-dung" view="3q-L" x={rival.x} floorY={rival.floorY} width={rival.width} motions={['idle']}
        eyes={{mood: 'normal', scale: 2.5, look: {x: -1, y: 0}}}/> : null}
    </WorldLayer>
    <CaptionUnits units={units(1948, [['หนีคู่แข่ง', 1951, 1977], ['ที่จะมาแย่งขี้', 1977, 2016]])}/>
  </PhotoShot>;
}};

/**
 * B12-SH02 [2021, 2155): pull-out 1.60 → 1.00 over l0–30 about (560, 1550), then 1.00 → 1.03 to the end (one `about`: the sheet's
 * second point (560, 1500) differs by under 1.5 px at scale 1.03). Group ≈ 150 px tall (ball 144, body 120) on floor 1600, rolling
 * left 0.5 px/f until the plop at l77; googly scared → normal at l30. No caption after l106.
 */
const G2 = rollingGroup({d: 144, body: 120, floor: 1600});
export const B12_SH02: ShotDef = {id: 'B12-SH02', from: 2021, frames: 134, Shot: () => {
  const l = useCurrentFrame();
  const bx = 600 - 0.5 * Math.min(l, 77), moving = l < 77;
  const b = G2.beetle(bx, l, moving);
  return <PhotoShot frames={134} camera={{about: [560, 1550], scale: [{from: 1.6, to: 1, f0: 0, f1: 30, ease: 'easeOutCubic'}, {from: 1, to: 1.03, f0: 30, f1: 134}]}}>
    <Plate id="night-sky-sand-arch" zoom={1} top={0}/>
    <WorldLayer>
      <PhotoAnimal id="dung-ball" view="front" {...G2.ball(bx)} motions={[]} eyes={false} pivot={BALL_C} rotate={rollDeg(bx, 600, G2.r)}/>
      <PhotoAnimal id="beetle-dung-roll" view="side-R" x={b.x} floorY={b.floorY} width={b.width} motions={['idle']}
        eyes={{mood: l >= 30 ? 'normal' : 'scared', scale: 3, look: {x: 0.5, y: 0.3}}}/>
    </WorldLayer>
    <CaptionUnits units={units(2021, [['ทางช้างเผือกทั้งสาย…', 2024, 2072], ['เพื่อขี้', 2072, 2098], ['ก้อนเดียว', 2098, 2127]])}/>
  </PhotoShot>;
}};
