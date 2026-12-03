import type {Painter} from '../../kit/painter';
import {ell, hardFill, washAt} from '../../kit/draw';
import {paintTongueOut, TONGUE_FACES, facePoint} from '../../kit/tongue-out';
import {camUnit} from '../../kit/ycam';
import {mikeItem} from '../figs';
import {rec} from '../measure';
import {defineEp57Plate, mix, span} from '../plate';
import {paintRingSet} from '../set';
import {ycam} from '../looks';

// B02-SH02 [672, 706) "เพราะความเผ็ดของพริก": Mike pants, `tongue-out` `lek` (pink, eyes watering, flushed), head still; CAM-MOUTH-PUSH ease-in over
// 34 f (slow L 0–12, fast after) from z 0.55 to −0.35, near plane 0.05. The kit face has a tongue, not a cave: from L 18 a warm rose mouth grows
// from the mouth point until it fills the frame (no black), the tongue riding on its floor, hard cut to the inside view.
const ID = 'B02-SH02';
export const cam = (L: number) => { const u = span(L, 0, 33), e = u * u * (0.35 + 0.65 * u); return {...ycam(-0.75, 1.18, mix(0.55, -0.35, e), 0, 1000, 700), near: 0.05}; };
export const paint = (p: Painter, L: number) => {
  const c = cam(L), grow = span(L, 14, 33);
  const items = [mikeItem(ID, {face: 'neutral', faceState: {...TONGUE_FACES.lek, sweat: true}, tint: {to: '#ff6a4a', u: 0.2},
    rArm: {to: [-0.98, 0.76, -0.42]}, lArm: {to: [-0.52, 0.76, -0.42]},
    held: (q, cc, an, u) => {
      paintTongueOut(q, an, {variant: 'lek', seed: 5717});
      if (grow <= 0) return;
      const m = facePoint(an, 0, 0.7), U = camUnit(cc, [-0.75, 1.13, -0.8]), r = (0.05 + 1.9 * grow ** 1.8) * U * 0.5;
      for (let k = 0; k < 5; k++) hardFill(q, 5740 + k, ['#b8506a', '#cf6078', '#df7488', '#e98a9a', '#f2a3ae'][k], ell(m[0], m[1] + k * r * 0.02, r * (1 - k * 0.12), r * 1.05 * (1 - k * 0.14), 28));
      washAt(q, 5750, '#fbc7cf', 120, ell(m[0] - r * 0.1, m[1] + r * 0.45, r * 0.5, r * 0.3, 16), 0.3, 0.2);
      void u;
    }})];
  paintRingSet(p, c, {extra: items, behind: true, red: 0.45, crowd: false, water: {level: 0.85}, rec: (kv) => rec(ID, kv)});
};
export default defineEp57Plate(ID, {paper: '#27235a', paint});
