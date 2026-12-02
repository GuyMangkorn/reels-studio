// EDU-EP56-LONG C02-S03-SH01 [4034, 4218), SET02-HL, Z2 -> Z3, hard, HERO (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C02-S03-SH01.md).
// Fix R2 (B2-05, VD56-18): "the light is above" on SET02-HL raised to pitch 40: Jo whole (about 400 px) on the floor disc, looking up, with a
// contact shadow; the surface patch sits top centre above his head and shrinks from about 900 px to a coin by f179 while the water darkens
// toward Z3, never behind his face. The lens sinks y -2.8 -> -3.1 with a small dolly back. L033.
import {washAt} from '../../kit/draw';
import {camPoint} from '../../kit/ycam';
import {bubbleOf, J_STAND, logDisc, paintBubbleBack, paintBubbleFront} from '../bubble';
import {circlePts, JO_TEE, lens56, paintHalo} from '../cast56';
import {paintParticles, paintShafts, paintWater, ZONES} from '../column';
import {standBelow56} from '../poses56';
import {easeIO, easeOut, mix, seg, type Pic56} from '../shots56';
import {zoneMix} from './C02-S01-SH03';

const N = 184;

export const shot = (local: number): Pic56 => {
  const t = local / 30, u = easeIO(local / (N - 1)), dim = seg(local, 0, 179, (x) => x);
  const c = {...lens56(0.4, mix(-2.8, -3.05, u), mix(3.4, 3.6, u), 0, 1300, 40)};
  const z = zoneMix(ZONES.Z2, ZONES.Z3, 0.15 + 0.55 * dim), look = bubbleOf('Z2', {glass: z.glass, glassOp: z.glassOp, rim: z.rim, brass: z.brass, sheenFrom: 290, sheenTo: 330, floorOp: 60});
  return {paper: z.top, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintWater(p, z);
    // the surface light: drawn above Jo's head (the picture x of the point over his mark), radius by picture; its foot stays above his hair
    const head = camPoint(c, [J_STAND[0], J_STAND[1] + 1.5, J_STAND[2]], 0.01)!;
    const r = mix(450, 30, seg(local, 0, 179, easeOut)), op = mix(130, 75, dim), patchAt: [number, number] = [head[0], mix(-60, 80, dim)];
    paintHalo(p, 58700, patchAt, r * 1.25, '#cfefff', op * 0.5, 5, 0.55);
    washAt(p, 58710, '#eaf8ff', op, circlePts(patchAt[0], patchAt[1], r, r * 0.45, 32), 0.1, 0.15);
    paintShafts(p, 0.35 * (1 - dim), t);
    paintParticles(p, c, z, {n: 160, t, rise: 0.25, box: [[-5, -8, -6], [5, 3, -1.3]]});
    logDisc(log, paintBubbleBack(p, c, look));
    standBelow56(p, c, {tee: JO_TEE.black, face: 'neutral', look: [0, -1], nod: -0.9, t, tint: {to: z.bottom, u: 0.15}}, 56040, log);
    paintBubbleFront(p, c, look);
    return {...L, patch: [Math.round(patchAt[0]), Math.round(patchAt[1]), Math.round(r)], camY: Math.round(c.y * 100) / 100};
  }};
};
