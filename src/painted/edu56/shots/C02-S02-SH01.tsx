// EDU-EP56-LONG C02-S02-SH01 [2988, 3217), SET02-A, Z1 -> Z2, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C02-S02-SH01.md).
// Boss G04 (30 Nov 2026). L025, B56-03/B56-05: Jo P01 neutral at J-STAND in a red tee; a spotted reef fish (orange anthias with three red
// spots) idles 1.6 m from the lens on the right. At f168 the grade drains red over 30 frames: the water slides from Z1 toward Z2, the tee goes
// red -> maroon (`teeOf`), the fish's red spots go brown, and a cool full-frame wash takes the warm out of everything. Dolly z 3.40 -> 3.25.
import {hardFill} from '../../kit/draw';
import {mixColor} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint} from '../../kit/ycam';
import {bubbleOf, J_STAND, logDisc, paintBubbleBack, paintBubbleFront, paintCup, SET02} from '../bubble';
import {circlePts, figure56, jo, teeOf} from '../cast56';
import {gradeTo, paintParticles, paintShafts, paintWater, ZONES} from '../column';
import {paintFish, paintReefFish} from '../creatures-c0203';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {causticsAt, gradeWash, zoneMix} from './C02-S01-SH03';

const N = 229;

export const shot = (local: number): Pic56 => {
  const t = local / 30, drain = seg(local, 168, 198), z = zoneMix(ZONES.Z1, ZONES.Z2, 0.15 + 0.45 * drain);
  const c = {...SET02.A, z: mix(3.4, 3.25, easeIO(local / (N - 1)))};
  const look = bubbleOf('Z1', {glass: z.glass, glassOp: z.glassOp, brass: z.brass, rim: z.rim});
  return {paper: z.top, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintWater(p, z); paintShafts(p, mix(1, 0.6, drain), t);
    paintFish(p, c, [-3.2 + 0.05 * t, 0.9, -3.5], 0.2, gradeTo('#f2d33a', ZONES.Z2, 0.3 * drain), 1, 56760, undefined, t);
    paintParticles(p, c, z, {n: 140, t});
    logDisc(log, paintBubbleBack(p, c, look)); causticsAt(p, c, t, 56050, 1 - 0.5 * drain);
    figure56(p, c, {def: jo(teeOf('red', 'maroon', drain)), at: J_STAND, pose: 'P01', face: 'neutral', t, shadow: '#2f6f8a', tint: {to: '#7fd0dc', u: 0.08 + 0.1 * drain}}, 56040, log);
    paintBubbleFront(p, c, look); paintCup(p, c, [0, 0, 0], 1, 56300, 0, t);
    // the spotted fish near the lens, right of the bubble, above the caption band
    const at: V3 = [c.x + 0.62 + 0.03 * Math.sin(t * 0.8), 0.05 + 0.02 * Math.sin(t * 1.3), c.z - 1.6];
    const body = gradeTo('#f29a2e', ZONES.Z2, 0.35 * drain), f = paintReefFish(p, c, at, 0.2, {kind: 'anthias', col: body, dir: -1, t, S: 56800});
    if (f) {
      const spot = mixColor('#d8241e', '#5a3a28', drain), [nx, ny] = f.nose, q = camPoint(c, at, 0.3) ?? f.nose, ax = q[0] - nx, ay = q[1] - ny;
      ([[0.75, -0.04], [1.05, 0.05], [1.35, -0.02]] as const).forEach(([k, dy], i) => hardFill(p, 56850 + i, spot, circlePts(nx + ax * k, ny + ay * k + f.px * dy, f.px * 0.04, f.px * 0.034, 10)));
      log({fish: [Math.round(nx), Math.round(ny), f.px]});
    }
    gradeWash(p, '#2f6f9a', 34 * drain, 56990);
    return {...L, drain: Math.round(drain * 100) / 100, tee: teeOf('red', 'maroon', drain), camZ: Math.round(c.z * 100) / 100};
  }};
};
