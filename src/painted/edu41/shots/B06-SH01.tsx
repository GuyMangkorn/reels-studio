import type {V3} from '../../kit/space';
import type {Item} from '../../kit/world';
import {rec} from '../looks';
import {armRatio, closeOverlay, cupOnFrame, lipsOf, paoClose, type Close3D} from '../close41';
import {frameAt, POSES41} from '../pao41';
import {C, PAO_AT, W, paintStop} from '../set';
import {camMove, easeInOut, keyed, lerp, shot41, span, type CamLine} from '../shot41';

// B06-SH01 (Boss W5.2 batch B, 28 Nov 2026; BOARD-R2): "เปาซัดอึกสุดท้าย". STOP FRONT close, push 8 %. `drain-head-back` (POSES41): the head
// tips back and the cup tips up local 0-6 (base raised, axis leaning toward his face, straw in the mouth), drains local 6-20 (level 0.30 -> 0),
// lowers the cup to the chest local 20-24 (the straw leaves the mouth), `drain-crush`: the RIGHT five-finger fist squeezes it flat local 24-30
// (SP41-1 3D crushed state; the grip slides to the waist at 0.5 h), hold to 40. LEFT arm hangs (AN14). Faces cheeks-sucked -> angry-small.
const ID = 'B06-SH01';
const A: CamLine = [0.55, 1.25, 0.95, 0, 1000, 620], B: CamLine = [0.55, 1.26, 0.85, 0, 1000, 620];
const back = (f: number) => easeInOut(span(f, 0, 6)) * (1 - easeInOut(span(f, 20, 26)));
// W5.4 F-37 (BOARD-R2.1): the drain reads as a last drink tipped back: local 0-6 the cup tips to 60 deg from vertical, base up and toward
// screen left (his right), the straw end (rim) at the lips, the slush a level pool against the lid (world-plane cut, `surfY`) draining to
// nothing by 20; the head tips back with the chin up; local 20-24 the cup comes down upright to the crush. No camera change.
const TIP = 60 * (Math.PI / 180);
const d3 = (f: number): Close3D => {
  const c = camMove(A, B, easeInOut(f / 40)), F = frameAt(c, PAO_AT), fw: V3 = [F.fw[0], 0, F.fw[1]], sr: V3 = [F.sr[0], 0, F.sr[1]];
  const tip = easeInOut(span(f, 0, 6)), cr = easeInOut(span(f, 24, 30)), K = POSES41['drain-crush'].r, down = easeInOut(span(f, 20, 24)), level = keyed(f, [[6, 0.3], [20, 0]]);
  const n = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }, mix = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  const lips = lipsOf(c, PAO_AT, 0.025 * back(f)), aU = n([fw[0] * 0.06 + sr[0] * 0.02, 1, fw[2] * 0.06 + sr[2] * 0.02]);
  const aT = n([sr[0] * Math.sin(TIP) - fw[0] * 0.15, -Math.cos(TIP), sr[2] * Math.sin(TIP) - fw[2] * 0.15]), rimT = mix(lips, [lips[0] - aT[0], lips[1] - aT[1], lips[2] - aT[2]], 0.035);
  const bT: V3 = [rimT[0] - aT[0] * 0.26, rimT[1] - aT[1] * 0.26, rimT[2] - aT[2] * 0.26], bU = F.P(0.2, 0, 0.88), bK = F.P(K.f, K.r, K.y - 0.5 * 0.26);
  const baseW = f < 20 ? mix(bU, bT, tip) : mix(bT, bK, down), axis = n(f < 20 ? mix(aU, aT, tip) : mix(aT, aU, down));
  // Level surface: the upright estimate (base + level along the axis) blended into the tipped pool (lowest rim point + 0.06 m at level 0.3).
  const rimLow = rimT[1] - 0.06 * Math.sqrt(Math.max(0, 1 - aT[1] ** 2)), surfY = f < 20 ? lerp(baseW[1] + level * 0.26 * Math.max(0, axis[1]), rimLow + 0.06 * (level / 0.3), tip) : undefined;
  const s = cupOnFrame(c, PAO_AT, {fwd: 0, right: 0, y: 0, baseW, axis, level: f < 20 ? Math.max(level, 0.01) : 0, crushed: cr, gripAt: lerp(0.3, 0.5, down), lips: f < 20 ? lips : undefined, surfY: f < 20 && level > 0.005 ? surfY : undefined, pole: [-F.sr[0] * 0.3 - F.fw[0] * 0.3, -1, -F.sr[1] * 0.3 - F.fw[1] * 0.3]});
  return {cam: c, s};
};
export const shot = shot41(ID, C.sky, (p, f) => {
  const d = d3(f), c = d.cam, s = d.s, b = back(f);
  const face = f < 22 ? 'neutral' : 'angry', fs = f < 20 ? {suck: 1, mouth: 'flat' as const, eyes: 'shut' as const} : {open: 0};
  const items: Item[] = [{at: PAO_AT, draw: (q, cc) => {
    paoClose(q, cc, {at: PAO_AT, face, faceState: fs, seed: 4101, id: ID, r: {wrist: s.wrist, elbow: s.elbow}, l: 'rest', heavySweat: true, mouthY: f < 20 ? W(cc, s.lips)[1] : undefined, fig: {headPitch: -0.35 * b, nod: [0, -0.19 * b]}});
  }}];
  paintStop(p, c, {soft: 0.3, shade: 1, noYai: true, extra: items});
  const top = W(c, [s.base[0] + s.axis[0] * 0.26, s.base[1] + s.axis[1] * 0.26, s.base[2] + s.axis[2] * 0.26]);
  const ax = s.axis, deg = Math.round((Math.acos(Math.max(-1, Math.min(1, -ax[1]))) * 180) / Math.PI);
  rec(ID, {[`f${f} axis from down-vertical deg (base up)`]: ax[1] < 0 ? deg : `upright ${180 - deg}`, [`f${f} cup top`]: top.map(Math.round).join(','), [`f${f} R arm / bone`]: armRatio(frameAt(c, PAO_AT).P, 'r', s), [`f${f} crushed`]: +(s.crushed ?? 0).toFixed(2)});
}, {Overlay: closeOverlay(ID, d3)});
