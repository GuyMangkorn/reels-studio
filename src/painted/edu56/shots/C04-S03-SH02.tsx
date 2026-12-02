// EDU-EP56-LONG C04-S03-SH02 [8412, 8473), SET02-A, Z4, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C04-S03-SH02.md).
// Boss G08 (30 Nov 2026). L064: Jo at J-STAND points at the lens (kit P14), happy, certain the light is his phone; lamp on (Z4, LF56-04
// light), tee lamp red. Push z 3.40 -> 3.20. Also exports the G08 Z4 plate (`z4Back`/`z4Front`: G07's `litPlate` + bubble, the A5
// bench order) and Jo's lamp light (`JO_LAMP`) for the other G08 shot files.
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camUnit, type YCam} from '../../kit/ycam';
import {J_STAND, logDisc, paintBubbleBack, paintBubbleFront, paintCup, SET02, type BubbleLook} from '../bubble';
import {figure56, jo, JO_TEE, shoulder56} from '../cast56';
import {ZONES} from '../column';
import {easeIO, mix, type Pic56} from '../shots56';
import {LIT, litPlate} from './C04-S02-SH01';

export const Z4 = ZONES.Z4;
/** The Z4 lamp-on bubble look (= G07's `LIT`; kept under this name because G09's C04-S05 files import it). */
export const LOOK4: BubbleLook = LIT;
/** G07's lamp-lit plate (`litPlate`: Z4 water, lamp pool, lit particles) and the bubble's back half; `o` moves the bubble alone (the
 *  C04-S03-SH04 jolt: 2-3 cm for 4 frames, the pool stays). */
export const z4Back = (p: Painter, c: YCam, t: number, o: V3 = [0, 0, 0]) => {
  litPlate(p, c, t);
  return paintBubbleBack(p, c, {...LIT, o});
};
/** The cup on its string (full size until C04-S05-SH02) and the bubble's front half. */
export const z4Front = (p: Painter, c: YCam, o: V3 = [0, 0, 0], extra: Partial<BubbleLook> = {}) => {
  paintBubbleFront(p, c, {...LIT, o, ...extra});
  const cup = paintCup(p, c, o, 1, 56300, 0.12);
  return cup;
};
/** Jo under the lamp (LF56-04): warm shadow and a light warm tint. */
export const JO_LAMP = {shadow: '#3a2a1c', tint: {to: '#3a2414', u: 0.08}};
export const JO4 = jo(JO_TEE.lamp);
export const r2 = (n: number) => Math.round(n * 100) / 100;

const N = 61;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.A, z: mix(3.4, 3.2, easeIO(local / (N - 1)))};
  return {paper: Z4.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    logDisc(log, z4Back(p, c, t));
    // kit P14 with the pointing fist raised from the chest to shoulder height (at this size the kit's chest-high fist read as a hand on
    // the chest): the same foreshortened arm, finger end-on toward the lens
    const sh = shoulder56(c, JO4, J_STAND, 'r'), u = camUnit(c, J_STAND), to: [number, number] = [sh[0] + 0.06 * u, sh[1] + 0.005 * u];
    figure56(p, c, {def: JO4, at: J_STAND, pose: 'P14', face: 'happy', t, fig: {rArm: {to, via: [(sh[0] + to[0]) / 2, (sh[1] + to[1]) / 2], toCam: 1, finger: true}}, ...JO_LAMP}, 56040, log);
    log({cup: z4Front(p, c)});
    return {...L, camZ: r2(c.z)};
  }};
};
