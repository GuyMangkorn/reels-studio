import type {V3} from '../../kit/space';
import {rec} from '../looks';
import {armRatio, closeOverlay, cupOnFrame, LANDMARKS, lipsOf, paoClose, paoHand, type Close3D} from '../close41';
import {cupWallPt} from '../cup41';
import {frameAt} from '../pao41';
import {C, PAO_AT, W, paintStop} from '../set';
import {camMove, easeInOut, easeOut, keyed, shot41, span, type CamLine} from '../shot41';

// B01-SH04 (Boss W5.2, 27 Nov 2026; BOARD-R2): "แก้วละยี่สิบ… ไม่ทิ้งเว้ย!". STOP close, 10 % push (ease-out). Straw out of the mouth at
// local 2; the cup pushed toward the lens local 8-22 with the "20.-" sticker turned to it; LEFT five-finger index (gesture kit `point`, back
// shows, fingers screen left and down, thumb on the upper side) rises local 20-29 and taps the sticker at local 31 and 37; glare into the
// lens at 62; the hand drops back local 44-56; cup back to the lips local 88-97, straw clamped at 97 (suck 0.8). Faces talk -> smug -> suck.
const ID = 'B01-SH04';
const A: CamLine = [0.42, 1.3, 0.7, 7.8, 1000, 560], B: CamLine = [0.44, 1.32, 0.58, 7.5, 1000, 560];
const cam = (f: number) => camMove(A, B, easeOut(f / 102));
const d3 = (f: number): Close3D & {tap: number} => {
  const c = cam(f), F = frameAt(c, PAO_AT), fw: V3 = [F.fw[0], 0, F.fw[1]], sr: V3 = [F.sr[0], 0, F.sr[1]];
  const push = easeInOut(span(f, 8, 22)) * (1 - easeInOut(span(f, 88, 97)));
  const straw = f < 2 || f >= 97 ? 1 : 0;
  const s = cupOnFrame(c, PAO_AT, {fwd: 0.18 + 0.15 * push, right: 0.02 + 0.03 * push, y: 0.86 + 0.02 * push, level: 0.97, face: -0.3 + 0.25 * push, lips: straw ? lipsOf(c, PAO_AT) : undefined});
  // LEFT hand: rest (relaxed, fingers down by the hip) -> point at the sticker; taps at 31 and 37 (fingertip lifted 0.015 m between).
  // W5.4 F-38: the pad taps the sticker's screen-right edge (sticker 0.05 m wide on r 0.054 m: half-width 0.46 rad about its centre at -0.12) so "20.-" stays readable.
  const st = cupWallPt(s, 0.74, -0.12 + 0.5, 0.006), up = easeInOut(span(f, 20, 29)) * (1 - easeInOut(span(f, 44, 56)));
  const lift = f < 31 ? 0.015 : keyed(f, [[31, 0], [34, 0.015], [37, 0], [40, 0.015]]);
  const rest = F.P(0.03, 0.17, 0.7), tgt: V3 = [st[0] + fw[0] * lift, st[1], st[2] + fw[2] * lift], put: V3 = [rest[0] + (tgt[0] - rest[0]) * up, rest[1] + (tgt[1] - rest[1]) * up, rest[2] + (tgt[2] - rest[2]) * up];
  // F-38: at rest the elbow hangs by the ribs (pole in and down, AN14); it opens out toward the tap pole as the hand rises.
  const pk = 0.1 + 0.5 * up, pole: V3 = [sr[0] * pk - fw[0] * 0.3, -1, sr[2] * pk - fw[2] * 0.3];
  const L = up < 0.5
    ? paoHand(F.P, 'left', 'relaxed', [0, -1, 0], [fw[0] + sr[0] * 0.3, 0, fw[2] + sr[2] * 0.3], {landmark: LANDMARKS.palm, at: put}, pole, 4300)
    : paoHand(F.P, 'left', 'point', [-sr[0] * 0.85 + fw[0] * 0.25, -0.35, -sr[2] * 0.85 + fw[2] * 0.25], [fw[0] * 0.7, 0.6, fw[2] * 0.7], {landmark: LANDMARKS.indexPad, at: put}, pole, 4300);
  return {cam: c, s, hands: [{hand: L.hand, elbow: L.elbow, handOnly: true}], tap: lift};
};
export const shot = shot41(ID, C.sky, (p, f) => {
  const d = d3(f), c = d.cam, s = d.s, L = d.hands![0];
  const face = f < 30 ? 'talk' : 'smug', suck = f >= 97 ? 0.8 : 0;
  const fs = {...(suck ? {suck, mouth: 'flat' as const} : {}), look: (f >= 62 ? [0, 0] : [0.2, 0.1]) as [number, number]};
  paintStop(p, c, {soft: 0.35, shade: 1, extra: [{at: PAO_AT, draw: (q, cc) => { paoClose(q, cc, {at: PAO_AT, face, faceState: fs, seed: 4101, id: ID, r: {wrist: s.wrist, elbow: s.elbow}, l: {wrist: L.hand.wrist, elbow: L.elbow}, mouthY: W(cc, s.lips)[1]}); }}]});
  const P = frameAt(c, PAO_AT).P;
  rec(ID, {[`f${f} lid y`]: Math.round(W(c, [s.base[0], s.base[1] + 0.26, s.base[2]])[1]), [`f${f} sticker`]: W(c, cupWallPt(s, 0.74, -0.12)).map(Math.round).join(','), [`f${f} tap gap m`]: d.tap, [`f${f} L elbow, wrist`]: `${W(c, L.elbow).map(Math.round).join(',')} ${W(c, L.hand.wrist).map(Math.round).join(',')} wrist y ${L.hand.wrist[1].toFixed(2)} m`, [`f${f} R/L arm / bone`]: `${armRatio(P, 'r', s)}/${armRatio(P, 'l', {wrist: L.hand.wrist, elbow: L.elbow})}`});
}, {Overlay: closeOverlay(ID, d3)});
