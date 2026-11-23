import {inspectorTalk} from '../talk';
import {FARM_WOMAN, INSPECTOR, castAt} from '../cast';
import {bran, paintFarm, paintFence} from '../farm';
import {depthOf, unproject} from '../looks';
import {leanOverFence} from '../inspector';
import {cameraBetween, mix, plate, smooth, span} from '../plate';
import {paintCoin} from '../props';
import {paintRat} from '../rat';
import {wInk} from '../../kit/world';
import type {V3} from '../../kit/space';

export const shot = plate('B05-SH02', '#cfe0e3', (p, f) => {
  const c = cameraBetween([1.75, 1.25, 4, 0, 1500, 760], [1.85, 1.32, 3.45, -3, 1650, 760], span(f, 60, 189) ** 2);
  c.y = mix(1.25, 1.32, smooth(span(f, 83, 100)));
  // Follow the feeding rat down within the cage while the camera stays at the raised eye height.
  c.hy -= 155 * smooth(span(f, 105, 189));
  // Near/far parallax gives the farm woman's nod room beside the inspector's profile.
  c.x -= 0.1 * smooth(span(f, 105, 165));
  const woman: V3 = [1, 0, -1], inspector: V3 = [2, 0, 2.45], rail: V3 = [1.66, 0.88, 2.04], palm: V3 = [1.60, 1.12, 2.32];
  const t = f / 30;
  paintFarm(p, c, {t, extra: [{at: woman, draw: (q, cc) => castAt(q, cc, FARM_WOMAN, {at: woman, t, view: 'front', face: 'happy', hat: 'nonla', seed: 3808,
    fig: {nod: [0, 0.06 * Math.sin(Math.PI * span(f, 165, 175))]}, tint: {to: '#cfe0e3', u: 0.15}})}]});
  paintFence(p, c);
  const rat: V3 = [1.3, 0.905, 2];
  bran(p, c, 66300, [1.44, 0.92, 2.04]);
  paintRat(p, c, {at: rat, dir: 1, state: f < 25 ? 'sniff' : f < 120 ? 'sit-up' : f < 135 ? 'stand' : 'nibble', ph: f / 10, tail: true, seed: 66000});
  for (let i = 0; i < 5; i++) {
    const x = 1.07 + i * 0.105;
    wInk(p, c, 66400 + i, [[x, 0.9, 2.08], [x, 1.19, 2.08]], {color: '#8b7447', weight: 1.4, closed: false});
  }
  wInk(p, c, 66410, [[1.07, 1.19, 2.08], [1.5, 1.19, 2.08]], {color: '#8b7447', weight: 2, closed: false});
  // R2-11: rail = the hip-high bamboo fence top (farm.ts paintFence, z 2.0, 0.88 m) 0.34 m ahead of him, so both hands rest on it in
  // front of his chest (was 1.85: right behind his body, the hands landed on his shoulder).
  const fig = leanOverFence(c, f, rail, palm);
  castAt(p, c, INSPECTOR, {at: inspector, t: f >= 4 && f <= 30 ? 4 / 30 : t, view: 'left', face: f < 32 ? 'surprised' : f < 50 ? 'shock' : 'worried',
    hat: 'pith', seed: 3802, fig, faceState: inspectorTalk('B05-SH02', f, {look: f >= 104 && f < 150 ? [0.15, 0.78] : [-0.64, f >= 150 ? 0.32 : 0.2], ...(f >= 174 ? {mouth: 'gasp', open: 0.26} : {})}), // L13
    extraHeld: (q, {lHand}) => {
      if (f < 96) return;
      const coin = unproject(c, [lHand[0] - 8, lHand[1] - 20], depthOf(c, palm));
      paintCoin(q, c, 66320, coin, {r: 0.016, tilt: 0.72});
    }});
});
