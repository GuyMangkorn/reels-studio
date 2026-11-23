import {FARM_WOMAN, POLE_CARRIER, castAt} from '../cast';
import {bran, paintFarm, paintFence, paintFencePostCluster} from '../farm';
import {armTo, cameraBetween, easeOut, mix, plate, slide, span} from '../plate';
import {paintBasket, paintCarryPole} from '../props';
import {ANIMALS, drawAnimal} from '../../kit/animals';
import {camPoint, camUnit} from '../../kit/ycam';
import type {V3} from '../../kit/space';

export const shot = plate('B05-SH01', '#cfe0e3', (p, f) => {
  const c = f <= 57
    ? cameraBetween([-1.65, 1.4, 3.3, 0, 1100, 880], [-1.11, 1.4, 3.3, 0, 1100, 880], span(f, 0, 57) ** 2)
    : f <= 74
      ? cameraBetween([-1.11, 1.4, 3.3, 0, 1100, 880], [-0.95, 1.4, 3.3, 0, 1100, 880], span(f, 57, 74))
      : cameraBetween([-0.95, 1.4, 3.3, 0, 1100, 880], [-0.85, 1.4, 3.3, 1, 1100, 880], easeOut(span(f, 74, 134)));
  const woman: V3 = [-2.3, 0, -0.2], dog: V3 = [3.8, 0.25, -2.6];
  const carrier: V3 = [-3.8 + f / 30, 0, -0.05];
  const phase = f / 22, t = f / 30;
  const scatter = (a: number, b: number) => Math.sin(Math.PI * span(f, a, b));
  const reach = Math.max(scatter(64, 90), scatter(104, 128));
  const hand = slide([-2.2, 0.98, -0.2], [-1.96, 1.3, -0.48], reach);
  const pole: V3 = [carrier[0] + 0.09, 1.42 + 0.02 * Math.cos(phase * 4 * Math.PI), carrier[2]];
  paintFarm(p, c, {t, frame: f, extra: [
    {at: dog, draw: (q, cc) => { const g = camPoint(cc, dog); if (g) drawAnimal(q, 39950, ANIMALS['dog-thai'], g, camUnit(cc, dog), {view: 'left', state: 'lie'}, t); }},
    {at: woman, draw: (q, cc) => castAt(q, cc, FARM_WOMAN, {at: woman, view: 'right', pose: 'P01', face: 'happy', t, hat: 'nonla', seed: 3808,
      fig: {lean: 0.08 * reach, rArm: armTo(cc, hand, [-2.1, 1.08, -0.3]), lArm: armTo(cc, [-2.38, 0.95, -0.23])},
      extraHeld: () => {
        paintBasket(q, cc, 64900, [-2.41, 0.59, -0.18], 'bran');
        if (reach > 0.55) bran(q, cc, 39960, [hand[0] + 0.03, hand[1] - mix(0.2, 0.04, reach), hand[2] - 0.05]);
      }})},
    {at: carrier, draw: (q, cc) => castAt(q, cc, POLE_CARRIER, {at: carrier, view: 'right', pose: 'P01', face: 'happy', t, hat: 'wrap', seed: 3809,
      fig: {walk: phase, stride: 0.72, rArm: armTo(cc, [pole[0] + 0.22, pole[1], pole[2]]),
        nod: [0, 0.04 * Math.sin(Math.PI * span(f, 64, 72))], head: f >= 64 && f <= 72 ? 'front' : 'right'},
      extraHeld: () => paintCarryPole(q, cc, 65400, pole)})},
  ]});
  paintFence(p, c);
  paintFencePostCluster(p, c);
});
