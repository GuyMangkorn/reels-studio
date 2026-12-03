import type {Painter} from '../../kit/painter';
import {syllableOpen} from '../../kit/activity-mouths';
import {DEADPAN} from '../../kit/faces-edu41';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {V3} from '../../kit/space';
import {mikeItem, yaiItem} from '../figs';
import {rec} from '../measure';
import {heatFlush, paintDipperHeld, sweatBeads, trackN, trackV, v3add} from '../motions';
import {defineEp57Plate, camAt, ease, mix, span, type CamMark} from '../plate';
import {paintMilkBox, paintRingSet} from '../set';

// B04-SH04 [1554, 1631) MIKE "ยาย! แบ่งผมอึกนึงครับ!": CAM-TWO, a quick ease-out pull back L 3–15 (the lunge pushes the frame) then a creep. Mike lets go of the dipper at L 5 (it tumbles to the table, lying at
// (−0.40, 0.72, −0.20) from L 10), leans 20° → 25° toward Yai (L 6–18; he is already at 20° from the offer in B03-SH04, which keeps the held-out dipper within his arm: at 0° it is 1.07 x bone) and reaches his LEFT hand open toward her box, short of it, fingers trembling once at L 41; RIGHT hand braced on the table. Yai lifts her box
// away in her LEFT hand (L 15–27) and goes on eating. Red flood 0.80, level 0.35.
const ID = 'B04-SH04';
const A: CamMark = [-0.1, 1.25, 1.55, 0, 1000, 880], B: CamMark = [-0.1, 1.25, 1.65, 0, 1000, 880];
export const cam = (L: number) => camAt(A, B, 0.8 * ease(L, 3, 15) + 0.2 * span(L, 15, 76));
const OFFER: V3 = [0.06, 1.28, -0.7], REACH: V3 = [0.27, 0.97, -0.72], H: V3 = [1, -0.05, 0];
const TABLE_BOX: V3 = [0.8, 0.72, -0.3], UP_BOX: V3 = [0.74, 0.88, -0.52], GRIP: V3 = [0.05, 0.055, 0];
export const paint = (p: Painter, L: number) => {
  const c = cam(L), lean = trackN([[0, 0.35], [6, 0.35], [18, 0.44], [77, 0.44]], L), talk = L >= 4 && L < 72 ? syllableOpen((L - 4) / 30, 5715) : 0;
  const tremble = L >= 41 && L < 52 ? 0.012 * Math.sin((L - 41) * 2.6) : 0;
  const hand: V3 = trackV([[0, OFFER], [5, OFFER], [18, REACH]], L);
  const lHand: V3 = [hand[0], hand[1] + tremble, hand[2]];
  const boxBase = trackV([[0, TABLE_BOX], [15, TABLE_BOX], [27, UP_BOX], [77, UP_BOX]], L);
  const fl = 0.9, flight = L >= 5 && L < 10, u = span(L, 5, 10);
  const bowl0: V3 = v3add(OFFER, H, 0.27), bowl1: V3 = [-0.4, 0.79, -0.2];
  const flightBowl: V3 = [mix(bowl0[0], bowl1[0], u), mix(bowl0[1], bowl1[1], u) + 0.25 * 4 * u * (1 - u), mix(bowl0[2], bowl1[2], u)];
  const items = [
    mikeItem(ID, {face: 'neutral', faceState: {brow: 'worry', eyes: 'wide', mouth: 'talk', open: 0.15 + 0.5 * talk, look: [0.9, 0.2]}, tint: {to: '#ff6a4a', u: 0.06 + 0.14 * fl}, fig: {lean},
      rArm: {to: [-0.95, 0.78, -0.58], open: mittenThumbSide('right', 'back')}, lArm: {to: lHand, ...(L < 5 ? {fist: mittenThumbSide('left', 'back')} : {open: mittenThumbSide('left', 'palm')})},
      held: (q, cc, an) => { heatFlush(q, an, fl); sweatBeads(q, an, 5); if (L < 5) paintDipperHeld(q, cc, 7100, lHand, {h: H, tilt: -0.7, water: 0.95}); }}),
    yaiItem(ID, {face: 'neutral', faceState: {...DEADPAN, mouth: 'flat', look: [0.1, 0.9]}, tint: {to: '#7a86d8', u: 0.1},
      rArm: {to: [0.5, 0.8, -0.5], fist: mittenThumbSide('right', 'back')}, lArm: {to: L < 12 ? [0.76, 0.76, -0.45] : v3add(boxBase, GRIP), fist: mittenThumbSide('left', 'back')}, held: (q, cc, an) => sweatBeads(q, an, 3, 5810)}),
    {at: [boxBase[0], boxBase[1], boxBase[2] + 0.1] as V3, bias: -3.3, draw: (q: Painter, cc: typeof c) => paintMilkBox(q, cc, 6500, boxBase, {shadow: L < 18})},
  ];
  if (flight) items.push({at: [0, 1, -0.4] as V3, bias: -3.3, draw: (q: Painter, cc: typeof c) => { paintDipperHeld(q, cc, 7300, [flightBowl[0] - 0.27, flightBowl[1], flightBowl[2]], {h: H, tilt: 2.4 * u, water: 0.3 * (1 - u)}); }});
  paintRingSet(p, c, {extra: items, behind: true, red: 0.8, crowd: false, milkBox: false, dipper: false, dipperAt: L >= 10 ? [-0.4, 0.72, -0.2] : undefined, mikeChillies: 5, yaiChillies: 5, water: {level: 0.35, t: L}, rec: (kv) => rec(ID, kv)});
};
export default defineEp57Plate(ID, {paper: '#27235a', paint});
