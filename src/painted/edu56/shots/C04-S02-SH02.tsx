// EDU-EP56-LONG C04-S02-SH02 [7872, 8068), SET02-HL, Z4 lamp, hard HERO (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C04-S02-SH02.md).
// Fix R2 (B2-03, VD56-18 + VD56-21): from below on SET02-HL (pitch +30) Jo stands whole on the floor disc, head tipped up; the sperm whale
// passes behind and above the bubble (centre line y 3.40, z -3.00), head leading screen right to left, snout x 6.5 at f0 -> 0 at f120
// (1.6 m/s). The glass tints the part inside the silhouette (rule 3c); the camera holds, then trucks 0.4 -> 0.1 from f120. L060.
import type {V3} from '../../kit/space';
import {LAMP, logDisc, paintBubbleBack, paintBubbleFront, paintCup, SET02} from '../bubble';
import {JO_TEE} from '../cast56';
import {ZONES} from '../column';
import {paintSpermWhale} from '../creatures-c04';
import {standBelow56} from '../poses56';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {LIT, litPlate} from './C04-S02-SH01';

export const shot = (local: number): Pic56 => {
  const t = local / 30, HL = SET02.HL, c = {...HL, x: mix(HL.x, HL.x - 0.3, seg(local, 120, 195, easeIO))};
  const at: V3 = [6.5 - 1.625 * t, 3.4, -3];
  return {paper: ZONES.Z4.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    litPlate(p, c, t, undefined);
    const w = paintSpermWhale(p, c, at, {t, heading: 180, lamp: LAMP, fog: '#0b111d', fogDist: 40, stroke: 0.03});
    if (w) L.whale = {headPx: Math.round(w.headPx ?? 0), snout: w.snout?.map(Math.round), bbox: w.bbox?.map(Math.round)};
    logDisc(log, paintBubbleBack(p, c, {...LIT, floorOp: 60}));
    standBelow56(p, c, {tee: JO_TEE.lamp, face: 'surprised', look: [0.1, -1], nod: -0.9, t, tint: {to: '#3a2414', u: 0.1}}, 57320, log);
    paintBubbleFront(p, c, LIT); paintCup(p, c, [0, 0, 0], 1, 56300, 0, t);
    return L;
  }};
};
