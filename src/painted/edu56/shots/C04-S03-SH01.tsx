// EDU-EP56-LONG C04-S03-SH01 [8287, 8412), SET02-E, Z4, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C04-S03-SH01.md).
// Fix R2 (B2-06, VD56-19): SET02-E behind Jo outside the front glass, the bubble's top arc and right edge in frame; Jo (J-BACK, back view,
// P01, arms at rest) looks out. From f72 one small blue-white light (the anglerfish lure, `LURE_COL`) fades up lower right, outside the
// silhouette, and hangs still from f99 (cue -a); it mirrors C03-S01's single glow. Push z 1.85 -> 1.75. L063.
import type {V3} from '../../kit/space';
import {camPoint} from '../../kit/ycam';
import {J_BACK, logDisc, paintBubbleBack, paintBubbleFront, paintLampPool, SET02, silhouetteGap} from '../bubble';
import {figure56, paintHalo} from '../cast56';
import {paintGlow, paintParticles, paintWater} from '../column';
import {LURE_COL} from '../creatures-c04';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {JO4, LOOK4, r2, Z4} from './C04-S03-SH02';

const N = 125, LIGHT: V3 = [3.5, -0.3, -4];

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.E, z: mix(1.85, 1.75, easeIO(local / (N - 1)))}, k = seg(local, 72, 99);
  return {paper: '#030409', paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintWater(p, Z4);
    paintLampPool(p, c, [0, 0, 0], 3, '#fff0d6', 90);
    paintParticles(p, c, Z4, {n: 120, t, box: [[-5, -4, -10], [5, 4, -1.3]], lit: {at: [0, 1.1, 0], reach: 3, col: '#fff0d6'}});
    // the one light: tiny, blue-white, still
    const q = camPoint(c, LIGHT, 0.1);
    if (q && k > 0.01) { paintHalo(p, 56580, q, 30 * k, LURE_COL, 80 * k, 4); paintGlow(p, q, 8 * k, LURE_COL, 56590); log({light: q.map(Math.round), lightGap: Math.round(silhouetteGap(c, [q[0] - 8, q[1] - 8, q[0] + 8, q[1] + 8]))}); }
    logDisc(log, paintBubbleBack(p, c, LOOK4));
    // Jo, back view, lit by the lamp above him
    figure56(p, c, {def: JO4, at: J_BACK, pose: 'P01', face: 'neutral', view: 'back', t, tint: {to: '#3a2414', u: 0.1}}, 56040, log);
    paintBubbleFront(p, c, LOOK4);
    return {...L, glow: r2(k), camZ: r2(c.z)};
  }};
};
