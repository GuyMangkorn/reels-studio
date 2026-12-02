// EDU-EP56-LONG C04-S02-SH03 [8068, 8153), SET02-A, Z4 lamp, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C04-S02-SH03.md).
// Boss G07 (30 Nov 2026). Jo cowers (kit P40 front: crouched, forearms over the head, terrified, a fast tremor of the card) at J-STAND,
// then on "เอ้ย" pops up and waves politely (kit `poseMix` P40 -> P07 over f62-70, face happy from f65); the RIGHT open hand waves
// beside his head f70-84 (two small swings from the wrist, the elbow stays). Push z 3.40 -> 3.30. L061.
import {poseMix} from '../../kit/poses';
import type {V3} from '../../kit/space';
import {camPoint, camUnit} from '../../kit/ycam';
import {J_STAND, logDisc, paintBubbleBack, paintBubbleFront, paintCup, SET02} from '../bubble';
import {jo, JO_TEE} from '../cast56';
import {ZONES} from '../column';
import {paintPosed56, type Posed56} from '../poses56';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {LIT, litPlate} from './C04-S02-SH01';

const N = 85;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.A, z: mix(3.4, 3.3, easeIO(local / (N - 1)))};
  const up = seg(local, 62, 70), wave = seg(local, 70, 74) * Math.sin(((local - 70) / 14) * 2 * Math.PI * 2);
  const at: V3 = [J_STAND[0] + (1 - up) * 0.004 * Math.sin(2 * Math.PI * 6.25 * t), J_STAND[1], J_STAND[2]];
  return {paper: ZONES.Z4.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    litPlate(p, c, t);
    logDisc(log, paintBubbleBack(p, c, LIT));
    const def = jo(JO_TEE.lamp), g = camPoint(c, at)!, u = camUnit(c, at);
    const body = poseMix('P40', 'P07', up, def, g, u, 'front');
    // the wave: the hand swings 4 cm either side about the wrist position (forearm pivots on the elbow; the upper arm stays)
    const rArm = body.rArm && local >= 70 ? {...body.rArm, to: [body.rArm.to[0] + 0.04 * u * wave, body.rArm.to[1] + 0.008 * u * Math.abs(wave)] as [number, number]} : body.rArm;
    const posed: Posed56 = {pose: 'P01', view: 'front', fig: {...body, rArm}, arms: {}, marks: {}};
    paintPosed56(p, {c, def, at}, posed, {face: local < 65 ? 'terrified' : 'happy', S: 57400, t, tint: {to: '#3a2414', u: 0.08}, shadow: '#3a2a1c'}, log);
    paintBubbleFront(p, c, LIT); paintCup(p, c, [0, 0, 0], 1, 56300, 0, t);
    L.up100 = Math.round(up * 100);
    return L;
  }};
};
