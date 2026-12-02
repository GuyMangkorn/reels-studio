// EDU-EP56-LONG C02-S02-SH02 [3217, 3265), SET02-C, Z2, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C02-S02-SH02.md).
// Boss G04 (30 Nov 2026). Close at the glass: Jo at J-GLASS looking down at his maroon tee, then both hands yank the hem 0.15 m forward
// (A1 `holdHem56`, `lift: 0.25` for SET02-C, A1 change request 1) by f4, shocked. Hands: mittens (A1: the hands are 1.7-1.85 m from this
// lens, figure scale per hand-drawing s.4; the sheet's `Hands3D` call is A1 change request 2, open with Film). Push z 2.55 -> 2.45. L026.
import {bubbleOf, J_GLASS, logDisc, paintBubbleBack, paintBubbleFront, SET02} from '../bubble';
import {jo, JO_TEE} from '../cast56';
import {paintParticles, paintShafts, paintWater, ZONES} from '../column';
import {holdHem56, paintPosed56} from '../poses56';
import {easeIO, easeOut, mix, seg, type Pic56} from '../shots56';
import {gradeWash} from './C02-S01-SH03';

const N = 48, LOOK = bubbleOf('Z2', {sheenFrom: 300, sheenTo: 335});

export const shot = (local: number): Pic56 => {
  const t = local / 30, z = ZONES.Z2, c = {...SET02.C, z: mix(2.55, 2.45, easeIO(local / (N - 1))), pitch: (-8 * Math.PI) / 180};
  const k = seg(local, 0, 5, easeOut);
  return {paper: z.top, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintWater(p, z); paintShafts(p, 0.5, t);
    paintParticles(p, c, z, {n: 110, t, box: [[-4, -3, -6], [4, 3, 2.3]]});
    logDisc(log, paintBubbleBack(p, c, LOOK));
    const pl = {c, def: jo(JO_TEE.maroon), at: J_GLASS}, hem = holdHem56(pl, {k, lift: 0.25, tee: JO_TEE.maroon});
    paintPosed56(p, pl, hem, {face: k > 0.3 ? 'surprised' : 'neutral', S: 57060, t, tint: {to: '#3f8fbf', u: 0.12}}, log);
    paintBubbleFront(p, c, LOOK);
    gradeWash(p, '#2f6f9a', 14, 56990);
    return {...L, k: Math.round(k * 100) / 100, camZ: Math.round(c.z * 100) / 100};
  }};
};
