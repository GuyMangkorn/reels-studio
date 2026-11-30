import {armBones} from '../../kit/cast';
import {inkLine, ell, hardFill} from '../../kit/draw';
import {paintFigureAt} from '../../kit/figure-at';
import {handFacing} from '../../kit/hand-gestures';
import {LANDMARKS, elbowIK, forwardFor, specHand} from '../../kit/hand-place';
import type {Painter, Pt} from '../../kit/painter';
import {add3, scale3, type V3} from '../../kit/space';
import {camPoint, type YCam} from '../../kit/ycam';
import {BANK_TONE, BANK_WIDE, bankLanyard, circle3, lens, paintBag} from '../cast55';
import {peeBounce} from '../pee-dance';
import {KEYHOLE, PORCH_PAL_GLINT, facingDeg, frameOf, keySvgFor, paintPorchSet, type KeyHand} from '../set-porch';
import {camLine, hashU, headT, type Pic55} from '../shots55';

// EDU-EP55-SHORT B01-SH01 (Boss W5.2 P1, 30 Nov 2026; restaged in Boss fix 2, 30 Nov 2026, viewer check draft r1): the hook, [0, 36), 36 f,
// label off. Fix 2: the R3 hinge-side lens saw the lock plate edge-on (no plate, no keyhole) and the key was farther from the lens than Bank.
// The lens moves to the LOCK side (CAM_LOCK_SIDE, door face about 40 deg to the view), Bank faces it (12 deg off) with the lock at his LEFT
// front, so his LEFT hand pinches a big brass key (0.18 m with the bow, bow and blade drawn) whose tip scrapes the enlarged plate (`lockScale` 1.7) beside
// the keyhole; the bag hangs from his RIGHT hand on screen left. Knees: the kit knock at amount 1.3 with a deeper bounce dip, the knee X
// below the caption band (1090-1344), feet apart and toed in. Head clock t = frame / 30 + 0.3 (no blink at frame 0, LF55-07).
export const FRAMES = 36;
const BOUNCE = peeBounce({hz: 3.75, dip: 0.035, heel: 0.05});
const S = 55000;

/** Fix 2 lens: on the lock side of the door, out from the wall, hip height, looking back across the lock at Bank. */
export const CAM_LOCK_SIDE_0 = lens(0.95, 0.86, 0.56, -67, 0, 560, 1110);
export const CAM_LOCK_SIDE_1 = lens(0.93, 0.87, 0.53, -65, 0, 560, 1110);
export const camAt = (local: number): YCam => camLine(CAM_LOCK_SIDE_0, CAM_LOCK_SIDE_1, local, 0, FRAMES - 1, (t) => t);
/** Bank's feet and facing (deg from -z toward +x): toward the lens, 12 deg off it toward the lock. */
export const BANK_HOOK: V3 = [0.16, 0, 0.42];
export const BANK_HOOK_FACING = facingDeg(100);
const LOCK_SCALE = 1.7;
/** Key tip on the enlarged plate just above and outside the keyhole (scrapes, never enters); the big key's length (tip to pinch). */
const TIP: V3 = [0.395, 1.13, 0.02], KEY_L = 0.16;
/** The key comes at the plate obliquely from his side (out of the door and toward him), square to this lens so its whole length shows. */
const KEY_DIR: V3 = [-0.4, 0.06, 0.914];
/** LEFT shoulder estimate: 0.18 m to his left of the feet at 1.40 m. */
const SHOULDER: V3 = add3(BANK_HOOK, add3(scale3(frameOf(BANK_HOOK_FACING).right, -0.18), [0, 1.4, 0]));

/** Bank's LEFT hand pinching the key bow: thumb up, back of the hand toward the lens side (+x), the key out of the door along +z. */
const leftKeyHand = (jitter: number): KeyHand => {
  const tip: V3 = [TIP[0], TIP[1] + jitter, TIP[2]], pinch: V3 = add3(tip, scale3(KEY_DIR, KEY_L));
  const hand = specHand({gesture: 'pinch', side: 'left', ...forwardFor('left', [0, 1, 0], [1, 0, 0.35]), base: 55200, tone: BANK_TONE, put: {landmark: LANDMARKS.pinch, at: pinch}});
  return {hand, pinch, tip, arm: {hand, elbow: [0.3, 0.92, 0.3], handOnly: true, sleeve: '#f2f0ea'}};
};

