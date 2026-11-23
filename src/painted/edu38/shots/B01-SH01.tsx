import {lfCoin} from '../looks';
import {cameraBetween, easeOut, mix, plate, smooth, span} from '../plate';
import type {V3} from '../../kit/space';

export const shot = plate('B01-SH01', '#2e2a2a', (p, f) => {
  const c = cameraBetween([6, 1.22, -0.55, 0, 1500, 760, -46], [6, 1.175, -0.6, 0, 1500, 760, -46], easeOut(span(f, 0, 30)));
  c.f += 15 * span(f, 30, 44);
  const knot: V3 = [mix(5.93, 6.08, smooth(span(f, 30, 42))), mix(0.845, 0.78, span(f, 22, 28)), -0.95];
  const pay = smooth(span(f, 31, 42));
  const coin: V3 = [mix(6.06, 5.9, pay), 0.761, mix(-0.87, -0.86, pay)];
  const enter = smooth(span(f, 20, 29));
  const lift = easeOut(span(f, 42, 44));
  const pushTip: V3 | undefined = f < 20 ? undefined : [mix(6.4, coin[0] + 0.014, enter) + 0.08 * lift, mix(0.8, 0.765, enter) + 0.055 * lift, coin[2]];
  lfCoin(c, {knot, coin, pushTip, release: span(f, 41, 44)}).paint(p);
});
