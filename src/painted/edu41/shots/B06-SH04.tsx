import type {V3} from '../../kit/space';
import type {Item} from '../../kit/world';
import {mixYCam, type YCam} from '../../kit/ycam';
import {closeOverlay, cupOnFrame, LANDMARKS, paoClose, paoHand, armRatio, type Close3D} from '../close41';
import {DEADPAN, PAO_DEADPAN_DEF, frameAt} from '../pao41';
import {PAO_BUS, SH04_CAM, SH04_CAM_START, rec} from '../looks';
import {BUS, C, STICKER, STICKER_R, W, busCamToStop, paintBus, paintStop} from '../set';
import {easeInOut, easeOut, lerp, shot41, span} from '../shot41';
import {camUnit} from '../../kit/ycam';

// B06-SH04 (Boss W5.2 batch B, 28 Nov 2026; BOARD-R2): "วันนี้ร้อน ลุงให้ถือขึ้นได้นะ", reverse and the end hold. Settled camera: ease-out push
// local 0-50 (`SH04_CAM_START` -> `SH04_CAM`), then f 1000 -> 1020 local 50-149 (the drift never stops). PAO on the top step, front view, waist
// up: eyes on the driver (screen right) to 58, the RIGHT five-finger fist lifts the SP41-1 3D crushed cup from the thigh to the chest local
// 56-70 and his eyes drop to it, back to the driver at 78; the LEFT five-finger hand slides off the forehead to his side local 80-96 (AN14);
// face tired -> `new: deadpan-deflated` (DEADPAN) local 90-98; breathing only from 98. PAO stands 0.30 m below the bus floor (`PAO_BUS` y
// -0.3), so his layer and the 3D overlay use the camera raised 0.30 m over a ground point at y 0 (the same projection, the close-shot code
// takes heights from his feet).
const ID = 'B06-SH04';
const AT: V3 = [PAO_BUS[0], 0, PAO_BUS[2]];
const camAt = (f: number): YCam => { const c = mixYCam(SH04_CAM_START, SH04_CAM, easeOut(span(f, 0, 50))); return {...c, f: lerp(1000, 1020, span(f, 50, 149))}; };
const up = (c: YCam): YCam => ({...c, y: c.y - PAO_BUS[1]});
const d3 = (f: number): Close3D => {
  const c = up(camAt(f)), F = frameAt(c, AT), fw: V3 = [F.fw[0], 0, F.fw[1]], sr: V3 = [F.sr[0], 0, F.sr[1]], lift = easeInOut(span(f, 56, 70));
  const s = cupOnFrame(c, AT, {fwd: lerp(0.1, 0.22, lift), right: lerp(-0.17, -0.05, lift), y: lerp(0.8, 1.0, lift) - 0.5 * 0.26, lean: 0.04, level: 0, crushed: 1, gripAt: 0.5, pole: [-sr[0] * 0.3 - fw[0] * 0.3, -1, -sr[2] * 0.3 - fw[2] * 0.3]});
  const e = easeInOut(span(f, 80, 96)), fh = F.P(0.12, 0.05, 1.45), rest = F.P(0.04, 0.2, 0.74), put: V3 = [fh[0] + (rest[0] - fh[0]) * e, fh[1] + (rest[1] - fh[1]) * e, fh[2] + (rest[2] - fh[2]) * e];
  // Elbow pole: out and forward while the palm is up on the forehead, then down by the ribs as the arm comes to rest (AN14; one pole put the elbow out at shoulder height).
  const pole: V3 = e < 0.5 ? [sr[0] * 0.8 + fw[0] * 0.5, -0.6, sr[2] * 0.8 + fw[2] * 0.5] : [sr[0] * 0.15 - fw[0] * 0.2, -1, sr[2] * 0.15 - fw[2] * 0.2];
  const L = paoHand(F.P, 'left', e < 0.5 ? 'stop' : 'relaxed', e < 0.5 ? [-sr[0], 0.25, -sr[2]] : [0, -1, 0], e < 0.5 ? [fw[0], 0.1, fw[2]] : [fw[0] + sr[0] * 0.3, 0, fw[2] + sr[2] * 0.3], {landmark: LANDMARKS.palm, at: put}, pole, 4300);
  return {cam: c, s, hands: [{hand: L.hand, elbow: L.elbow, handOnly: true}]};
};
export const shot = shot41(ID, C.busIn, (p, f) => {
  const d = d3(f), cs = d.cam, s = d.s, L = d.hands![0], c = camAt(f);
  const look: [number, number] = f < 60 || f >= 78 ? [0.85, 0] : [0.15, 0.85], dead = f >= 94;
  const items: Item[] = [{at: PAO_BUS, bias: 1, draw: (q) => {
    paoClose(q, cs, {at: AT, face: dead ? 'neutral' : 'tired', def: dead ? PAO_DEADPAN_DEF : undefined, faceState: dead ? {...DEADPAN, look} : {eyes: 'half', look}, seed: 4452, id: ID, r: {wrist: s.wrist, elbow: s.elbow}, l: {wrist: L.hand.wrist, elbow: L.elbow}, fig: {rise: 0.005 * Math.sin((f / 60) * Math.PI * 2)}});
  }}];
  paintBus(p, c, {extra: items, street: (q) => paintStop(q, busCamToStop(c), {noYai: true, soft: 0.2})});
  const st = W(c, STICKER), P = frameAt(cs, AT).P;
  rec(ID, {[`f${f} sticker`]: st.map(Math.round).join(','), [`f${f} sticker px`]: Math.round(2 * STICKER_R * camUnit(c, STICKER)), [`f${f} door rear x`]: Math.round(W(c, [BUS.door.x, 1.0, BUS.door.z0])[0]), [`f${f} cup y`]: Math.round(W(cs, s.grip)[1]), [`f${f} R/L arm / bone`]: `${armRatio(P, 'r', s)}/${armRatio(P, 'l', {wrist: L.hand.wrist, elbow: L.elbow})}`});
}, {Overlay: closeOverlay(ID, d3)});
