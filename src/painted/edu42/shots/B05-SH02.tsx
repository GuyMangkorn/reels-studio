import {C} from '../looks';
import {cameraBetween, easeOut, plate, span} from '../plate';
import {paintSparkle} from '../props';
import {paintFootSet, paintSitUp} from '../situp';

// B05-SH02 (EDU-EP42-SCENE-R1, G1184-1235, 51 f): "gum only helps for a moment". FOOT close, yaw -90, f 1100, hy 700, ease-out. **Lens
// deviation:** the sheet's pos x 0.15 -> 0.05 puts the lens 0.55 m from the sitting head (about 900 px); the sheet's own target is a head of
// 480 -> 520 px, so the lens runs x 0.63 -> 0.55 (d 1.03 -> 0.95 m, head 0.45 m chin-to-top). Ohm chews, smug; A08 minty sparkle round his
// mouth L0-L35, then one twinkle out at a time L36-L46 ("แป๊บเดียว"); he keeps chewing. Arms are the seated card's own, hands in the lap.
const N = 51;
export const shot = plate('B05-SH02', C.glow, (p, f) => {
  const c = cameraBetween([0.63, 0.68, 0.28, -90, 1100, 700], [0.55, 0.68, 0.28, -90, 1100, 700], easeOut(span(f, 0, N - 1)), 0.12);
  paintFootSet(p, c, 52000);
  const chew = Math.floor(f / 3) % 2;
  const a = paintSitUp(p, c, {face: 'smug', faceState: {mouth: chew ? 'flat' : 'wavy'}, t: f / 30 + 2.4, seed: 5201, cheeks: chew ? 1 : 0.85, id: f === 0 ? 'B05-SH02 L0' : f === N - 1 ? 'B05-SH02 L50' : undefined});
  if (a) paintSparkle(p, 52100, [a.head[0], a.chin - 0.17 * a.headPx], 0.3 * a.headPx, 7 * (1 - span(f, 36, 46)), f);
});
