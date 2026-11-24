import type {Painter} from '../../kit/painter';
import {TONGUE_FACES} from '../../kit/tongue-out';
import {defineEp44Plate, camMove, ease} from '../plate';
import {C} from '../set';
import {speak, tent, yaiItem} from '../cast44';

// B04-SH03 [1160, 1310) "ยายก็แสบลูก… แค่ยายไม่พัด": Yai close, turns 30° to her right toward Lek (screen left) L 0–10 while starting the
// line (talk L 3–52, calm), calm pink tongue (A03 'yai') in the pause L 56–86, in by L 92, "แค่ยายไม่พัด" L 93–138 with a small closed smile,
// hold to L 149. Both hands in the lap (out of frame). No salt in frame.
const ID = 'B04-SH03';
export const cam = camMove([0.45, 1.13, 0.7, 0, 1400, 560], [0.47, 1.13, 0.6, 0, 1400, 560], 150);
export const paint = (p: Painter, L: number) => {
  const turn = ease(L, 0, 10) * 30 * Math.PI / 180, facing: [number, number] = [-Math.sin(turn), Math.cos(turn)];
  const tongue = L >= 56 && L < 88, t1 = speak(L, 3, 52, 4581, 0.4), t2 = speak(L, 93, 138, 4582, 0.3);
  // look +0.5: in this quarter view the look is face-local; -0.5 put the pupils to screen right (r5 sheet)
  const fs = tongue ? {...TONGUE_FACES.yai, look: [0.5, 0] as [number, number]}
    : {look: [0.5, 0] as [number, number], mouth: (t1 || t2) > 0.02 ? 'talk' as const : L >= 92 ? 'smile' as const : 'flat' as const, open: t1 || t2 || (L >= 92 ? 0.03 : 0)};
  tent(p, cam(L), ID, [
    yaiItem(ID, {face: L >= 92 ? 'happy' : 'neutral', faceState: fs, tongue: tongue ? 'yai' : undefined, // from L 10 the turn is done: the explicit front-left quarter (30°) so the A03 tongue follows the turned mouth (with `facing` it sat off the lips)
      ...(L >= 10 ? {fig: {quarter: 'left' as const, quarterDeg: 30}, opts: {tint: {to: C.glow, u: 0.06}}} : {opts: {facing, view: undefined, tint: {to: C.glow, u: 0.06}}}),
      lArm: {to: [0.72, 0.6, -0.82], fist: -1}, rArm: {to: [0.5, 0.6, -0.82], fist: 1}}),
  ], {saucerOnTable: false, yaiCounts: [0, 0, 0, 0, 0], lekCounts: [0, 0, 0, 0, 1]});
};
export default defineEp44Plate(ID, {paper: C.sky, paint});
