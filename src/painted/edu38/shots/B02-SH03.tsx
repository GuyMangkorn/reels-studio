import {INSPECTOR, castAt} from '../cast';
import {sitWrite} from '../inspector';
import {armTo, cameraBetween, plate, smooth, span} from '../plate';
import {paintPen, paintRestingPithHelmet} from '../props';
import {DESK, paintXS, XS} from '../xs';
import type {V3} from '../../kit/space';
import {qy, wFill} from '../../kit/world';

const seat: V3 = [6.46, 0, -1.3]; // R2-6: 6.62 -> 6.46, chest 0.45 m from the page (same chair x in B03-SH01..SH03)
const page: V3 = [6, DESK.top + 0.004, -1.2];
const helmet: V3 = [5.85, 0.8, -1.7];

export const shot = plate('B02-SH03', '#cfdde6', (p, f) => {
  const c = cameraBetween([4.2, 1.3, 1.6, 38, 1400, 800], [4.3, 1.3, 1.35, 39, 1400, 800], span(f, 0, 79));
  const stroke = 4 * Math.PI * span(f, 12, 50);
  const lift = 0.065 * (1 - smooth(span(f, 0, 10)) + smooth(span(f, 50, 52)));
  const tip: V3 = [page[0] + 0.023 * (1 - Math.cos(stroke)), page[1] + lift, page[2] + 0.038 * Math.sin(stroke)];
  paintXS(p, c, {section: false, t: f / 30, load: 'bare', ledger: false, coinBox: false, shadeCool: 22, extra: [
    {at: seat, draw: (q, cc) => castAt(q, cc, INSPECTOR, {
      at: seat, view: 'left', pose: 'P31', face: 'worried', t: f / 30, seed: 3802,
      fig: {lArm: sitWrite(cc, tip), rArm: armTo(cc, [6.22, 0.79, -1.50])},
      faceState: {look: [-0.5, 0.65 * smooth(span(f, 50, 58))]},
    })},
    {at: helmet, bias: -0.4, draw: (q, cc) => paintRestingPithHelmet(q, cc, 55300, helmet)},
    {at: page, bias: -0.4, draw: (q, cc) => {
      wFill(q, cc, 55200, XS.ledger, qy(page[1], 5.89, 6.15, -1.35, -1.05));
      paintPen(q, cc, 55210, tip);
    }},
  ]});
});
