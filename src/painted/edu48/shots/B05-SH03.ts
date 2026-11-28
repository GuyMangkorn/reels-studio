import {paintBay2, DOC2} from '../bay48';
import {lerp, lin, shot48} from '../shot48';
import {add, ycam} from '../set';

// B05-SH03 (Boss W5.2 batch F; BOARD-R4): "ฝาเล็ก ๆ เลยต้องมีรูไง" and the 2 s hold. SET-BAY two-shot a step wider than B05-SH01: Beam in the bed
// (`right`, `happy`) chews the cap in his teeth all shot (profile cap, k MOUTH_CAP_K, chew bulge on the near cheek); the doctor at the bedside is `front`
// from local 0 (cut on turn), `tired`, a slow stare at the lens, one slow blink (local 60-64), the empty zip bag hanging from his RIGHT hand,
// LEFT hand in his pocket. Very slow linear push z 2.70 -> 2.55, never still.
export const camAt = (f: number) => ycam(0, 1.25, lerp(2.7, 2.55, lin(f, 0, 117)), 0, 1000, 700);
export const shot = shot48('B05-SH03', '#e9e4d8', (p, f) => {
  const sec = (1582 + f) / 30, chew = Math.max(0, Math.sin(sec * 2.5 * 2 * Math.PI)), hand = add(DOC2, [-0.24, 0.8, 0.04]);
  paintBay2(p, camAt(f), {id: 'B05-SH03', t: 5 + f / 30,
    doc: {view: 'front', face: 'tired', faceState: {look: [0, 0], ...(f >= 60 && f < 65 ? {eyes: 'shut' as const} : {})}, hand, via: add(DOC2, [-0.25, 1.1, -0.02])},
    bag: {top: add(hand, [0, -0.025, 0.01]), cap: false, tilt: 3},
    beam: {face: 'happy', faceState: {mouth: 'clench', chew: 0.3 + 0.7 * chew, look: [0.4, 0]}, chew: {t: sec}}});
});
