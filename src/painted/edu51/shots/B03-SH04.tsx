import {speechOpen} from '../../kit/lip-sync';
import {hardFill, inkLine} from '../../kit/draw';
import type {Painter, Pt} from '../../kit/painter';
import {PROP, paintSpillOn, type ArmM} from '../jay';
import {JAY_ENV} from '../jay-env';
import {lineupFrame, type LineupFig} from '../looks';
import {camOf, easeOut, lerp, orbitMix, RANGE51, shot51, smooth, span, type Orbit} from '../shot51';
import {jaySpill} from './B03-SH03';

// B03-SH04 (Boss W5.2 G3, 28 Nov 2026; BOARD-R3): push toward Jay in his spot. 0-10 his RIGHT mitten rises, sheepish, from the thigh to beside his
// head (ease-out; going up on "ผม" at 7); LEFT mitten covers his lap with the phone under it from local 0 (cut cheat). `worried` + talk (L09),
// eyes on the lens. 8-16 V3 turns to him: eyes `look [0.9, 0]` + `headCock` 6 (the kit's front three-quarter head is not supported on a seated
// card, so the board's fallback). Camera: orbit pivot (+1.10, 0.85, -0.30), yaw 6 -> 12, r 2.40 -> 1.85, eye 1.05, pitch 0, f 1100.
// Raised hand: `R_UP` below (hand about 1.03 m beside the cheek, elbow out and down at 0.77 m). The board's 1.20 m with the elbow down at the ribs is out of
// reach on the seated card (shoulder 0.86 m measured; elbow at the ribs = about 0.66 m, so the mitten tops out near 0.92 m); `SEAT_ARMS.raiseSheepish`
// (jay.ts) measures 1.12 / 1.15 x bone, so this shot keeps its own targets within 1.05 x.
const ID = 'B03-SH04';
const A: Orbit = {pivot: [1.10, 0.85, -0.30], r: 2.40, yaw: 6, eye: 1.05, f: 1100, pitch: 0};
const B: Orbit = {...A, r: 1.85, yaw: 12};
/** RIGHT hand resting open on the middle of the right thigh, clear of the LEFT hand on the lap: the raise starts here. */
const R_THIGH: ArmM = {via: [-0.10, -0.225], to: [-0.02, -0.43]};
/** RIGHT hand up open beside his head at about 1.03 m (cheek height), elbow out and down below the shoulder (0.77 m), forearm upright, palm to
 *  the lens: a raised hand, not a flex (r1 had the elbow at shoulder height with the mitten tipped toward the head and read as a biceps flex).
 *  Replaces `SEAT_ARMS.raiseSheepish` here, which measures 1.12 x (RIGHT) and 1.15 x (LEFT) bone. */
const R_UP: ArmM = {via: [-0.22, -0.09], to: [-0.20, 0.14]};
/** LEFT hand flat over the lap at 0.40 m, the phone under it; elbow straight down at the waist (1.00 / 0.99 x bone). */
const L_LAP: ArmM = {via: [0.0, -0.26], to: [-0.14, -0.44]};
/** The raise as a swing about the shoulder: the elbow and the forearm turn by angle with their lengths eased, so neither bone shrinks mid-way
 *  (a straight-line mix of the targets folds the upper arm to 0.8 x at mid-raise). */
const swing = (a: ArmM, b: ArmM, e: number): ArmM => {
  const pol = (v: Pt) => [Math.atan2(v[1], v[0]), Math.hypot(v[0], v[1])], ang = (x: number, y: number) => { let dd = y - x; while (dd > Math.PI) dd -= 2 * Math.PI; while (dd < -Math.PI) dd += 2 * Math.PI; return x + dd * e; };
  const [ua, ul] = pol(a.via), [ub, ulb] = pol(b.via), fa = pol([a.to[0] - a.via[0], a.to[1] - a.via[1]]), fb = pol([b.to[0] - b.via[0], b.to[1] - b.via[1]]);
  const vu = ang(ua, ub), lu = lerp(ul, ulb, e), via: Pt = [lu * Math.cos(vu), lu * Math.sin(vu)];
  // the forearm turns counter-clockwise on screen (down-right -> across the chest -> up), in front of the body
  let fd = fb[0] - fa[0]; if (fd < 0) fd += 2 * Math.PI;
  const vf = fa[0] + fd * e, lf = lerp(fa[1], fb[1], e);
  return {via, to: [via[0] + lf * Math.cos(vf), via[1] + lf * Math.sin(vf)]};
};
const START = RANGE51[ID][0];

/** The phone flat on his lap under the LEFT mitten: the part that shows to screen left of the mitten (painted over the figure). */
const phoneUnderHand = (p: Painter, lHand: Pt, u: number) => {
  const x1 = lHand[0] - 0.035 * u, x0 = x1 - 0.07 * u, y0 = lHand[1] - 0.012 * u, y1 = lHand[1] + 0.022 * u;
  const pts: Pt[] = [[x0 + 0.006 * u, y0], [x1, y0 - 0.004 * u], [x1, y1], [x0, y1 + 0.003 * u]];
  hardFill(p, 51745, PROP.phone, pts);
  inkLine(p, 51746, pts, {color: '#15171a', weight: 0.8, closed: false});
};

export const shot = shot51(ID, '#e4d2b2', (p, f) => {
  const cam = camOf(orbitMix(A, B, smooth(span(f, 0, 71))));
  const env = JAY_ENV.L09, open = speechOpen(env.env, START + f - env.start);
  const up = easeOut(span(f, 0, 10)), turn = smooth(span(f, 8, 16));
  const jay: LineupFig = {
    face: 'worried', faceState: {mouth: 'talk', open, look: [0, 0]},
    arms: {r: swing(R_THIGH, R_UP, up), l: L_LAP},
    fig: {kneesIn: 1, nod: [0, 0.06]},
    held: (q, a, u) => { paintSpillOn(q, a, u, jaySpill); phoneUnderHand(q, a.lHand, u); },
  };
  // Round 4 E2 (Film): her plum skirt drapes over both thighs to 0.6 of the thigh, so the near legs read as thighs joined to the hips with bare
  // knees below the hem (r3 showed the thighs end-on as open ring stubs with a gap under the blouse)
  const v3: LineupFig = {face: 'worried', faceState: {look: [lerp(0.05, 0.9, turn), lerp(0.6, 0, turn)]}, fig: {headCock: 6 * turn}, lap: {skirt: 0.6}};
  lineupFrame(p, cam, {spot: 1, marks: false, v: [{}, {}, v3], jay, lap: true});
});
