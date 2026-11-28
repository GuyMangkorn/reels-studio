import {lookCam, paintMacro, paintMacroCap, macroGround} from '../inserts';
import {easeInOut, easeOut, lerp, lerp3, lin, shot48} from '../shot48';

// B01-SH01 (Boss W5.2; BOARD-R4): the hook. f0 = LF-MACRO (long lens, side-on cone); f0-31 the eased orbit and dolly to LF-MACRO-THROUGH on
// the cap's axis; the bore light burst blooms f25-31 and settles; f31-64 push to z 0.030.
export const camAt = (f: number) => {
  if (f <= 31) {
    const k = easeInOut(f / 31);
    return lookCam(lerp3([0.1141, 0.0303, 0.0927], [0, 0.012, 0.038], k), lerp3([0, 0.012, -0.003], [0, 0.012, 0], k), 3000 - 1900 * k);
  }
  return lookCam([0, 0.012, lerp(0.038, 0.03, easeOut((f - 31) / 33))], [0, 0.012, 0]);
};
export const bloomAt = (f: number) => f <= 31 ? lin(f, 25, 31) : lerp(1, 0.25, lin(f, 31, 43));
export const shot = shot48('B01-SH01', '#fff6e0', (p, f) => {
  const c = camAt(f);
  if (f === 0) return paintMacro(p, c, 'cap', 'B01-SH01');
  macroGround(p, c);
  paintMacroCap(p, c, 'B01-SH01', {bloom: bloomAt(f), standFloor: 1060});
});
