import {type CastDef, legScale} from '../kit/cast';
import {capsule, ell, hardFill, inkLine, washAt} from '../kit/draw';
import {type Leg3D, localToWorld} from '../kit/interact-3d';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import {camDist, camPoint, camUnit, type YCam} from '../kit/ycam';
import type {V3} from '../kit/space';
import {camFront, type CamFrontOpts} from './set-taxi';

// EDU-EP52-SHORT LEGS-TRIAL (Boss, 29 Nov 2026; user: "try the new way of drawing legs, so maybe some scenes can zoom the camera out").
// Stills-only trial, opt-in: a `TaxiLook.legs3d` pose paints Non's seated legs as true 3D two-bone legs (kit `interact-3d.ts`, norm
// film-visual-brief-workflow#painted-3d-interaction pattern 1) from the rig's hip, and the trial lenses below pull the camera out to show
// them. No delivered shot sets either, so every existing frame is unchanged. Compositions: `legs-trial-index.tsx`.

/** The cab floor under his feet (Oₜ y, m): the seated profile build's floor (`paintNonLegsProfile`). */
export const TRIAL_FLOOR = 0.32;

/** A seated leg pose from the beat, in Non's own frame (facing +x, his right +z): the ankle (forward of the hip, half-spacing), the knee
 *  half-spacing, the toe turn (deg, + = out), heel lift (m). The knee is solved two-bone with the card's own bone lengths, so thigh and
 *  shin keep their length (AN04) and the knee rises when the feet come back. */
export type SeatedLegPose = {ankleFwd: number; ankleHalf: number; kneeHalf: number; toeOut?: number; heel?: number; /** EP52 R3: false = never the lit thigh-top plane (it switches on a length threshold, so a pose blend made it pop) */ lit?: boolean};

/** B02-SH05 holding it in: knees pressed together, feet drawn back under the knees, toes turned a little in (clench). */
export const LEGS_HOLD: SeatedLegPose = {ankleFwd: 0.42, ankleHalf: 0.07, kneeHalf: 0.045, toeOut: -12, heel: 0.03};
/** B04-SH03 smug: knees apart, feet slid forward, toes out (relaxed, taking room). */
export const LEGS_RELAX: SeatedLegPose = {ankleFwd: 0.56, ankleHalf: 0.14, kneeHalf: 0.14, toeOut: 14};
/** EP52 R3 (user "bring the legs back"): day 1 sitting easy (B02-SH01a, B02-SH02 before the gurgle): knees a hand apart, feet under the
 *  knees a little forward. Narrower than LEGS_RELAX (day 2 takes room), wider than LEGS_HOLD (pressed knees fail on a near-square front). */
export const LEGS_SIT: SeatedLegPose = {ankleFwd: 0.5, ankleHalf: 0.11, kneeHalf: 0.11, toeOut: 6};
/** EP52 R3: tense (B01-SH02 flash-forward, B02-SH02 after the gurgle): knees drawn in, heels up a little, toes straight. */
// r2: feet kept at 0.50 forward (at 0.45 under the knees the shins ran straight down and the legs read as standing on CAM-LAP)
export const LEGS_TENSE: SeatedLegPose = {ankleFwd: 0.5, ankleHalf: 0.09, kneeHalf: 0.085, toeOut: 0, heel: 0.025};
/** A pose between two (u 0 → a, 1 → b), field by field (the knee is re-solved every frame, so bone lengths hold). */
export const mixLegs = (a: SeatedLegPose, b: SeatedLegPose, u: number): SeatedLegPose => {
  const m = (x = 0, y = 0) => x + (y - x) * u;
  return {ankleFwd: m(a.ankleFwd, b.ankleFwd), ankleHalf: m(a.ankleHalf, b.ankleHalf), kneeHalf: m(a.kneeHalf, b.kneeHalf), toeOut: m(a.toeOut, b.toeOut), heel: m(a.heel, b.heel)};
};

const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);

