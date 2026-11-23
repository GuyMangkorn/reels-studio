import {paintBelief} from '../belief';
import {INSPECTOR, castAt} from '../cast';
import {paintEdge} from '../edge';
import {armPole, cameraBetween, plate, smooth, span} from '../plate';

export const shot = plate('B04-SH02', '#bcd6e4', (p, f) => {
  const c = cameraBetween([0.4, 1.45, -1.6, 0, 1300, 990], [0.4, 1.45, -2, -3, 1300, 990], smooth(span(f, 0, 123)));
  paintEdge(p, c);
  const a = castAt(p, c, INSPECTOR, {at: [0.05, 0, -4.6], pose: 'P01', view: 'front', t: f / 30, hat: 'pith', face: 'worried', seed: 3807,
    // R2-10: elbow solved down and forward under the chin hand (was folded back to the chest centre).
    faceState: {look: [0.38, 0.13 - 0.8 * smooth(span(f, 15, 21))]}, fig: {rArm: armPole(c, [0.01, 1.42, -4.55], [-0.3, -1, 0.5])}});
  if (a) paintBelief(p, f, [a.head[0], a.top]);
});
