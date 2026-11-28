import {rec} from '../looks';
import {closeOverlay, cupOnFrame, lipsOf, paoClose, armRatio, type Close3D} from '../close41';
import {frameAt} from '../pao41';
import {C, PAO_AT, W, paintStop} from '../set';
import {camOf, easeInOut, shot41, span, stepped, type CamLine} from '../shot41';

// B02-SH01 (Boss W5.2, 27 Nov 2026; BOARD-R2): three gulps. STOP close, stepped push: three eases of 7 % each from local 3, 53, 101 (15
// frames each). Gulp 1 local 3-18 (suck 1, level 0.97 -> 0.93, eyes shut in bliss, shoulders drop 0.02 m at 24), gulp 2 local 53-68 (level
// -> 0.89, a happy shiver ±3 px local 75-80, small smile), gulp 3 local 101-110 (level -> 0.85), eyes snap wide at local 110, the pull stops,
// straw still in the mouth; hold to 121. RIGHT five-finger wrap on the 3D cup (back, thumb upper edge); LEFT at rest (mitten, AN14).
const ID = 'B02-SH01';
const A: CamLine = [0.55, 1.38, 0.75, 0, 1000, 600], B: CamLine = [0.55, 1.39, 0.55, 0, 1000, 600];
const push = (f: number) => (easeInOut(span(f, 3, 18)) + easeInOut(span(f, 53, 68)) + easeInOut(span(f, 101, 116))) / 3;
const cam = (f: number) => { const a = camOf(A), b = camOf(B), e = push(f); return {...a, y: a.y + (b.y - a.y) * e, z: a.z + (b.z - a.z) * e}; };
const atOf = (f: number): [number, number, number] => [PAO_AT[0] + (f >= 75 && f <= 80 ? 0.003 * Math.sin(f * 3.1) : 0), -0.02 * easeInOut(span(f, 20, 28)), PAO_AT[2]];
const level = (f: number) => stepped(f, [[0, 0.97], [3, 0.93], [53, 0.89], [101, 0.85]], 14);
const d3 = (f: number): Close3D => { const c = cam(f), at = atOf(f); return {cam: c, s: cupOnFrame(c, at, {fwd: 0.18, right: 0.02, y: 0.88 + at[1], level: level(f), lips: lipsOf(c, at, at[1])})}; };
const pull = (f: number) => (f >= 3 && f < 18) || (f >= 53 && f < 68) || (f >= 101 && f < 110);
export const shot = shot41(ID, C.sky, (p, f) => {
  const {cam: c, s} = d3(f), at = atOf(f);
  const face = f < 50 ? 'relieved' : f < 110 ? 'happy' : 'shock';
  const fs = {suck: pull(f) ? 1 : 0.45, mouth: 'flat' as const, ...(f < 50 ? {eyes: 'shut' as const} : f >= 110 ? {eyes: 'wide' as const, look: [0, 0] as [number, number]} : {})};
  paintStop(p, c, {soft: 0.35, shade: 1, extra: [{at: PAO_AT, draw: (q, cc) => { paoClose(q, cc, {at, face, faceState: fs, seed: 4101, id: ID, r: {wrist: s.wrist, elbow: s.elbow}, mouthY: W(cc, s.lips)[1]}); }}]});
  rec(ID, {[`f${f} level`]: +level(f).toFixed(3), [`f${f} lid y`]: Math.round(W(c, [s.base[0], s.base[1] + 0.26, s.base[2]])[1]), [`f${f} R arm / bone`]: armRatio(frameAt(c, at).P, 'r', s)});
}, {Overlay: closeOverlay(ID, d3)});
