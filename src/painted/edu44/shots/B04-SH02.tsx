import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {TONGUE_FACES} from '../../kit/tongue-out';
import {defineEp44Plate, camMove, ease, lerp3, chew} from '../plate';
import {C} from '../set';
import {lekItem, mcItem, MC_MIC, paintMic, saucer, slice, tent, yaiItem} from '../cast44';

// B04-SH02 [1139, 1160) the bell: MC (moved beside Yai) closes his RIGHT mitten on Yai's LEFT wrist and lifts it (halfway at L 0, top at L 6);
// Yai seated, still chewing, RIGHT hand in her lap; Lek frozen at the left edge with half a slice in his mouth (shock). Wrist top 1.40 m, not the
// sheet's 1.62: a seated Yai's shoulder (≈ 0.93 m) + 2 bones (0.52 m) cannot reach 1.62 (hand-drawing §8 rule 4: stage to the reach).
const ID = 'B04-SH02';
void mittenThumbSide; void TONGUE_FACES;
export const cam = camMove([0.2, 1.3, 1.3, 0, 1150, 640], [0.2, 1.28, 1.2, 0, 1150, 640], 21);
const MC_HERE: V3 = [1.1, 0, -1.15];
const wristHalf: V3 = [0.8, 1.18, -1.02], wristTop: V3 = [0.8, 1.36, -1.06]; // Yai's hand point; her wrist sits 0.08 m below it
export const paint = (p: Painter, L: number) => {
  const c = cam(L), up = ease(L, 0, 6), wrist = lerp3(wristHalf, wristTop, up);
  const items = [
    lekItem(ID, {face: 'shock', faceState: {mouth: 'o', open: 0.35}, rArm: {to: [-0.78, 0.8, -0.62], fist: 1}, lArm: {to: [-0.42, 0.8, -0.62], fist: -1},
      held: (q, cc) => slice(q, cc, 4815, [-0.6, 1.06, -0.93])}),
    yaiItem(ID, {faceState: {look: [0, 0.1], mouth: 'flat', open: chew(L, 0, 21, 8, 0.22)}, lArm: {to: wrist, via: lerp3([0.8, 1.0, -1.04], [0.79, 1.17, -1.05], up), open: mittenThumbSide('left', 'palm')}, rArm: {to: [0.5, 0.62, -0.88], fist: 1}}),
    mcItem(ID, MC_HERE, {face: 'happy', faceState: {mouth: 'smile', look: [0, 0]}, sort: [1.1, 0, -0.5], cut: [1.1, 0.75, -0.75],
      lArm: {to: MC_MIC(MC_HERE), fist: -1}, rArm: {to: [wrist[0] + 0.01, wrist[1] - 0.08, wrist[2] + 0.06], via: lerp3([0.98, 1.0, -1.05], [1.0, 1.18, -1.05], up), fist: mittenThumbSide('right', 'back')},
      held: (q, cc, _a, u) => paintMic(q, cc, MC_MIC(MC_HERE), MC_HERE, u)}),
  ];
  tent(p, c, ID, items, {saucerOnTable: true, lekCounts: [0, 0, 0, 0, 1], yaiCounts: [0, 0, 0, 0, 0]});
};
void saucer;
export default defineEp44Plate(ID, {paper: C.sky, paint});
