// EDU-EP56-LONG C03-S01-SH06 [5221, 5304), SET02-A, Z3, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C03-S01-SH06.md).
// Boss G05 (30 Nov 2026). f0-5 Jo still pressed to the bubble's right wall (A1 `faceSquash56` seen from the front setup, the contact line
// computed on the real glass at his depth), f6 he peels off on the suction pop (cue -a): front, P04 hand on the crown, worried, and takes
// one step back from the wall (half a kit walk cycle, f6-20) toward the bubble's middle; mouth moves with L041 f4-74. Dolly z 3.40 -> 3.55.
// The sheet's order (f4 hand on crown, f6 peels off) is kept as one beat at f6: the hand cannot reach the crown while both palms are on
// the glass.
import type {V3} from '../../kit/space';
import {bubbleOf, BUBBLE_R, GLASS_X, logDisc, paintBubbleBack, paintBubbleFront, paintCup, SET02} from '../bubble';
import {jo, JO_TEE} from '../cast56';
import {paintParticles, paintWater, ZONES} from '../column';
import {faceSquash56, paintPosed56} from '../poses56';
import {easeIO, mix, seg, type Pic56} from '../shots56';

const N = 83, LOOK = bubbleOf('Z3');
const PEEL = 6;

export const shot = (local: number): Pic56 => {
  const t = local / 30, z = ZONES.Z3, c = {...SET02.A, z: mix(3.4, 3.55, easeIO(local / (N - 1)))};
  const step = seg(local, PEEL, PEEL + 14, easeIO), x = mix(GLASS_X - 0.1, 0.45, step);
  const talk = local >= 4 && local <= 74 ? 0.25 + 0.35 * Math.abs(Math.sin(t * 9)) : 0;
  return {paper: z.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintWater(p, z);
    paintParticles(p, c, z, {n: 120, t, box: [[-8, -5, -14], [10, 5, 3.2]]});
    logDisc(log, paintBubbleBack(p, c, LOOK));
    const def = jo(JO_TEE.black), tint = {to: '#0b1024', u: 0.2};
    if (local < PEEL) {
      // the glass at his depth (z 0): picture x of the sphere surface at picture row y
      const dz = c.z, wall = (y: number) => { const yw = c.y + ((c.hy - y) * dz) / c.f; return 960 + ((Math.sqrt(Math.max(0, BUBBLE_R ** 2 - yw ** 2)) - c.x) * c.f) / dz; };
      const pl = {c, def, at: [GLASS_X, -0.85, 0] as V3}, posed = faceSquash56(pl, {wall, k: 1});
      paintPosed56(p, pl, posed, {face: 'happy', S: 56040, t, tint}, log);
      paintBubbleFront(p, c, LOOK); paintCup(p, c, [0, 0, 0], 1, 56300, 0.6, t);
      posed.over?.(p);
    } else {
      const pl = {c, def, at: [x, -0.85, 0] as V3};
      paintPosed56(p, pl, {pose: 'P04', view: 'front', fig: step < 1 ? {walk: 0.5 * step, stride: Math.sin(Math.PI * step)} : {}, faceState: {mouth: 'talk', open: talk, look: [-0.2, 0]}, arms: {}, marks: {}},
        {face: 'worried', S: 56040, t, tint, shadow: '#05070c'}, log);
      paintBubbleFront(p, c, LOOK); paintCup(p, c, [0, 0, 0], 1, 56300, 0.6, t);
    }
    return {...L, x: Math.round(x * 100) / 100, step: Math.round(step * 100) / 100, camZ: Math.round(c.z * 100) / 100};
  }};
};