/** One leg: hip (on the hip line, `hipHalf` out), ankle on the floor, knee by two-bone IK bent up and toward `kneeHalf`. */
const leg = (def: CastDef, hip: V3, pose: SeatedLegPose, side: 1 | -1): Leg3D => {
  const bone = 0.336 * legScale(def), hipHalf = 0.09 * (def.height / 1.8);
  const H = localToWorld(hip, [1, 0], [side * hipHalf, 0, 0]);
  const heel = pose.heel ?? 0, A0 = localToWorld(hip, [1, 0], [side * pose.ankleHalf, 0, pose.ankleFwd]);
  const A: V3 = [A0[0], TRIAL_FLOOR + 0.04 + heel, A0[2]];
  // knee: in the plane through hip and ankle that holds the pole (up, out toward kneeHalf), at bone from both
  const d = sub(A, H), L = Math.min(len(d), 2 * bone * 0.999), u: V3 = [d[0] / len(d), d[1] / len(d), d[2] / len(d)];
  const mid: V3 = [H[0] + u[0] * L / 2, H[1] + u[1] * L / 2, H[2] + u[2] * L / 2], h = Math.sqrt(Math.max(0, bone * bone - (L / 2) ** 2));
  const kz = hip[2] + side * pose.kneeHalf, pole: V3 = [0, 1, (kz - mid[2]) * 4];
  const pd = pole[0] * u[0] + pole[1] * u[1] + pole[2] * u[2], pp: V3 = [pole[0] - pd * u[0], pole[1] - pd * u[1], pole[2] - pd * u[2]], pl = len(pp) || 1;
  const K: V3 = [mid[0] + (pp[0] / pl) * h, mid[1] + (pp[1] / pl) * h, mid[2] + (pp[2] / pl) * h];
  const t = ((pose.toeOut ?? 0) * Math.PI) / 180, foot = 0.15 * (def.height / 1.8);
  const T: V3 = [A[0] + foot * Math.cos(t), TRIAL_FLOOR + 0.03, A[2] + side * foot * Math.sin(t)];
  return {side: side === 1 ? 'r' : 'l', hip: H, knee: K, ankle: A, toe: T, shadow: true};
};

/** Both legs for a pose from the rig's hip (Oₜ). */
export const trialLegs = (def: CastDef, hip: V3, pose: SeatedLegPose): Leg3D[] => [leg(def, hip, pose, 1), leg(def, hip, pose, -1)];

/** TRIAL-FRONT: a near-square front axis (yaw -80, 10 deg off his facing; r1 at the WU yaw -68 read the pressed knees as crossed) pulled back to r 1.75 and up, pitched down to hold head to shoes (front seat backs not
 *  drawn: the cab's existing physical cheat). TRIAL-Q: the same pull-out swung to yaw -50 (40 deg off his facing, from the driver
 *  side), a three-quarter. */
export const TRIAL_LENS = {
  front: {yaw: -80, r: 1.75, eye: 1.3, pitch: -16, f: 1800, hy: 860},
  q: {yaw: -50, r: 1.6, eye: 1.3, pitch: -16, f: 1800, hy: 830},
} satisfies Record<string, CamFrontOpts>;
export const camTrial = (k: keyof typeof TRIAL_LENS, o: CamFrontOpts = {}) => camFront({...TRIAL_LENS[k], ...o});

/** Convex hull of picture points (monotone chain). */
const hull = (pts: Pt[]): Pt[] => {
  const s = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: Pt[] = [], up: Pt[] = [];
  for (const q of s) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of s.reverse()) { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return [...lo.slice(0, -1), ...up.slice(0, -1)];
};

/** EP52 legs pass (joint fix, user pick "one shot, front"): the trouser pelvis as a round shape (not a box), sized to the shirt at the
 *  waist and flaring to the hips, seen as rings of points in Non's frame: (r, u, f) offsets from the hip, u up, f forward. */
