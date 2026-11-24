import {C, paintTwoShot} from '../looks';
import {cameraBetween, mix, plate, smooth, span} from '../plate';

// B03-SH02 (EDU-EP42-SCENE-R1, G586-661, 75 f): "Fah isn't shy ... she's holding her breath". ABOVE on Fah (the two-shot set from above her
// pillow; Ohm falls off frame left), slow ease-in-out (-0.55, 0.62, -0.32) -> (-0.60, 0.56, -0.32), yaw -90, pitch -60, f 1100.
// `new: cheeks-puffed-breath-hold` at full, red-faced, one tear sliding; the eyes sit toward Ohm (frame left), dart to frame right (the door)
// at L34-L37, drift back a little, and lock on the door from L58 ("หายใจอยู่").
const N = 75;
const look = (f: number): [number, number] => {
  const x = f < 34 ? -0.7 : f < 38 ? mix(-0.7, 0.8, smooth(span(f, 34, 37))) : f < 58 ? mix(0.8, 0.45, span(f, 38, 50)) : 1;
  return [x, f >= 58 ? 0.05 : -0.05];
};
export const shot = plate('B03-SH02', C.glow, (p, f) => {
  const c = cameraBetween([-0.55, 0.62, -0.32, -90, 1100, 700, -60], [-0.60, 0.56, -0.32, -90, 1100, 700, -60], smooth(span(f, 0, N - 1)), 0.12);
  paintTwoShot(p, c, {
    t: f / 30, id: f === 0 ? 'B03-SH02 L0' : f === N - 1 ? 'B03-SH02 L74' : undefined,
    ohm: {face: 'whisper', faceState: {eyes: 'half', look: [1, 0.2]}},
    fah: {face: 'worried', faceState: {look: look(f)}, hold: 1, tear: 0.4 + 0.6 * span(f, 0, N - 1)},
    wisp: {k: 0}, lensUp: true,
  });
});
