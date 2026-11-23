import {STILL_CAMERA} from '../kit/camera';
import {hardFill} from '../kit/draw';
import {mixColor} from '../kit/painter';
import {Grade, Grain} from '../kit/screen';
import type {V3} from '../kit/space';
import {camDepth, camUnit} from '../kit/ycam';
import type {PaintedShot} from '../shot';
import {INSPECTOR, castAt} from './cast';
import {holdUpPinch} from './inspector';
import {unproject, ycam} from './looks';
import {paintBundle} from './props';
import {paintRat} from './rat';
import {paintStage, paintStageAir, STAGE} from './stage';

// EDU38-CV1, cover-only plate for EDU-EP38-SHORT-PIC-COVERS (Boss, 2026-11-23; sheet scripts/edu-series/ep38/cover/CV1-one-shot.md).
// Not imported by the episode inventory (src/painted/shots/edu38.tsx). Scale shock plus the odd thing: on the B01 stage (SET-STAGE, chosen
// over the B04 path for the black surround and the warm pool), a low lens at rat height; the tailless rat (B04-SH01 `stand-look`, rump in
// profile with the kit's rounded tuft, head turned to the lens) fills about 55% of the frame width in front; the inspector (B01-SH03/SH04
// look: white suit, pith helmet, mustache, smug) small behind it, the tail bundle pinched high above his helmet in his raised right hand.
// The rat's rump faces the inspector, so the missing tail rhymes with the tails in his hand. Calm band: the dark near floor, y 1150-1500.
// Wide lens (f 700) so the 1.8 m inspector 3.5 m back reads smaller than the rat 0.42 m from the lens; camera 4 cm off the floor.
const CAM = ycam(-1.0, 0.039, 1.2, 0, 700, 995);
const RAT_AT: V3 = [-1.07, 0, 0.78];
const MAN_AT: V3 = [0.62, 0, -2.3];
const KNOT: V3 = [MAN_AT[0] - 0.56, 1.8, MAN_AT[2] + 0.1];

export const paintCv1 = (p: Parameters<PaintedShot['paint']>[0]) => {
  const c = CAM;
  paintStage(p, c);
  // the near floor under the lens (the stage disc clips there): the dark front edge fading to black, the headline's calm band
  for (let k = 0; k < 29; k++) {
    const y0 = 1062 + k * 30;
    hardFill(p, 39200 + k, mixColor(STAGE.edge, STAGE.black, Math.min(1, k / 22)), [[0, y0], [1080, y0], [1080, y0 + 32], [0, y0 + 32]]);
  }
  castAt(p, c, INSPECTOR, {at: MAN_AT, view: 'front', pose: 'P09', face: 'smug', t: 0.5, hat: 'pith', seed: 3801,
    fig: {rArm: holdUpPinch(c, KNOT, [-1, -0.5, -0.2])},
    extraHeld: (q, a) => {
      const knot = unproject(c, [a.rHand[0], a.rHand[1] + 0.02 * camUnit(c, KNOT)], camDepth(c, KNOT));
      paintBundle(q, c, {knot, along: [-0.15, -1, 0], across: [1, 0, 0], seed: 53180, len: 0.4, n: 13, light: 'sun', ink: 2});
    }});
  paintRat(p, c, {at: RAT_AT, dir: -1, state: 'stand-look', tail: false, seed: 42100, shadow: 70});
  paintStageAir(p, c);
};

export const edu38CoverShots: PaintedShot[] = [{id: 'EDU38-CV1', serves: ['B01-SH03', 'B04-SH01'], paper: STAGE.black, camera: () => STILL_CAMERA,
  paint: (p) => paintCv1(p),
  Overlay: ({opacity}) => <div style={{position: 'absolute', inset: 0, opacity}}><Grade /><Grain opacity={0.08} /></div>}];
