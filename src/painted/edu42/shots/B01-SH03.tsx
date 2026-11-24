import {C, paintTwoShot} from '../looks';
import {cameraBetween, mix, plate, smooth, span} from '../plate';

// B01-SH03 (EDU-EP42-SCENE-R1, G106-189, 83 f): "Fah... good morning", the FOOT-HIGH two-shot (LF-TENT is this shot). Camera ease-in-out
// (0.45, 0.95, -0.02) -> (0.30, 0.88, -0.02), yaw -90, pitch -30, f 1250. Ohm whispers with half-closed eyes, `new: pucker` 0.35 -> 1 on "อรุณ"
// (L44); the wisp puffs at L44 and a second, smaller puff at L60 (k pulses). Fah frozen, eyes wide at the roof.
const N = 83;
const puff = (f: number) => Math.max(0.6, 1.25 * Math.exp(-(((f - 48) / 7) ** 2)) + 0.6, 0.95 * Math.exp(-(((f - 63) / 6) ** 2)) + 0.6);
export const shot = plate('B01-SH03', C.glow, (p, f) => {
  const c = cameraBetween([0.45, 0.95, -0.02, -90, 1250, 700, -30], [0.30, 0.88, -0.02, -90, 1250, 700, -30], smooth(span(f, 0, N - 1)), 0.12);
  paintTwoShot(p, c, {
    t: f / 30, id: f === 0 ? 'B01-SH03 L0' : f === N - 1 ? 'B01-SH03 L82' : undefined,
    ohm: {face: 'whisper', faceState: {eyes: 'half', look: [1, 0.2]}, pucker: mix(0.35, 1, smooth(span(f, 44, 48)))},
    fah: {face: 'surprised', faceState: {mouth: 'flat', look: [0.1, -0.25]}},
    // fix batch 3 (user R3): the rolling vapour cloud (`paintSmoke`) instead of the flat tube
    wisp: {k: puff(f), grow: 1 + 0.25 * smooth(span(f, 44, 52)), style: 'cloud'},
  });
});
