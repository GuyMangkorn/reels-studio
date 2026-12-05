import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {figLog, lens, MILD, mildBag, paintFlipFlopFoot} from '../cast62';
import type {FigAnchors} from '../../kit/cast';
import {armTo, gaitAt, paintClimber, swingHand, type FootStep, type Gait} from '../climb62';
import {KNEEL, legsAt} from '../pose62';
import {MALL_PAL, paintMall, railGrip, signWords} from '../set-mall';
import {camLine, easeIO, facingDeg, mix, mixV, seg, talkOpen, type Pic62} from '../shots62';

// EDU-EP62-SHORT B05-SH02 (Boss W5.2 batch C, 5 Dec 2026; EDU-EP62-BOARD-R4): MILD "อุ๊ย เชือกรองเท้าหลุด!", [1482, 1547), 65 f.
// CAM-QUEUE-FRONT (-0.10, 1.00, 1.90) -> (-0.10, 0.95, 1.80), yaw 0 -> 3, pitch -3, f 1100, hy 820, crane down local 20-45 (ease in-out).
// From MILD-INC1 (0.25, 0.235, -1.00) facing -z (her back to the lens): on "อุ๊ย" she turns toward the RIGHT rail (yaw 0 -> 90 -> 180, two
// pivot steps on step 1, local 3-9), RIGHT fist on the rail until local 7 (C-08: once she faces +z the RIGHT rail is on her LEFT, 0.5 m
// across her body, AN13; board "lets go at 28"), then steps down onto the flat steps (RIGHT local 9-13, LEFT 12-17) facing the queue. On
// "เชือกรองเท้า" she drops to MILD-KNEEL (`pose62.ts` KNEEL, C-09) over local 26-38: pelvis down to 0.37 m, the RIGHT foot steps back and the
// RIGHT knee lands on flat step 2 at 38 (knee contact shadow), LEFT foot planted forward (red flip-flop in view); RIGHT hand to her LEFT knee,
// LEFT hand down toward her LEFT foot (C-10: ankle height, the kit arm 0.50 m cannot reach the foot from the kneel without folding her
// over); torso pitched 0.50 rad. Face happy (forced: brows up, wide smile), talking local 3-58 (L18 f1485-1540).
export const FRAMES = 65;
const G0 = 1482;
export const camAt = (l: number): YCam => camLine(lens(-0.1, 1.0, 1.9, 0, -3, 1100, 820), lens(-0.1, 0.95, 1.8, 3, -3, 1100, 820), l, 20, 45, easeIO);
const START = {r: [0.35, 0.235, -1.0] as V3, l: [0.15, 0.235, -1.0] as V3};
const STEPS: FootStep[] = [
  {side: 'r', lift: 3, land: 6, at: [0.2, 0.235, -0.95], clear: 0.05}, {side: 'l', lift: 5, land: 8, at: [0.36, 0.235, -1.02], clear: 0.05},
  {side: 'r', lift: 9, land: 13, at: [-0.06, 0, -0.45], clear: 0.1}, {side: 'l', lift: 12, land: 17, at: [0.12, 0, -0.09], clear: 0.1}];
const yawAt = (l: number) => 180 * seg(l, 3, 9, easeIO);
const KNEE0 = 26, KNEE1 = 38;

const bodyAt = (l: number) => {
  const facing = facingDeg(yawAt(l));
  const g = gaitAt(STEPS, START, Math.min(l, KNEE0), {facing, ramp: 3});
  if (l <= KNEE0) return {g, facing, k: 0};
  const k = seg(l, KNEE0, KNEE1, easeIO), arc = Math.sin(Math.PI * seg(l, KNEE0, KNEE1 - 3)) * 0.06;
  const g0 = gaitAt(STEPS, START, KNEE0, {facing}), a0 = g0.legs[0].ankle;
  const ank = mixV(a0, KNEEL.ankR, seg(l, KNEE0, KNEE1 - 2, easeIO)), ankR: V3 = [ank[0], ank[1] + arc, ank[2]];
  const L = legsAt(mixV(g0.hip, KNEEL.pelvis, k), {ankle: ankR, toe: mixV(g0.legs[0].toe, KNEEL.toeR, k), shadow: k < 0.2, kneeShadow: l >= KNEE1 - 1},
    {ankle: g0.legs[1].ankle}, facing);
  const g1: Gait = {...g0, r: ankR, l: g0.l, swingR: k > 0.05 && k < 1 ? k : -1, hip: mixV(g0.hip, KNEEL.pelvis, k), at: L.at, legs: L.legs};
  return {g: g1, facing, k, bones: L.bones};
};

