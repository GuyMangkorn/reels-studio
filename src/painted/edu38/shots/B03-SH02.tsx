import {inspectorTalk} from '../talk';
import {CATCHER, INSPECTOR, castAt} from '../cast';
import {holdUpPinch, tickAir} from '../inspector';
import {depthOf, unproject} from '../looks';
import {armTo, cameraBetween, plate, slide, smooth, span} from '../plate';
import {paintBundle, paintCarryPole, paintPen} from '../props';
import {paintXS} from '../xs';
import {motionFrame} from '../../kit/motions';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {V3} from '../../kit/space';

export const shot = plate('B03-SH02', '#cfdde6', (p, f) => {
  const c = cameraBetween([5.05, 1.1, 0.75, 26, 1100, 900], [5.1, 1.1, 0.7, 27, 1100, 900], smooth(span(f, 0, 152)));
  // R2-6/R2-7 (W5.2 round 2): the chair moves 6.62 -> 6.46 (B02-SH03..B03-SH03); his body-relative targets move with it (X).
  const X = -0.16;
  const at = slide([6.62 + X, 0, -1.3], [6.65 + X, 0, -1.3], span(f, 0, 16));
  const desk: V3 = [6.2, 0.78, -1.1], peak: V3 = [6.26 + X, 1.82, -1.1], out: V3 = [6.22 + X, 1.47, -1.18];
  const knot = slide(slide(slide(desk, peak, smooth(span(f, 20, 31))), out, smooth(span(f, 54, 64))), desk, span(f, 122, 127) ** 2);
  const flick = f >= 94 && f <= 104;
  // Pen hand low beside the hip, elbow out to the side and behind the torso plane (CP-P02), not across the chest.
  const lArm = flick ? tickAir(c, f - 94, X) : armTo(c, [6.87 + X, 0.84, -1.12]);
  const dust = f >= 128 && f <= 140;
  const rub = Math.sin((f - 128) * Math.PI / 3) * 0.055;
  const rightDust = armTo(c, [6.56 + X + rub, 1.19, -1.16]);
  const leftDust = armTo(c, [6.64 + X - rub, 1.16, -1.15]);
  const rise = motionFrame('stand-up', 1.3 * span(f, 0, 16), {seed: 3802, k: INSPECTOR.height / 1.7, view: 'front'}).body;
  const catcher: V3 = [5.3, 0, -1.1], carry: V3 = [5.22, 1.20, -1.18];
  paintXS(p, c, {section: false, t: f / 30, load: 'four', ledger: false, extra: [
    {at, draw: (q, cc) => castAt(q, cc, INSPECTOR, {at, view: 'front', pose: f < 16 ? 'P31' : 'P01', face: f < 25 ? 'happy' : 'smug', hat: 'pith', seed: 3802, t: f / 30, faceState: inspectorTalk('B03-SH02', f), // L07
      fig: {...rise, rArm: dust && rightDust ? {...rightDust, open: mittenThumbSide('right', 'back')} : f >= 16 && f <= 122 ? holdUpPinch(cc, knot) : undefined,
        lArm: dust && leftDust ? {...leftDust, open: mittenThumbSide('left', 'palm')} : lArm},
      extraHeld: (r, anchors) => {
        if (!dust) {
          const x = X + (flick ? 6.84 + 0.13 * span(f, 94, 100) : 6.73);
          paintPen(r, cc, 57300, [x, flick ? 1.09 + 0.2 * smooth(span(f, 96, 100)) : 0.84, -1.10]);
        }
        if (f >= 16 && f <= 122) {
          const atHand = unproject(cc, [anchors.rHand[0], anchors.rHand[1] + 5], depthOf(cc, knot));
          const high = span(f, 21, 31) * (1 - span(f, 54, 64));
          paintBundle(r, cc, {knot: atHand, along: [-0.18 - 0.25 * high, -1 + 0.15 * high, 0], across: [0.6, 0.1, 0.8], seed: 57700, len: 0.27});
        }
      }})},
    {at: catcher, draw: (q, cc) => castAt(q, cc, CATCHER, {at: catcher, view: 'right', face: 'happy', hat: 'wrap', t: f / 30, seed: 3803,
      fig: {lArm: armTo(cc, carry), nod: [0, 0.045 * Math.sin(Math.PI * span(f, 124, 134))]}, extraHeld: () => paintCarryPole(q, cc, 56100, carry, true)})},
    {at: desk, bias: -0.05, draw: (q, cc) => {
      if (f < 16 || f > 122) paintBundle(q, cc, {knot, along: [1, f >= 127 || f < 16 ? 0.015 : -0.3, -0.3], across: [0, 0.1, 1], seed: 57700, len: 0.27});
    }},
  ]});
});
