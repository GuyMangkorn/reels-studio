// EDU-EP56-LONG C04-S04-SH02 [9109, 9305), SET02-G, Z4 (EDU-EP56-BOARD-R3; sheet scripts/edu-series/ep56/long/shots/C04-S04-SH02.md).
// Fix R2 (B2-04, VD56-20): push on the lens-to-join line (0.94 -> 0.8), so the join stays on its picture point and grows; no truck. Jo at
// full value at the glass. The male is a separate small fish whose jaws are grown into her skin. L069.
import {camPoint} from '../../kit/ycam';
import {J_GLASS, LAMP, logDisc, silhouetteGap} from '../bubble';
import {figure56} from '../cast56';
import {paintAnglerfish} from '../creatures-c04';
import {easeIO, mix, type Pic56} from '../shots56';
import {camJoin} from './C04-S04-SH01';
import {ANGLER_G} from './C04-S03-SH03';
import {JO4, JO_LAMP, r2, z4Back, z4Front, Z4} from './C04-S03-SH02';

const N = 196;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = camJoin(mix(0.94, 0.8, easeIO(local / (N - 1))));
  return {paper: Z4.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    logDisc(log, z4Back(p, c, t));
    figure56(p, c, {def: JO4, at: J_GLASS, pose: 'P01', view: 'right', face: 'neutral', t, ...JO_LAMP}, 56090, log);
    z4Front(p, c, [0, 0, 0], {sheenFrom: 196, sheenTo: 232});
    const a = paintAnglerfish(p, c, ANGLER_G, 0.2, {t, dir: -1, males: 1, lit: 0.7, lampAt: camPoint(c, LAMP) ?? undefined, S: 57800});
    if (a) log({angler: {lure: a.lure.map(Math.round), males: a.males.map((m) => m.map(Math.round)), px: a.px, box: a.box.map(Math.round), gap: Math.round(silhouetteGap(c, a.box))}});
    return {...L, camZ: r2(c.z)};
  }};
};
