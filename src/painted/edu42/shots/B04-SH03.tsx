import type {ReactNode} from 'react';
import type {Brush} from '../../BrushCanvas';
import {ell, washAt} from '../../kit/draw';
import {paintFigureAt} from '../../kit/figure-at';
import {BONE} from '../../kit/cast';
import {LANDMARKS, dist3, elbowIK} from '../../kit/hand-place';
import {Hands3D} from '../../kit/hand3d';
import {macroSkeleton} from '../../kit/hands';
import {handFacing} from '../../kit/hand-gestures';
import {MID_ACTIONS, MID_POLE, bodyDir, bodyFor, placeMidHand, type Body, type MidHand, type MidPlaced} from '../../kit/mid-hands';
import {makePainter, type Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit} from '../../kit/ycam';
import {paintNoseWrinkle} from '../faces';
import {C, FAH, lfCamp} from '../looks';
import {rec} from '../measure';
import {cameraBetween, mix, plate, smooth, span} from '../plate';
import {paintCupPx} from '../props';
import {handArms} from '../situp';

// B04-SH03 (EDU-EP42-SCENE-R1.1 DV8, G909-1002, 93 f): Fah shouts from outside, CAMP-CLOSE. Camera (-0.22, 1.00, -1.58) -> (-0.22, 1.00,
// -1.70), yaw 0, f 1400, hy 800, ease-in-out (Fah 1.42 -> 1.30 m). Fah (`woman-tied + new: teal-fleece`) standing square at (-0.20, 0, -3.00),
// front view: RIGHT hand kit `hold-cup` (the blue cup painted under the 3D grip), LEFT hand kit `fan-nose` (elbow pole down and forward),
// three fan bursts on the measured speech, body `lean` recoil toward screen left, `angry` -> `disgusted` + `new: nose-wrinkle` from L11.
// Hands: kit five-finger 3D (`Hands3D`, close shot 1-1.5 m) on rig arms drawn to the solved wrists (`noHand`, `exact`).
const N = 93;
const NOOP = new Proxy({}, {get: () => () => undefined}) as Brush;
const AT: V3 = [-0.20, 0, -3.0];
/** Lean pivot height (m above the ground): the rig's hip joint for FAH (`cast.ts` rotates the upper body about `hipV`), measured. */
const HIP = 0.63;
const CUP_R = 0.043;
const cam = (f: number) => cameraBetween([-0.22, 1.0, -1.58, 0, 1400, 800], [-0.22, 1.0, -1.7, 0, 1400, 800], smooth(span(f, 0, N - 1)), 0.12);

/** Upper-body lean (rad, + toward screen right): recoil L11-14 (a snap) to -0.09 (5.2 deg), extra on "ไข่" L53-60 to -0.105 (6 deg), back to -0.09 by L75 (fix batch 2: was -0.07 / -0.09). */
const leanAt = (f: number) => -0.09 * smooth(span(f, 11, 14)) - 0.015 * smooth(span(f, 53, 60)) * (1 - smooth(span(f, 60, 75)));
/** The body frame turned by the lean about the hip (front view: body +x is screen left, so a + lean tips +y toward -x). */
const leanBody = (b: Body, a: number): Body => {
  const c = Math.cos(a), s = Math.sin(a), y: V3 = [c * b.y[0] - s * b.x[0], c * b.y[1] - s * b.x[1], c * b.y[2] - s * b.x[2]];
  const x: V3 = [c * b.x[0] + s * b.y[0], c * b.x[1] + s * b.y[1], c * b.x[2] + s * b.y[2]];
  return {...b, x, y, at: [b.at[0] + HIP * (b.y[0] - y[0]), b.at[1] + HIP * (b.y[1] - y[1]), b.at[2] + HIP * (b.y[2] - y[2])]};
};

/** Fix batch 2 (viewer-check-fix1 items 1-2): the kit `fan-nose` wrist sat beside the cheek and read as calling. Here the LEFT hand fans
 *  with a wrist hinge (a wiper) in front of the nose: flat `stop` hand, palm toward her face, back to the lens. Inner peak `IN`: fingers point
 *  across the face toward screen left (77 deg off vertical, nearly level) at nose height, below the eye line, palm centre just screen right of the nose;
 *  outer peak `OUT`: palm at the mouth corner beside the screen-right cheek, fingers tipped 45 deg outward (clear of the eye). The forearm travels a little with the hand. Palm
 *  centre peak to peak about 0.06 m (~50 px at 540 wide). Wrist and fingers in the body frame (x outward for the left hand). */
