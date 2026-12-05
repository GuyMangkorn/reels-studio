import {bodyFrame, shoulderPoint, type FigAnchors} from '../../kit/cast';
import {hipAnchor, paintFigureAt} from '../../kit/figure-at';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {V3} from '../../kit/space';
import {camPoint, camUnit} from '../../kit/ycam';
import {lens, PONG_SLEEP, paintBareToes} from '../cast63';
import {BATH_GRIP, BATH_PAL, kneeTremble, paintAnkleBoxersSide, paintBath, paintBathNear, paintTeeSquatSide, PONG_SLEEP_SQUAT, SEAT} from '../set-bath';
import {headT, keysAt, rangeOf, type Pic63} from '../shots63';

// EDU-EP63-SHORT B01-SH02 (Boss W5.2 batch H1, 5 Dec 2026; EDU-EP63-BOARD-R3 shots/B01-SH02.md): NARR L01 b "แต่ก้นไปไม่ถึง" (f59-102).
// [56, 109), shot-local = global - 56. CAM-BATH-PROFILE close (-1.55, 0.55, -0.20), yaw 90, pitch 0, f 1900, hy 760, held (the gap needs a still
// frame; the dip is the motion). Pong `right` view (facing +z = screen right) at (0, 0, -0.09), profile squat 0.35 (hip about (0, 0.59, -0.12),
// bottom about 0.53 m: the hand-span gap over the 0.40 seat), knee tremble on the composition clock; on "ไม่ถึง" (local 21) he dips 0.02 m over
// local 21-27, fails, and is back up by local 39. Arms to the same grips as SH01 (RIGHT on the basin rim, its hand off the right edge; LEFT on
// the rail, behind his back in this lens): no hand in frame. The throne lid and the pedestal are the K0-8 side silhouettes (set-bath, profile lens); the basin is
// repainted after him as the near layer (off the right edge in this lens). Boxers bunched round the ankles (home-sleep, B01-SH01 continuity).

const CAM = lens(-1.55, 0.55, -0.2, 90, 0, 1900, 760);
const AT: V3 = [0, 0, -0.09];
const G0 = rangeOf('B01-SH02').start;
const SQ = 0.35;
/** Squat fraction giving the 0.02 m dip (hip 0.59 -> 0.57): about +0.035 on the kit profile squat (measured: `hipM` in the log). */
const DIP = 0.035;
const r = (n: number) => Math.round(n);
const figLog = (a: FigAnchors | null) => a && {top: r(a.top), bottom: r(a.bottom), feet: a.feet.map(r), head: a.head.map(r), rHand: a.rHand.map(r), lHand: a.lHand.map(r)};

export const shot = (local: number): Pic63 => {
  const g = G0 + local, c = CAM;
  const dip = keysAt(local, [[21, 0], [27, 1], [31, 1], [39, 0]]);
  const squat = SQ + DIP * dip + kneeTremble(g, 99) * 0.8;
  return {paper: BATH_PAL.paper, label: false, paint: (p) => {
    const m = paintBath(p, c);
    const body = {view: 'right' as const, squat};
    const sink = camPoint(c, BATH_GRIP.sink)!, rail = camPoint(c, [BATH_GRIP.rail[0] - 0.03, BATH_GRIP.rail[1] - 0.04, BATH_GRIP.rail[2]])!;
    // the far LEFT arm runs into the picture toward the rail (x +0.52): foreshortened, so its elbow is set on the shoulder-hand line (a free 2D
    // two-bone solve folded the elbow out to the left edge, h1v1) and the whole arm stays behind his back
    const gp0 = camPoint(c, AT)!, u0 = camUnit(c, AT), shL = shoulderPoint(PONG_SLEEP_SQUAT, gp0, u0, body, 'l'), lVia: [number, number] = [(shL[0] + rail[0]) / 2 - 0.03 * u0, (shL[1] + rail[1]) / 2];
    const a = paintFigureAt(p, c, PONG_SLEEP_SQUAT, {at: AT, view: 'right', pose: 'P01', face: 'ouch', faceState: {look: [0.4, 0.8]}, t: headT(g), seed: 63100,
      fig: {squat, rArm: {to: sink, exact: true, fist: mittenThumbSide('right', 'back')}, lArm: {to: rail, via: lVia, exact: true, fist: mittenThumbSide('left', 'back')}},
      held: (q, an, u) => { paintAnkleBoxersSide(q, an, u, 1, 63300); paintBareToes(q, an, u, 'right', 63340); }});
    const u = camUnit(c, AT), gp = camPoint(c, AT)!, hem = paintTeeSquatSide(p, gp, u, body, 63360);
    paintBathNear(p, c);
    const hip = hipAnchor(PONG_SLEEP, gp, u, body), f = bodyFrame(PONG_SLEEP, body);
    const seatY = camPoint(c, [0, SEAT.y, -0.16])!;
    return {pong: figLog(a), squat: Math.round(squat * 1000) / 1000, hipM: Math.round(f.hipV * 1000) / 1000, hip: hip.map(r), seatTopAtBottom: seatY.map(r), hem: hem?.map(r), gapPx: hem ? r(seatY[1] - hem[1]) : null, gapM: hem ? Math.round(((seatY[1] - hem[1]) / camUnit(c, [0, SEAT.y, -0.16])) * 1000) / 1000 : null, u: r(u), grips: [sink.map(r), rail.map(r)],
      lidTop: m.lidTop?.map(r), cisternTop: m.cisternTop?.map(r), seatFront: m.seatFront?.map(r)};
  }};
};
