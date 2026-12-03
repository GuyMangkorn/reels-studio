import type {Painter} from '../../kit/painter';
import {syllableOpen} from '../../kit/activity-mouths';
import {DEADPAN} from '../../kit/faces-edu41';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {V3} from '../../kit/space';
import {mcItem, paintMic, yaiItem} from '../figs';
import {rec} from '../measure';
import {paintChain, sweatBeads, trackV, v3add} from '../motions';
import {defineEp57Plate, camAt, mix, span, type CamMark} from '../plate';
import {paintMilkBox, paintRingSet} from '../set';

// B05-SH03 [1872, 1910) "ทองเป็นของยายทอง…": CAM-YAI-MC linear push. The MC behind her (0.75, 0, −1.25) lowers the gold chain over her head with both hands (L 0–12, ends at her neck), lifts his hands away (L 12–24);
// her RIGHT hand pats the chain on her chest (L 12–18), her LEFT hand raises the fresh box from the tote (below the table line at entry) L 14–26, swings underarm toward screen left and lets go at L 36 (the box is in the air
// at the cut). Mike is outside this lens. The chain is the one warm glint. Red flood 0.30.
const ID = 'B05-SH03';
const A: CamMark = [0.8, 1.2, 0.95, -3, 1000, 820], B: CamMark = [0.78, 1.2, 0.85, -3, 1000, 820];
export const cam = (L: number) => camAt(A, B, span(L, 0, 37));
const MC_P: V3 = [1.08, 0, -1.1], GRIP: V3 = [0.05, 0.055, 0];
const NECK_R: V3 = [0.55, 1.0, -0.82], NECK_L: V3 = [0.75, 1.0, -0.82];
export const paint = (p: Painter, L: number) => {
  const c = cam(L), t = trackV;
  const hR = t([[0, [0.85, 1.4, -0.95]], [12, NECK_R], [24, [0.88, 1.38, -1.0]]], L), hL = t([[0, [1.13, 1.4, -0.95]], [12, NECK_L], [24, [1.16, 1.38, -1.0]]], L);
  const pat = t([[12, [0.58, 0.9, -0.74]], [15, [0.62, 0.86, -0.74]], [18, [0.58, 0.9, -0.74]], [24, [0.5, 0.78, -0.55]]], L);
  const hand = t([[0, [0.82, 0.55, -0.85]], [14, [0.82, 0.55, -0.85]], [26, [0.75, 0.9, -0.6]], [36, [0.55, 0.98, -0.62]], [37, [0.5, 1.0, -0.6]]], L);
  const box: V3 = L < 36 ? v3add(hand, GRIP, -1) : t([[36, v3add(hand, GRIP, -1)], [37, [0.3, 1.1, -0.55]]], L);
  const talk = L >= 4 && L < 36 ? syllableOpen((L - 4) / 30, 5733) : 0, ease = Math.min(1, Math.max(0, (L - 12) / 4));
  const chainA: V3 = [mix(hR[0], NECK_R[0], ease), mix(hR[1], NECK_R[1], ease), mix(hR[2], NECK_R[2], ease)], chainB: V3 = [mix(hL[0], NECK_L[0], ease), mix(hL[1], NECK_L[1], ease), mix(hL[2], NECK_L[2], ease)];
  const mic: V3 = [MC_P[0] + 0.06, 1.33, MC_P[2] + 0.2];
  const items = [
    yaiItem(ID, {face: 'neutral', faceState: {...DEADPAN, mouth: 'flat', look: L < 14 ? [0, 0.6] : L < 30 ? [0, 0.2] : [-0.9, 0.2]}, tint: {to: '#7a86d8', u: 0.1},
      rArm: {to: pat, open: mittenThumbSide('right', 'back')}, lArm: {to: v3add(box, GRIP), ...(L < 36 ? {fist: mittenThumbSide('left', 'back')} : {open: mittenThumbSide('left', 'palm')})},
      held: (q, cc, an) => {
        sweatBeads(q, an, 3, 5810);
        if (L >= 12) paintChain(q, cc, 5700, NECK_R, NECK_L, 0.2);
        if (L >= 14) paintMilkBox(q, cc, 6500, box, {shadow: false});
      }}),
    mcItem(ID, {face: 'laugh', faceState: {mouth: 'shout', open: 0.1 + 0.5 * talk, eyes: 'dot', look: [0, 0.5]}, tint: {to: '#ffb878', u: 0.06}, rArm: {to: hR, fist: mittenThumbSide('right', 'back')}, lArm: {to: hL, fist: mittenThumbSide('left', 'back')},
      held: (q, cc) => { if (L < 14) paintChain(q, cc, 5700, chainA, chainB, 0.1 + 0.1 * ease); void paintMic; void mic; }}, MC_P),
  ];
  paintRingSet(p, c, {extra: items, behind: true, red: 0.3, crowd: false, milkBox: false, dipper: false, dipperAt: [-0.4, 0.72, -0.2], mikeChillies: 3, yaiChillies: 0, yaiEmpty: true, water: {level: 0}, rec: (kv) => rec(ID, kv)});
};
export default defineEp57Plate(ID, {paper: '#27235a', paint});
