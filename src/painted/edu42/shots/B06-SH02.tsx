import {ell, washAt} from '../../kit/draw';
import {C, paintTwoShot} from '../looks';
import {cameraBetween, plate, smooth, span} from '../plate';

// B06-SH02 (EDU-EP42-SCENE-R1, G1519-1574, 55 f): flashback, she was ready first (VD42-12). **Camera deviation:** the sheet's DOOR high
// (-0.82, 0.72, 0.65), yaw 0, pitch -35 sees the upright lying cards' bodies below the heads (the bags run across the lens, frame L0 of batch
// 3); the plate uses the LF-TENT FOOT-HIGH lens (0.45, 0.95, -0.02) -> (0.40, 0.93, -0.02), yaw -90, pitch -30, f 1250, ease-in-out. Pre-dawn blue grade and a soft vignette; the headlamp's
// warm wash (lamp off frame above) clicks off at L9 and drops to blue over L9-L12. Ohm asleep, mouth closed, no wisp; Fah fresh, eyes open
// at L0, closing L20-L28, a small `happy` smile by L35. The wet toothbrush cup already by her pillow (open item 2: no arm action on the lying
// cards). The cards keep the two-shot plan (Ohm's profile, Fah's front) under this lens.
const N = 55;
export const shot = plate('B06-SH02', '#2a3550', (p, f) => {
  const c = cameraBetween([0.45, 0.95, -0.02, -90, 1250, 700, -30], [0.40, 0.93, -0.02, -90, 1250, 700, -30], smooth(span(f, 0, N - 1)), 0.12);
  const shut = smooth(span(f, 20, 28)), smile = f >= 30;
  paintTwoShot(p, c, {
    t: f / 30 + 5.5, id: f === 0 ? 'B06-SH02 L0' : f === N - 1 ? 'B06-SH02 L54' : undefined,
    ohm: {face: 'asleep', faceState: {eyes: 'shut', mouth: 'flat'}},
    fah: {face: smile ? 'happy' : 'neutral', faceState: {eyes: shut > 0.5 ? 'shut' : 'dot', ...(smile ? {mouth: 'smile' as const} : {mouth: 'flat' as const})}},
    wisp: {k: 0},
  });
  // grade: pre-dawn blue over the gold tent; the lamp's warm pool from above until the click
  const warm = 1 - smooth(span(f, 9, 12));
  washAt(p, 49000, '#1d2a52', 120, [[-60, -60], [1140, -60], [1140, 1980], [-60, 1980]], 0.2, 0.1);
  washAt(p, 49001, '#33508a', 70, ell(540, 820, 520, 560, 24), 0.5, 0.2);
  if (warm > 0.01) washAt(p, 49002, '#ffb070', 40 * warm, ell(540, 300, 620, 420, 24), 0.6, 0.3);
  // vignette: darker corners
  [[0, 0], [1080, 0], [0, 1920], [1080, 1920]].forEach(([x, y], k) => washAt(p, 49010 + k, '#0b1226', 90, ell(x, y, 520, 640, 20), 0.6, 0.3));
});
