import {inspectorTalk} from '../talk';
import {INSPECTOR, castAt} from '../cast';
import {holdUpPinch, RIGHT_CARRY} from '../inspector';
import {armTo, cameraBetween, mix, plate, slide, smooth, span} from '../plate';
import {paintBundle} from '../props';
import {paintRat} from '../rat';
import {BOAST_MARK, LEDGE_Y, LEDGE_Z, paintXS, PIPE} from '../xs';
import type {V3} from '../../kit/space';

export const shot = plate('B02-SH01', '#cfdde6', (p, f) => {
  const c = f <= 46
    ? cameraBetween([0.4, 0.6, 11.2, 0, 3660, 890], [0.35, 0.6, 11, -1.5, 3660, 885], span(f, 0, 46))
    : cameraBetween([0.35, 0.6, 11, -1.5, 3660, 885], [0.3, 0.6, 10.8, -3, 3660, 872], span(f, 46, 92));
  const knot = RIGHT_CARRY; // R2-4: carried in the right hand (was at the shoulder, 1.29, with the hand on the hip)
  const sweep = smooth(span(f, 23, 33));
  paintXS(p, c, {section: true, t: f / 30, extra: [{at: BOAST_MARK, draw: (q, cc) => {
    castAt(q, cc, INSPECTOR, {at: BOAST_MARK, view: 'front', pose: 'P09', face: 'smug', t: f / 30, hat: 'pith', seed: 3801, faceState: inspectorTalk('B02-SH01', f), // L03
      fig: {lArm: armTo(cc, slide([0.54, 0.93, -0.94], [0.94, 1.36, -0.99], sweep)), rArm: holdUpPinch(cc, knot)},
      extraHeld: () => paintBundle(q, cc, {knot, along: [-0.2, -1, 0], across: [1, 0, 0], seed: 53180, len: 0.24})});
  }}], tunnel: (q, cc) => {
    const a: V3 = [mix(-2.2, -0.35, span(f, 0, 46)), LEDGE_Y, LEDGE_Z];
    paintRat(q, cc, {at: a, state: f < 46 ? 'trot' : f <= 70 ? 'sniff' : 'stand', ph: f / 11, tail: true, seed: 3810, tint: {to: '#8fa6b0', u: 0.12}});
    if (f >= 10) {
      const b = f < 34 ? [mix(-2.2, -0.95, span(f, 10, 34)), LEDGE_Y, LEDGE_Z] as V3
        : slide([-0.95, LEDGE_Y, LEDGE_Z], [PIPE[0], PIPE[1] - 0.19, PIPE[2] + 0.06], span(f, 34, 42));
      paintRat(q, cc, {at: b, state: f < 34 ? 'trot' : f < 42 ? 'hop' : f < 46 ? 'stand' : 'stand-look', ph: f / 11,
        tail: true, scale: 0.82, seed: 3830, shadow: f < 34 ? undefined : false});
    }
    if (f >= 5) paintRat(q, cc, {at: [mix(2.4, 1.05, span(f, 5, 35)), LEDGE_Y, LEDGE_Z], dir: -1,
      state: f < 35 ? 'trot' : f < 38 ? 'stand' : f < 50 || f > 70 ? 'sit-up' : 'look', ph: f / 12, tail: true, seed: 3850});
  }});
});
