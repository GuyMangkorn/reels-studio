import {INSPECTOR, castAt} from '../cast';
import {holdUpPinch, RIGHT_CARRY, shooFlick} from '../inspector';
import {depthOf, unproject} from '../looks';
import {armTo, cameraBetween, mix, plate, smooth, span} from '../plate';
import {paintBundle, paintCloth} from '../props';
import {paintRat} from '../rat';
import {BOAST_MARK, LEDGE_Y, LEDGE_Z, paintXS} from '../xs';
import type {V3} from '../../kit/space';

// R2-4 (W5.2 round 2): the bundle hangs from his right hand (was at the shoulder, 1.29, with the hand on the hip).
const KNOT = RIGHT_CARRY;

export const shot = plate('B02-SH02', '#cfdde6', (p, f) => {
  const c = f <= 65
    ? cameraBetween([0.3, 0.6, 10.8, -3, 3660, 872], [-0.6, -1.6, 6, 0, 2400, 700], smooth(span(f, 31, 65)))
    : cameraBetween([-0.6, -1.6, 6, 0, 2400, 700], [-0.62, -1.6, 5.85, 0, 2400, 700], span(f, 65, 140));
  const t = f / 30;
  paintXS(p, c, {section: true, t, extra: [{at: BOAST_MARK, draw: (q, cc) => {
    castAt(q, cc, INSPECTOR, {at: BOAST_MARK, view: 'front', pose: f <= 20 ? 'P05' : 'P09', face: 'smug', hat: 'pith', t, seed: 3801,
      fig: {rArm: holdUpPinch(cc, KNOT), lArm: f >= 20 && f <= 28 ? shooFlick(cc, f - 20) : f < 20 ? armTo(cc, [0.94, 1.36, -0.99]) : undefined},
      extraHeld: () => paintBundle(q, cc, {knot: KNOT, along: [-0.2, -1, 0], across: [1, 0, 0], seed: 53180, len: 0.24})});
  }}], tunnel: (q, cc) => {
    const ledge = (x: number, z = LEDGE_Z): V3 => [x, LEDGE_Y, z];
    const a = ledge(mix(f < 19 ? -0.35 : 0.3, f < 19 ? 0.3 : -0.3, f < 19 ? span(f, 0, 18) : span(f, 60, 100)), -0.39);
    if (f < 25) paintRat(q, cc, {at: ledge(mix(1.05, 2.05, span(f, 8, 24))), state: f < 8 ? 'sit-up' : 'trot', ph: f / 12, tail: true, seed: 3850});
    if (f >= 20) {
      paintRat(q, cc, {at: ledge(-1.70), state: 'curl', ph: f / 40, tail: true, seed: 58700});
      paintRat(q, cc, {at: ledge(-1.50, -0.35), dir: -1, state: 'curl', ph: f / 40 + 0.2, tail: true, seed: 58900});
      paintRat(q, cc, {at: ledge(-0.6), state: 'look', ph: f / 28, scale: 0.5, tail: true, seed: 59100});
    }
    const rat = paintRat(q, cc, {at: a, state: f < 18 || (f >= 60 && f < 100) ? 'trot' : 'stand',
      dir: 1, backward: f >= 60 && f < 100, ph: f / 11, tail: true, seed: 3810});
    if (rat && f >= 60) {
      const tip = f <= 100 ? unproject(cc, rat.nose, depthOf(cc, a)) : [-0.06, LEDGE_Y, a[2]] as V3;
      paintCloth(q, cc, 59200, [tip[0], LEDGE_Y + 0.004, tip[2]], f <= 100 ? tip[1] - LEDGE_Y : 0);
    }
    paintRat(q, cc, {at: [-0.9, -1.79, -0.59], state: f >= 105 ? 'stand-look' : 'stand', ph: f / 34, tail: true, scale: 0.82, seed: 3830, shadow: false});
  }});
});