export const shot = (local: number): Pic62 => {
  const c = camAt(local), B = bodyAt(local), yaw = yawAt(local), back = yaw < 90, lean = 0.5 * seg(local, KNEE0, KNEE1, easeIO);
  const at = B.g.at;
  // RIGHT: rail (to 7) -> hanging (by 11) -> on her LEFT knee (kneel); LEFT: hanging -> down toward the LEFT foot
  const hangR = swingHand(MILD, at, B.facing, 'r', 0, 0.15, lean), hangL = swingHand(MILD, at, B.facing, 'l', 0, 0.15, lean);
  const kneeL = B.g.legs[1].knee, onKnee: V3 = [kneeL[0], kneeL[1] + 0.05, kneeL[2] - 0.02], toFoot: V3 = [0.16, 0.3, 0.0];
  const rTo = local < 7 ? railGrip(-1.0, 1, 0.035) : local < KNEE0 ? mixV(railGrip(-1.0, 1, 0.035), hangR.to, seg(local, 7, 11)) : mixV(hangR.to, onKnee, seg(local, KNEE0 + 2, KNEE1));
  const lTo = local < KNEE0 ? hangL.to : mixV(hangL.to, toFoot, seg(local, KNEE0, KNEE1));
  const rHand = local < 7 ? {fist: mittenThumbSide('right', 'back')} : {open: mittenThumbSide('right', 'back')};
  const rArm = armTo(c, MILD, at, B.facing, 'r', {to: rTo, ...(local >= 7 ? {pole: hangR.pole} : {}), hand: rHand}, lean);
  const lArm = armTo(c, MILD, at, B.facing, 'l', {to: lTo, pole: hangL.pole, hand: {open: mittenThumbSide('left', 'back')}}, lean);
  const open = talkOpen(local, [[3, 58]], 0.6, 0.2);
  const kneel = local >= KNEE0;
  return {
    paper: MALL_PAL.paper, label: true, signs: signWords(c),
    paint: (p: Painter) => {
      paintMall(p, {cam: c, t: (G0 + local) / 30});
      const M = paintClimber(p, c, {gait: B.g, facing: B.facing, global: G0 + local, back, pose: 'P01', face: 'happy', forwardLean: lean,
        faceState: {brow: 'up' as const, ...(open !== undefined ? {mouth: 'talk' as const, open} : {mouth: 'grin' as const}), look: [0, -0.1]},
        // kneeling: the 3D legs keep the cast's red shoe (the kneeling RIGHT foot reads as its flip-flop behind the knee, bag kept); the LEFT gets the hero flip-flop
        // kneeling, the bag swings out beside her LEFT hip (it hid both hands at the knee and shin in c4); same kit `mildBag`, offset only
        ...(kneel ? {flipFlops: false, bag: false, held: (q: Painter, an: FigAnchors, uu: number) => mildBag(q, an, uu, 62400, 0.16 * seg(local, KNEE0, KNEE1))} : {}), backQuarter: false, pitchCue: false, fig: {...(rArm ? {rArm} : {}), ...(lArm ? {lArm} : {})}});
      if (kneel) {
        // LEFT flip-flop on the planted front foot (painted after her: it is the nearest thing)
        const fl = B.g.legs[1], heel: V3 = [fl.ankle[0], 0, fl.ankle[2] - 0.05];
        paintFlipFlopFoot(p, c, heel, [0, 1], 62700, camPoint(c, mixV(fl.knee, fl.ankle, 0.8)) ?? undefined);
      }
      const u = camUnit(c, [at[0], 1.0, at[2]]);
      return {mild: figLog(M.anchors, u), yaw: Math.round(yaw), lean100: Math.round(lean * 100), back,
        kneeR: camPoint(c, B.g.legs[0].knee)?.map(Math.round), kneeRy: Math.round(B.g.legs[0].knee[1] * 1000), footL: camPoint(c, B.g.legs[1].ankle)?.map(Math.round),
        bones: 'bones' in B && B.bones ? B.bones.flat().map((v) => Math.round(v * 1000)) : undefined, hipY: Math.round(B.g.hip[1] * 1000)};
    },
  };
};
