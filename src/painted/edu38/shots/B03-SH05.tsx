import {CATCHER, ELDER, INSPECTOR, TOWNSWOMAN, castAt} from '../cast';
import {depthOf, unproject} from '../looks';
import {armTo, cameraBetween, easeOut, plate, slide, smooth, span} from '../plate';
import {paintBasket, paintBundle} from '../props';
import {paintXS} from '../xs';
import type {V3} from '../../kit/space';

export const shot = plate('B03-SH05', '#cfdde6', (p, f) => {
  const c = cameraBetween([2.6, 1.5, 1.6, 40, 1150, 850], [2.75, 1.5, 1.42, 41, 1150, 850], easeOut(span(f, 0, 36)));
  const t = f / 30;
  const elder: V3 = [3.55, 0, -1.1], woman: V3 = [4.35, 0, -1.1], catcher: V3 = [5.4, 0, -0.75], inspector: V3 = [6.65, 0, -1.3];
  const baskets = [slide(slide([5.37, 0.39, -0.53], [5.7, 0.86, -0.62], easeOut(span(f, 0, 8))), [6.10, 0.76, -0.77], span(f, 8, 12)),
    slide(slide([5.54, 0.44, -0.95], [5.71, 0.89, -1.05], easeOut(span(f, 0, 8))), [5.82, 0.76, -1.32], span(f, 8, 12))];
  paintXS(p, c, {section: false, t, load: 'row', ledger: false, extra: [
    ...([elder, woman] as const).map((at, i) => ({at, draw: (q: Parameters<typeof castAt>[0], cc: typeof c) => castAt(q, cc, i ? TOWNSWOMAN : ELDER,
      {at, t, view: 'right', pose: 'P10', face: i && f >= 18 ? 'happy' : 'smug', hat: i ? 'wrap' : undefined, seed: 3804 + i * 16,
        faceState: !i && f >= 9 && f <= 13 ? {eyes: 'shut', mouth: 'smirk'} : {look: i && f >= 14 ? [-0.75, 0] : [0.45, 0]},
        fig: {head: i && f >= 18 ? 'front' : 'right', headCock: 5 * Math.sin(Math.PI * span(f, i ? 14 : 5, i ? 26 : 14))},
        extraHeld: (r, a) => {
          const knot = unproject(cc, [(a.rHand[0] + a.lHand[0]) / 2, (a.rHand[1] + a.lHand[1]) / 2], depthOf(cc, at));
          paintBundle(r, cc, {knot, along: [0.12, -1, 0], across: [1, 0, 0], seed: 58700 + 140 * i, len: 0.25});
        }})})),
    {at: inspector, draw: (q, cc) => castAt(q, cc, INSPECTOR, {at: inspector, t, pose: 'P09', face: f < 10 ? 'smug' : 'happy', hat: 'pith', seed: 3802})},
    {at: catcher, draw: (q, cc) => {
      const grip = (a: V3): V3 => [a[0], a[1] + 0.4, a[2]];
      castAt(q, cc, CATCHER, {at: catcher, t, view: 'right', face: 'happy', hat: 'wrap', seed: 3803,
        fig: {lean: 0.14 * Math.sin(Math.PI * span(f, 0, 17)),
          rArm: armTo(cc, slide(grip(baskets[0]), [5.58, 0.91, -0.66], smooth(span(f, 12, 21)))),
          lArm: armTo(cc, slide(grip(baskets[1]), [5.49, 0.9, -0.9], smooth(span(f, 12, 21))))}});
    }},
    ...baskets.map((at, i) => ({at, bias: -0.18, draw: (q: Parameters<typeof castAt>[0], cc: typeof c) => paintBasket(q, cc, 60200 + i * 650, at)})),
  ]});
});
