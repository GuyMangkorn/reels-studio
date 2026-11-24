import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {TONGUE_FACES} from '../../kit/tongue-out';
import {fanTongue, saltDip} from '../../kit/fair-motions';
import {defineEp44Plate, camMove, chew, lerp3, ease} from '../plate';
import {C} from '../set';
import {lekItem, saucer, slice, speak, tent, yaiItem} from '../cast44';

// B02-SH05 [590, 721) "ลูกสาม… ลิ้นลุงเป็นหมูหมักแล้ว!": angled two-shot (LF-FACE v6 camera). Lek: pained chew and "ลูกสาม…" L 3–39, tongue out
// (A03) from L 39, A04 fan-tongue L 40–130 (down-strokes every 10 f), slice in his LEFT hand above the table. Yai behind at screen right: A05
// mitten salt-dip, cycle 72 f, dip contact L 24 and L 96, bite L 48 and L 120.
const ID = 'B02-SH05';
export const cam = camMove([-1.4, 1.2, 0.3, 40, 1200, 560, 0, -130], [-1.32, 1.2, 0.22, 40, 1200, 560, 0, -130], 131);
const rest: V3 = [-0.78, 0.8, -0.62], lekSlice: V3 = [-0.4, 0.97, -0.8];
export const fan = (L: number) => fanTongue({mouth: [-0.6, 1.1, -1.05], forward: [0, 0, 1], side: [-1, 0, 0], first: 40, last: 130, rest, gap: 0.11}, L);
export const dip = (L: number) => saltDip({saucer: [0.72, 0.995, -0.78], mouth: [0.6, 1.08, -0.98], chest: [0.62, 0.98, -0.84], dip: 24}, L);
export const paint = (p: Painter, L: number) => {
  const f = fan(L), d = dip(L), tongue = L >= 39;
  const talk = speak(L, 3, 39, 4521, 0.5), talk2 = speak(L, 66, 126, 4522, 0.25);
  const via = lerp3([-0.8, 0.86, -0.98], f.elbow, ease(f.on, 0, 1));
  const items = [
    yaiItem(ID, {faceState: {look: [-0.2, 0.6], mouth: 'flat', open: d.key === 'bite' ? 0.3 : d.key === 'chew' ? chew(L, 0, 999, 12, 0.18) : 0}, opts: {facing: [0, 1], view: undefined, tint: {to: C.glow, u: 0.06}},
      lArm: {to: [0.72, 0.98, -0.8], fist: -1}, rArm: {to: d.at, fist: 1},
      held: (q, cc) => { saucer(q, cc, 4525, [0.74, 0.968, -0.77]); slice(q, cc, 4527, [d.at[0] + 0.02, d.at[1] + 0.03, d.at[2] + 0.02]); }}),
    lekItem(ID, {face: tongue ? 'neutral' : 'ouch', faceState: tongue ? {...TONGUE_FACES.lek, open: Math.max(0.75, 0.75 + talk2)} : {mouth: talk > 0.02 ? 'talk' : 'clench', open: talk || chew(L, 0, 39, 9, 0.2), eyes: 'half'}, tongue: tongue ? 'lek' : undefined,
      rArm: {to: f.hand, via, open: f.on > 0.3 ? mittenThumbSide('right', 'back') : undefined, fist: f.on > 0.3 ? undefined : mittenThumbSide('right', 'back')}, lArm: {to: lekSlice, fist: -1},
      held: (q, cc) => slice(q, cc, 4515, [lekSlice[0], lekSlice[1] + 0.04, lekSlice[2] + 0.02])}),
  ];
  tent(p, cam(L), ID, items, {saucerOnTable: false, lekCounts: [0, 0, 4, 8, 8], yaiCounts: [0, 8, 8, 8, 8]});
};
export default defineEp44Plate(ID, {paper: C.sky, paint});
