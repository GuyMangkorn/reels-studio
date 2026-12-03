import {useCurrentFrame} from 'remotion';
import {PhotoAnimal} from '../../photo/kit/PhotoAnimal';
import {CaptionUnits, PhotoShot, Plate, WorldLayer} from '../../photo/kit/PhotoShot';
import {ballState, pathHead} from '../../photo/kit/roll';
import {DottedPath} from '../../photo/kit/Stickers';
import {BALL_C, rollingGroup} from './rolling';
import {units, type ShotDef} from './common';
import {beetleByBox} from './measures';

const G = rollingGroup({d: 360, body: 300, floor: 1500});
const BALL_X = {from: 520, to: 300, f0: 0, f1: 76} as const;

/**
 * B11-SH02 [1872, 1948): ground-level side view, the beetle pushes the ball backward (right to left); punch on "ก้อนขี้" at
 * l18; the dotted path draws [44, 56) along y 1506 then follows the ball.
 */
export const B11_SH02: ShotDef = {id: 'B11-SH02', from: 1872, frames: 76, Shot: () => {
  const l = useCurrentFrame();
  const ball = ballState({x: BALL_X, y: G.cy, r: G.r}, l);
  const b = G.beetle(ball.x, l);
  return <PhotoShot frames={76} camera={{punches: [{at: 18, p: 0.15, about: [ballState({x: BALL_X, y: G.cy, r: G.r}, 18).x, G.cy]}]}}>
    <Plate id="night-sky-sand" zoom={1.2} top={-960}/>
    <DottedPath y={1506} x0={1080} head={pathHead(l, 44, 56, 1080, ball.x)}/>
    <WorldLayer>
      <PhotoAnimal id="dung-ball" view="front" {...G.ball(ball.x)} motions={[]} eyes={false} pivot={BALL_C} rotate={ball.rotDeg}/>
      <PhotoAnimal id="beetle-dung-roll" view="side-R" x={b.x} floorY={b.floorY} width={b.width} motions={['idle']} eyes={{mood: 'normal', scale: 2, look: {x: 0.5, y: 0.3}}}/>
    </WorldLayer>
    <CaptionUnits units={units(1872, [['เพื่อเข็นก้อนขี้', 1875, 1902], ['ให้เป็นเส้นตรง', 1902, 1948]])}/>
  </PhotoShot>;
}};

/** B11-SH01 [1824, 1872): proud under the whole galaxy, head up, no ball. s 0.9, bbox centre x 900 (sheet 520: the head tip would sit 336 px off the left edge), floor 1800. */
export const B11_SH01: ShotDef = {id: 'B11-SH01', from: 1824, frames: 48, Shot: () => {
  return <PhotoShot frames={48} camera={{about: [520, 1300], scale: {from: 1, to: 1.03, f0: 0, f1: 48}}}>
    <Plate id="night-sky-sand" zoom={1.1} top={-100}/>
    <WorldLayer>
      <PhotoAnimal id="beetle-dung" view="3q-L" {...beetleByBox(0.9, 900, 1800)} motions={['idle']} eyes={{mood: 'normal', scale: 2.5, look: {x: 0.2, y: -1}}}/>
    </WorldLayer>
    <CaptionUnits units={units(1824, [['แต่มันใช้', 1827, 1840], ['ทั้งกาแล็กซี…', 1840, 1872]])}/>
  </PhotoShot>;
}};
