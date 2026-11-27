import type {V3} from '../../kit/space';
import type {YCam} from '../../kit/ycam';
import {LF_QUAY_CAM, PRONE, quayFall, type Fall} from '../looks';
import {easeIn, easeInOut, easeOut, keyed, lerp, lerp3, polar, shot47, span, type A4} from '../shot47';

// B02-SH01 (Boss W5.2, 26 Nov 2026; BOARD-R5; SP47-5 fall motion): STREET low push z 3.05 -> 2.85 (ease-out, LF-QUAY = end). Keys SP-FALL-AIR (f0,
// airborne above the puddle, arms out) -> SP-FALL-HIT (f21 contact, splash) -> LF-QUAY prone (f36: the RIGHT forearm comes up with the dry
// letter from f26). Arms move as two-bone chains in polar form (each segment keeps its length through the blend, AN04). BOARD-R6 (R4-01): the
// wig stays on his head from f0 (askew 0 -> 0.10 by contact f21), no thrown wig prop; the horse (forehand crop, OI-2) lowers its head f30-45, ear flick f48.
const ID = 'B02-SH01';
const AIR = {hip: [-1.0, 0.62, 0.92] as V3, roll: -78, r: [-0.22, -0.18, -0.36, -0.4] as A4, l: [-0.18, -0.2, -0.3, -0.44] as A4};
const HIT = {hip: [-1.05, 0.14, 0.92] as V3, roll: -88, r: [-0.12, -0.26, -0.14, -0.5] as A4, l: [-0.1, -0.2, -0.2, -0.42] as A4};
const cam = (f: number): YCam => ({...LF_QUAY_CAM, z: lerp(3.05, 2.85, easeOut(f / 75))});
const fall = (f: number): Fall => {
  const d = easeIn(span(f, 0, 21)), up = easeInOut(span(f, 26, 36));
  const hip = f <= 21 ? lerp3(AIR.hip, HIT.hip, d) : lerp3(HIT.hip, PRONE.hip, span(f, 21, 30));
  const roll = f <= 21 ? lerp(AIR.roll, HIT.roll, d) : lerp(HIT.roll, PRONE.roll, span(f, 21, 30));
  const r = f <= 21 ? polar(AIR.r, HIT.r, d) : polar(HIT.r, PRONE.r, up), l = polar(AIR.l, HIT.l, d);
  return {hip, roll, r, l, face: f < 21 ? 'shock' : 'ouch', wig: true, askew: 0.1 * d, letter: true};
};
export const shot = shot47(ID, '#c9c6bb', (p, f) => {
  const splash = f < 21 ? 0 : 1 - span(f, 21, 40), lift = 1 - easeInOut(span(f, 30, 45)), ear = keyed(f, [[48, 0], [51, 1], [55, 0]]);
  quayFall('LF-QUAY', ID, fall(f), splash, undefined, 'morning', {cam: cam(f), lift, ear}).paint(p);
});
