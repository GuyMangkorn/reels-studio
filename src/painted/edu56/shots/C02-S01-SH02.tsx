// EDU-EP56-LONG C02-S01-SH02 [2390, 2549), SET02-B, Z1, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C02-S01-SH02.md).
// Boss G04 (30 Nov 2026). The "mineral-water advert": the bubble on the left third in sun shafts, caustics on its floor, Jo P01 happy inside;
// a school of five bright reef fish swims screen left close to the lens (1.2-1.6 m, `REEF_TRIO_B` distances, A4 note) and turns together at
// f65 (the turn reads as each fish narrowing through edge-on over 8 frames), then swims back right. Camera trucks x 2.20 -> 1.80. L020.
import {bubbleOf, J_STAND, logDisc, paintBubbleBack, paintBubbleFront, paintCup, SET02} from '../bubble';
import {figure56, jo} from '../cast56';
import {paintParticles, paintShafts, paintWater, ZONES} from '../column';
import {paintFish, paintReefFish, type ReefKind} from '../creatures-c0203';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {causticsAt} from './C02-S01-SH03';

const N = 159, TURN = 65;
/** school members: offset from the camera's x (m), height, depth z, kind, length, phase */
const SCHOOL: [number, number, number, ReefKind, number, number][] = [
  [0.30, 0.12, 7.55, 'anthias', 0.2, 0], [0.48, 0.0, 7.65, 'tang', 0.2, 0.3], [0.22, -0.13, 7.8, 'chromis', 0.18, 0.55],
  [0.12, 0.24, 7.75, 'anthias', 0.19, 0.8], [0.40, -0.24, 7.6, 'chromis', 0.17, 0.15],
];

export const shot = (local: number): Pic56 => {
  const t = local / 30, z = ZONES.Z1, c = {...SET02.B, x: mix(2.2, 1.8, easeIO(local / (N - 1)))};
  // swim left (with the truck, a little faster) until the turn, then back right
  const turn = seg(local, TURN, TURN + 8), dir = mix(-1, 1, turn), tt = TURN / 30;
  const dx = t < tt ? -0.05 * t : -0.05 * tt + 0.05 * (t - tt) * seg(local, TURN + 4, TURN + 14);
  return {paper: z.top, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintWater(p, z); paintShafts(p, 1, t);
    // far fish (background, as LF56-02)
    paintFish(p, c, [-2.2 + 0.05 * t, 1.2, -3], 0.2, '#f2d33a', 1, 56760, undefined, t);
    paintFish(p, c, [-3.4 - 0.04 * t, -1.6, -1], 0.2, '#f29a2e', -1, 56770, undefined, t);
    paintParticles(p, c, z, {n: 160, t, box: [[-6, -4, -10], [8, 4, 8.6]]});
    logDisc(log, paintBubbleBack(p, c, bubbleOf('Z1'))); causticsAt(p, c, t, 56050);
    figure56(p, c, {def: jo(), at: J_STAND, pose: 'P01', face: 'happy', t, shadow: '#2f6f8a', tint: {to: '#7fd0dc', u: 0.1}}, 56040, log);
    paintBubbleFront(p, c, bubbleOf('Z1')); paintCup(p, c, [0, 0, 0], 1, 56300, 0, t);
    const fish = SCHOOL.map(([ox, y, zz, kind, len, ph], i) => {
      const at: [number, number, number] = [c.x + ox + dx + 0.03 * Math.sin(t * 1.2 + i), y + 0.02 * Math.sin(t * 1.5 + i * 2), zz];
      const r = paintReefFish(p, c, at, len, {kind, dir: Math.abs(dir) < 0.08 ? Math.sign(dir || 1) * 0.08 : dir, t, phase: ph, S: 56800 + i * 30});
      return r ? [Math.round(r.nose[0]), Math.round(r.nose[1]), r.px] : null;
    });
    return {...L, fish, camX: Math.round(c.x * 100) / 100, dir: Math.round(dir * 100) / 100};
  }};
};
