import type {Painter} from '../../kit/painter';
import {DEADPAN} from '../../kit/faces-edu41';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {V3} from '../../kit/space';
import {mikeItem, yaiItem} from '../figs';
import {rec} from '../measure';
import {strawLips, strawTop, sweatBeads, trackN, trackV, v3add} from '../motions';
import {defineEp57Plate, camAt, span, type CamMark} from '../plate';
import {paintMilkBox, paintRingSet} from '../set';

// B04-SH05 [1631, 1696) YAI "นมเด็กนะลูก": CAM-YAI-MC, linear creep right. She draws the box to her chest away from Mike (L 0–9; his open LEFT hand at the left edge closes on air at L 12), says her line without
// looking at him, the straw reaches her lips in the gap (L 34–50; `clench` + `bite` on the straw), the long slurp starts at L 60 (cheeks in). A small `smug` (one brow, corner of the mouth) before the straw. Red 0.80 on Mike's hand.
const ID = 'B04-SH05';
const A: CamMark = [0.75, 1.02, 0.85, 0, 1050, 800], B: CamMark = [0.8, 1.02, 0.8, 0, 1050, 800];
export const cam = (L: number) => camAt(A, B, span(L, 0, 64));
const UP_BOX: V3 = [0.74, 0.88, -0.52], CHEST_BOX: V3 = [0.66, 0.8, -0.7], LIPS_BOX: V3 = [0.66, 0.945, -0.7], GRIP: V3 = [0.05, 0.055, 0];
const REACH: V3 = [0.27, 0.97, -0.72];
export const paint = (p: Painter, L: number) => {
  const c = cam(L), box = trackV([[0, UP_BOX], [9, CHEST_BOX], [34, CHEST_BOX], [50, LIPS_BOX], [64, LIPS_BOX]], L);
  const straw = L >= 44, slurp = L >= 60, suck = slurp ? 1 : 0, tremble = L >= 12 ? 0.006 * Math.sin(L * 1.7) : 0;
  const face = {...DEADPAN, brow: 'quirk' as const, mouth: 'smirk' as const, suck: straw ? Math.max(suck, 0.02) : 0, look: [0.2, 0.6] as [number, number]};
  const items = [
    mikeItem(ID, {face: 'neutral', faceState: {brow: 'worry', eyes: 'wide', mouth: 'talk', open: 0.3, look: [0.9, 0.2]}, tint: {to: '#ff6a4a', u: 0.06 + 0.14 * 0.9}, fig: {lean: 0.44},
      rArm: {to: [-0.75, 0.78, -0.58], open: mittenThumbSide('right', 'back')}, lArm: {to: [REACH[0], REACH[1] + tremble, REACH[2]], ...(L < 12 ? {open: mittenThumbSide('left', 'palm')} : {fist: mittenThumbSide('left', 'palm')})}}),
    yaiItem(ID, {face: 'neutral', faceState: face, tint: {to: '#7a86d8', u: 0.1}, rArm: {to: [0.5, 0.8, -0.5], fist: mittenThumbSide('right', 'back')}, lArm: {to: v3add(box, GRIP), fist: mittenThumbSide('left', 'back')},
      held: (q, cc, an) => { sweatBeads(q, an, 3, 5810); if (straw) strawLips(q, an, cc, strawTop(box), slurp ? 1 : 0); }}),
    {at: [box[0], box[1], box[2] + 0.1] as V3, bias: -3.3, draw: (q: Painter, cc: typeof c) => paintMilkBox(q, cc, 6500, box, {shadow: false})},
  ];
  paintRingSet(p, c, {extra: items, behind: true, red: 0.8, crowd: false, milkBox: false, dipper: false, dipperAt: [-0.4, 0.72, -0.2], mikeChillies: 5, yaiChillies: 5, water: {level: 0.35, t: L}, rec: (kv) => rec(ID, kv)});
  void trackN;
};
export default defineEp57Plate(ID, {paper: '#27235a', paint});
