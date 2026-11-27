import type {PaintedShot} from '../../shot';
import {STILL_CAMERA} from '../../kit/camera';
import {ell, washAt} from '../../kit/draw';
import {hash} from '../../kit/hash';
import type {V3} from '../../kit/space';
import {camUnit} from '../../kit/ycam';
import {ease, lin} from '../easy-lib';
import {LF_YARD_CAM, MAN_AT} from '../looks-b';
import {W} from '../set';
import {paintYard} from '../set-b';

// B03-SH04: this shot's own staging, camera, poses and timing. Shared art (kit, characters, sets) is imported, never copied.
// YARD, locked off (approved LF-YARD camera). SP47-4: f0-f17 the dealer's shadow stands with the cloth at 1.25 m; f18-f80 he steps 0.20 m
// toward -x (left foot leads) while both arms lower and reach the cloth to 0.95 m / 0.55 m; f81-f117 hold. Dust drifts, none below y 1040.

const paint: PaintedShot['paint'] = (p, {tl}) => {
  const f = tl * 30, c = LF_YARD_CAM;
  const k = ease(f, 18, 80), lead = ease(f, 18, 50), trail = ease(f, 46, 80);
  const at: V3 = [MAN_AT[0] - 0.2 * k, MAN_AT[1], MAN_AT[2]];
  // The body travels with k; the leading (front) foot goes ahead of it and lifts, the rear foot stays behind until it follows.
  paintYard(p, c, {man: {at, lay: k, feet: {front: -0.2 * (lead - k), rear: 0.2 * (k - trail), lift: 0.07 * Math.sin(Math.PI * lin(f, 18, 50))}}});
  for (let i = 0; i < 22; i++) {
    const drift = tl * (0.06 + 0.05 * hash(i * 1.7));
    const v: V3 = [-2.4 + ((hash(i * 6.1 + 7) * 5.2 + drift) % 5.2), 0.5 + hash(i * 3.7 + 2) * 1.5 + 0.05 * Math.sin(tl * 1.3 + i), -3 + hash(i * 2.2 + 5) * 3];
    const q = W(c, v), u = camUnit(c, v), r = (0.006 + 0.008 * hash(i * 4.3)) * u;
    if (q[1] < 1040 && q[1] > 0) washAt(p, 5830 + i, '#fff6dc', 90, ell(q[0], q[1], r, r, 8), 0.2, 0.1);
  }
};

export const shot: PaintedShot = {
  id: 'EDU47-B03-SH04',
  serves: ['B03-SH04'],
  paper: '#efe9da',
  camera: () => STILL_CAMERA,
  paint,
};
