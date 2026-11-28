import type {V3} from '../../kit/space';
import {rec} from '../looks';
import {armRatio, closeOverlay, cupOnFrame, LANDMARKS, lipsOf, paoClose, paoHand, type Close3D} from '../close41';
import {frameAt, painStar, POSES41} from '../pao41';
import {C, PAO_AT, W, paintStop} from '../set';
import {camMove, easeInOut, shake, shot41, span, type CamLine} from '../shot41';

// B02-SH02 (Boss W5.2, 27 Nov 2026; BOARD-R2): "โอ๊ย! สมองแข็ง!". STOP medium close, 10 % push; a 4-frame shake local 3-6 (±10 px) on the
// star (applied to the camera, so the 3D layer shakes with the paint). Local 3: the medium jagged star (Ø 150, white, red core) at the
// forehead, fading by 15. Local 3-10 both hands fly up into `new: clutch-forehead-cup-up` (POSES41): LEFT five-finger palm flat on the
// forehead (back shows, fingers screen left), RIGHT fist round the cup raised beside the head, wrist at the right temple; knees dip 0.04 m
// local 4-12. Faces ouch (8) -> terrified-lite (33). Level 0.85.
const ID = 'B02-SH02';
const A: CamLine = [0.55, 1.45, 1.35, 0, 900, 400], B: CamLine = [0.55, 1.46, 1.2, 0, 900, 400];
const d3 = (f: number): Close3D => {
  const [sx, sy] = shake(f, 3, 7, 10), c0 = camMove(A, B, f / 68), c = {...c0, cx: (c0.cx ?? 0) + sx, hy: c0.hy + sy};
  const dip = -0.04 * Math.sin(Math.PI * span(f, 4, 16)), at: V3 = [PAO_AT[0], dip, PAO_AT[2]], F = frameAt(c, at), fw: V3 = [F.fw[0], 0, F.fw[1]], sr: V3 = [F.sr[0], 0, F.sr[1]];
  const e = easeInOut(span(f, 3, 10)), R = POSES41['clutch-forehead-cup-up'].r, Lp = POSES41['clutch-forehead-cup-up'].l;
  // RIGHT: cup from the lips (B02-SH01 end) to raised beside the head, the grip (0.3 h) at the temple.
  const s = cupOnFrame(c, at, {fwd: 0.18 + (R.f - 0.18) * e, right: 0.02 + (R.r - 0.02) * e, y: 0.88 + dip + (R.y - 0.3 * 0.26 - 0.88) * e, lean: 0.06 * (1 - e), level: 0.85, surfTilt: 8 * (Math.PI / 180) * (1 - span(f, 10, 30)), lips: e < 0.3 ? lipsOf(c, at, dip) : undefined});
  // LEFT: from the rest by the hip to the palm flat on the forehead.
  const rest = F.P(0.04, 0.2, 0.74 + dip), fh = F.P(Lp.f, Lp.r, Lp.y + dip), put: V3 = [rest[0] + (fh[0] - rest[0]) * e, rest[1] + (fh[1] - rest[1]) * e, rest[2] + (fh[2] - rest[2]) * e];
  const pole: V3 = [sr[0] * 0.8 + fw[0] * 0.5, -0.6, sr[2] * 0.8 + fw[2] * 0.5];
  const L = paoHand(F.P, 'left', e < 0.5 ? 'relaxed' : 'stop', e < 0.5 ? [0, -1, 0] : [-sr[0], 0.25, -sr[2]], e < 0.5 ? [fw[0] + sr[0] * 0.3, 0, fw[2] + sr[2] * 0.3] : [fw[0], 0.1, fw[2]], {landmark: LANDMARKS.palm, at: put}, pole, 4300);
  return {cam: c, s, hands: [{hand: L.hand, elbow: L.elbow, handOnly: true}]};
};
export const shot = shot41(ID, C.sky, (p, f) => {
  const d = d3(f), c = d.cam, s = d.s, L = d.hands![0], at: V3 = [PAO_AT[0], -0.04 * Math.sin(Math.PI * span(f, 4, 16)), PAO_AT[2]];
  const face = f < 3 ? 'shock' : f < 33 ? 'ouch' : 'terrified';
  const fs = f < 3 ? {suck: 0.45, mouth: 'flat' as const, eyes: 'wide' as const} : f >= 33 ? {open: 0.35, sweat: true} : {};
  paintStop(p, c, {soft: 0.3, shade: 1, extra: [{at: PAO_AT, draw: (q, cc) => {
    const a = paoClose(q, cc, {at, face, faceState: fs, seed: 4101, id: ID, r: {wrist: s.wrist, elbow: s.elbow}, l: {wrist: L.hand.wrist, elbow: L.elbow}, mouthY: W(cc, s.lips)[1]});
    if (a) { const hp = a.chin - a.headTop; painStar(q, 7400, [a.head[0] + hp * 0.05, a.headTop + hp * 0.2], 150, f >= 3 && f < 15 ? 1 - (f - 3) / 12 : 0); }
  }}]});
  const P = frameAt(c, at).P;
  rec(ID, {[`f${f} cup top y`]: Math.round(W(c, [s.base[0], s.base[1] + 0.26, s.base[2]])[1]), [`f${f} R/L arm / bone`]: `${armRatio(P, 'r', s)}/${armRatio(P, 'l', {wrist: L.hand.wrist, elbow: L.elbow})}`});
}, {Overlay: closeOverlay(ID, d3)});