const pelvisRing = (hipHalf: number, u: number) => {
  // r2 (pass 2): hips flare only 0.01 m past the waist (r1 bulged past the shirt like a nappy), front depth 0.07
  const w = u >= 0.04 ? hipHalf + 0.04 : u >= -0.01 ? hipHalf + 0.05 : hipHalf + 0.04, c = 0.0, d = u >= 0.04 ? 0.07 : 0.072;
  // r3 (pass 2): the waist ring is its front half only; its back half projected above the belt on the pitched-down lens (a dark dome
  // between belt and shirt)
  const back = u >= 0.04 ? 0 : 1;
  return Array.from({length: 13}, (_, i) => { const t = back ? (i / 13) * 2 * Math.PI : -Math.PI / 2 + (i / 12) * Math.PI; return [w * Math.sin(t), u, c + d * Math.cos(t)] as V3; });
};
/** The belt's front arc (r, f) at waist height: the same ellipse the pelvis waist ring uses, front half only. */
const beltArc = (hipHalf: number, n = 9): [number, number][] => Array.from({length: n}, (_, i) => {
  const t = -Math.PI / 2 + (i / (n - 1)) * Math.PI; return [(hipHalf + 0.04) * Math.sin(t), 0.07 * Math.cos(t)];
});
// r4 (pass 2): the belt sits 0.045 m lower than r1–r3 (top 0.055 m over the hip joint): at 0.1 its screen-right end stayed a dark wedge in
// the bottom edge of CAM-FRONT-LEAN, where the shot's old frames show the shirt, so the push could not hand over to them without a pop
const BELT = {top: 0.055, low: 0.027, clip: 0.041};
/** The shin: round at the knee (one curve with the thigh's round end), cut straight at the trouser hem over the shoe. */
const kneeCap = (k: Pt, a: Pt, wk: number, wa: number, n = 8): Pt[] => {
  const ang = Math.atan2(a[1] - k[1], a[0] - k[0]), nx = -Math.sin(ang), ny = Math.cos(ang);
  const arc = Array.from({length: n + 1}, (_, i): Pt => { const t = ang + Math.PI / 2 + (Math.PI * i) / n; return [k[0] + (wk / 2) * Math.cos(t), k[1] + (wk / 2) * Math.sin(t)]; });
  return [...arc, [a[0] - nx * wa / 2, a[1] - ny * wa / 2], [a[0] + nx * wa / 2, a[1] + ny * wa / 2]];
};

/** The seat under him (r1 "pelvis must sit on the seat"): a soft contact shade on the cushion top round the hips, painted with the cab,
 *  before the figure. */
export const paintTrialSeatShadow = (p: Painter, c: YCam, hip: V3) => {
  const pts = Array.from({length: 16}, (_, i) => { const t = (i / 16) * 2 * Math.PI; return camPoint(c, [hip[0] + 0.06 + 0.17 * Math.cos(t), SEAT_TOP, hip[2] + 0.25 * Math.sin(t)]); })
    .filter((q): q is Pt => !!q);
  if (pts.length > 2) washAt(p, 52690, '#3b3226', 70, pts, 0.3, 0.3);
};
const SEAT_TOP = 0.58;

/** EP52 R3 round 2 (fixlist R2-03): the laptop bag's contact shadow on the seat top under it (`at` = the bag's centre), semi-axes 0.12 m
 *  toward the lens (x) and 0.20 m along the bag (z); the colour and softness of Non's seat shadow. */
export const paintBagSeatShadow = (p: Painter, c: YCam, at: V3) => {
  const pts = Array.from({length: 16}, (_, i) => { const t = (i / 16) * 2 * Math.PI; return camPoint(c, [at[0] + 0.02 + 0.12 * Math.cos(t), SEAT_TOP, at[2] + 0.2 * Math.sin(t)]); })
    .filter((q): q is Pt => !!q);
  if (pts.length > 2) washAt(p, 52691, '#3b3226', 70, pts, 0.3, 0.3);
};

/** The trial legs (r1 fix, AN03 / "torso and legs unrelated"; EP52 legs pass joint fix, AN03 / AN15). Every part of a leg is a round
 *  shape (thigh and shin capsules of equal width at the knee), and each group is inked by the outline-then-fill trick: all outlines of a
 *  group first, then all fills over them, so only the group's outer silhouette keeps its ink and the knee is one round curve, the thigh
 *  runs into the pelvis with no line across its root, and no square end shows. Groups: the far leg with the pelvis, then the near leg (its
 *  outline inside the pelvis is filled over again). The belt band goes on last over the pelvis top and the shirt's clip line. */
