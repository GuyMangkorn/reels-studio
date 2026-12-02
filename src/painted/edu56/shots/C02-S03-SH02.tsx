// EDU-EP56-LONG C02-S03-SH02 [4218, 4318), SET02-C, Z2, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C02-S03-SH02.md).
// Boss G04 (30 Nov 2026). Close at the glass: Jo at J-GLASS, face turned up toward the fading light (head up: kit `headPitch` -0.3 rad, the features shift up the head sphere; eyes up), sad, nostalgic; a
// slow blink f4-16. The water dimmer than C02-S02 (late Z2, shafts nearly gone). Push z 2.55 -> 2.45. L034.
import {bubbleOf, J_GLASS, logDisc, paintBubbleBack, paintBubbleFront, SET02} from '../bubble';
import {jo, JO_TEE} from '../cast56';
import {paintParticles, paintShafts, paintWater, ZONES} from '../column';
import {paintPosed56} from '../poses56';
import {bump, easeIO, mix, type Pic56} from '../shots56';
import {gradeWash, zoneMix} from './C02-S01-SH03';

const N = 100;

export const shot = (local: number): Pic56 => {
  const t = local / 30, z = zoneMix(ZONES.Z2, ZONES.Z3, 0.45), c = {...SET02.C, z: mix(2.55, 2.45, easeIO(local / (N - 1)))};
  const look = bubbleOf('Z2', {glass: z.glass, glassOp: z.glassOp, rim: z.rim, brass: z.brass, sheenFrom: 300, sheenTo: 335});
  const blink = bump(local, 10, 6) > 0.35;
  return {paper: z.top, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintWater(p, z); paintShafts(p, 0.12, t);
    paintParticles(p, c, z, {n: 110, t, box: [[-4, -3, -6], [4, 3, 2.3]]});
    logDisc(log, paintBubbleBack(p, c, look));
    const pl = {c, def: jo(JO_TEE.black), at: J_GLASS};
    paintPosed56(p, pl, {pose: 'P01', view: 'front', fig: {nod: [0, 0.05], headPitch: -0.3}, faceState: {look: [0.1, -1], ...(blink ? {eyes: 'shut' as const} : {})}, arms: {}, marks: {}},
      {face: 'sad', S: 57060, t, tint: {to: z.top, u: 0.18}}, log);
    paintBubbleFront(p, c, look);
    gradeWash(p, '#2a5f8f', 30, 56990);
    return {...L, blink, camZ: Math.round(c.z * 100) / 100};
  }};
};
