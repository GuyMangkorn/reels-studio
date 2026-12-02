// EDU-EP56-LONG C04-S02-SH01 [7763, 7872), SET02-B, Z4 lamp, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C04-S02-SH01.md).
// Boss G07 (30 Nov 2026). The lamp pool in black; from f4 something huge slides past at the far edge, unlit (A5 staging A5-W-SH01: the
// sperm whale at z -11 heading +x, `lamp: null`, lit cool rim along back and belly (F21), drawn before the lamp pool so the pool's scatter lies over it); still passing
// at f108. Jo stands inside at J-STAND (P01, neutral -> worried at f40 as the clicks come). Truck x 2.20 -> 2.00. L059.
// Shared with C04-S02-SH04 (`litPlate`, `LIT`).
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import type {YCam} from '../../kit/ycam';
import {bubbleOf, J_STAND, LAMP, logDisc, paintBubbleBack, paintBubbleFront, paintCup, paintLampPool, SET02} from '../bubble';
import {figure56, jo, JO_TEE} from '../cast56';
import {paintParticles, paintWater, ZONES} from '../column';
import {paintSpermWhale} from '../creatures-c04';
import {easeIO, mix, type Pic56} from '../shots56';

export const LIT = bubbleOf('Z4', {lampOn: true});
/** Z4 water, an optional far layer (drawn before the pool), the lamp pool and lit particles. */
export const litPlate = (p: Painter, c: YCam, t: number, far?: () => void) => {
  const z = ZONES.Z4;
  paintWater(p, z);
  far?.();
  paintLampPool(p, c, [0, 0, 0], 3, '#fff0d6', 110);
  paintParticles(p, c, z, {n: 160, t, lit: {at: LAMP, reach: 3, col: '#fff0d6'}});
};

const N = 109;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.B, x: mix(2.2, 2.0, easeIO(local / (N - 1)))};
  // f0-4 nothing; from f4 the snout enters from the left far edge and slides right (1.8 m/s), the body follows to f108
  const snout: V3 = [-9.5 + 1.8 * Math.max(0, t - 4 / 30), -0.6, -11];
  return {paper: ZONES.Z4.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    litPlate(p, c, t);
    // VD56-21: drawn after the lamp pool so the flank stays opaque; behind the bubble (the glass tints only what lies inside it)
    const w = paintSpermWhale(p, c, snout, {t, heading: 0, lamp: null, fog: '#0b111d', fogDist: 40, rim: '#93aad4', rimW: 2}); L.whaleHead = w?.headPx; L.whaleBbox = w?.bbox?.map(Math.round);
    logDisc(log, paintBubbleBack(p, c, LIT));
    figure56(p, c, {def: jo(JO_TEE.lamp), at: J_STAND, pose: 'P01', face: local < 40 ? 'neutral' : 'worried', t, tint: {to: '#3a2414', u: 0.1}, shadow: '#3a2a1c'}, 57300, log);
    paintBubbleFront(p, c, LIT); paintCup(p, c, [0, 0, 0], 1, 56300, 0, t);
    return L;
  }};
};