const lerp3 = (a: V3, b: V3, u: number): V3 => [mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], u)];
const KIT_FAN = MID_ACTIONS['fan-nose'].l;
const IN = {w: [-0.083, 0.224, 0.22] as V3, f: [-0.97, 0.22, -0.1] as V3}, OUT = {w: [-0.055, 0.19, 0.22] as V3, f: [0.71, 0.71, -0.1] as V3};
/** q 0 = outer peak, 1 = inner peak. */
const fanAt = (q: number): MidHand => ({...KIT_FAN, gesture: 'stop', w: lerp3(OUT.w, IN.w, q), f: lerp3(OUT.f, IN.f, q), b: [0, 0, 1]});
const HOLD: MidHand = {...MID_ACTIONS['hold-cup'].r, w: [0.02, -0.18, 0.3]};
const HANG: MidHand = {gesture: 'relaxed', w: [0.03, -0.53, 0.03], f: [0, -1, 0.06], b: [0.85, 0, 0.5]};
/** Raise path L3-L14 (ease-out): hang -> in front of the belly -> in front of the chin -> wave centre (wrist, body frame). */
const PATH: V3[] = [HANG.w!, [-0.04, -0.33, 0.24], [-0.09, 0.0, 0.28], fanAt(1).w!];
const along = (pts: V3[], u: number): V3 => { const t = Math.min(pts.length - 1.0001, Math.max(0, u) * (pts.length - 1)), i = Math.floor(t); return lerp3(pts[i], pts[i + 1], t - i); };
/** Fan phase q (1 = inner peak at the nose, 0 = outer peak beside the cheek), one sweep per 6 f inside the three bursts. Fix batch 2: every
 *  burst starts and ends at the nose (the holds keep the hand across the nose against the smell, never upright over the eye); the last
 *  burst finishes its sweep back to the nose by the shot end (L87-92). The raise reaches the nose at L14 (was L11), so the first burst is L14-38. */
const fanQ = (f: number) => {
  for (const [a, b] of [[14, 38], [41, 65], [69, 92]]) if (f >= a && f <= b) return (1 + Math.cos((Math.PI * (f - a)) / 6)) / 2;
  return 1;
};
/** LEFT hand at local frame f: one IK chain per frame, the pole eased from the kit default to `fan-nose`'s over the raise. */
const leftHand = (f: number): MidHand => {
  const u = 1 - (1 - span(f, 3, 14)) ** 2;
  if (u <= 0) return HANG;
  const w = along(PATH, u), pole = lerp3(MID_POLE, KIT_FAN.pole!, u), mid = fanAt(1);
  if (u < 1) return {gesture: u < 0.4 ? 'relaxed' : 'stop', w, f: lerp3(HANG.f!, mid.f!, u), b: lerp3(HANG.b!, mid.b!, u), pole};
  return fanAt(fanQ(f));
};

