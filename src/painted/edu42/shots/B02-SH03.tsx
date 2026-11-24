import {C, paintTwoShot} from '../looks';
import {cameraBetween, easeOut, plate, smooth, span} from '../plate';

// B02-SH03 (EDU-EP42-SCENE-R1, G456-509, 53 f): "and Ohm picked exactly that minute". FOOT-HIGH close on Ohm (provisional camera, open item
// 1): (-0.20, 0.50, 0.00) -> (-0.25, 0.50, 0.00), yaw -90, pitch -22, f 1250, hy 640, ease-out. Ohm `happy`, eyes closed (movie mode), lips
// beginning a second pucker L20-L50 (`new: pucker` 0 -> 0.25, the look's pucker in place of the kit `o` mouth). Fah half in frame at the right
// edge, breath held, one eye wet. No wisp. Lens built 0.13 m closer than the sheet ((-0.33) -> (-0.38)): the sheet line gave Ohm 429 -> 443 px, under the 480 lead.
const N = 53;
export const shot = plate('B02-SH03', C.glow, (p, f) => {
  const c = cameraBetween([-0.33, 0.50, 0.00, -90, 1250, 640, -22], [-0.38, 0.50, 0.00, -90, 1250, 640, -22], easeOut(span(f, 0, N - 1)), 0.12);
  paintTwoShot(p, c, {
    t: f / 30 + 1.2, id: f === 0 ? 'B02-SH03 L0' : f === N - 1 ? 'B02-SH03 L52' : undefined,
    ohm: {face: 'happy', faceState: {eyes: 'shut', mouth: 'smile'}, pucker: 0.25 * smooth(span(f, 20, 50))},
    fah: {face: 'worried', faceState: {look: [-0.6, -0.1]}, hold: 0.8, tear: 0.4},
    wisp: {k: 0},
  });
});
