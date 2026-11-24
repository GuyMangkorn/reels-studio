import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {defineEp44Plate, camMove, chew, ease, track3} from '../plate';
import {C} from '../set';
import {saucer, slice, speak, tent, yaiItem} from '../cast44';

// B03-SH03 [905, 1024) "จิ้มเกลือสิลูก… ยายว่ามันช่วย": Yai close, eyes on her slice; LEFT hand slides the saucer 10 cm toward Lek (screen
// left) and tips it (out L 8–20, hold L 20–34, back L 34–46), RIGHT mitten holds the slice at the chin; one slow bite in the pause L 46, chew;
// mouth-corner smile from L 70 ("ยายว่ามันช่วย" F971 = L 66). Mittens (camera 1.75 → 1.62 m).
const ID = 'B03-SH03';
export const cam = camMove([0.7, 1.13, 0.75, 0, 1400, 560], [0.68, 1.13, 0.62, 0, 1400, 560], 119);
const SAUCER: V3 = [0.72, 0.968, -0.78], OUT: V3 = [0.62, 0.975, -0.74];
export const paint = (p: Painter, L: number) => {
  const out = ease(L, 8, 20) * (1 - ease(L, 34, 46));
  const s = track3([[0, SAUCER], [20, OUT], [34, OUT], [46, SAUCER]], L);
  const sl = track3([[40, [0.61, 0.95, -0.88]], [46, [0.6, 1.03, -0.92]], [52, [0.61, 0.95, -0.88]]], L) // r5: slice centre at the chin (0.99), not over the lips;
  const talk = speak(L, 3, 114, 4571, 0.45), smile = ease(L, 70, 80);
  const open = L >= 45 && L < 48 ? 0.3 : talk > 0.02 ? talk : chew(L, 48, 64, 12, 0.14);
  tent(p, cam(L), ID, [
    yaiItem(ID, {face: smile > 0.5 ? 'happy' : 'neutral', faceState: {eyes: 'half', look: [-0.15, 0.45], mouth: talk > 0.02 ? 'talk' : smile > 0.5 ? 'smile' : 'flat', open: talk > 0.02 ? open : smile > 0.5 ? 0.04 : open},
      opts: {tint: {to: C.glow, u: 0.06}},
      lArm: {to: [s[0] - 0.01, s[1] + 0.012, s[2] - 0.02], fist: -1}, rArm: {to: sl, fist: mittenThumbSide('right', 'back')},
      held: (q, cc) => {
        // the tilt: the saucer drawn a touch lower on its Lek side reads as tipped; no salt leaves it (acceptance F925–939)
        saucer(q, cc, 4575, [s[0], s[1] - 0.006 * out, s[2]]);
        slice(q, cc, 4577, [sl[0] + 0.01, sl[1] + 0.035, sl[2] + 0.02], L >= 46);
      }}),
  ], {saucerOnTable: false, yaiCounts: [0, 0, 7, 8, 8], lekCounts: [0, 0, 0, 8, 8]});
};
export default defineEp44Plate(ID, {paper: C.sky, paint});
