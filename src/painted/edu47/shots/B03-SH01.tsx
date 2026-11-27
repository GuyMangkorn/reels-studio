import {shoulderHeight} from '../../kit/cast';
import {ell, hardFill, inkLine, washAt} from '../../kit/draw';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camUnit, type YCam} from '../../kit/ycam';
import {COUNT, fig} from '../looks';
import {W, paintQuay} from '../set';
import {camLook, easeInOut, easeOut, keyed, lerp, lerp3, shot47, span} from '../shot47';

// B03-SH01 (Boss W5.2, 26 Nov 2026; BOARD-R5): STREET low at the foot of the three steps (rise 0.18, top step y 0.54 at z -1.0..-0.7), push
// (0.20, 0.30, 2.40) -> (0.15, 0.28, 2.10) aimed at the steps. Count (stage 2, plaster) steps out of the door f0-14 (front view, walk), the RIGHT
// foot slips off the top step f19, he tumbles down toward the lens (whole-card roll about the hips, contacts on the steps f24, f31, the cobbles
// f39), sprawls on his side; the paper packet leaves the RIGHT hand at f19 and bursts in a brown puff on the cobbles at f42.
// Pass 2 restage: the card rolls one way only, 0 -> -92 (pitching forward and down onto his side, head screen left, a small settle to -88 at
// f44), never past horizontal (pass 1 rolled to -270 and read as a cartwheel); the hips slide to x 0.15 under the lens so the sprawl is framed.
// The front card still cannot pitch toward the lens; the slide down the three steps carries the fall.
const ID = 'B03-SH01', H = COUNT.height, HIP = 0.5 * H;
type A4 = [number, number, number, number];
const cam = (f: number): YCam => { const e = easeOut(f / 55); return camLook([lerp(0.2, 0.15, e), lerp(0.3, 0.28, e), lerp(2.4, 2.1, e)], [0, 0.5, -0.6], 900, 750, 0.05); };
const hipAt = (f: number): V3 => [keyed(f, [[19, 0], [31, 0.08], [39, 0.15]]), keyed(f, [[19, 0.54 + HIP], [24, 0.36 + 0.3], [31, 0.18 + 0.22], [39, 0.13]]), keyed(f, [[0, -0.95], [14, -0.78], [19, -0.76], [24, -0.55], [31, -0.25], [39, 0.2]])];
const PACK0: V3 = [0, 0, 0];
export const shot = shot47(ID, '#c9c6bb', (p, f) => {
  const c = cam(f), hip = hipAt(f), roll = keyed(f, [[17, 0], [19, -14], [24, -42], [31, -70], [39, -92], [44, -88]]), at: V3 = [hip[0], hip[1] - HIP, hip[2]];
  const g = W(c, at), u = camUnit(c, at), shY = g[1] - shoulderHeight(COUNT) * u;
  const arm = (v: A4) => ({via: [g[0] + v[0] * u, shY + v[1] * u] as Pt, to: [g[0] + v[2] * u, shY + v[3] * u] as Pt});
  // front view: RIGHT arm on screen left. Before the slip it carries the packet at the hip; at the slip it flings up; LEFT arm windmills out.
  const fling = easeInOut(span(f, 17, 22)), wind = f >= 19 && f < 40 ? Math.sin((f - 19) * 0.6) : 0;
  const rA: A4 = fling < 1 ? [lerp(-0.2, -0.24, fling), lerp(0.22, -0.12, fling), lerp(-0.22, -0.3, fling), lerp(0.46, -0.36, fling)] : [-0.24, -0.12, -0.3, -0.36];
  const lA: A4 = f < 19 ? [0.2, 0.22, 0.22, 0.46] : [0.26, -0.04 - 0.1 * wind, 0.48, -0.1 - 0.25 * wind];
  const face = f < 19 ? 'neutral' : f < 40 ? 'shock' : 'ouch';
  let hand: Pt | null = null;
  paintQuay(p, c, {light: 'morning', extra: [{at: [hip[0], 0, hip[2]], draw: (q, cc) => {
    const a = fig(q, cc, COUNT, {at, view: 'front', pose: 'P01', face, t: 0, seed: 4901, roll, shadow: f < 19 ? undefined : false, pitchCue: false,
      fig: {walk: f < 14 ? f / 15 : undefined, stride: f < 14 ? 0.8 : 0, rArm: {...arm(rA), exact: true, open: mittenThumbSide('right', 'palm')}, lArm: {...arm(lA), exact: true}}},
    {id: 'count-1600s', wig: {askew: f > 24 ? 0.25 : 0}, moustache: true, bruise: 2}, ID, 'count');
    if (a) hand = a.rHand;
  }}]});
  // the paper packet: in the RIGHT mitten until f19, then an arc toward the lens, bursting on the cobbles at f42
  const land: V3 = [0.35, 0.02, 0.75], w = W(c, land), lu = camUnit(c, land);
  if (f < 19 && hand) { const h = hand as Pt; hardFill(p, 47400, '#e8dcc0', [[h[0] - 0.04 * u, h[1]], [h[0] + 0.04 * u, h[1]], [h[0] + 0.035 * u, h[1] + 0.07 * u], [h[0] - 0.035 * u, h[1] + 0.07 * u]]); }
  else if (f < 42) {
    const s = span(f, 19, 42), from = lerp3([hip[0] - 0.2, 1.3, -0.7], land, s), y = from[1] + 0.7 * Math.sin(Math.PI * s) * (1 - s * 0.3), q = W(c, [from[0], y, from[2]]), qu = camUnit(c, from);
    hardFill(p, 47401, '#e8dcc0', ell(q[0], q[1], 0.05 * qu, 0.035 * qu, 8, f * 0.4)); inkLine(p, 47402, ell(q[0], q[1], 0.05 * qu, 0.035 * qu, 8, f * 0.4), {weight: 0.8, color: '#6a5a44'});
  } else {
    const k = easeOut(span(f, 42, 54));
    for (let i = 0; i < 6; i++) { const a = i * 1.05; washAt(p, 47410 + i, '#9a6a3c', 150 * (1 - 0.6 * k), ell(w[0] + Math.cos(a) * 0.12 * k * lu, w[1] - (0.05 + 0.15 * k) * lu + Math.sin(a) * 0.06 * k * lu, (0.06 + 0.1 * k) * lu, (0.05 + 0.07 * k) * lu, 12), 0.3, 0.3); }
    hardFill(p, 47420, '#e8dcc0', [[w[0] - 0.06 * lu, w[1]], [w[0] + 0.05 * lu, w[1] - 0.01 * lu], [w[0] + 0.04 * lu, w[1] + 0.02 * lu], [w[0] - 0.05 * lu, w[1] + 0.02 * lu]]);
  }
  void PACK0;
});
