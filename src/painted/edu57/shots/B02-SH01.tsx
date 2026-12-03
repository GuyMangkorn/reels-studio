import type {Painter} from '../../kit/painter';
import {syllableOpen} from '../../kit/activity-mouths';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {mikeItem} from '../figs';
import {rec} from '../measure';
import {D_MOUTH, D_MOUTH_H, D_REST, D_REST_H, dipperTrack, heatFlush, paintDipperHeld, paintSpoon, sweatBeads, trackN, trackV, v3norm, type DKey} from '../motions';
import {defineEp57Plate, camAt, span, type CamMark} from '../plate';
import {paintRingSet} from '../set';

// B02-SH01 [540, 672) MIKE "อึก อึก… หายแล้ว! …เอ๊ะ ไม่หาย!": CAM-MIKE-MC linear push. Spoon (RIGHT) at the mouth L 0–4 (the first "อึก" is the swallow), down to the plate by L 12; the dipper (LEFT, held low from the
// cut) to the mouth L 6–16, tilted 60° through L 16–38 (the gulp, eyes shut), back low at L 46; relief at L 44 (`relieved`), then the flush floods back and the eyes pop on "เอ๊ะ ไม่หาย!" (L 91–101), sweat from L 91.
const ID = 'B02-SH01';
const A: CamMark = [-0.8, 1.3, 0.8, -2, 1000, 800], B: CamMark = [-0.8, 1.3, 0.7, -2, 1000, 800];
export const cam = (L: number) => camAt(A, B, span(L, 0, 131));
const KEYS: DKey[] = [
  [0, D_REST, D_REST_H, 0, 0.9], [6, D_REST, D_REST_H, 0, 0.9], [16, D_MOUTH, D_MOUTH_H, 0.5, 0.9], [38, D_MOUTH, D_MOUTH_H, 1.15, 0.0], [46, D_REST, D_REST_H, 0, 0.0], [131, D_REST, D_REST_H, 0, 0.0],
];
const SPOON_MOUTH = [-0.9, 1.22, -0.68] as const, SPOON_PLATE = [-0.92, 0.9, -0.45] as const;
export const paint = (p: Painter, L: number) => {
  const c = cam(L), d = dipperTrack(KEYS, L), flush = trackN([[0, 0], [8, 0.6], [44, 0.2], [91, 0.7], [101, 1], [131, 1]], L);
  const sp = trackV([[4, [...SPOON_MOUTH]], [12, [...SPOON_PLATE]]], L), spH = v3norm(trackV([[4, [1, 0.1, -0.1]], [12, [0.85, -0.45, 0]]], L));
  const gulping = L >= 12 && L < 42, shock = L >= 91, talk = L >= 4 && L < 126 ? syllableOpen((L - 4) / 30, 5713) : 0;
  const face = shock ? {brow: 'up' as const, eyes: 'wide' as const, mouth: 'shout' as const, open: 0.5, look: [0, 0] as [number, number]}
    : gulping ? {brow: 'flat' as const, eyes: 'shut' as const, mouth: 'flat' as const, open: 0}
    : L >= 42 && L < 62 ? {brow: 'up' as const, browTo: 'flat' as const, browMix: 0.5, eyes: 'half' as const, mouth: 'smile' as const, look: [0, 0.1] as [number, number]}
    : {brow: 'up' as const, eyes: 'dot' as const, mouth: (L < 5 ? 'smile' : 'talk') as 'smile' | 'talk', open: L < 5 ? 0 : 0.1 + 0.4 * talk, look: [0, 0] as [number, number]};
  const items = [mikeItem(ID, {face: 'neutral', faceState: face, tint: {to: '#ff6a4a', u: 0.06 + 0.14 * flush},
    rArm: {to: [sp[0], sp[1], sp[2]], fist: mittenThumbSide('right', 'back')}, lArm: {to: d.grip, fist: mittenThumbSide('left', 'back')},
    held: (q, cc, an) => {
      paintSpoon(q, cc, 7200, sp, spH, L < 8);
      heatFlush(q, an, flush); if (L >= 91) sweatBeads(q, an, Math.min(6, 2 + Math.floor((L - 91) / 6)));
      paintDipperHeld(q, cc, 7100, d.grip, {h: d.h, tilt: d.tilt, water: d.water});
    }})];
  paintRingSet(p, c, {extra: items, behind: true, red: 0.45, crowd: false, dipper: false, mikeChillies: L < 5 ? 9 : 8, water: {level: 0.85, t: L}, rec: (kv) => rec(ID, kv)});
};
export default defineEp57Plate(ID, {paper: '#27235a', paint});
