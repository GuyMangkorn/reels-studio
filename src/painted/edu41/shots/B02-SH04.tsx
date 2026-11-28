import {insertShot} from '../insert41';
import {easeInOut, easeOut, lerp, span} from '../shot41';

// B02-SH04 (Boss W5.2 easy batch, 28 Nov 2026; BOARD-R2): one nerve family. Picture stage 1.18 -> 1.00 about (720, 860) local 0-30 (ease-out),
// then 1.00 -> 1.02 about (540, 700) local 30-95. Palate branch draws 5-11, forehead branch 27-33, junction glows from 33, trunk and dial fade
// in 50-58 (lamps unlit, needle at rest straight up), the white pulse runs palate -> junction -> trunk -> dial over 58-88 and stays at the
// dial. The forehead branch never carries a pulse (SP41-3).
export const shot = insertShot('B02-SH04', (f) => {
  const tr = easeInOut(span(f, 50, 58));
  return {
    cam: f <= 30 ? [lerp(1.18, 1, easeOut(f / 30)), 720, 860] : [lerp(1, 1.02, span(f, 30, 95)), 540, 700],
    state: {frost: 1, palBr: span(f, 5, 11), foreBr: span(f, 27, 33), jGlow: f < 33 ? 0 : lerp(1, 0.45, span(f, 36, 50)), trunk: tr, dial: f >= 50 ? 'rest' : undefined, dialOp: tr, needle: 0,
      pulseAt: f >= 58 ? easeInOut(span(f, 58, 88)) : null},
  };
});