type Out = {placed: MidPlaced[]};
const paint = (p: Painter, f: number): Out | null => {
  const c = cam(f);
  lfCamp(c, f / 30 + 3, 'B04-SH03').paint(p);
  const lean = leanAt(f), body = leanBody(bodyFor(c, FAH, AT, 'front'), lean);
  // elbows re-solved per frame with both bones at 1.04 x BONE (the kit's 1.08 upper arm drew 1.09 bones on screen for the hanging right arm, AN04)
  const solve = (side: 'right' | 'left', m: MidHand, base: number): MidPlaced => {
    const q = placeMidHand(body, side, m, base), s = side === 'right' ? 1 : -1, pl = m.pole ?? MID_POLE, B = BONE * (FAH.armScale ?? 1) * 1.04;
    return {...q, E: elbowIK(q.S, q.hand.wrist, bodyDir(body, [s * pl[0], pl[1], pl[2]]), B, B)};
  };
  const r = solve('right', HOLD, 9000), l = solve('left', leftHand(f), 9240);
  const arm = (q: MidPlaced) => { const to = camPoint(c, q.hand.wrist), via = camPoint(c, q.E); return to && via ? {to, via, noHand: true, exact: true} : undefined; };
  const disg = f >= 11, talk = (f >= 3 && f <= 23) || (f >= 39 && f <= 87), pressed = (f >= 24 && f <= 38) || f >= 88;
  const mouth = talk ? (Math.floor(f / 4) % 3 ? 'shout' : 'gape') : pressed ? 'wavy' : 'flat';
  const squint = disg ? mix(0.4, 0.95, smooth(span(f, 11, 17))) : 0; // fix batch 2: 0.6 -> 0.95 (lid opening 0.43)
  const a = paintFigureAt(p, c, FAH, {at: AT, view: 'front', t: f / 30 + 2, seed: 4304, face: disg ? 'disgusted' : 'angry',
    faceState: {mouth: mouth as 'shout', look: [0.5, 0], ...(disg ? {squint} : {})}, fig: {lean, rArm: arm(r), lArm: arm(l)}});
  if (!a) return null;
  const px = a.chin - a.headTop, u = camUnit(c, AT);
  if (disg) paintNoseWrinkle(p, 4340, FAH.head.skin, a.head, px, smooth(span(f, 11, 14)), -0.06, true); // fix batch 2: up on the bridge (at 0 it read as a moustache)
  // gold rim from the low sun (world-fixed in lfCamp: frame right at this yaw), on her left side (screen right)
  washAt(p, 43310, '#ffd98a', 60, ell(a.head[0] + 0.04 * u, a.head[1] - 0.05 * u, 0.16 * u, 0.2 * u, 16), 0.6, 0.3);
  // the blue cup in the RIGHT grip: painted on the canvas, the 3D fingers close over it
  const cc = LANDMARKS.grip(macroSkeleton(r.hand), CUP_R), cp = camPoint(c, cc);
  if (cp) paintCupPx(p, 43300, cp, camUnit(c, cc));
  if ([0, 11, 14, 17, 20, 26, 32, 38, 41, 47, 53, 59, 65, 72, 75, 81, 87, 92].includes(f)) {
    const L = BONE * (FAH.armScale ?? 1), seg = (q: MidPlaced, sh: [number, number]) => {
      // screen length over the bone at the segment's own depth (perspective removed): <= 1.05 means no stretch on screen
      const w = camPoint(c, q.hand.wrist)!, e = camPoint(c, q.E)!, mid = (a: V3, b: V3): V3 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
      return `${(Math.hypot(e[0] - sh[0], e[1] - sh[1]) / (L * camUnit(c, mid(q.S, q.E)))).toFixed(3)} ${(Math.hypot(w[0] - e[0], w[1] - e[1]) / (L * camUnit(c, mid(q.E, q.hand.wrist)))).toFixed(3)}`;
    };
    const lsk = macroSkeleton(l.hand), tip = (j: V3[]) => Math.round(camPoint(c, j[j.length - 1])![0]);
    rec(`B04-SH03 L${f} digits`, {'l thumb index little tip x': `${tip(lsk.fingers.thumb.joints)} ${tip(lsk.fingers.index.joints)} ${tip(lsk.fingers.little.joints)}`,
      'l palm normal z (+ = toward lens side)': +lsk.normal[2].toFixed(2), 'cam z': +c.z.toFixed(2),
      'l palm x y (540)': `${Math.round(camPoint(c, lsk.palmCentre)![0] / 2)} ${Math.round(camPoint(c, lsk.palmCentre)![1] / 2)}`,
      'hand top y / x span (540)': (() => { const pts = Object.values(lsk.fingers).flatMap((d) => d.joints.map((j) => camPoint(c, j)!)); return `${Math.round(Math.min(...pts.map((q) => q[1])) / 2)} / ${Math.round(Math.min(...pts.map((q) => q[0])) / 2)}-${Math.round(Math.max(...pts.map((q) => q[0])) / 2)}`; })(),
      'eyes x (540) y': `${Math.round((a.head[0] - 0.16 * px) / 2)} ${Math.round((a.head[0] + 0.16 * px) / 2)} ${Math.round(a.head[1] / 2)}`, 'nose y (540)': Math.round((a.head[1] + 0.11 * px) / 2)});
    const pal = camPoint(c, macroSkeleton(l.hand).palmCentre)!, lw = camPoint(c, l.hand.wrist)!, cupBot = cp ? cp[1] + 0.09 * 0.45 * camUnit(c, cc) : NaN;
    rec(`B04-SH03 L${f}`, {'fah top y': Math.round(a.top), 'fah bottom y': Math.round(a.bottom), 'fah chin y': Math.round(a.chin), 'fah head x': Math.round(a.head[0]),
      'head px': Math.round(px), 'head y': Math.round(a.head[1]), 'l wrist x': Math.round(lw[0]), 'l wrist y': Math.round(lw[1]), 'l palm y': Math.round(pal[1]), 'palm h m': +macroSkeleton(l.hand).palmCentre[1].toFixed(3),
      'l elbow below fwd out m': `${(l.S[1] - l.E[1]).toFixed(3)} ${(l.E[2] - l.S[2]).toFixed(3)} ${(l.E[0] - l.S[0]).toFixed(3)}`, 'bone3d l r': `${(dist3(l.S, l.E) / L).toFixed(3)} ${(dist3(l.E, l.hand.wrist) / L).toFixed(3)} ${(dist3(r.S, r.E) / L).toFixed(3)} ${(dist3(r.E, r.hand.wrist) / L).toFixed(3)}`,
      'px/bone l (up, fore)': seg(l, a.lShoulder), 'px/bone r (up, fore)': seg(r, a.rShoulder), 'cup bottom y': Math.round(cupBot), lean: +lean.toFixed(3),
      'thumb l r': `${handFacing(c, l.hand).shows}/${handFacing(c, l.hand).thumbOnScreen} ${handFacing(c, r.hand).shows}/${handFacing(c, r.hand).thumbOnScreen}`, 'mouth x y': `${Math.round(a.head[0])} ${Math.round(a.chin - 0.16 * px)}`,
      'shoulder px-proj': Math.round(Math.hypot(a.lShoulder[0] - camPoint(c, l.S)![0], a.lShoulder[1] - camPoint(c, l.S)![1]) + Math.hypot(a.rShoulder[0] - camPoint(c, r.S)![0], a.rShoulder[1] - camPoint(c, r.S)![1]))});
  }
  return {placed: [r, l]};
};

export const shot = {
  ...plate('B04-SH03', C.mist, (p, f) => { paint(p, f); }),
  Overlay: ({tl}: {tl: number}): ReactNode => {
    const f = Math.round(tl * 30), out = paint(makePainter(NOOP, {t: 0, frame: 0}), f);
    return out ? <Hands3D cam={cam(f)} arms={handArms(out.placed)} props={[]} /> : null;
  },
};