export const paintTrialLegs = (p: Painter, c: YCam, def: CastDef, hip: V3, pose: SeatedLegPose) => {
  const legs = trialLegs(def, hip, pose), pants = def.outfit.pants, hipHalf = 0.09 * (def.height / 1.8);
  const L = (r: number, u: number, f: number) => camPoint(c, localToWorld(hip, [1, 0], [r, u, f]));
  const pelPts = [BELT.top - 0.005, 0.01, -0.025, -0.065].flatMap((u) => pelvisRing(hipHalf, u)).map(([r, u, f]) => L(r, u, f)).filter((q): q is Pt => !!q);
  const pel = pelPts.length > 2 ? hull(pelPts) : null;
  const sorted = [...legs].sort((a, b) => camDist(c, b.knee) - camDist(c, a.knee));
  const OUT = 2.0;
  const shapes = (lg: Leg3D) => {
    // r5: the thigh's round root starts 0.02 m in toward the middle, 0.03 m forward and 0.01 m down from the hip joint, so it stays inside
    // the pelvis and under the lowered belt (at the joint itself its round top stood up past the belt's ends)
    const dz = hip[2] - lg.hip[2], k = Math.abs(dz) > 1e-6 ? 0.02 / Math.abs(dz) : 0;
    const root: V3 = [lg.hip[0] + 0.03, lg.hip[1] - 0.01, lg.hip[2] + dz * k];
    const hP = camPoint(c, root), kP = camPoint(c, lg.knee), aP = camPoint(c, lg.ankle), tP = camPoint(c, lg.toe);
    if (!hP || !kP || !aP || !tP) return null;
    const uh = camUnit(c, lg.hip), uk = camUnit(c, lg.knee), ua = camUnit(c, lg.ankle), wk = 0.114 * uk; // r2: the knee a little wider than the shin so it reads as a knee
    return {hP, kP, aP, tP, uh, uk, ua, thigh: capsule(hP, kP, 0.125 * uh, wk, 8), shin: kneeCap(kP, aP, wk, 0.08 * ua), shoe: capsule(aP, tP, 0.068 * ua, 0.054 * ua, 5)};
  };
  const tone = (far: boolean, hex: string) => (far ? mixColor(hex, '#000000', 0.16) : hex);
  const all = sorted.map(shapes);
  all.forEach((S, i) => S && washAt(p, 52740 + i, '#3b3226', 60, ell(S.tP[0], S.tP[1] + 0.012 * S.ua, 0.11 * S.ua, 0.042 * S.ua, 14), 0.25, 0.3));
  const shoe = (S: NonNullable<ReturnType<typeof shapes>>, far: boolean, i: number) => {
    hardFill(p, 52742 + i, tone(far, def.outfit.shoes), S.shoe);
    inkLine(p, 52744 + i, S.shoe, {closed: true, weight: 1.0});
  };
  sorted.forEach((lg, i) => {
    const far = i === 0, S = all[i];
    if (!S) return;
    const col = tone(far, pants), id = 52750 + i * 10;
    shoe(S, far, i); // under its own shin (the shin comes down over the shoe's heel)
    // outlines: the leg (and with the far leg, the pelvis)
    inkLine(p, id, S.shin, {closed: true, weight: OUT});
    inkLine(p, id + 1, S.thigh, {closed: true, weight: OUT});
    if (far && pel) inkLine(p, id + 2, pel, {closed: true, weight: OUT});
    // fills over them: shin, thigh, then the pelvis over the thigh roots (again after the near leg's outline)
    hardFill(p, id + 3, col, S.shin);
    hardFill(p, id + 4, col, S.thigh);
    if (pel) hardFill(p, id + 5, pants, pel);
    if (!far) hardFill(p, id + 6, col, S.thigh);
    // lit top plane on a thigh that reads long enough (r2 rule: not on one foreshortened to under 1.6x its width)
    const hT = camPoint(c, [lg.hip[0], lg.hip[1] + 0.03, lg.hip[2]]), kT = camPoint(c, [lg.knee[0], lg.knee[1] + 0.03, lg.knee[2]]), w = 0.05 * S.uh;
    if (pose.lit !== false && hT && kT && Math.hypot(kT[0] - hT[0], kT[1] - hT[1]) > 1.6 * 2 * w) hardFill(p, id + 7, mixColor(col, '#ffffff', 0.1), capsule(hT, kT, w * 0.8, 0.032 * S.uk, 6));
    // r2: a foreshortened thigh (knee toward the lens) gets the lit top of the knee instead, a soft cap inside the knee's round end, so
    // the knee reads as the near end of the thigh and not a straight leg from the belt
    else hardFill(p, id + 7, mixColor(col, '#ffffff', 0.05), ell(S.kP[0], S.kP[1] - 0.014 * S.uk, 0.036 * S.uk, 0.022 * S.uk, 14));
  });
  // belt band over the pelvis top and the shirt's clip line, a small buckle at the front
  const top = beltArc(hipHalf).map(([r, f]) => L(r, BELT.top, f)), low = beltArc(hipHalf).map(([r, f]) => L(r, BELT.low, f)).reverse();
  const band = [...top, ...low].filter((q): q is Pt => !!q);
  if (band.length > 3) { hardFill(p, 52790, '#1b1a1d', band); inkLine(p, 52791, band, {closed: true, weight: 1.0}); }
  const bk = [L(-0.022, BELT.top - 0.004, 0.073), L(0.022, BELT.top - 0.004, 0.073), L(0.022, BELT.low + 0.004, 0.073), L(-0.022, BELT.low + 0.004, 0.073)].filter((q): q is Pt => !!q);
  if (bk.length === 4) hardFill(p, 52792, '#8d8a84', bk);
};

