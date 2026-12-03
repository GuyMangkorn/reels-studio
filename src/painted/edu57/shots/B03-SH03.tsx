import type {Painter} from '../../kit/painter';
import {ell, hardFill, inkLine} from '../../kit/draw';
import {DEADPAN} from '../../kit/faces-edu41';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {V3} from '../../kit/space';
import {camPoint, camUnit} from '../../kit/ycam';
import {yaiItem} from '../figs';
import {rec} from '../measure';
import {strawLips, strawTop, sweatBeads, trackN, trackV, v3add} from '../motions';
import {defineEp57Plate, camAt, chew, span, type CamMark} from '../plate';
import {paintMilkBox, paintRingSet} from '../set';

// B03-SH03 [1013, 1157) Yai's soap: CAM-YAI-MC linear push and arc. RIGHT hand rolls a rice ball at the basket (L 28–38), carries it to her mouth (L 38–56) and eats it, LEFT hand lifts the box to her lips
// (L 56–66), sips through the straw (L 66–90; `clench` + `bite` on the straw, cheeks in), box back on the table by L 108; eyes to screen left (Mike) from L 91. Small sweat beads. Cool fill on Yai, Mike's red glow and
// steam at the left edge only (Mike is outside this lens). Red flood 0.65.
const ID = 'B03-SH03';
const A: CamMark = [0.82, 1.05, 0.8, -8, 1100, 820], B: CamMark = [0.8, 1.05, 0.72, -10, 1100, 820];
export const cam = (L: number) => camAt(A, B, span(L, 0, 143));
const TABLE_BOX: V3 = [0.8, 0.72, -0.3], LIPS_BOX: V3 = [0.66, 0.945, -0.7];
const GRIP: V3 = [0.05, 0.055, 0.0];
export const paint = (p: Painter, L: number) => {
  const c = cam(L);
  const boxBase = trackV([[0, TABLE_BOX], [56, TABLE_BOX], [66, LIPS_BOX], [90, LIPS_BOX], [108, TABLE_BOX]], L);
  const lHand: V3 = L < 54 ? [0.76, 0.76, -0.45] : L < 58 ? trackV([[54, [0.76, 0.76, -0.45]], [58, v3add(TABLE_BOX, GRIP)]], L) : v3add(boxBase, GRIP);
  const roll = L >= 28 && L < 38, ballAt: V3 = trackV([[0, [0.37, 0.9, -0.52]], [28, [0.37, 0.9, -0.52]], [38, [0.37, 0.9, -0.52]], [56, [0.6, 1.05, -0.69]], [66, [0.5, 0.82, -0.5]], [90, [0.5, 0.82, -0.5]]], L);
  const rHand: V3 = roll ? [ballAt[0] + 0.012 * Math.cos((L - 28) * 1.3), ballAt[1] + 0.012 * Math.sin((L - 28) * 1.3), ballAt[2]] : ballAt;
  const straw = L >= 60 && L < 96, sipping = L >= 66 && L < 90;
  const jaw = L >= 56 && L < 66 ? chew(L, 56, 66, 8, 0.2) : L < 28 ? chew(L, 0, 28, 18, 0.15) : 0;
  const face = {...DEADPAN, mouth: 'flat' as const, open: jaw, chew: Math.min(1, jaw * 3.5), suck: straw ? (sipping ? 1 : 0.02) : 0, look: (L >= 91 ? [-0.9, 0] : L < 28 ? [0, 0.9] : [0.1, 0.5]) as [number, number],
};
  const items = [yaiItem(ID, {face: 'neutral', faceState: face, tint: {to: '#7a86d8', u: 0.1}, fig: {lean: L >= 28 && L < 56 ? -0.1 : 0},
    rArm: {to: rHand, via: L >= 66 ? ([0.36, 0.86, -0.7] as V3) : undefined, out: -1, fist: mittenThumbSide('right', 'back')}, lArm: {to: lHand, via: L >= 50 ? ([0.88, 0.78, -0.66] as V3) : undefined, out: 1, fist: mittenThumbSide('left', 'back')},
    held: (q, cc, an) => {
      sweatBeads(q, an, 2, 5810);
      if (straw) strawLips(q, an, cc, strawTop(boxBase), sipping ? 1 : 0);
      if (L >= 30 && L < 56) { // sticky-rice ball in the RIGHT mitten (grows while it is rolled)
        const k = Math.min(1, (L - 28) / 8), b = camPoint(cc, [rHand[0] - 0.01, rHand[1] + 0.035, rHand[2] + 0.03]), u = camUnit(cc, rHand);
        if (b) { hardFill(q, 5760, '#f4efe0', ell(b[0], b[1], 0.03 * u * (0.6 + 0.4 * k), 0.026 * u * (0.6 + 0.4 * k), 14)); inkLine(q, 5761, ell(b[0], b[1], 0.03 * u * (0.6 + 0.4 * k), 0.026 * u * (0.6 + 0.4 * k), 14), {weight: 0.9, color: '#a89c80'}); }
      }
    }}),
    {at: [boxBase[0], boxBase[1], boxBase[2] + 0.1] as V3, bias: -3.3, draw: (q: Painter, cc: typeof c) => paintMilkBox(q, cc, 6500, boxBase, {shadow: L < 62 || L > 100})}];
  paintRingSet(p, c, {extra: items, behind: true, red: 0.65, crowd: false, milkBox: false, dipper: false, mikeChillies: 6, yaiChillies: 7, water: {level: 0.55, t: L}, rec: (kv) => rec(ID, kv)});
  // Mike's red glow and a few steam wisps drifting in at the left edge (L >= 96)
  p.wash('#ff3a2a', 22 * 0.65, ell(-40, 880, 300, 620, 24), 0.9, 0.1);
  if (L >= 96) for (let k = 0; k < 4; k++) p.wash('#ffffff', 70 * Math.min(1, (L - 96) / 20) * (1 - k * 0.2), ell(30 + k * 40 + (L - 96) * 1.4, 760 - k * 90, 90 + k * 26, 60 + k * 18, 14), 0.5, 0.2);
  void trackN;
};
export default defineEp57Plate(ID, {paper: '#27235a', paint});
