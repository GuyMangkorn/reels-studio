import {C, paintTwoShot} from '../looks';
import {cameraBetween, mix, plate, smooth, span} from '../plate';

// B03-SH01 (EDU-EP42-SCENE-R1, G509-586, 77 f): "shy? ... good morning", the second blast. FOOT-HIGH closer (DV1), ease-in-out
// (0.10, 0.80, -0.10) -> (0.00, 0.76, -0.10), yaw -90, pitch -30, f 1250. Ohm shuffles 0.06 m toward Fah L0-L20 (head z -0.06), shy grin on
// "อายเหรอครับ" (L3-L32), `new: pucker` on "อรุณสวัสดิ์" from L56 (3 f in); the biggest wisp rolls from his lips over Fah's face L56-L76.
// Fah holds her breath from L0: `new: cheeks-puffed-breath-hold`, eyes wet, one tear sliding over the shot.
const N = 77;
export const shot = plate('B03-SH01', C.glow, (p, f) => {
  const c = cameraBetween([0.10, 0.80, -0.10, -90, 1250, 700, -30], [0.00, 0.76, -0.10, -90, 1250, 700, -30], smooth(span(f, 0, N - 1)), 0.12);
  const pk = smooth(span(f, 56, 59)), grin = f >= 3 && f < 33;
  paintTwoShot(p, c, {
    t: f / 30, id: f === 0 ? 'B03-SH01 L0' : f === N - 1 ? 'B03-SH01 L76' : undefined,
    ohm: {face: grin ? 'happy' : 'whisper', faceState: {eyes: 'half', look: [1, 0.2], ...(grin ? {mouth: 'smile'} : {})}, pucker: pk, dz: -0.06 * smooth(span(f, 0, 20))},
    fah: {face: 'worried', faceState: {look: [0.15, -0.2], }, hold: 1, tear: span(f, 0, N - 1)},
    // coordinator (batch 3): the wisp over her face is thinner and more translucent so her eyes stay readable
    wisp: f < 56 ? {k: 0} : {k: 0.75, grow: 1.25, reach: smooth(span(f, 56, 68)), face: true, lift: 0.25},
  });
});
