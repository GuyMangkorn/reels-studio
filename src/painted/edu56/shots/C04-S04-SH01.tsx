// EDU-EP56-LONG C04-S04-SH01 [8873, 9109), SET02-G, Z4 (EDU-EP56-BOARD-R3; sheet scripts/edu-series/ep56/long/shots/C04-S04-SH01.md).
// Fix R2 (B2-04, VD56-20): side view; Jo at the glass contact in profile, full value, looking at the join; the female wholly outside the
// silhouette (same mark as C04-S03-SH03), her one male fused at the belly (skin collar, swinging). Push on the lens-to-join line 1 -> 0.94. L068.
import {camPoint} from '../../kit/ycam';
import {J_GLASS, LAMP, logDisc, silhouetteGap} from '../bubble';
import {figure56} from '../cast56';
import {paintAnglerfish} from '../creatures-c04';
import {easeIO, mix, type Pic56} from '../shots56';
import {ANGLER_G, CAM_G} from './C04-S03-SH03';
import {JO4, JO_LAMP, r2, z4Back, z4Front, Z4} from './C04-S03-SH02';

const N = 236;
/** The belly join of the first male (world; `MALE_ANCHORS[0]` on `ANGLER_G`, nose to -x). */
export const JOIN56 = [1.026, 0.543, 1.75] as const;
/** SET02-G moved along the lens-to-join line to `s` of its distance, so the join keeps its picture point. */
export const camJoin = (s: number) => ({...CAM_G, x: JOIN56[0] + (CAM_G.x - JOIN56[0]) * s, y: JOIN56[1] + (CAM_G.y - JOIN56[1]) * s, z: JOIN56[2] + (CAM_G.z - JOIN56[2]) * s});

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = camJoin(mix(1, 0.94, easeIO(local / (N - 1))));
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
