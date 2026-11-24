import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {TONGUE_FACES} from '../../kit/tongue-out';
import {fanTongue} from '../../kit/fair-motions';
import {defineEp44Plate, camAt, chew, smooth, track3, lerp3} from '../plate';
import {C} from '../set';
import {lekItem, saucer, slice, tent, yaiItem} from '../cast44';

// B04-SH01 [1024, 1139) the race: a lateral truck from Lek to Yai, x 0 on the pause at L 63 (x = -0.6 + 1.2·smooth(L/126), so the move ends at
// x 0.57 at L 114 instead of 0.60). Lek: bite L 4, A04 fan L 12–26 (tongue out), takes the next slice and bites L 32, fan L 40–56; stacks 2½ → 2
// at L 30. Yai: saucer in her LEFT hand; RIGHT takes the last slice (L 60–64), A05 dip contact L 70, raise L 75–95, in the mouth L 96–101.
const ID = 'B04-SH01';
export const cam = (L: number) => camAt([-0.6, 1.2, 0.5, 0, 1200, 640], [0.6, 1.2, 0.5, 0, 1200, 640], smooth(Math.min(1, L / 126)));
const mouth: V3 = [-0.62, 1.07, -0.9], tray: V3 = [-0.72, 0.92, -0.42], hold: V3 = [-0.7, 1.0, -0.88];
const fanAt = (L: number, first: number, last: number) => fanTongue({mouth: [-0.6, 1.1, -1.05], forward: [0, 0, 1], side: [-1, 0, 0], first, last, gap: 0.11}, L);
const yS: V3 = [0.72, 0.995, -0.78], yM: V3 = [0.6, 1.07, -0.95], yC: V3 = [0.62, 0.95, -0.84], yT: V3 = [0.66, 0.9, -0.42];
export const paint = (p: Painter, L: number) => {
  const path = track3([[0, hold], [4, mouth], [9, mouth], [26, mouth], [29, tray], [32, mouth], [60, mouth], [68, [-0.78, 0.8, -0.62]]], L);
  const fa = fanAt(L, 12, 26), fb = fanAt(L, 40, 56), f = fa.on >= fb.on ? fa : fb;
  const hand = lerp3(path, f.hand, f.on), via = lerp3([-0.82, 0.84, -0.98], f.elbow, f.on);
  const sliceOn = L < 7 || (L >= 28 && L < 35); // the slice stays at the lips for the bite frames, then the counter steps
  const tongue = (L >= 8 && L < 29) || (L >= 35 && L < 62);
  const yHand = track3([[60, yC], [64, yT], [70, yS], [75, [yS[0], yS[1] + 0.07, yS[2] + 0.02]], [95, [yM[0], yM[1] - 0.015, yM[2] + 0.05]], [101, [yM[0], yM[1] - 0.015, yM[2] + 0.05]], [110, yC]], L);
  const ySlice = L >= 64 && L < 99;
  tent(p, cam(L), ID, [
    lekItem(ID, {face: tongue ? 'neutral' : 'happy', faceState: tongue ? TONGUE_FACES.lek : {mouth: 'flat', open: chew(L, 4, 999, 7, 0.3)}, tongue: tongue ? 'lek' : undefined,
      rArm: {to: hand, via, open: f.on > 0.3 ? mittenThumbSide('right', 'back') : undefined, fist: f.on > 0.3 ? undefined : mittenThumbSide('right', 'back')}, lArm: {to: [-0.42, 0.8, -0.62], open: mittenThumbSide('left', 'back')},
      held: (q, cc) => sliceOn && slice(q, cc, 4835, [hand[0], hand[1] + 0.035, hand[2] + 0.02])}),
    yaiItem(ID, {faceState: {look: [0, 0.5], mouth: 'flat', open: L >= 96 && L < 101 ? 0.3 : chew(L, 0, 999, 12, 0.18)}, lArm: {to: [0.72, 0.98, -0.8], fist: -1}, rArm: {to: yHand, fist: 1},
      held: (q, cc) => { saucer(q, cc, 4845, [0.74, 0.968, -0.77]); if (ySlice) slice(q, cc, 4846, [yHand[0] + 0.02, yHand[1] + 0.03, yHand[2] + 0.02]); }}),
  ], {saucerOnTable: false, lekCounts: L < 30 ? [0, 0, 4, 8, 8] : [0, 0, 0, 8, 8], yaiCounts: L < 64 ? [0, 0, 0, 0, 1] : [0, 0, 0, 0, 0]});
};
export default defineEp44Plate(ID, {paper: C.sky, paint});