/** r2 fix (the card's shirt hem showed under the lap): the convex picture region above the trial belt line; the seated card is painted
 *  inside it, so nothing of the torso card hangs below the waist and the pelvis and 3D legs own everything under the belt. */
export const trialAboveBelt = (c: YCam, def: CastDef, hip: V3): Pt[] => {
  const L = (r: number, f: number) => camPoint(c, localToWorld(hip, [1, 0], [r, BELT.clip, f]));
  const belt = beltArc(0.09 * (def.height / 1.8)).map(([r, f]) => L(r, f)).filter((q): q is Pt => !!q);
  if (belt.length < 2) return [[-200, -200], [1280, -200], [1280, 2200], [-200, 2200]];
  const xs = belt.map((q) => q[0]), lo = belt[xs.indexOf(Math.min(...xs))], hi = belt[xs.indexOf(Math.max(...xs))];
  return hull([...belt, [-200, -200], [1280, -200], [-200, lo[1]], [1280, hi[1]]]);
};

/** EP52 legs pass: true while any part the trial paints below the belt (pelvis, belt, knees, shoes) is inside the 1920 px frame, with a
 *  margin for ink. Once false the shot paints exactly its old waist-up path (no clip, no legs), so the picture equals the old one. */
export const trialLegsVisible = (c: YCam, def: CastDef, hip: V3, pose: SeatedLegPose, H = 1920, margin = 12): boolean => {
  const hipHalf = 0.09 * (def.height / 1.8), L = (r: number, u: number, f: number) => camPoint(c, localToWorld(hip, [1, 0], [r, u, f]));
  const pts = [...beltArc(hipHalf).map(([r, f]) => L(r, BELT.top + 0.01, f)), ...pelvisRing(hipHalf, BELT.top - 0.005).map(([r, u, f]) => L(r, u, f)),
    ...trialLegs(def, hip, pose).flatMap((lg) => [lg.knee, lg.ankle, lg.toe].map((q) => camPoint(c, q)))];
  return pts.some((q) => !q || q[1] < H + margin);
};
