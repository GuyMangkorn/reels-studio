// EDU-EP56-LONG C06-S01-SH07 [14754, 14854), SET02-A, Z6 lamp, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S01-SH07.md).
// Boss G12 (30 Nov 2026). L106: Jo at J-STAND waves goodbye (kit P07 front arm; fix R1 F06: the hand is `paintOpenHand56`, palm and thumb edge to the lens beside the head,
// the wrist swings 4 cm either side, the upper arm stays, as G07 C04-S02-SH03), crying (kit tears), talking f4-91. The snailfish (A6) swims away
// outside the glass on the right, between the glass and the lens (z 0.9, painted after the glass front), and leaves frame right by f85 (cue -a at f80), at y about 470, below the gauge box. Truck x 0.30 -> 0.45.
import {armBones, shoulderPoint} from '../../kit/cast';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {poseFor} from '../../kit/poses';
import type {V3} from '../../kit/space';
import {camPoint, camUnit} from '../../kit/ycam';
import {J_STAND, logDisc, SET02} from '../bubble';
import {paintSnailfish} from '../creatures-c0506';
import {paintOpenHand56, paintPosed56} from '../poses56';
import {easeIn, easeIO, mix, seg, type Pic56} from '../shots56';
import {JO6, JO_LAMP6, kit6, talk6, z6Back, z6Front, Z6} from './C06-S01-SH03';

const N = 100, GONE = 89;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.A, x: mix(0.3, 0.45, easeIO(local / (N - 1)))};
  const fishAt: V3 = [mix(1.35, 2.75, seg(local, 0, GONE, easeIn)), 0.05 + 0.03 * Math.sin(t * 2), 0.9];
  const wave = Math.sin((local / 15) * 2 * Math.PI);
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    logDisc(log, z6Back(p, c, t));
    const g = camPoint(c, J_STAND)!, u = camUnit(c, J_STAND), body = poseFor('P07', JO6, g, u, 'front');
    // the forearm swings about the elbow on its own bone length (AN04), about 4 cm each way at the wrist
    const [b1, b2] = armBones(JO6), sh = shoulderPoint(JO6, g, u, {view: 'front'}, 'r'), via = body.rArm!.via!, to0 = body.rArm!.to;
    const swing = Math.atan2(to0[1] - via[1], to0[0] - via[0]) - 0.1 + 0.16 * wave;
    const w: [number, number] = [via[0] + b2 * u * 0.99 * Math.cos(swing), via[1] + b2 * u * 0.99 * Math.sin(swing)];
    log({armR: {upper1000: Math.round((1000 * Math.hypot(via[0] - sh[0], via[1] - sh[1])) / (b1 * u)), sh: sh.map(Math.round), via: via.map(Math.round), to: w.map(Math.round)}});
    const rArm = {...body.rArm!, to: w, noHand: true, open: undefined, fist: undefined, exact: true};
    const posed = kit6('P07', {...body, rArm}, {mouth: 'shout', open: 0.25 + talk6(local, 4, 91, 0.45), tears: 1});
    paintPosed56(p, {c, def: JO6, at: J_STAND}, {...posed, held: (q) => {
      paintOpenHand56(q, 57800, w, swing - 0.05, 1.55 * u, mittenThumbSide('right', 'palm'), JO6.head.skin);
    }}, {face: 'crying', S: 57100, t, ...JO_LAMP6}, log);
    log({cup: z6Front(p, c)});
    const f = paintSnailfish(p, c, fishAt, 0.28, {t, lit: 0.7});
    return {...L, fish: f ? {snout: f.snout.map(Math.round), tail: f.tail.map(Math.round)} : 'off', camX: Math.round(c.x * 100) / 100};
  }};
};
