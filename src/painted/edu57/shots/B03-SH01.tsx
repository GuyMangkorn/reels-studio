import type {Painter} from '../../kit/painter';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {V3} from '../../kit/space';
import {mikeItem} from '../figs';
import {rec} from '../measure';
import {D_MOUTH, D_MOUTH_H, D_REST, D_REST_H, dipperTrack, heatFlush, paintDipperHeld, sweatBeads, trackN, v3add, type DKey} from '../motions';
import {defineEp57Plate, camAt, span, type CamMark} from '../plate';
import {paintRingSet} from '../set';

// B03-SH01 [835, 941) "ซดเพิ่มอีกสามขัน": CAM-BUCKET-FG, bucket big in the right foreground seen from above its rim; Mike behind it stares at the dipper (L 4–55), nods (L 48–54), then dunks and gulps three times
// from L 57 (cycles of 15 f: bowl in the water, to the mouth at +9, back), the level 0.85 → 0.75 → 0.65 → 0.55 one step per dunk (L 63, 78, 93). Leaning 15° toward the bucket from L 40; RIGHT hand flat on the table.
// The dipper is its own set item drawn after the bucket so the bowl shows in the water. Red flood 0.65, flush 0.8.
const ID = 'B03-SH01';
// Boss feasibility change (W5.2, 3 Dec 2026): at the sheet's camera (0.55, 1.55, 0.55, yaw -43) the 0.73 m bucket (look lock) hides Mike's head and the gulps; this lens is moved to x 0.05, y 1.70, z 0.90, yaw -17 (Mike clear of the bucket's left edge, rim still seen from above).
const A: CamMark = [0.05, 1.7, 0.9, -17, 900, 880, -10], B: CamMark = [0.0, 1.7, 0.8, -19, 900, 880, -10];
export const cam = (L: number) => camAt(A, B, span(L, 0, 105));
const LEAN = 0.26, LEAN_DX: V3 = [0.13, -0.03, 0];
const level = (L: number) => trackN([[0, 0.85], [61, 0.85], [65, 0.75], [76, 0.75], [80, 0.65], [91, 0.65], [95, 0.55], [105, 0.55]], L);
const waterY = (lv: number) => 0.72 + 0.73 * (0.1 + 0.9 * lv);
const H_DUNK: V3 = [0.85, -0.45, 0.25];
const keys = (): DKey[] => {
  const k: DKey[] = [[0, D_REST, D_REST_H, 0, 0.9], [40, D_REST, D_REST_H, 0, 0.9]], lv = [0.85, 0.75, 0.65];
  const mouthGrip = v3add(D_MOUTH, LEAN_DX), dun = (y: number): V3 => [-0.35, y + 0.15, -0.52];
  [57, 72, 87].forEach((t0, i) => {
    k.push([t0, dun(waterY(lv[i])), H_DUNK, 0, 0.1], [t0 + 6, dun(waterY(lv[i] - 0.1)), H_DUNK, 0, 1], [t0 + 9, mouthGrip, D_MOUTH_H, 0.5, 1], [t0 + 12, mouthGrip, D_MOUTH_H, 1.15, 0.15]);
  });
  k.push([102, D_REST, D_REST_H, 0.3, 0.1], [105, D_REST, D_REST_H, 0, 0.1]);
  return k;
};
const KEYS = keys();
export const paint = (p: Painter, L: number) => {
  const c = cam(L), d = dipperTrack(KEYS, L), lean = trackN([[0, 0], [40, 0], [57, LEAN], [105, LEAN]], L);
  const inMouth = [66, 81, 96].some((t) => Math.abs(L - t) < 5), look: [number, number] = L < 55 ? [0.15 + 0.05 * Math.sin(L * 0.2), 0.85] : inMouth ? [0, 0] : [0.5, 0.6];
  const items = [
    mikeItem(ID, {face: 'neutral', faceState: {brow: L < 55 ? 'flat' : 'worry', eyes: inMouth ? 'shut' : L < 55 ? 'half' : 'dot', mouth: 'flat', look}, tint: {to: '#ff6a4a', u: 0.06 + 0.14 * 0.8}, fig: {lean},
      rArm: {to: [-1.0, 0.76, -0.5], open: mittenThumbSide('right', 'back')}, lArm: {to: d.grip, fist: mittenThumbSide('left', 'back')},
      held: (q, cc, an) => { heatFlush(q, an, 0.8); sweatBeads(q, an, 3); }}),
    {at: [-0.2, 1.3, -0.45] as V3, bias: -3.3, draw: (q: Painter, cc: typeof c) => { paintDipperHeld(q, cc, 7100, d.grip, {h: d.h, tilt: d.tilt, water: d.water}); }},
  ];
  paintRingSet(p, c, {extra: items, behind: true, red: 0.65, crowd: false, dipper: false, mikeChillies: 6, yaiChillies: 8, water: {level: level(L), t: L}, rec: (kv) => rec(ID, kv)});
};
export default defineEp57Plate(ID, {paper: '#27235a', paint});
