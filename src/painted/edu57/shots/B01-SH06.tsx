import type {Painter} from '../../kit/painter';
import {syllableOpen} from '../../kit/activity-mouths';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {V3} from '../../kit/space';
import {mikeItem} from '../figs';
import {rec} from '../measure';
import {dipperTrack, paintDipperHeld, trackV, type DKey} from '../motions';
import {defineEp57Plate, camAt, span, type CamMark} from '../plate';
import {paintRingSet} from '../set';

// B01-SH06 [426, 540) MIKE "นมเด็กเหรอยาย? ผมมีน้ำทั้งถัง!": CAM-MIKE-3Q linear push. Mike seated, laughing; LEFT hand grips the dipper (picked from the rim at the cut) held up and out toward
// screen right at Yai's box (L 4–20), lifted like a trophy on "ผมมีน้ำทั้งถัง" (from L 57, top by L 68); RIGHT hand flat on his belly, patting with the laugh. Eyes on Yai (screen right)
// until L 50, then the lens. Bucket left side at the right edge. Red flood 0.25.
const ID = 'B01-SH06';
const A: CamMark = [-1.3, 1.35, 1.0, 18, 1000, 880, -2], B: CamMark = [-1.25, 1.35, 0.88, 17, 1000, 880, -2];
export const cam = (L: number) => camAt(A, B, span(L, 0, 113));
const KEYS: DKey[] = [
  [0, [-0.38, 1.4, -0.72], [0.95, 0.25, -0.1], -1.0, 0.9], [20, [-0.38, 1.42, -0.72], [0.95, 0.3, -0.1], -1.0, 0.9], [56, [-0.4, 1.4, -0.72], [0.9, 0.35, -0.1], -1.0, 0.9],
  [68, [-0.4, 1.52, -0.72], [0.5, 0.88, 0], -0.9, 0.9], [113, [-0.4, 1.52, -0.72], [0.5, 0.88, 0], -0.9, 0.9],
];
export const paint = (p: Painter, L: number) => {
  const c = cam(L), d = dipperTrack(KEYS, L);
  const belly = trackV([[0, [-0.8, 0.86, -0.66]]], L), pat = 0.018 * Math.max(0, Math.sin(L * 0.95)), talk = L >= 4 && L < 108 ? syllableOpen((L - 4) / 30, 5711) : 0;
  const items = [mikeItem(ID, {face: 'happy', faceState: {mouth: 'grin', open: 0.2 + 0.5 * talk, brow: 'up', eyes: L < 6 || (L > 20 && L < 56 && (L % 14) < 3) ? 'shut' : 'dot', look: L < 50 ? [0.9, -0.1] : [0, 0]}, tint: {to: '#ff6a4a', u: 0.1},
    rArm: {to: [belly[0], belly[1] + pat, belly[2]] as V3, open: mittenThumbSide('right', 'back')}, lArm: {to: d.grip, fist: mittenThumbSide('left', 'back')},
    held: (q, cc) => { paintDipperHeld(q, cc, 7100, d.grip, {h: d.h, tilt: d.tilt, water: d.water, drips: L >= 12 && L < 40 ? ((L - 12) % 12) / 12 : undefined}); }})];
  paintRingSet(p, c, {extra: items, behind: true, red: 0.25, crowd: false, dipper: false, water: {level: 0.9, t: L}, rec: (kv) => rec(ID, kv)});
};
export default defineEp57Plate(ID, {paper: '#27235a', paint});
