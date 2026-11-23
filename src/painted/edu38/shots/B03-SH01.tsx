import {CATCHER, INSPECTOR, TOWNSWOMAN, castAt} from '../cast';
import {depthOf, unproject} from '../looks';
import {armPole, armTo, cameraBetween, plate, slide, smooth, span} from '../plate';
import {paintBundle, paintCarryPole, paintCoin} from '../props';
import {paintXS} from '../xs';
import type {V3} from '../../kit/space';

export const shot = plate('B03-SH01', '#cfdde6', (p, f) => {
  const c = f <= 64
    ? cameraBetween([5.45, 1.35, 2.15, 3, 1400, 880], [5.45, 1.35, 1.9, 4, 1400, 880], span(f, 0, 64))
    : cameraBetween([5.45, 1.35, 1.9, 4, 1400, 880], [5.45, 1.35, 1.75, 5, 1400, 880], span(f, 64, 92));
  const t = f / 30;
  const catcher: V3 = [5.30, 0, -1.1], woman: V3 = [4.6, 0, -1.75], inspector: V3 = [6.46, 0, -1.3];
  const raised: V3 = [5.75, 1.02, -1.08], laid: V3 = [5.75, 0.77, -1.1], palm: V3 = [5.93, 1, -1.12];
  const knot = slide(slide([5.49, 1.17, -1.06], raised, smooth(span(f, 42, 52))), laid, smooth(span(f, 58, 66)));
  // R2-1/R2-2 (W5.2 round 2): seat 6.62 -> 6.46 and a forward lean keep the offer inside his reach (his drawn shoulder sits 0.07-0.14 m
  // behind the seat point); the elbow is solved in 3D (bends down and back). The catcher stands at x 5.30 as in B03-SH02 (was 5.15), so
  // his palm meets the coins (catcher reach was straight at 5.78).
  const stack: V3 = [6.2, 0.785, -1], offer: V3 = [6.10, 1.02, -1.16], tossAt: V3 = [6.06, 1.10, -1.13];
    const hand = slide(slide(slide(stack, offer, smooth(span(f, 30, 46))), tossAt, span(f, 70, 76)), stack, smooth(span(f, 84, 92)));
  const catcherHand = f < 66 ? [knot[0] - 0.02, knot[1], knot[2]] as V3 : slide(palm, [5.56, 1.07, -1.07], smooth(span(f, 84, 92)));
  const carry: V3 = [5.20, 1.20, -1.24];
  paintXS(p, c, {section: false, t, ledger: false, coins: Array.from({length: f < 42 ? 7 : 4}, (_, i): V3 => [6.2, 0.763 + 0.0045 * i, -1]), extra: [
    {at: woman, draw: (q, cc) => castAt(q, cc, TOWNSWOMAN, {at: woman, view: 'right', pose: 'P10', face: 'smug', t, hat: 'wrap', seed: 3804,
      fig: {lean: 0.045 * Math.sin(Math.PI * span(f, 40, 60))}, extraHeld: (r, a) => {
        const knot = unproject(cc, [(a.rHand[0] + a.lHand[0]) / 2, (a.rHand[1] + a.lHand[1]) / 2], depthOf(cc, woman));
        paintBundle(r, cc, {knot, along: [0.15, -1, 0], across: [1, 0, 0], seed: 3890, len: 0.28});
      }})},
    {at: inspector, draw: (q, cc) => castAt(q, cc, INSPECTOR, {at: inspector, view: 'left', pose: 'P31', face: 'happy', t, hat: 'pith', seed: 3802,
      fig: {lean: -0.22, lArm: armPole(cc, [hand[0] + 0.03, hand[1] - 0.03, hand[2]], [0.35, -1, 0])}})},
    {at: catcher, draw: (q, cc) => castAt(q, cc, CATCHER, {at: catcher, view: 'right', pose: 'P11', face: 'happy', t, hat: 'wrap', seed: 3803,
      fig: {rArm: armTo(cc, catcherHand), lArm: armTo(cc, carry), nod: [0, 0.055 * Math.sin(Math.PI * span(f, 84, 92))]},
      extraHeld: () => paintCarryPole(q, cc, 56100, carry, true)})},
    {at: [5.8, 0, -1.06], bias: -0.65, draw: (q, cc) => {
      paintBundle(q, cc, {knot, along: [1, f < 66 ? -0.15 : 0.01, -0.1], across: [0, 1, 0.25], seed: 3880, len: 0.34, ink: 2});
      if (f >= 42) [76, 82, 82].forEach((drop, i) => {
        const coin = f < drop ? hand : slide(tossAt, catcherHand, span(f, drop, drop + 4) ** 2);
        paintCoin(q, cc, 3870 + i * 5, [coin[0] - 0.018 * i, coin[1] + 0.008 * i, coin[2] + 0.004 * i],
          {tilt: (Math.PI / 2) * (1 - span(f, drop, drop + 4)), r: 0.016});
      });
    }},
  ]});
});
