import {INSPECTOR, castAt} from '../cast';
import {sitWrite} from '../inspector';
import {armPole, armTo, cameraBetween, plate, slide, smooth, span} from '../plate';
import {paintPen, paintSeal} from '../props';
import {paintXS, XS} from '../xs';
import {stampState} from '../../kit/stamp';
import {flatCircle, qy, wFill, wInk} from '../../kit/world';
import type {V3} from '../../kit/space';

const marks = Array.from({length: 75}, (_, i) => {
  const row = Math.floor(i / 15), group = Math.floor((i % 15) / 5), k = i % 5;
  const x = 5.93 + row * 0.055, z = -1.22 + group * 0.103 + k * 0.013;
  const a: V3 = k === 4 ? [x - 0.01, 0.778, z - 0.055] : [x - 0.013, 0.778, z];
  const b: V3 = k === 4 ? [x + 0.013, 0.778, z] : [x + 0.013, 0.778, z - 0.003];
  return {a, b};
});

export const shot = plate('B03-SH03', '#cfdde6', (p, f) => {
  const c = cameraBetween([5.05, 1.05, -1.25, 90, 1000, 700], [5.17, 1.05, -1.25, 90, 1000, 668], smooth(span(f, 0, 146)));
  const at: V3 = [6.46, 0, -1.3]; // R2-6/R2-8: chair 6.62 -> 6.46 (B02-SH03..B03-SH03)
  const stamp = stampState(f, {land: 108, slam: 4});
  const home: V3 = [6.2, 0.76, -1.5], pad: V3 = [6.12, 0.776, -1.22]; // R2-8: pad z -1.09 -> -1.22, in front of his right side so the stamp arm does not cross his chest
  const seal = f < 108 ? slide(slide(home, [6.16, 1.09, -1.26], smooth(span(f, 98, 106))), pad, span(f, 106, 108))
    : slide(slide(pad, [6.16, 0.96, -1.26], smooth(span(f, 116, 119))), home, smooth(span(f, 119, 122)));
  const progress = 75 * span(f, 6, 41);
  const mark = marks[Math.min(74, Math.floor(progress))];
  const pen = f < 41 ? slide(mark.a, mark.b, progress % 1) : [6.09, 0.782, -0.96] as V3;
  paintXS(p, c, {section: false, t: f / 30, load: 'five', ledger: false, extra: [
    {at, draw: (q, cc) => castAt(q, cc, INSPECTOR, {at, view: 'front', pose: 'P31', face: f < 43 ? 'worried' : 'happy', hat: 'pith', t: f / 30, seed: 3802,
      fig: {sit: 1, lean: -0.06 * smooth(span(f, 43, 56)), lArm: f <= 41 ? sitWrite(cc, pen) : armTo(cc, [6.19, 0.83, -0.98]),
        // R2-8: the right elbow stays out at his side behind the torso plane, so the sleeve no longer crosses the shirt.
        rArm: armPole(cc, f >= 98 && f <= 122 ? [seal[0], seal[1] + 0.074 / stamp.scale, seal[2]] : [6.20, 0.79, -1.55], slide([0.4, -1, -0.25], [-0.3, -1, 0], smooth(span(f, 97, 103)) * (1 - smooth(span(f, 119, 123))))),
        nod: [0, 0.065 * Math.sin(2 * Math.PI * span(f, 86, 104))]}})},
    {at: [6.05, 0.76, -1.05], bias: -0.55, draw: (q, cc) => {
      wFill(q, cc, 58100, '#875e49', qy(0.765, 5.89, 6.29, -1.26, -0.84));
      wFill(q, cc, 58101, XS.ledger, qy(0.774, 5.9, 6.27, -1.25, -0.85));
      wInk(q, cc, 58102, [[5.9, 0.775, -1.05], [6.27, 0.775, -1.05]], {color: '#ae8974', weight: 1.2, closed: false});
      marks.slice(0, Math.ceil(progress)).forEach(({a, b}, i) => {
        const u = Math.min(1, progress - i);
        wInk(q, cc, 58200 + i, [a, slide(a, b, u)], {color: '#62524a', weight: 1.6, closed: false});
      });
      if (stamp.visible) {
        const ring = flatCircle(cc, pad, 0.042, 24);
        if (ring.length >= 3) q.flat('#ab3932', ring);
        const center = flatCircle(cc, [pad[0], pad[1] + 0.001, pad[2]], 0.032, 24);
        if (center.length >= 3) q.flat('#de8d75', center);
      }
      if (f < 41) paintPen(q, cc, 58104, pen);
      else wInk(q, cc, 58104, [pen, [pen[0] + 0.11, pen[1], pen[2] + 0.065]], {color: '#513b30', weight: 4, closed: false});
      paintSeal(q, cc, 58500, seal, stamp.visible && f <= 112 ? stamp.scale : 1);
    }},
  ]});
});
