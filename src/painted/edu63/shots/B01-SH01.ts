import {armBones, shoulderPoint, type FigAnchors} from '../../kit/cast';
import {paintFigureAt} from '../../kit/figure-at';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit} from '../../kit/ycam';
import {lens, PONG_SLEEP, paintAnkleBoxers, paintBareToes, paintTeePrint} from '../cast63';
import {BATH_GRIP, BATH_PAL, kneeTremble, paintBath} from '../set-bath';
import {bump, camLine, headT, seg, type Pic63} from '../shots63';

// EDU-EP63-SHORT B01-SH01 (Boss W5.2 batch H1, 5 Dec 2026; EDU-EP63-BOARD-R3 shots/B01-SH01.md): frame 0, the hook. [0, 56), shot-local = global.
// CAM-BATH-DOOR (0, 0.60, 2.05) -> (0, 0.60, 1.93), yaw 0, pitch 0, f 1450, hy 900, a 6 % push eased in-out over the shot (ER15.3 camera move).
// Pong front at (0, 0, -0.09), crouch 0.30, RIGHT mitten fist on the basin rim (-0.32, 0.82, 0.25), LEFT fist round the towel rail (wrist 0.04 m
// below / 0.03 m inside the grip point, LF63-08), face `ouch`; knees tremble from local 0 (the kit `shiver` on the legs only: a fast small crouch
// tremble, about 8 Hz, torso held by the grips), the first dip at local 10 (KNEE-creak); the strain grimace (clenched mouth) from local 34,
// peaking on "คืบ" (local 44-52). Frame 0 = LF-BATH r1 (user-approved look) up to the tremble.

const CAM_A = lens(0, 0.6, 2.05, 0, 0, 1450, 900), CAM_B = lens(0, 0.6, 1.93, 0, 0, 1450, 900);
const AT: V3 = [0, 0, -0.09], RAIL: V3 = [BATH_GRIP.rail[0] - 0.03, BATH_GRIP.rail[1] - 0.04, BATH_GRIP.rail[2]];
const r = (n: number) => Math.round(n);
const figLog = (a: FigAnchors | null) => a && {top: r(a.top), bottom: r(a.bottom), h: r(a.bottom - a.top), head: a.head.map(r), headTop: r(a.headTop), chin: r(a.chin), rHand: a.rHand.map(r), lHand: a.lHand.map(r)};

export const shot = (local: number): Pic63 => {
  const c = camLine(CAM_A, CAM_B, local, 0, 55), g = local;
  const strain = seg(local, 34, 44);
  return {paper: BATH_PAL.paper, label: false, paint: (p) => {
    const m = paintBath(p, c);
    const sink = camPoint(c, BATH_GRIP.sink)!, rail = camPoint(c, RAIL)!;
    const body = {view: 'front' as const, crouch: 0.3 + kneeTremble(g, local) + 0.035 * bump(local, 11, 4)};
    const a = paintFigureAt(p, c, PONG_SLEEP, {at: AT, view: 'front', pose: 'P01', face: 'ouch', faceState: {look: [0, 0.7], ...(strain > 0.5 ? {mouth: 'clench' as const} : {})}, t: headT(g), seed: 63100,
      fig: {crouch: body.crouch, rArm: {to: sink, exact: true, fist: mittenThumbSide('right', 'back')}, lArm: {to: rail, exact: true, fist: mittenThumbSide('left', 'back')}},
      held: (q, an, u) => { paintAnkleBoxers(q, an, u, 63300); paintTeePrint(q, an, u, 63320); paintBareToes(q, an, u, 'front', 63340); }});
    const u = camUnit(c, AT), gp = camPoint(c, AT)!, [bu, bf] = armBones(PONG_SLEEP), arm = (bu + bf) * u;
    const reach = (side: 'r' | 'l', to: Pt) => Math.round((Math.hypot(...([0, 1].map((i) => shoulderPoint(PONG_SLEEP, gp, u, body, side)[i] - to[i]) as [number, number])) / arm) * 100) / 100;
    return {pong: figLog(a), reachR: reach('r', sink), reachL: reach('l', rail), grips: [sink.map(r), rail.map(r)], crouch: Math.round(body.crouch * 1000) / 1000,
      lidTop: m.lidTop?.map(r), cisternTop: m.cisternTop?.map(r), seatFront: m.seatFront?.map(r)};
  }};
};
