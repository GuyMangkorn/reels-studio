import {inkLine} from '../../kit/draw';
import type {V3} from '../../kit/space';
import {paintMinibus} from '../bus41';
import {rec} from '../looks';
import {armRatio, closeOverlay, cupOnFrame, LANDMARKS, lipsOf, paoClose, paoHand, type Close3D} from '../close41';
import {cupR, CUP_BIG} from '../cup41';
import {frameAt} from '../pao41';
import {C, PAO_AT, W, paintStop} from '../set';
import {camMove, easeOut, shot41, stepped, type CamLine} from '../shot41';

// B03-SH02 (Boss W5.2, 27 Nov 2026; BOARD-R2): "เปาเลยดูดเร็วกว่าเดิม". STOP EAST close, 12 % push (quick ease-out). PAO at P-A turned to
// face +x (front view squared to the lens), cut-on-turn. Four fast pulls at local 4, 14, 24, 34 (suck 1), level 0.85 -> 0.55 stepped,
// three speed ticks round the cup on each pull; eyes slide screen left toward the bus over his right shoulder. RIGHT five-finger wrap on the
// cup; LEFT five-finger `cupped` palm up under the cup base, little-finger edge to the lens. The bus (front x -40) at screen left.
const ID = 'B03-SH02';
const A: CamLine = [2.4, 1.4, 0.05, -92.0, 1300, 640], B: CamLine = [2.15, 1.4, 0.05, -92.0, 1300, 640];
const level = (f: number) => stepped(f, [[0, 0.85], [4, 0.775], [14, 0.7], [24, 0.625], [34, 0.55]], 6);
const d3 = (f: number): Close3D => {
  const c = camMove(A, B, easeOut(f / 46)), F = frameAt(c, PAO_AT), fw: V3 = [F.fw[0], 0, F.fw[1]], sr: V3 = [F.sr[0], 0, F.sr[1]];
  const s = cupOnFrame(c, PAO_AT, {fwd: 0.2, right: 0.0, y: 0.88, level: level(f), lips: lipsOf(c, PAO_AT), strawBend: f >= 4 && f < 40 && (f - 4) % 10 < 6 ? 6 * (Math.PI / 180) : 0});
  const r = cupR(CUP_BIG, 0), put: V3 = [s.base[0], s.base[1] - 0.012, s.base[2]];
  const L = paoHand(F.P, 'left', 'cupped', [-sr[0], 0, -sr[2]], [0, -1, 0], {landmark: (sk) => LANDMARKS.rest(sk, r * 0.6), at: put}, [sr[0] * 0.7 - fw[0] * 0.2, -1, sr[2] * 0.7 - fw[2] * 0.2], 4300);
  return {cam: c, s, hands: [{hand: L.hand, elbow: L.elbow, handOnly: true}]};
};
const pull = (f: number) => [4, 14, 24, 34].some((k) => f >= k && f < k + 6);
export const shot = shot41(ID, C.sky, (p, f) => {
  const d = d3(f), c = d.cam, s = d.s, L = d.hands![0];
  paintStop(p, c, {soft: 0.3, noYai: true, road: (q) => { const b = paintMinibus(q, c, {front: -40, roll: f * 0.3}, 6100); rec(ID, {[`f${f} bus x0..x1`]: `${Math.round(b.x0)}..${Math.round(b.x1)}`}); }, extra: [{at: PAO_AT, draw: (q, cc) => {
    paoClose(q, cc, {at: PAO_AT, face: 'worried', faceState: {suck: pull(f) ? 1 : 0.5, mouth: 'flat', look: [-0.9, -0.05]}, seed: 4101, id: ID, r: {wrist: s.wrist, elbow: s.elbow}, l: {wrist: L.hand.wrist, elbow: L.elbow}, mouthY: W(cc, s.lips)[1], heavySweat: true});
    if (pull(f)) { const m = W(cc, [s.base[0], s.base[1] + 0.13, s.base[2]]), u = 1300 / 1.9; for (let i = 0; i < 3; i++) { const a = -2.4 + i * 0.5, r0 = 0.1 * u, r1 = 0.14 * u; inkLine(q, 7500 + i, [[m[0] + Math.cos(a) * r0, m[1] + Math.sin(a) * r0], [m[0] + Math.cos(a) * r1, m[1] + Math.sin(a) * r1]], {closed: false, weight: 4, color: '#3d3a40'}); } }
  }}]});
  const P = frameAt(c, PAO_AT).P;
  rec(ID, {[`f${f} level`]: +level(f).toFixed(3), [`f${f} R/L arm / bone`]: `${armRatio(P, 'r', s)}/${armRatio(P, 'l', {wrist: L.hand.wrist, elbow: L.elbow})}`});
}, {Overlay: closeOverlay(ID, d3)});
