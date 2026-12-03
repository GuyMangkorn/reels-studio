import type {Painter} from '../../kit/painter';
import {syllableOpen} from '../../kit/activity-mouths';
import {fanTongue} from '../../kit/fair-motions';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {paintTongueOut, TONGUE_FACES} from '../../kit/tongue-out';
import {mikeItem} from '../figs';
import {rec} from '../measure';
import {D_REST, D_REST_H, earSteam, heatFlush, MOUTH_MIKE, paintDipperHeld, sweatBeads} from '../motions';
import {defineEp57Plate, camAt, span, type CamMark} from '../plate';
import {paintRingSet} from '../set';

// B03-SH02 [941, 1013) MIKE "ร้อนไปถึงหูแล้วครับ!": CAM-MIKE-MC linear push. Tongue out (`lek`: tears, flush), RIGHT hand fans below the lips (A04 fanTongue, first stroke L 3, period 10), LEFT holds the dipper low at the
// table edge; two jets of white ear steam at L 31 and 43 (rising 0.3 m, fading over 18 f). Red flood 0.65, sweat, flush 1.0.
const ID = 'B03-SH02';
const A: CamMark = [-0.7, 1.32, 0.75, 0, 1000, 820], B: CamMark = [-0.72, 1.32, 0.68, 0, 1000, 820];
export const cam = (L: number) => camAt(A, B, span(L, 0, 71));
export const paint = (p: Painter, L: number) => {
  const c = cam(L), f = fanTongue({mouth: [MOUTH_MIKE[0], MOUTH_MIKE[1] - 0.1, MOUTH_MIKE[2]], forward: [0, 0, 1], side: [-1, 0, 0], first: 3, last: 999, period: 10, gap: 0.12}, L);
  const talk = L >= 4 && L < 68 ? syllableOpen((L - 4) / 30, 5712) : 0;
  const items = [mikeItem(ID, {face: 'neutral', faceState: {...TONGUE_FACES.lek, open: 0.55 + 0.25 * talk}, tint: {to: '#ff6a4a', u: 0.06 + 0.14},
    rArm: {to: f.hand, via: f.elbow, open: mittenThumbSide('right', 'back')}, lArm: {to: [D_REST[0] - 0.05, D_REST[1] - 0.04, D_REST[2]], fist: mittenThumbSide('left', 'back')},
    held: (q, cc, an) => {
      paintDipperHeld(q, cc, 7100, [D_REST[0] - 0.05, D_REST[1] - 0.04, D_REST[2]], {h: D_REST_H, tilt: 0, water: 0.1});
      paintTongueOut(q, an, {variant: 'lek', seed: 5890}); heatFlush(q, an, 1); sweatBeads(q, an, 5); earSteam(q, an, L, [31, 43]);
    }})];
  paintRingSet(p, c, {extra: items, behind: true, red: 0.65, crowd: false, dipper: false, mikeChillies: 6, yaiChillies: 8, water: {level: 0.55, t: L}, rec: (kv) => rec(ID, kv)});
};
export default defineEp57Plate(ID, {paper: '#27235a', paint});
