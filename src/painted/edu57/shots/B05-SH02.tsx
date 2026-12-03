import type {Painter} from '../../kit/painter';
import {syllableOpen} from '../../kit/activity-mouths';
import {ell, hardFill, inkLine} from '../../kit/draw';
import {DEADPAN} from '../../kit/faces-edu41';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {PEOPLE} from '../../kit/people';
import type {V3} from '../../kit/space';
import {camPoint, camUnit} from '../../kit/ycam';
import {mcItem, mikeItem, paintMic, yaiItem} from '../figs';
import {rec} from '../measure';
import {sweatBeads, trackV, v3add} from '../motions';
import {defineEp57Plate, camAt, chew, span, type CamMark} from '../plate';
import {paintRingSet} from '../set';

// B05-SH02 [1780, 1872) MC "ยายทองหมดจาน! ชนะ!": CAM-WIN (lens y 1.45 = Yai's head top = the bucket rim), linear push. The MC stands behind Yai (1.20, 0, −1.05), mic in his LEFT fist; his RIGHT hand reaches in (L 24–34), grips her
// LEFT wrist and lifts it overhead (L 36–60: wrist to 1.30 m, her reach 0.43 m; the sheet's 1.45 m is out of her arm). Yai stays seated chewing, deadpan, empty plate; RIGHT hand flat on the table. Mike at left, head bowed,
// crying, forearms on the table edge, shoulders shaking. The bucket is empty. Red flood 0.30. A fist is repainted over her wrist (the MC is drawn behind her).
const ID = 'B05-SH02';
const A: CamMark = [0.15, 1.45, 2.1, 0, 950, 900], B: CamMark = [0.15, 1.45, 1.9, 0, 950, 900];
export const cam = (L: number) => camAt(A, B, span(L, 0, 91));
const MC_P: V3 = [1.2, 0, -1.05];
const mic: V3 = [MC_P[0] + 0.06, 1.33, MC_P[2] + 0.2];
export const paint = (p: Painter, L: number) => {
  const c = cam(L), t = trackV;
  const wrist = t([[0, [0.8, 0.8, -0.7]], [24, [0.8, 0.8, -0.7]], [36, [0.86, 1.02, -0.74]], [60, [0.88, 1.3, -0.82]], [91, [0.88, 1.3, -0.82]]], L);
  const mcHand = t([[0, [1.12, 0.95, -0.95]], [24, [1.12, 0.95, -0.95]], [34, [wrist[0], wrist[1] - 0.05, wrist[2] + 0.02]]], L);
  const grip: V3 = L < 34 ? mcHand : [wrist[0], wrist[1] - 0.05, wrist[2] + 0.02];
  const talk = L >= 4 && L < 86 ? syllableOpen((L - 4) / 30, 5732) : 0, jaw = chew(L, 0, 91, 18, 0.2), shake = 0.008 * Math.sin(L * 1.9);
  const items = [
    mikeItem(ID, {face: 'crying', faceState: {open: 0.4}, tint: {to: '#ff6a4a', u: 0.1}, fig: {headPitch: 0.4, headCock: 3}, off: [0, shake, 0],
      rArm: {to: [-0.95, 0.78, -0.45], open: mittenThumbSide('right', 'back')}, lArm: {to: [-0.55, 0.78, -0.45], open: mittenThumbSide('left', 'back')}}),
    yaiItem(ID, {face: 'neutral', faceState: {...DEADPAN, mouth: 'flat', open: jaw, chew: Math.min(1, jaw * 3.5), look: [0, 0]}, tint: {to: '#7a86d8', u: 0.1},
      rArm: {to: [0.5, 0.8, -0.5], open: mittenThumbSide('right', 'back')}, lArm: {to: wrist, open: mittenThumbSide('left', 'palm')},
      held: (q, cc, an) => {
        sweatBeads(q, an, 3, 5810);
        if (L >= 30) { // the MC's RIGHT fist over her wrist
          const b = camPoint(cc, grip), u = camUnit(cc, grip);
          if (b) { hardFill(q, 5780, PEOPLE['man-shaved'].head.skin, ell(b[0], b[1], 0.05 * u, 0.045 * u, 14)); inkLine(q, 5781, ell(b[0], b[1], 0.05 * u, 0.045 * u, 14), {weight: 1.1, color: '#6a4a3a'}); for (let k = -1; k <= 1; k++) inkLine(q, 5782 + k, [[b[0] - 0.045 * u, b[1] + k * 0.014 * u], [b[0] + 0.045 * u, b[1] + k * 0.014 * u]], {closed: false, weight: 0.7, color: '#6a4a3a'}); }
        }
      }}),
    mcItem(ID, {face: 'laugh', faceState: {mouth: 'shout', open: 0.15 + 0.6 * talk, eyes: 'dot', look: [0, 0.1]}, tint: {to: '#ffb878', u: 0.06},
      lArm: {to: mic, via: [MC_P[0] + 0.2, 1.08, MC_P[2] + 0.12], fist: mittenThumbSide('left', 'back')}, rArm: {to: grip, fist: mittenThumbSide('right', 'back')}, held: (pp, cc) => paintMic(pp, cc, mic)}, MC_P),
  ];
  paintRingSet(p, c, {extra: items, behind: true, red: 0.3, crowd: false, dipper: false, dipperAt: [-0.4, 0.72, -0.2], mikeChillies: 3, yaiChillies: 0, yaiEmpty: true, water: {level: 0}, rec: (kv) => rec(ID, kv)});
  void v3add;
};
export default defineEp57Plate(ID, {paper: '#27235a', paint});
