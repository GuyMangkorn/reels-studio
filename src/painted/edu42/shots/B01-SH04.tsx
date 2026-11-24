import {C, paintTwoShot} from '../looks';
import {cameraBetween, plate, smooth, span} from '../plate';

// B01-SH04 (EDU-EP42-SCENE-R1, G189-240, 51 f): "is something dead in our tent?". ABOVE on Fah, ease-in-out (-0.55, 0.62, -0.32) ->
// (-0.58, 0.58, -0.32), yaw -90, pitch -60, f 1100; Ohm off frame left (her eyes flick toward him). `disgusted`, no wisp.
const N = 51;
export const shot = plate('B01-SH04', C.glow, (p, f) => {
  const c = cameraBetween([-0.55, 0.62, -0.32, -90, 1100, 700, -60], [-0.58, 0.58, -0.32, -90, 1100, 700, -60], smooth(span(f, 0, N - 1)), 0.12);
  paintTwoShot(p, c, {
    t: f / 30, id: f === 0 ? 'B01-SH04 L0' : f === N - 1 ? 'B01-SH04 L50' : undefined,
    ohm: {face: 'whisper', faceState: {eyes: 'half', look: [1, 0.2]}},
    fah: {face: 'disgusted', faceState: {look: [-0.85, -0.05]}},
    wisp: {k: 0}, lensUp: true,
  });
});
