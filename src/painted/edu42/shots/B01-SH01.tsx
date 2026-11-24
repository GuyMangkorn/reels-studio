import {C, paintLips} from '../looks';
import {plate} from '../plate';

// B01-SH01 (EDU-EP42-SCENE-R1.2, G0-38, 38 f): DV9 FOOT-HIGH-MACRO two-shot, frame 0 = LF-LIPS v10. Ohm in profile at frame left pushing the
// `new: pucker` at Fah's ear (dz -0.14), Fah asleep frontal at frame right, the `paintSmoke` cloud from his pout to her near ear (reach
// 0.35 -> 0.85). Plate camera (no picture-stage drift), linear in u = L / 37 on every field:
// pos (-0.40, 0.50, -0.15) -> (-0.45, 0.46, -0.15), yaw -90, pitch -25 -> -22, f 1150 -> 1100, hy 640 -> 600, near 0.12 (LIPS_CAM_A/B).
const N = 38;
export const shot = plate('B01-SH01', C.glow, (p, f) => {
  paintLips(p, Math.min(1, f / (N - 1)), f / 30, f === 0 ? 'B01-SH01 L0' : f === 3 ? 'B01-SH01 L3' : f === 18 ? 'B01-SH01 L18' : f === N - 1 ? 'B01-SH01 L37' : undefined);
});
