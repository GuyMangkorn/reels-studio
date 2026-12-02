// EDU-EP56-LONG C03-S03-SH03 [6695, 6759), SET02-A, Z3, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C03-S03-SH03.md).
// Boss G05 (30 Nov 2026). Jo at `J-STAND`, P15 both palms out (open mittens showing the palm, thumbs toward his midline: the kit P15 hands
// read as fists at this size), angry, shouting at the up-rushing stream like at a bus stop: head bobs with the shout from f4 (`nod`),
// `shout` mouth opening on the syllables of L052 (f4-58). The swarm (A4 `paintSwarm`) rushes up past the bubble outside: far 4.8-16 m
// behind, near 1.6-2.0 m in front of the glass only left and right of him (picture x < 480 or > 1180), so the face stays clear.
// Truck x 0.30 -> 0.50. (`J-GLASS` was tried in v1: his head met the hatch at the frame top.)
import {camPoint, camUnit} from '../../kit/ycam';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {poseFor} from '../../kit/poses';
import {bubbleOf, J_STAND, logDisc, paintBubbleBack, paintBubbleFront, paintCup, SET02} from '../bubble';
import {jo, JO_TEE} from '../cast56';
import {paintParticles, paintWater, ZONES} from '../column';
import {paintSwarm, type Field} from '../creatures-c0203';
import {paintPosed56} from '../poses56';
import {easeIO, mix, type Pic56} from '../shots56';

const N = 64, LOOK = bubbleOf('Z3');
const FAR: Field = {ref: SET02.A, x: [-40, 1960], y: [-40, 1120], d: [4.8, 16], layer: 'all'};
const NEAR_L: Field = {ref: SET02.A, x: [-40, 480], y: [-40, 1120], d: [1.6, 2.0], layer: 'all'};
const NEAR_R: Field = {...NEAR_L, x: [1180, 1960]};

export const shot = (local: number): Pic56 => {
  const t = local / 30, z = ZONES.Z3, c = {...SET02.A, x: mix(0.3, 0.5, easeIO(local / (N - 1)))};
  const on = local >= 4 && local <= 58, beat = on ? Math.abs(Math.sin(((local - 4) / 30) * Math.PI * 3.2)) : 0;
  return {paper: z.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintWater(p, z);
    paintParticles(p, c, z, {n: 100, t, box: [[-8, -5, -14], [10, 5, 3.2]]});
    const far = paintSwarm(p, c, t, {field: FAR, n: 240});
    logDisc(log, paintBubbleBack(p, c, LOOK));
    const def = jo(JO_TEE.black), pl = {c, def, at: J_STAND}, g = camPoint(c, J_STAND)!, base = poseFor('P15', def, g, camUnit(c, J_STAND), 'front');
    const fig = {rArm: {...base.rArm!, open: mittenThumbSide('right', 'palm')}, lArm: {...base.lArm!, open: mittenThumbSide('left', 'palm')}, nod: [0, 0.06 * beat] as [number, number]};
    paintPosed56(p, pl, {pose: 'P15', view: 'front', fig, faceState: {mouth: 'shout', open: on ? 0.45 + 0.55 * beat : 0.35}, arms: {}, marks: {}},
      {face: 'angry', S: 56040, t, tint: {to: '#0b1024', u: 0.2}, shadow: '#05070c'}, log);
    paintBubbleFront(p, c, LOOK); paintCup(p, c, [0, 0, 0], 1, 56300, 0.6, t);
    const near = [paintSwarm(p, c, t, {field: NEAR_L, n: 20, S: 58600}), paintSwarm(p, c, t, {field: NEAR_R, n: 30, S: 58700})];
    return {...L, far, near, beat: Math.round(beat * 100) / 100, camX: Math.round(c.x * 100) / 100};
  }};
};
