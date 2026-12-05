import {armBones, shoulderPoint, type FigAnchors} from '../../kit/cast';
import type {ExpressionId} from '../../kit/expressions';
import {paintFigureAt} from '../../kit/figure-at';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {FaceState} from '../../kit/head';
import type {Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit} from '../../kit/ycam';
import {lens, PONG_SLEEP, paintAnkleBoxers, paintBareToes, paintTeePrint} from '../cast63';
import {BATH_GRIP, BATH_PAL, kneeTremble, paintBath} from '../set-bath';
import {camLine, headT, keysAt, rangeOf, talkOpen, type Pic63} from '../shots63';

// EDU-EP63-SHORT B01-SH03 (Boss W5.2 batch H1, 5 Dec 2026; EDU-EP63-BOARD-R3 shots/B01-SH03.md): PONG L02 "โอ๊ย! เมื่อวานยังไม่ปวดเลย!" (f112-166).
// [109, 173), shot-local = global - 109. CAM-BATH-FRONT (0, 1.30, 1.65) -> (0, 1.30, 1.55), yaw 0, pitch 0, f 1500, hy 700, push eased in-out.
// Staging as B01-SH01 (front crouch 0.30, both grips, knee tremble on the same global clock). Face: `ouch` to local 2; the yelp "โอ๊ย" at local 3-9
// (eyes squeezed, mouth `shout`); from "เมื่อวาน" (local 10) `angry` with the talk flap, head nods down to his thighs (nod -0.15, eyes down);
// on "ไม่ปวด" (local 34) the head comes up and the eyes are on the lens by local 38; the line ends at local 57, then a closed frown to the cut.

const CAM_A = lens(0, 1.3, 1.65, 0, 0, 1500, 700), CAM_B = lens(0, 1.3, 1.55, 0, 0, 1500, 700);
const AT: V3 = [0, 0, -0.09], RAIL: V3 = [BATH_GRIP.rail[0] - 0.03, BATH_GRIP.rail[1] - 0.04, BATH_GRIP.rail[2]];
const G0 = rangeOf('B01-SH03').start;
const r = (n: number) => Math.round(n);
const figLog = (a: FigAnchors | null) => a && {top: r(a.top), bottom: r(a.bottom), h: r(a.bottom - a.top), head: a.head.map(r), headTop: r(a.headTop), chin: r(a.chin), rHand: a.rHand.map(r), lHand: a.lHand.map(r)};

/** Face and head per local frame (exported for the QA log). */
export const faceB0103 = (local: number): {face: ExpressionId; fs: Partial<FaceState>; nod: number} => {
  const down = keysAt(local, [[10, 0], [16, 1], [33, 1], [38, 0]]);
  const look: Pt = [0, 0.8 * down];
  if (local < 3) return {face: 'ouch', fs: {look: [0, 0.7]}, nod: 0};
  if (local < 10) return {face: 'ouch', fs: {mouth: 'shout', open: local < 8 ? 0.8 : 0.5}, nod: 0.03};
  const open = talkOpen(local, [[10, 57]], 0.6, 0.15);
  return {face: 'angry', fs: {look, ...(open !== undefined ? {mouth: 'talk' as const, open} : {})}, nod: -0.15 * down};
};

export const shot = (local: number): Pic63 => {
  const c = camLine(CAM_A, CAM_B, local, 0, 63), g = G0 + local, F = faceB0103(local);
  return {paper: BATH_PAL.paper, label: true, paint: (p) => {
    const m = paintBath(p, c);
    const sink = camPoint(c, BATH_GRIP.sink)!, rail = camPoint(c, RAIL)!;
    const body = {view: 'front' as const, crouch: 0.3 + kneeTremble(g, 99)};
    const a = paintFigureAt(p, c, PONG_SLEEP, {at: AT, view: 'front', pose: 'P01', face: F.face, faceState: F.fs, t: headT(g), seed: 63100,
      fig: {crouch: body.crouch, nod: [0, F.nod], rArm: {to: sink, exact: true, fist: mittenThumbSide('right', 'back')}, lArm: {to: rail, exact: true, fist: mittenThumbSide('left', 'back')}},
      held: (q, an, u) => { paintAnkleBoxers(q, an, u, 63300); paintTeePrint(q, an, u, 63320); paintBareToes(q, an, u, 'front', 63340); }});
    const u = camUnit(c, AT), gp = camPoint(c, AT)!, [bu, bf] = armBones(PONG_SLEEP), arm = (bu + bf) * u;
    const reach = (side: 'r' | 'l', to: Pt) => Math.round((Math.hypot(...([0, 1].map((i) => shoulderPoint(PONG_SLEEP, gp, u, body, side)[i] - to[i]) as [number, number])) / arm) * 100) / 100;
    return {pong: figLog(a), face: F.face, nod: Math.round(F.nod * 100) / 100, reachR: reach('r', sink), reachL: reach('l', rail), grips: [sink.map(r), rail.map(r)],
      lidTop: m.lidTop?.map(r), cisternTop: m.cisternTop?.map(r), seatFront: m.seatFront?.map(r), window: m.window?.map((q) => q.map(r))};
  }};
};
