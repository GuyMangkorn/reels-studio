import {mittenThumbSide} from '../../kit/hand-gestures';
import {paintCanCrate} from '../../kit/fair-props';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import type {YCam} from '../../kit/ycam';
import {TONGUE_FACES} from '../../kit/tongue-out';
import {defineEp44Plate, camMove, ease, track, track3} from '../plate';
import {C} from '../set';
import {lekItem, mcItem, slice, speak, tent} from '../cast44';

// B05-SH01 [1310, 1406) "รางวัลปลอบใจ… สับปะรดกระป๋อง!": the MC carries the can crate (A07) in from screen left with both mittens on its left and
// right sides, elbows bent, and sets it beside Lek's tray: enter L 20, over the table L 40, base on the table L 66 (F1376, "กระป๋อง"), hands
// off L 66–80, MC out left by L 90. Lek sulks with half a slice and the tongue out (A03), eyes to the crate L 70–80, to the camera L 82, sad.
// Staging change: MC stands at (-1.15, 0, -0.85) at the set-down, not (-1.30, 0, -0.95): from there the crate sides were 0.81 m from his shoulders
// (past reach); his body shows at the left edge (x ≈ 60) while he is in.
const ID = 'B05-SH01';
export const cam = (L: number) => ({...camMove([-0.55, 1.32, 0.98, 0, 1450, 640, -8], [-0.58, 1.31, 0.92, 0, 1450, 640, -8], 96)(L), near: 0.05});
const BASE: V3 = [-0.85, 0.75, -0.58];
export const crateAt = (L: number): V3 => track3([[20, [-1.45, 0.93, -0.62]], [40, [-1.02, 0.92, -0.6]], [66, BASE]], L);
export const paint = (p: Painter, L: number) => {
  const b = crateAt(L), mx = track([[0, -1.9], [20, -1.55], [40, -1.2], [66, -1.15], [80, -1.2], [92, -1.95]], L), mcAt: V3 = [mx, 0, -0.85];
  const off = ease(L, 66, 80), side = (k: number): V3 => [b[0] + k * 0.24, b[1] + 0.1, b[2] + 0.12]; // mittens just outside the side walls at the front corners
  const rest = (k: number): V3 => [mx + k * 0.2, 0.85, -0.82];
  const hand = (k: number): V3 => { const s = side(k), r = rest(k); return [s[0] + (r[0] - s[0]) * off, s[1] + (r[1] - s[1]) * off, s[2] + (r[2] - s[2]) * off]; };
  const look: [number, number] = L >= 82 ? [0, 0] : L >= 70 ? [-0.6, 0.7] : [0, 0.4];
  const mc = mcItem(ID, mcAt, {face: 'happy', faceState: {mouth: 'talk', open: speak(L, 3, 91, 4611, 0.6), look: [0.6, 0.5]},
    rArm: {to: hand(-1), via: [mx - 0.3, 1.0, -0.8], fist: mittenThumbSide('right', 'back')}, lArm: {to: hand(1), via: [mx + 0.32, 1.0, -0.8], fist: mittenThumbSide('left', 'back')}});
  // the crate sorts in front of the MC's body (r7 sorted it behind: his torso covered it); the mittens sit outside its side walls
  const crate = {at: [b[0], 0.0, b[2] + 0.2] as V3, draw: (q: Painter, cc: YCam) => { if (L >= 18) paintCanCrate(q, cc, 4615, b); }};
  const c = cam(L);
  tent(p, c, ID, [
    lekItem(ID, {face: 'sad', faceState: {...TONGUE_FACES.lek, look, tears: 0}, tongue: 'lek',
      rArm: {to: [-0.48, 0.77, -0.62], fist: mittenThumbSide('right', 'back')}, lArm: {to: [-0.78, 0.55, -0.82], open: mittenThumbSide('left', 'back')},
      held: (q, cc) => slice(q, cc, 4605, [-0.46, 0.8, -0.6], true)}),
    ...(mx > -1.9 ? [mc] : []), crate,
  ], {saucerOnTable: false, crate: false, lekCounts: [0, 0, 0, 0, 1], yaiCounts: [0, 0, 0, 0, 0]});
};
export default defineEp44Plate(ID, {paper: C.sky, paint});
