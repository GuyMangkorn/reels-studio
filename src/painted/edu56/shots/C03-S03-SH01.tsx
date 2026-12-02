// EDU-EP56-LONG C03-S03-SH01 [6299, 6485), SET02-HL, Z3, hard, HERO (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C03-S03-SH01.md).
// Fix R2 (B2-05, VD56-18): from below on SET02-HL (pitch +30), truck x 0.4 -> 0.0 in-out. Jo stands whole on the floor disc, looking down
// at the migration swarm, which streams up AROUND the bubble (rule 3a): near members are left out inside the silhouette (+70 px), far ones
// pass behind the glass (tinted by it, 3c) and thinned there; none is painted over Jo. Density ramps 0.3 -> 1 by f135. L050.
import type {Pt} from '../../kit/painter';
import {bubbleDisc, bubbleOf, logDisc, paintBubbleBack, paintBubbleFront, SET02} from '../bubble';
import {JO_TEE} from '../cast56';
import {paintParticles, paintWater, ZONES} from '../column';
import {paintSwarm, SWARM_FIELD_HL, type Field} from '../creatures-c0203';
import {standBelow56} from '../poses56';
import {easeIO, mix, seg, type Pic56} from '../shots56';

const N = 186, LOOK = bubbleOf('Z3', {glassOp: 70, floorOp: 60});
const NEAR: Field = {...SWARM_FIELD_HL, d: [1.6, 3.2], layer: 'all'}, FAR: Field = {...SWARM_FIELD_HL, d: [6, 14], layer: 'all'};

export const shot = (local: number): Pic56 => {
  const t = local / 30, z = ZONES.Z3, c = {...SET02.HL, x: mix(0.4, 0, easeIO(local / (N - 1)))};
  const density = mix(0.3, 1, seg(local, 0, 135, easeIO));
  return {paper: z.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintWater(p, z);
    paintParticles(p, c, z, {n: 100, t, box: [[-6, -8, -6], [6, 6, -1.3]]});
    const disc = bubbleDisc(c), within = (q: Pt, k: number) => Math.hypot(q[0] - disc.x, q[1] - disc.y) < k;
    const far = paintSwarm(p, c, t, {field: FAR, density, n: 300, minR: 6, skip: (q, i) => within(q, disc.r) && i % 4 !== 0});
    logDisc(log, paintBubbleBack(p, c, LOOK));
    standBelow56(p, c, {tee: JO_TEE.black, face: 'neutral', look: [0, 1], nod: 0.9, t, tint: {to: '#0b1024', u: 0.15}}, 56450, log);
    paintBubbleFront(p, c, LOOK);
    const near = paintSwarm(p, c, t, {field: NEAR, density, n: 160, minR: 7, S: 58600, skip: (q) => within(q, disc.r + 70)});
    return {...L, far, near, density: Math.round(density * 100) / 100, camX: Math.round(c.x * 100) / 100};
  }};
};
