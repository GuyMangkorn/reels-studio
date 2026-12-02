// EDU-EP56-LONG C03-S03-SH04 [6759, 6922), SET02-B, Z3, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C03-S03-SH04.md).
// Boss G05 (30 Nov 2026). The bubble small on the left, the only thing going down in a river of glows going up (A4 `paintSwarm` at 1.2 m/s
// against the particles' 0.25 m/s descent drift). Jo stands inside (P01 neutral, small at 9 m: the sheet's "no character" read as no
// acting figure; the bubble is never shown empty). Fields leave out the sphere's depth slab (near 1-7.6 m, far 10.4-20 m from the lens).
// Dolly z 9.0 -> 9.6. L053.
import {bubbleOf, J_STAND, logDisc, paintBubbleBack, paintBubbleFront, paintCup, SET02} from '../bubble';
import {figure56, jo, JO_TEE} from '../cast56';
import {paintParticles, paintWater, ZONES} from '../column';
import {paintSwarm, SWARM_FIELD_B, type Field} from '../creatures-c0203';
import {easeIO, mix, type Pic56} from '../shots56';

const N = 163, LOOK = bubbleOf('Z3');
const NEAR: Field = {...SWARM_FIELD_B, d: [1, 7.6], layer: 'all'}, FAR: Field = {...SWARM_FIELD_B, d: [10.4, 20], layer: 'all'};

export const shot = (local: number): Pic56 => {
  const t = local / 30, z = ZONES.Z3, c = {...SET02.B, z: mix(9.0, 9.6, easeIO(local / (N - 1)))};
  return {paper: z.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintWater(p, z);
    paintParticles(p, c, z, {n: 120, t, box: [[-8, -5, -14], [10, 5, 4]]});
    const far = paintSwarm(p, c, t, {field: FAR, n: 200});
    logDisc(log, paintBubbleBack(p, c, LOOK));
    figure56(p, c, {def: jo(JO_TEE.black), at: J_STAND, pose: 'P01', face: 'neutral', t, tint: {to: '#0b1024', u: 0.3}}, 56040, log);
    paintBubbleFront(p, c, LOOK); paintCup(p, c, [0, 0, 0], 1, 56300, 0.6, t);
    const near = paintSwarm(p, c, t, {field: NEAR, n: 160, S: 58600});
    return {...L, far, near, camZ: Math.round(c.z * 100) / 100};
  }};
};
