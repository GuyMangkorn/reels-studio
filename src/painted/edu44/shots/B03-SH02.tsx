import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {TONGUE_FACES} from '../../kit/tongue-out';
import {saltDip} from '../../kit/fair-motions';
import {defineEp44Plate, camMove, ease, track3} from '../plate';
import {C} from '../set';
import {lekItem, saucer, slice, speak, tent, yaiItem} from '../cast44';

// B03-SH02 [812, 905) "ยาย! แข่งนะ ไม่ใช่กินข้าว!" OTS: Lek turns his torso 30° to his left toward Yai and the lens (L 0–8) and scolds, cheeks
// full; two slice waves L 33–60; talk L 61–88. Yai back view in the soft foreground, RIGHT hand dipping at the frame edge (A05, contact L 50).
const ID = 'B03-SH02';
void TONGUE_FACES;
// r2: the sheet camera (1.30, 1.30, -1.30), yaw -97 put Yai's head (the 4-head rig's 0.42 m head at 0.74 m) over Lek's whole figure. Moved 0.3 m
// back along Yai's side and turned to Lek: Yai's head at the left edge (x ≈ 50), Lek x ≈ 590; his turn is 40° (sheet 30°) so he still reads
// three-quarter toward the lens from this angle.
// r4 (coordinator, batch 2): Yai's dip hand was off the left edge (the saucer sits in front of her LEFT side, outside a camera looking along -x).
// Nudged 0.3 m back along her left shoulder, 0.1 m up, panned 14° toward the front, f 1150 -> 1050: the saucer lands left of her head
// (x ≈ 150), Lek's head x ≈ 800. Lek's own stool drew over his legs from behind (his card sorted 1 cm behind it): his card now sorts toward
// the lens so his body covers the stool top; Yai's the same (her stool was the big red cylinder in the foreground).
export const cam = camMove([1.45, 1.4, -1.75, -123, 1050, 560], [1.42, 1.4, -1.72, -122.5, 1050, 560], 93);
export const paint = (p: Painter, L: number) => {
  const turn = ease(L, 0, 8) * 40 * Math.PI / 180, facing: [number, number] = [Math.sin(turn), Math.cos(turn)];
  const wave = L >= 33 && L < 61 ? Math.sin(((L - 33) / 14) * Math.PI * 2) : 0;
  const hand = track3([[0, [-0.68, 0.98, -0.88]], [33, [-0.66, 1.18, -0.82]]], L), handW: V3 = [hand[0] + 0.05 * wave, hand[1] + 0.03 * Math.abs(wave), hand[2]];
  const talk = speak(L, 3, 88, 4501, 0.6);
  const dip = saltDip({saucer: [0.72, 0.995, -0.78], mouth: [0.6, 1.08, -0.98], chest: [0.62, 0.98, -0.84], dip: 50}, L);
  tent(p, cam(L), ID, [
    lekItem(ID, {sort: [-0.45, 0, -1.1], face: 'angry', faceState: {mouth: talk > 0.02 ? 'talk' : 'flat', open: talk, look: [0.3, 0]}, opts: {facing, view: undefined},
      rArm: {to: handW, via: [-0.8, 0.92, -0.92], fist: mittenThumbSide('right', 'back')}, lArm: {to: [-0.46, 0.56, -0.86], open: mittenThumbSide('left', 'back')},
      held: (q, cc) => slice(q, cc, 4505, [handW[0], handW[1] + 0.035, handW[2] + 0.02])}),
    yaiItem(ID, {sort: [0.8, 0, -1.2], opts: {facing: [0, 1], view: undefined, tint: {to: '#5a4a44', u: 0.25}}, lArm: {to: [0.72, 0.98, -0.8], fist: -1}, rArm: {to: dip.at, fist: 1},
      held: (q, cc) => { saucer(q, cc, 4511, [0.74, 0.968, -0.77]); slice(q, cc, 4512, [dip.at[0], dip.at[1] + 0.03, dip.at[2] + 0.02]); }}),
  ], {saucerOnTable: false, lekCounts: [0, 0, 4, 8, 8], yaiCounts: [0, 0, 8, 8, 8]});
};
export default defineEp44Plate(ID, {paper: C.sky, paint});
