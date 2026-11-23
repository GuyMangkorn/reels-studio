import {INSPECTOR, castAt} from '../cast';
import {armTo, cameraBetween, mix, plate, slide, smooth, span} from '../plate';
import {paintBundle, paintCloth, paintCoin} from '../props';
import {paintRat, type RatState} from '../rat';
import {LEDGE_Y, LEDGE_Z, paintXS} from '../xs';
import {paintBox} from '../../kit/world';
import type {V3} from '../../kit/space';

const RAT_X = [1, 1.4, 2, 2.18, 2.4, 2.6, 2.7, 3.2, 3.64, 4.14, 4.59, 5.15, 5.84, 6.8];

export const shot = plate('B06-SH01', '#cfdde6', (p, f) => {
  const c = f < 104
    ? cameraBetween([2, -1.6, 6, 0, 2400, 700], [3, -1.6, 6, 0, 2400, 700], span(f, 0, 104))
    : f < 163
      ? cameraBetween([3, -1.6, 6, 0, 2400, 700], [5.6, 0.6, 11.2, 0, 3660, 890], smooth(span(f, 104, 163)))
      : cameraBetween([5.6, 0.6, 11.2, 0, 3660, 890], [5.6, 0.6, 11, 0, 3660, 885], span(f, 163, 244));
  // R2-13 (W5.2 round 2): the ledger rests on his left hand under its lower corner, elbow out by the ribs (was: arm folded behind the torso, no hand).
  const at: V3 = [6.75, 0, -0.7], book: V3 = [6.93, 1.18, -0.64];
  const knot = slide([6, 1.35, -1.08], [6.25, 0.77, -0.75], smooth(span(f, 193, 205)));
  const tip = easeCoin(f);
  const coin = slide([6.2, 0.95, -0.8], [6.3, 0.761, -0.7], tip);
  const extra = [
    {at, draw: (q: typeof p, cc: typeof c) => castAt(q, cc, INSPECTOR, {at, t: Math.min(f, 175) / 30, face: f < 168 ? 'worried' : 'tired',
      pose: 'P01', hat: 'pith', seed: 3802, fig: {rise: -0.03 * smooth(span(f, 163, 175)), lArm: armTo(cc, [book[0] - 0.02, book[1] - 0.125, book[2] + 0.02], [at[0] + 0.25, 0.96, at[2] - 0.04])},
      extraHeld: () => paintBox(q, cc, 68000, {x0: book[0] - 0.13, x1: book[0] + 0.1, y0: book[1] - 0.13, y1: book[1] + 0.12, z0: book[2] - 0.14, z1: book[2] - 0.02}, '#7f5944', {top: 0.09}, {ink: true})})},
    {at: [6.1, 0, -0.75] as V3, draw: (q: typeof p, cc: typeof c) => {
      paintBundle(q, cc, {knot, along: [0.63, mix(-0.25, 0.015, span(f, 197, 205)), -0.88], across: [1, 0.3, 0], len: 0.25, seed: 68200});
      paintCoin(q, cc, 68360, coin, {r: 0.016, tilt: Math.PI / 2 * (1 - tip)});
    }},
    ...Array.from({length: 12}, (_, i) => {
      const a = [6.1 + i % 4 * 0.23, 0.015, -0.55 - Math.floor(i / 4) * 0.21] as V3;
      return {at: a, draw: (q: typeof p, cc: typeof c) => paintBundle(q, cc, {knot: a, along: [0.75, 0.015, 0.4 * Math.cos(i)], across: [0, 0, 1], seed: 68500 + 120 * i, tag: i % 3 === 0, len: 0.185, n: 6})};
    }),
  ];
  // Through the level truck the desk, inspector and pavement bundles are all outside the camera gate.
  const streetVisible = f > 104;
  paintXS(p, c, {section: true, load: streetVisible ? 'heap' : 'bare', ledger: false, t: f / 30, extra: streetVisible ? extra : [], tunnel: (q, cc) => {
    paintCloth(q, cc, 70000, [1.26, LEDGE_Y + 0.002, LEDGE_Z]);
    RAT_X.forEach((x, i) => {
      const baby = i === 4 || i === 6;
      const yawning = i === 5 && f >= 91 && f <= 105;
      const state: RatState = i === 1 ? 'curl' : i === 2 ? 'sunbathe' : yawning ? 'yawn-stretch' : i === 5 ? 'stand' : i % 4 === 0 ? 'sniff' : i % 3 === 0 ? 'curl' : 'sit-up';
      paintRat(q, cc, {at: [x, LEDGE_Y, LEDGE_Z - 0.055 * (i % 3)], state, dir: i % 2 ? 1 : -1,
        ph: yawning ? span(f, 91, 105) / 2 : f / 40 + i * 0.37, tail: i % 3 !== 0, scale: baby ? 0.5 : 1,
        seed: 70400 + i * 140, cull: true, tint: {to: i === 2 ? '#fff1d2' : '#8fa6b0', u: i === 2 ? 0.25 : 0.1}});
    });
  }});
});

const easeCoin = (f: number) => span(f, 213, 217) ** 2;
