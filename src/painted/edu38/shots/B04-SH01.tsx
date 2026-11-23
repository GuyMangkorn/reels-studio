import {INSPECTOR, castAt} from '../cast';
import {paintEdge} from '../edge';
import {cameraBetween, mix, plate, smooth, span} from '../plate';
import {paintRat} from '../rat';
import type {V3} from '../../kit/space';

export const shot = plate('B04-SH01', '#bcd6e4', (p, f) => {
  const c = f <= 53
    ? cameraBetween([-0.25, 0.3, 1.3, 0, 1100, 700], [-0.2, 0.31, 1.2, 2, 1100, 700], span(f, 0, 53))
    : cameraBetween([-0.2, 0.31, 1.2, 2, 1100, 700], [-0.15, 0.32, 1.1, 4, 1100, 700], span(f, 53, 130));
  const t = f / 30;
  paintEdge(p, c, {t});
  const walk = span(f, 0, 29);
  const at: V3 = [0.05, 0, mix(-5.8, -4.6, walk)];
  castAt(p, c, INSPECTOR, {at, view: 'front', pose: f >= 57 ? 'P12' : 'P01', face: f >= 55 ? 'surprised' : 'neutral', t, hat: 'pith', seed: 3807,
    fig: {walk: 2 * walk, stride: 1 - smooth(span(f, 24, 29))}});
  const entry = span(f, 32, 53), exit = span(f, 93, 114);
  const x = mix(mix(-1.2, -0.12, entry), 1.2, exit);
  paintRat(p, c, {at: [x, 0, 0.25], dir: 1, state: f < 53 || f >= 93 ? 'trot' : f < 56 ? 'stand' : 'stand-look',
    ph: f / 11, tail: false, seed: 39900, cull: true});
});