export const shot = (local: number): Pic55 => {
  const c = camAt(local), jitter = 0.012 * (hashU(Math.floor(local / 3), 551) - 0.5), kh = leftKeyHand(jitter);
  const b = BOUNCE((local + 4) / 30, {} as never).body!, kn = {...b.knock!, amount: 1.3};
  const rt = frameOf(BANK_HOOK_FACING).right;
  // LEFT elbow two-bone on the cast's bones, pole down and out to his left (AN04, AN05)
  const [ub, lb] = armBones(BANK_WIDE), elbow = elbowIK(SHOULDER, kh.hand.wrist, add3(scale3(rt, -0.5), [0, -1, 0.1]), ub, lb);
  const wrist = camPoint(c, kh.hand.wrist, 0.05), via = camPoint(c, elbow, 0.05);
  const swing = (5 * Math.PI / 180) * Math.sin(Math.PI * 3.75 * (local + 4) / 30);
  const up = Math.hypot(...(SHOULDER.map((v, i) => v - elbow[i]) as V3)), fore = Math.hypot(...(elbow.map((v, i) => v - kh.hand.wrist[i]) as V3));
  const key = keySvgFor(c, kh, 1.6);
  // the key bow: a brass ring with its hole on the far side of the pinch from the tip (under the 3D hand, so the fingers overlap it)
  const dir: V3 = [kh.pinch[0] - kh.tip[0], kh.pinch[1] - kh.tip[1], kh.pinch[2] - kh.tip[2]], dl = Math.hypot(...dir);
  const bowC = add3(kh.pinch, scale3(dir, 0.032 / dl));
  const bow = circle3(bowC, 0.03, 'x', 18).map((v) => camPoint(c, v, 0.05)).filter(Boolean) as Pt[];
  const hole = circle3(bowC, 0.011, 'x', 12).map((v) => camPoint(c, v, 0.05)).filter(Boolean) as Pt[];
  const hf = handFacing(c, kh.hand);
  return {
    paper: PORCH_PAL_GLINT.sky, label: false,
    hands3d: {cam: c, arms: [kh.arm]},
    vec: [
      ...(bow.length > 2 ? [{pts: bow, fill: '#d9a531', stroke: '#4a3510', w: 3, under: true}, {pts: hole, fill: '#3a2a12', under: true}] : []),
      ...(key ? [{pts: key.blade, fill: '#e0ad38', stroke: '#4a3510', w: 3.5}, {pts: [key.hi[0], key.hi[1]], stroke: '#fff0b8', w: 5, closed: false}] : []),
    ],
    log: {armRatio: [+(up / ub).toFixed(3), +(fore / lb).toFixed(3)], thumb: hf, keyhole: camPoint(c, KEYHOLE, 0.05), tip: camPoint(c, kh.tip, 0.05), pinch: camPoint(c, kh.pinch, 0.05)},
    paint: (p: Painter) => {
      paintPorchSet(p, {cam: c, pal: PORCH_PAL_GLINT, lockScale: LOCK_SCALE});
      const a = paintFigureAt(p, c, BANK_WIDE, {at: BANK_HOOK, facing: BANK_HOOK_FACING, pose: 'P01', face: 'shock',
        faceState: {brow: 'up', eyes: 'wide', mouth: 'clench', look: [0.8, 0.15]}, t: headT(local), seed: S + 500, pitchCue: false, shadow: {op: 70},
        fig: {...b, knock: kn, lean: -0.05 + (b.lean ?? 0), rise: 0.02 + (b.rise ?? 0), sideShade: 0.1,
          ...(wrist && via ? {lArm: {to: wrist, via, exact: true, noHand: true}} : {})},
        held: (q, an, uu) => { bankLanyard(q, an, uu); paintBag(q, an.rHand, uu, S + 800, -Math.abs(swing)); }});
      // the key ring hanging under the pinch (13 identical keys), painted at this figure-scale lens
      const ringC: V3 = add3(kh.pinch, [0.006, -0.035, 0.01]), P = PORCH_PAL_GLINT;
      for (let k = 0; k < 13; k++) {
        const ang = -0.9 + k * (2.07 / 13), r0: V3 = add3(ringC, [0, -0.024 * Math.cos(ang), 0.024 * Math.sin(ang)]);
        const sw = 0.006 * Math.sin(local * 1.3 + k);
        const r1: V3 = add3(r0, [0.004 * (k % 3) + sw, (-0.05 - 0.006 * (k % 2)) * 1.35, 0.02 * Math.sin(ang)]);
        const a0 = camPoint(c, r0, 0.05), a1 = camPoint(c, r1, 0.05);
        if (a0 && a1) inkLine(p, S + 600 + k, [a0, a1], {closed: false, weight: 9, color: P.brass, curve: 0});
        if (a1) hardFill(p, S + 620 + k, P.brass, ell(a1[0], a1[1], 6, 6, 8));
      }
      const ring = circle3(ringC, 0.024, 'x', 18).map((v) => camPoint(c, v, 0.05)).filter(Boolean) as Pt[];
      inkLine(p, S + 640, ring, {weight: 3.5, color: '#b88f2a', closed: true});
      // sun glint where the tip scrapes the plate
      const pt = camPoint(c, kh.tip, 0.05);
      if (pt) for (let i = 0; i < 4; i++) { const g = i * Math.PI / 2 + 0.3 + local * 0.4; inkLine(p, S + 670 + i, [[pt[0] + 7 * Math.cos(g), pt[1] + 7 * Math.sin(g)], [pt[0] + 30 * Math.cos(g), pt[1] + 30 * Math.sin(g)]], {closed: false, weight: 3.5, color: '#fff8dc'}); }
      return {bank: a};
    },
  };
};
