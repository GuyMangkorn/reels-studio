import {mittenThumbSide} from '../../kit/hand-gestures';
import type {V3} from '../../kit/space';
import {fig, KIDS, LF_TENT_CAM} from '../looks';
import {defineEp44Plate, camMove, ease, lerp3, track3, chew} from '../plate';
import {C, SAUCER_TABLE} from '../set';
import {lekItem, mcItem, MC_AT, MC_MIC, paintMic, saucer, slice, speak, tent, yaiItem} from '../cast44';

// B01-SH03 [60, 130) "ห้าลูก ห้านาที… เริ่ม!" (EDU-EP44-SCENE-R1): the tent wide; MC raises his RIGHT arm on "เริ่ม" (L 44–50), mic at the lip
// corner; Lek takes a slice from stack 1 (L 50–62) and bites (L 64); Yai lifts the saucer to the chest (L 50–66). Children static, back view.
const ID = 'B01-SH03';
export const cam = camMove([0.6, 1.35, 2.6, 0, 900, 760], [0.7, 1.33, 2.2, 0, 900, 760], 70);
void LF_TENT_CAM;
const armDown: V3 = [MC_AT[0] - 0.2, 0.86, MC_AT[2] + 0.04], elbowDown: V3 = [MC_AT[0] - 0.21, 1.06, MC_AT[2] - 0.02];
const raise: V3 = [MC_AT[0] - 0.49, 1.64, MC_AT[2] + 0.02], elbowUp: V3 = [MC_AT[0] - 0.34, 1.44, MC_AT[2] + 0.02];
const lekRest: V3 = [-0.78, 0.8, -0.62], lekStack: V3 = [-0.72, 0.92, -0.42], lekMouth: V3 = [-0.64, 1.07, -0.9];
const yaiRest: V3 = [0.78, 0.79, -0.62], yaiChest: V3 = [0.75, 0.96, -0.8], yaiTray: V3 = [0.8, 0.78, -0.62];
export const paint = (p: import('../../kit/painter').Painter, L: number) => {
  const c = cam(L), up = ease(L, 44, 50);
  const lekHand = track3([[50, lekRest], [57, lekStack], [62, lekMouth]], L), took = L >= 57;
  const yaiHand = track3([[50, [SAUCER_TABLE[0] - 0.02, 0.77, SAUCER_TABLE[2] - 0.2]], [54, [SAUCER_TABLE[0], 0.77, -0.32]], [66, yaiChest]], L);
  const mcAt = MC_AT;
  const items = [
    lekItem(ID, {face: 'happy', faceState: {look: took ? [0, 0.5] : [0, 0.2], ...(L >= 64 ? {mouth: 'flat', open: chew(L, 64, 70, 8, 0.3)} : {})},
      rArm: {to: L < 50 ? lekRest : lekHand, fist: 1}, held: (q, cc) => took && slice(q, cc, 4415, [lekHand[0], lekHand[1] + 0.035, lekHand[2] + 0.02])}),
    yaiItem(ID, {faceState: {look: [0, 0.5]}, lArm: {to: L < 50 ? yaiRest : yaiHand, fist: -1}, rArm: {to: yaiTray},
      held: (q, cc) => L >= 52 && saucer(q, cc, 4425, [yaiHand[0] + 0.03, yaiHand[1] - 0.01, yaiHand[2] + 0.03])}),
    mcItem(ID, mcAt, {face: 'laugh', faceState: {mouth: 'shout', open: 0.15 + 0.6 * speak(L, 2, 66, 4431)},
      lArm: {to: MC_MIC(mcAt), fist: -1}, rArm: {to: lerp3(armDown, raise, up), via: lerp3(elbowDown, elbowUp, up), open: mittenThumbSide('right', up > 0.5 ? 'palm' : 'back')},
      held: (q, cc, _a, u) => paintMic(q, cc, MC_MIC(mcAt), mcAt, u)}),
    ...KIDS.slice(0, 2).map((def, i) => { const at: V3 = [[0.2, 1.0][i], 0, [1.05, 1.2][i]]; return {at, draw: (q: import('../../kit/painter').Painter, cc: import('../../kit/ycam').YCam) => fig(q, cc, def, {at, view: 'back', pose: 'P33', t: L / 30, seed: 4440 + i * 11, tint: {to: '#9a8070', u: 0.12}}, ID, `child ${i + 1}`)}; }),
  ];
  tent(p, c, ID, items, {saucerOnTable: L < 52, lekCounts: took ? [7, 8, 8, 8, 8] : [8, 8, 8, 8, 8]});
};
void C;
export default defineEp44Plate(ID, {paper: C.sky, paint});
