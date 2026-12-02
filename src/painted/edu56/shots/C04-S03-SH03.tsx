// EDU-EP56-LONG C04-S03-SH03 [8473, 8653), SET02-C, Z4, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C04-S03-SH03.md).
// Fix R2 (B2-04, VD56-20): the side view SET02-G (LF56-03): Jo at the glass contact in profile facing screen right, full value; the female
// (real 0.20 m) wholly outside the silhouette at (1.00, 0.55, 1.75), mouth toward him, lure on its stalk. From f84 the jaw drops, wide at
// f112 (cue -a); Jo recoils (`recoil56`). Push 2.50 -> 2.46. L065.
import type {V3} from '../../kit/space';
import {camPoint} from '../../kit/ycam';
import {J_GLASS, LAMP, logDisc, SET02, silhouetteGap} from '../bubble';
import {paintPosed56, recoil56} from '../poses56';
import {figure56} from '../cast56';
import {paintAnglerfish} from '../creatures-c04';
import {easeIO, easeOut, mix, seg, type Pic56} from '../shots56';
import {JO4, JO_LAMP, r2, z4Back, z4Front, Z4} from './C04-S03-SH02';

const N = 180, OPEN = 112;
/** VD56-20: the female's body centre in SET02-G (shared with C04-S04-SH01/SH02). Measured on the plate: (1.00, 0.55) overlapped the glass
 *  by 37-80 px and the male sat on the cup, so she is 3 cm out and 5 cm up, and the lens draws the sphere's real outline (`fitSil`). */
export const ANGLER_G: V3 = [1.03, 0.6, 1.75];
export const CAM_G = {...SET02.G, fitSil: true};

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...CAM_G, z: mix(2.5, 2.46, easeIO(local / (N - 1)))};
  const start = seg(local, OPEN, OPEN + 6, easeOut), jaw = seg(local, 84, OPEN), swing = Math.sin(local / 9) * (1 - seg(local, 80, 110));
  return {paper: Z4.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    logDisc(log, z4Back(p, c, t));
    const pl = {c, def: JO4, at: J_GLASS};
    if (local < OPEN) figure56(p, c, {def: JO4, at: J_GLASS, pose: 'P01', view: 'right', face: 'happy', t, ...JO_LAMP}, 56090, log);
    else paintPosed56(p, pl, recoil56(pl, {k: start}), {face: 'shock', S: 56090, t: OPEN / 30, tint: JO_LAMP.tint, shadow: JO_LAMP.shadow}, log);
    z4Front(p, c, [0, 0, 0], {sheenFrom: 196, sheenTo: 232});
    const a = paintAnglerfish(p, c, ANGLER_G, 0.2, {t, dir: -1, jaw, swing, lit: 0.8, lampAt: camPoint(c, LAMP) ?? undefined, males: 0, S: 57800});
    if (a) log({angler: {lure: a.lure.map(Math.round), mouth: a.mouth.map(Math.round), px: a.px, box: a.box.map(Math.round), gap: Math.round(silhouetteGap(c, a.box))}});
    return {...L, jaw: r2(jaw), camZ: r2(c.z)};
  }};
};
