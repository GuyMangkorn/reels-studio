// EDU-EP56-LONG C02-S03-SH03 [4318, 4440), SET02-B, Z2 -> Z3, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C02-S03-SH03.md).
// Boss G04 (30 Nov 2026). Darkness below the bubble (the water ramp falls to Z3 in the lower half), Jo P01 neutral inside, near-black tee.
// Tiny living lights blink on in the bottom third: the first cyan point at f25 (right of the bubble), four more cyan by f100, and green
// points join from f112 to the cut at f118 (column.ts `paintGlow`, 3-6 px cores). They sit above the caption band or outside its x range.
// Dolly z 9.0 -> 8.6. L035.
import {washAt} from '../../kit/draw';
import {bubbleOf, J_STAND, logDisc, paintBubbleBack, paintBubbleFront, paintCup, SET02} from '../bubble';
import {figure56, H56, jo, JO_TEE, W56} from '../cast56';
import {paintGlow, paintParticles, paintWater, ZONES} from '../column';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {gradeWash, zoneMix} from './C02-S01-SH03';

const N = 122;
/** [x, y, on frame, radius, green] in picture px (the bottom third, clear of the caption band x 240-1680 / y 860-1010) */
const LIGHTS: [number, number, number, number, boolean][] = [
  [1180, 790, 25, 5, false], [1430, 760, 48, 4, false], [930, 820, 66, 3.5, false], [1560, 835, 84, 4.5, false], [1760, 905, 98, 4, false],
  [1310, 840, 112, 4, true], [1050, 770, 115, 3.5, true], [1720, 790, 117, 5, true], [160, 930, 116, 4, true],
];

export const shot = (local: number): Pic56 => {
  const t = local / 30, z = zoneMix(ZONES.Z2, ZONES.Z3, 0.55), c = {...SET02.B, z: mix(9.0, 8.6, easeIO(local / (N - 1)))};
  const look = bubbleOf('Z2', {glass: z.glass, glassOp: z.glassOp, rim: z.rim, brass: z.brass});
  return {paper: z.top, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintWater(p, z);
    // the dark below: Z3 rising into the lower half
    for (let i = 0; i < 14; i++) { const y0 = H56 * (0.40 + i * 0.04); washAt(p, 58800 + i, ZONES.Z3.bottom, 22 + i * 7, [[-20, y0], [W56 + 20, y0], [W56 + 20, H56 + 20], [-20, H56 + 20]], 0.05, 0.1); }
    paintParticles(p, c, z, {n: 120, t, box: [[-6, -4, -10], [8, 4, 8]]});
    logDisc(log, paintBubbleBack(p, c, look));
    figure56(p, c, {def: jo(JO_TEE.black), at: J_STAND, pose: 'P01', face: 'neutral', t, tint: {to: z.bottom, u: 0.3}}, 56040, log);
    paintBubbleFront(p, c, look); paintCup(p, c, [0, 0, 0], 1, 56300, 0.4, t);
    gradeWash(p, '#1d3f66', 24, 56990);
    let on = 0;
    LIGHTS.forEach(([x, y, f, r, g], i) => {
      if (local < f) return;
      const k = 1.6 * seg(local, f - 2, f + 1) * (0.75 + 0.25 * Math.sin(t * (2 + i * 0.37) + i));
      paintGlow(p, [x, y + Math.sin(t * 0.8 + i) * 3], r * k, g ? '#8dff9a' : '#6ff3ff', 58900 + i * 12);
      on++;
    });
    return {...L, lights: on, camZ: Math.round(c.z * 100) / 100};
  }};
};
