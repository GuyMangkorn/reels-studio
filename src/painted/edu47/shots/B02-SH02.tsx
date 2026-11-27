import {shoulderHeight} from '../../kit/cast';
import {ell, hardFill, inkLine} from '../../kit/draw';
import {elbowIK} from '../../kit/hand-place';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {type YCam} from '../../kit/ycam';
import {COUNT, fig} from '../looks';
import {rec} from '../measure';
import {W, paintQuay} from '../set';
import {camLook, easeOut, lerp, shot47, span} from '../shot47';

// B02-SH02 (Boss, draft fix round 4, 26 Nov 2026; BOARD-R6 restage, R4-02): the count kneels up in the brown puddle, front view squared to the
// lens (P34 kneel), wig on the crown askew 0.10, mud on nose and moustache, first bruise on his LEFT cheek from f10. STREET close low push
// camLook(F + (-0.45, 0, 1.15) -> F + (-0.41, 0, 1.05), F, f 1200, hy 600), ease-out f0-34. f0-12 he rises from sitting back (hips 0.10 m lower,
// head bowed) to upright; RIGHT mitten holds the dry letter up beside his head (screen left), LEFT mitten flat on his left thigh. No horse.
// Arm chains from a two-bone solve (bones 0.26 m) in the camera-squared body frame.
const ID = 'B02-SH02', K: V3 = [-1.55, 0, 0.95], F: V3 = [-1.55, 1.02, 0.95], DROP = 0.6;
const cam = (f: number): YCam => { const e = easeOut(f / 34); return camLook([F[0] + 1.08 * lerp(-0.45, -0.41, e), F[1], F[2] + 1.08 * lerp(1.15, 1.05, e)], F, 1200, 600); }; // 1.08 x the board offsets: measured head (wig top -> chin) 476 -> ~440 px at f34 (target 410-460)
export const shot = shot47(ID, '#c9c6bb', (p, f) => {
  const c = cam(f), up = easeOut(span(f, 0, 12)), sink = 0.1 * (1 - up);
  const R: V3 = [Math.cos(c.yaw), 0, Math.sin(c.yaw)], T: V3 = [-Math.sin(c.yaw), 0, Math.cos(c.yaw)]; // screen right, toward the lens
  const off = (r: number, y: number, t: number): V3 => [K[0] + R[0] * r + T[0] * t, y, K[2] + R[2] * r + T[2] * t];
  const shY = shoulderHeight(COUNT) - DROP - sink, rS = off(-0.18, shY, 0), lS = off(0.18, shY, 0);
  const rH = off(-0.43, 1.08 - sink, 0.05), lH = off(0.15, 0.36 - sink, 0.14);
  const rE = elbowIK(rS, rH, [-R[0], -1, -R[2]], 0.26, 0.26), lE = elbowIK(lS, lH, [R[0] - 0.5 * T[0], -0.2, R[2] - 0.5 * T[2]], 0.26, 0.26);
  const L = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) / 0.26;
  rec(ID, {[`f${f} arm max / bone (count, solved)`]: +Math.max(L(rS, rE), L(rE, rH), L(lS, lE), L(lE, lH)).toFixed(2)});
  paintQuay(p, c, {light: 'morning', extra: [{at: K, draw: (q, cc) => {
    // ripple rings round the knees in the brown puddle
    const g = W(cc, K), u = cc.f / Math.hypot(K[0] - cc.x, K[2] - cc.z);
    for (let i = 0; i < 2; i++) inkLine(q, 47310 + i, ell(g[0], g[1], (0.32 + i * 0.12 + 0.02 * Math.sin(f / 5)) * u, (0.07 + i * 0.03) * u, 20), {weight: 0.9, color: '#8a7860'});
    fig(q, cc, COUNT, {at: K, view: 'front', pose: 'P34', face: f < 20 ? 'ouch' : 'smug', faceState: f >= 20 ? {brow: 'up'} : {eyes: 'half', look: [0, 0]}, t: 0, seed: 4740,
      fig: {kneel: 1, rise: -sink, headPitch: 0.14 * (1 - up), rArm: {to: W(cc, rH), via: W(cc, rE), exact: true, fist: mittenThumbSide('right', 'palm')}, lArm: {to: W(cc, lH), via: W(cc, lE), exact: true, open: mittenThumbSide('left', 'back')}}},
    {id: 'count-1600s', wig: {askew: 0.1}, moustache: true, mud: true, bruise: f >= 10 ? 1 : 0, bruiseClose: true}, ID, 'count', {held: (qq, an, uu) => {
      // the dry sealed invitation (red wax) held up by its lower edge in the RIGHT mitten
      const h = an.rHand, w = 0.17 * uu, hh = 0.12 * uu, y1 = h[1] + 0.015 * uu, pts: Pt[] = [[h[0] - w / 2, y1 - hh], [h[0] + w / 2, y1 - hh], [h[0] + w / 2, y1], [h[0] - w / 2, y1]];
      hardFill(qq, 4760, '#efe6cf', pts); inkLine(qq, 4761, pts, {weight: 1, color: '#6a5a44'});
      hardFill(qq, 4762, '#a8242a', ell(h[0], y1 - hh / 2, 0.02 * uu, 0.02 * uu, 10));
      rec(ID, {[`f${f} letter centre`]: `${Math.round(h[0])},${Math.round(y1 - hh / 2)}`, [`f${f} letter right x`]: Math.round(h[0] + w / 2)});
      // one drip from the moustache tip f6-16
      if (f >= 6 && f <= 16) hardFill(qq, 47300 + f, '#a9c0c6', ell(an.head[0] + 0.05 * uu, an.chin - 0.04 * uu + (f - 6) ** 2 * 0.0015 * uu, 0.006 * uu, 0.009 * uu, 8));
    }});
  }}]});
});
