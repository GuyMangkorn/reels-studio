import {seatedGround} from '../../kit/car-seat';
import {bodyFrame} from '../../kit/cast';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {V3} from '../../kit/space';
import {paintBox, type Item} from '../../kit/world';
import {BEAM, PROCTOR} from '../cast48';
import {BEAM_AT, PROCTOR_AT, fig, proctorHandsOver} from '../looks';
import {rec} from '../measure';
import {easeInOut, lerp, lin, shot48} from '../shot48';
import {C, HALL, W, add, paintHall, ycam} from '../set';

// B03-SH01 (Boss W5.2 batch C; BOARD-R4): HALL-BACK wide. The proctor sits at her desk, looks up (local 0-8), stands with both hands pressed
// on the desk top (local 8-26: `sit` 1 -> 0, the hip rises from the seat to standing, hands stay planted), shouts from local 14 ("ต้มน้ำ"),
// seat 0.31: the rig's own sit puts the hip at 0.35 (standing 0.65), so the head rises about 0.29 m; scans screen left then right (local 26-60) and taps the desk with her RIGHT hand on local 47 ("สอบ"). CK-PROCTOR is the standing end.
export const camAt = (f: number) => ycam(0.6, 1.2, lerp(3.9, 3.6, easeInOut(lin(f, 0, 67))), 0, 1100, 640);
const hd = HALL.proctorDesk, SEAT = 0.31, R_HAND: V3 = [-0.22, 0.765, hd[2] - 0.25], L_HAND: V3 = [0.22, 0.765, hd[2] - 0.25];
const STAND_HIP = bodyFrame(PROCTOR, {view: 'front'}).hipV;
export const stateAt = (f: number) => {
  const up = easeInOut(lin(f, 8, 26)), sit = 1 - up, hipY = lerp(SEAT + 0.04, STAND_HIP, up);
  const at: V3 = [PROCTOR_AT[0], hipY - bodyFrame(PROCTOR, {view: 'front', sit}).hipV, PROCTOR_AT[2]];
  const tap = 0.05 * (easeInOut(lin(f, 41, 44)) - easeInOut(lin(f, 44, 47))), rHand = add(R_HAND, [0, tap, 0.01 * tap / 0.05]);
  const scan = f < 26 ? 0 : f < 43 ? -easeInOut(lin(f, 26, 36)) : -1 + 2 * easeInOut(lin(f, 43, 55));
  const shout = f >= 14 && f < 62, open = shout ? 0.55 + 0.3 * Math.abs(Math.sin(f / 30 * 2 * Math.PI * 3)) : f >= 8 && f < 14 ? 0.35 : 0;
  const face: 'suspicious' | 'angry' = f < 14 ? 'suspicious' : 'angry';
  const elbowY = lerp(0.7, 1.04, up);
  return {at, sit, rHand, lHand: L_HAND, face, faceState: {mouth: shout ? 'shout' as const : f >= 8 ? 'talk' as const : 'flat' as const, open, look: [0.6 * scan, lerp(0.6, 0, lin(f, 0, 8))] as [number, number]},
    rVia: [-0.21 - 0.03 * sit, elbowY + 0.6 * tap, PROCTOR_AT[2] + 0.02] as V3, lVia: [0.21 + 0.03 * sit, elbowY, PROCTOR_AT[2] + 0.02] as V3, nod: [0.05 * scan, 0] as [number, number]};
};
export const shot = shot48('B03-SH01', C.cream, (p, f) => {
  const c = camAt(f), s = stateAt(f), id = 'B03-SH01';
  const chair: Item = {at: [0, 0, PROCTOR_AT[2] - 0.2], draw: (q, cc) => {
    paintBox(q, cc, 4975, {x0: -0.21, x1: 0.21, y0: SEAT - 0.03, y1: SEAT, z0: PROCTOR_AT[2] - 0.22, z1: PROCTOR_AT[2] + 0.12}, C.wood, {}, {ink: true});
    paintBox(q, cc, 4981, {x0: -0.2, x1: 0.2, y0: 0.5, y1: 0.8, z0: PROCTOR_AT[2] - 0.26, z1: PROCTOR_AT[2] - 0.22}, C.wood, {}, {ink: true});
  }};
  const proctor: Item = {at: PROCTOR_AT, bias: 0.2, draw: (q, cc) => fig(q, cc, PROCTOR, {at: s.at, view: 'front', pose: 'P01', face: s.face, faceState: s.faceState, t: 0.6 + f / 30, seed: 4860,
    fig: {lean: 0.05, sit: s.sit, nod: s.nod, rArm: {to: W(cc, s.rHand), via: W(cc, s.rVia), exact: true, open: mittenThumbSide('right', 'back')}, lArm: {to: W(cc, s.lHand), via: W(cc, s.lVia), exact: true, open: mittenThumbSide('left', 'back')}}}, id, 'proctor', {cut: [0, 0.75, hd[2] + 0.3]})};
  const beam: Item = {at: add(BEAM_AT, [0, 0, -0.02]), draw: (q, cc) => fig(q, cc, BEAM, {at: seatedGround(BEAM, [BEAM_AT[0], HALL.seat + 0.05, BEAM_AT[2]], 'front'), view: 'back', pose: 'P31', t: f / 30, seed: 4841}, id, 'beam (back)')};
  paintHall(p, c, {extra: [chair, proctor, beam], flat: (x, row) => (x === 1.3 && row === 0.8) ? null : {back: true, girl: (x * 10 + row * 3) % 2 > 1}});
  proctorHandsOver(p, c, proctor, s.rHand, s.lHand, id);
  rec(id, {'sit': +s.sit.toFixed(2), 'ground y': +s.at[1].toFixed(3), 'R hand y px': Math.round(W(c, s.rHand)[1])});
});
