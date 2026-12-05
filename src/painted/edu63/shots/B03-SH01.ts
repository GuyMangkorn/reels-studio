import {armBones, bodyFrame, shoulderPoint, type FigAnchors} from '../../kit/cast';
import {inkLine} from '../../kit/draw';
import {paintFigureAt} from '../../kit/figure-at';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit} from '../../kit/ycam';
import {lens, PONG_SLEEP, paintBareToes} from '../cast63';
import {ropeLower} from '../motion63';
import {BATH_PAL, paintAnkleBoxersSide, paintBath, paintBathNear, paintTeeSquatSide, PONG_SLEEP_SQUAT, SEAT} from '../set-bath';
import {camLine, headT, rangeOf, type Pic63} from '../shots63';

// EDU-EP63-SHORT B03-SH01 (Boss W5.2 batch H1, 5 Dec 2026; EDU-EP63-BOARD-R3 shots/B03-SH01.md, K0-1): NARR L06 "เช้านี้ ป๋องนั่งชักโครกต้องโหนเชือก"
// (f515-599). [512, 606), shot-local = global - 512. CAM-BATH-PROFILE wide (-1.95, 1.00, 0.25) -> (-1.90, 1.00, 0.25), yaw 90, pitch 0, f 1100,
// hy 820, a 2 % push over the shot. Pong `right` view (facing +z = screen right) at (0, 0, -0.09), K0 `rope-lower` (motion63 `ropeLower`): profile
// squat 0.30 -> 0.50 over local 0-80 and held, lean -0.20 (back), hands regrip in turn every 10 f from local 2 (even: the near RIGHT hand, K0-1),
// the big regrip at local 62 on "โหนเชือก"; face `tired`, eyes on the door handle. Rope: the taut run from the lever handle (set-bath profile door,
// motion63 ROPE_HANDLE) to the front hand is painted under him, the slack tail after him; the basin is repainted last as the near occluder.
// Boxers bunched round the ankles (home-sleep). The bottom stays >= 0.03 m above the seat (logged `bottomGapM`).

const CAM_A = lens(-1.95, 1.0, 0.25, 90, 0, 1100, 820), CAM_B = lens(-1.9, 1.0, 0.25, 90, 0, 1100, 820);
const AT: V3 = [0, 0, -0.09];
const G0 = rangeOf('B03-SH01').start;
const r = (n: number) => Math.round(n);
const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const figLog = (a: FigAnchors | null) => a && {top: r(a.top), bottom: r(a.bottom), h: r(a.bottom - a.top), head: a.head.map(r), chin: r(a.chin), feet: a.feet.map(r), rHand: a.rHand.map(r), lHand: a.lHand.map(r)};

export const shot = (local: number): Pic63 => {
  const c = camLine(CAM_A, CAM_B, local, 0, 93), R = ropeLower(local), g = G0 + local;
  return {paper: BATH_PAL.paper, label: true, paint: (p) => {
    const m = paintBath(p, c), q = R.rope.map((v) => camPoint(c, v)).filter(Boolean) as Pt[], u = camUnit(c, AT);
    const run = q.slice(0, 3), tail = q.slice(2);
    inkLine(p, 63900, run, {weight: Math.max(3, 0.026 * u), color: '#7a6040', curve: 0.2});
    inkLine(p, 63901, run, {weight: Math.max(2, 0.018 * u), color: '#d8c08a', curve: 0.2});
    const body = {view: 'right' as const, squat: R.squat, lean: R.lean};
    const rq = camPoint(c, R.r)!, lq = camPoint(c, R.l)!;
    const a = paintFigureAt(p, c, PONG_SLEEP_SQUAT, {at: AT, view: 'right', pose: 'P01', face: 'tired', faceState: {look: [1, -0.2]}, t: headT(g), seed: 63100,
      fig: {...body, rArm: {to: rq, exact: true, fist: mittenThumbSide('right', 'back')}, lArm: {to: lq, exact: true, fist: mittenThumbSide('left', 'back')}},
      held: (qq, an, uu) => { paintAnkleBoxersSide(qq, an, uu, 1, 63300); paintBareToes(qq, an, uu, 'right', 63340); }});
    const hem = paintTeeSquatSide(p, camPoint(c, AT)!, u, body, 63360), seatBack = camPoint(c, [0, SEAT.y, -0.16])!;
    inkLine(p, 63902, tail, {weight: Math.max(3, 0.026 * u), color: '#7a6040', curve: 0.5});
    inkLine(p, 63903, tail, {weight: Math.max(2, 0.018 * u), color: '#d8c08a', curve: 0.5});
    paintBathNear(p, c);
    const gp = camPoint(c, AT)!, [bu, bf] = armBones(PONG_SLEEP), shR = shoulderPoint(PONG_SLEEP, gp, u, body, 'r'), shL = shoulderPoint(PONG_SLEEP, gp, u, body, 'l'), arm = (bu + bf) * u;
    const hipV = bodyFrame(PONG_SLEEP, body).hipV;
    return {pong: figLog(a), squat: Math.round(R.squat * 100) / 100, hipM: Math.round(hipV * 1000) / 1000, bottomGapM: Math.round((hipV - 0.06 - SEAT.y) * 1000) / 1000, hem: hem?.map(r), gapPx: hem ? r(seatBack[1] - hem[1]) : null,
      reachR: Math.round((dist(shR, rq) / arm) * 100) / 100, reachL: Math.round((dist(shL, lq) / arm) * 100) / 100, gripR: rq.map(r), gripL: lq.map(r),
      handle: camPoint(c, [0.02, 1.0, 1.06])?.map(r), lidTop: m.lidTop?.map(r), cisternTop: m.cisternTop?.map(r), seatFront: m.seatFront?.map(r)};
  }};
};
