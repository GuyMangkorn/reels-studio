import type {Painter} from '../../kit/painter';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {V3} from '../../kit/space';
import {mikeItem} from '../figs';
import {rec} from '../measure';
import {heatFlush, strawLips, strawTop, trackN, trackV, v3add} from '../motions';
import {defineEp57Plate, camAt, span, type CamMark} from '../plate';
import {paintMilkBox, paintRingSet} from '../set';

// B05-SH04 [1910, 1980) "ส่วนไมค์ ได้นมเด็กไปหนึ่งกล่อง": CAM-MIKE-MC linear push. The box flies in from screen right (L 0–7) and Mike catches it with both hands against his chest (L 8), looks at it, sniffs (L 17–24), lifts it
// to his lips (L 36–52) and sips through the straw on "กล่อง" (from L 57; two pulls at 57 and 64), tears running (`crying`), flush 0.6. Last frame L 69. Red flood 0.30.
const ID = 'B05-SH04';
const A: CamMark = [-0.55, 1.28, 0.85, 4, 1000, 820], B: CamMark = [-0.58, 1.28, 0.78, 4, 1000, 820];
export const cam = (L: number) => camAt(A, B, span(L, 0, 69));
const CHEST: V3 = [-0.75, 0.9, -0.66], LIPS: V3 = [-0.75, 1.09, -0.7];
export const paint = (p: Painter, L: number) => {
  const c = cam(L), t = trackV;
  const box = t([[0, [0.1, 1.2, -0.45]], [7, CHEST], [36, CHEST], [52, LIPS], [69, LIPS]], L);
  const straw = L >= 50, pull = L >= 57 ? Math.max(0, Math.sin((L - 57) * 0.9)) : 0, sniff = L >= 17 && L < 24 ? 0.004 * Math.sin((L - 17) * 2.2) : 0;
  const rH = v3add(box, [-0.075, 0.025, 0.03]), lH = v3add(box, [0.075, 0.06, 0.03]);
  const rTo: V3 = L < 8 ? t([[0, [-0.95, 0.98, -0.6]], [7, rH]], L) : rH, lTo: V3 = L < 8 ? t([[0, [-0.5, 1.0, -0.6]], [7, lH]], L) : lH;
  const face = {brow: 'worry' as const, eyes: L >= 57 ? ('shut' as const) : ('half' as const), mouth: straw ? ('clench' as const) : ('frown' as const), tears: 1, look: [0, 0.8] as [number, number], suck: straw ? 0.02 + pull * 0.7 : 0};
  const items = [
    mikeItem(ID, {face: 'neutral', faceState: face, tint: {to: '#ff6a4a', u: 0.06 + 0.14 * 0.6}, off: [0, sniff, 0], rArm: {to: rTo, fist: mittenThumbSide('right', 'back')}, lArm: {to: lTo, fist: mittenThumbSide('left', 'back')}, held: (q, cc, an) => { heatFlush(q, an, 0.6); if (straw) strawLips(q, an, cc, strawTop(box), pull); }}),
    {at: [box[0], box[1], box[2] + 0.1] as V3, bias: -3.3, draw: (q: Painter, cc: typeof c) => paintMilkBox(q, cc, 6500, box, {shadow: false})},
  ];
  paintRingSet(p, c, {extra: items, behind: true, red: 0.3, crowd: false, milkBox: false, dipper: false, dipperAt: [-0.4, 0.72, -0.2], mikeChillies: 3, yaiChillies: 0, yaiEmpty: true, water: {level: 0}, rec: (kv) => rec(ID, kv)});
  void trackN;
};
export default defineEp57Plate(ID, {paper: '#27235a', paint});
