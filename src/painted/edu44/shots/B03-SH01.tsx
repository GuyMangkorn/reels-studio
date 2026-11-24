import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {TONGUE_FACES} from '../../kit/tongue-out';
import {fanTongue} from '../../kit/fair-motions';
import {defineEp44Plate, camAt, chew, ease, smooth, span, track, track3} from '../plate';
import {C} from '../set';
import {lekItem, saucer, tent, yaiItem} from '../cast44';
import {DipLayer, dipHand, wristOf} from '../hand44';

// B03-SH01 [721, 812) "ส่วนยายข้าง ๆ… จิ้มเกลือทุกชิ้น ชิลมาก": lateral truck from Lek fanning (A04 loop, tongue out, leaves frame ~L 12) to
// Yai: RIGHT five-finger pinch (Hands3D, A05 five-finger) picks the top slice of stack 3 (L 14–26), to the saucer in her LEFT hand (L 26–37),
// dip contact L 37 (F758), raise L 42–62, bite L 64 (F785), slow chew with the slice at the chin L 66–90. Heavy-lidded, calm.
const ID = 'B03-SH01';
export const cam = (L: number) => {
  const u = ease(L, 0, 30), z = 0.25 - 0.01 * ease(L, 30, 90);
  return camAt([-0.3, 1.15, 0.25, 0, 1150, 520], [0.55, 1.15, z, 0, 1150, 520], u);
};
const STACK: V3 = [0.6, 0.914, -0.4], SAUCER: V3 = [0.75, 0.995, -0.8];
const r = 0.055;
// slice centre keys (world): hover over the stack, lying on it (pick), lifted, above the saucer, edge in the salt, at the mouth, at the chin
export const ctrAt = (L: number): V3 => track3([
  [0, [STACK[0] - 0.04, STACK[1] + 0.09, STACK[2] - 0.12]], [14, [STACK[0], STACK[1] + 0.012, STACK[2]]], [20, [STACK[0] + 0.02, STACK[1] + 0.1, STACK[2] - 0.12]],
  [30, [SAUCER[0], SAUCER[1] + r + 0.06, SAUCER[2] + 0.01]], [37, [SAUCER[0], SAUCER[1] + r - 0.004, SAUCER[2] + 0.01]], [42, [SAUCER[0], SAUCER[1] + r + 0.03, SAUCER[2] + 0.01]],
  [62, [0.6, 1.085, -0.9]], [64, [0.6, 1.085, -0.91]], [74, [0.6, 1.0, -0.88]],
], L);
const normalAt = (L: number): V3 => { const u = ease(L, 14, 28), v: V3 = [0, 1 - u, 0.15 + 0.85 * u], n = Math.hypot(...v); return [v[0] / n, v[1] / n, v[2] / n]; };
export const hand = (L: number) => dipHand(ctrAt(L), normalAt(L), track([[28, 160], [42, 160], [62, 225]], L), L >= 64);
export const paint = (p: Painter, L: number) => {
  const c = cam(L), h = hand(L);
  const f = fanTongue({mouth: [-0.6, 1.1, -1.05], forward: [0, 0, 1], side: [-1, 0, 0], first: -40, last: 999, gap: 0.11}, L);
  const yaiOpen = L >= 62 && L < 64 ? 0.3 : chew(L, 66, 91, 12, 0.16);
  tent(p, c, ID, [
    lekItem(ID, {face: 'neutral', faceState: TONGUE_FACES.lek, tongue: 'lek', rArm: {to: f.hand, via: f.elbow, open: mittenThumbSide('right', 'back')}, lArm: {to: [-0.42, 0.8, -0.62], open: mittenThumbSide('left', 'back')}}),
    yaiItem(ID, {faceState: {eyes: 'half', look: [0, 0.4 + 0.2 * smooth(span(L, 40, 62))], mouth: 'flat', open: yaiOpen}, opts: {tint: {to: C.glow, u: 0.06}},
      lArm: {to: [0.72, 0.98, -0.8], fist: -1}, rArm: {to: wristOf(h), via: h.elbow, noHand: true},
      held: (q, cc) => saucer(q, cc, 4565, [SAUCER[0] - 0.01, 0.968, SAUCER[2] + 0.01])}),
  ], {saucerOnTable: false, lekCounts: [0, 0, 0, 8, 8], yaiCounts: L < 14 ? [0, 0, 8, 8, 8] : [0, 0, 7, 8, 8]});
};
export default defineEp44Plate(ID, {paper: C.sky, paint, overlay: (L) => <DipLayer cam={cam(L)} b={hand(L)} slice={L >= 14} />});
