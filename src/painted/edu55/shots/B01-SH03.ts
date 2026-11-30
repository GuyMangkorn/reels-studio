import {armBones} from '../../kit/cast';
import {paintFigureAt} from '../../kit/figure-at';
import {elbowIK} from '../../kit/hand-place';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {ell, hardFill, inkLine} from '../../kit/draw';
import type {Painter} from '../../kit/painter';
import {add3, scale3, type V3} from '../../kit/space';
import {camPoint, type YCam} from '../../kit/ycam';
import {BANK, bankLanyard, paintBag} from '../cast55';
import {peeBounce} from '../pee-dance';
import {BAG_FLOOR, BANK_DOOR, BANK_TURN, CAM_PORCH_FRONT_0, CAM_PORCH_FRONT_1, KEYHOLE, PORCH_PAL_GLINT, facingDeg, frameOf, paintBagAt, paintPorchSet} from '../set-porch';
import {camLine, easeIn, hashU, headT, mix, mixV, seg, talkOpen, type Pic55} from '../shots55';

// EDU-EP55-SHORT B01-SH03 (Boss W5.2 P1, 30 Nov 2026; EDU-EP55-BOARD-R3): BANK "เฮ้ย! รถติดชั่วโมงนึงยังไหว… ทำไมมาตอนนี้!", [106, 186),
// 80 f, label on. CAM-PORCH-FRONT push (hy 900, R3), ease in-out local 0..79. Bank whirls from the door (24 deg toward +x) to face the street
// (+z) over local 0..8, turning through +x (the views follow `facing`), feet sliding BANK-DOOR -> BANK-TURN; knock-knees bounce throughout
// (`Knock.back` for the back frames of the whirl). The bag leaves the LEFT hand at local 3, lands at BAG-FLOOR at 12, bounces 12..15 and
// topples by 18 (contact shadow, stays). LEFT palm onto his lower belly 14..20; RIGHT fist with the keys at 1.15 m shaking; looks down at his
// belly local 20..68 (head nods down, eyes up 4 f on "ตอนนี้"), sweat from the face landmarks (rig `sweat`, AN17). Talk flap on L02 (local 3..73).
export const FRAMES = 80;
const G0 = 106, S = 55300;
const BOUNCE = peeBounce();
export const camAt = (local: number): YCam => camLine(CAM_PORCH_FRONT_0, CAM_PORCH_FRONT_1, local, 0, FRAMES - 1);
const DROP = 3, LAND = 12;

/** Bank's ground point and facing at a local frame (the whirl). */
export const bankAt = (local: number): {at: V3; facing: [number, number]} => {
  const u = seg(local, 0, 8);
  return {at: mixV(BANK_DOOR, BANK_TURN, u), facing: facingDeg(mix(24, 180, u))};
};
/** LEFT hand hang point (world) beside his left hip, where the bag handles are. */
const hangAt = (local: number): V3 => { const {at, facing} = bankAt(local), {right, fwd} = frameOf(facing); return add3(add3(at, scale3(right, -0.2)), add3(scale3(fwd, 0.03), [0, 0.74, 0])); };
/** Bag bottom centre (world) and its lean after the drop. */
export const bagAt = (local: number): {base: V3; tip: number} | null => {
  if (local < DROP) return null;
  const start = add3(hangAt(DROP), [0, -0.4, 0]);
  if (local < LAND) {
    const u = (local - DROP) / (LAND - DROP), e = easeIn(u);
    return {base: [mix(start[0], BAG_FLOOR[0], u), mix(start[1], 0, e), mix(start[2], BAG_FLOOR[2], u)], tip: -0.25 * u};
  }
  const hop = local < 15 ? 0.035 * Math.sin(Math.PI * (local - LAND) / 3) : 0;
  return {base: [BAG_FLOOR[0], hop, BAG_FLOOR[2]], tip: mix(-0.25, -1.35, seg(local, 13, 18, easeIn))};
};

export const shot = (local: number): Pic55 => {
  const c = camAt(local), {at, facing} = bankAt(local), {right, fwd} = frameOf(facing);
  const b = BOUNCE((G0 + local) / 30, {} as never).body!;
  // RIGHT fist: from the keyhole (facing the door) to chest height in front of him, shaking (keys rattling)
  const shake: V3 = [0.012 * hashU(local, 3), 0.015 * Math.sin(local * 2.1), 0];
  const fistEnd = add3(add3(add3(at, scale3(fwd, 0.2)), add3(scale3(right, 0.1), [0, 1.1, 0])), shake);
  const rW = mixV(add3(KEYHOLE, [0.02, -0.01, 0.07]), fistEnd, seg(local, 0, 8));
  // LEFT: hangs with the bag, then the palm onto the lower belly 14..20
  const belly = add3(add3(at, scale3(fwd, 0.16)), add3(scale3(right, -0.05), [0, 0.9, 0]));
  const lW = mixV(hangAt(local), belly, seg(local, 14, 20));
  // RIGHT elbow down at his side (two-bone on the cast's bones, pole down and back): without it the solver swung the elbow out sideways
  const sh = add3(add3(at, scale3(right, 0.18)), [0, 1.4, 0]), [ub, lb] = armBones(BANK);
  const rE = elbowIK(sh, rW, add3(scale3(right, 0.3), add3(scale3(fwd, -0.4), [0, -1, 0])), ub, lb);
  const rTo = camPoint(c, rW, 0.05), lTo = camPoint(c, lW, 0.05), rVia = local >= 6 ? camPoint(c, rE, 0.05) : null;
  // F15: he looks down at his belly local 20..68 (pupils fully down, head bowed 0.1), the eyes coming up for 4 f on "ตอนนี้" (54..57)
  const down = seg(local, 18, 22) * (1 - seg(local, 68, 74)), up = seg(local, 52, 54) * (1 - seg(local, 58, 60)), bag = bagAt(local);
  // F10: from behind (more than 90 deg off the lens, before the whirl turns him) the key arm is behind the torso and the lanyard is hidden
  const turned = mix(24, 180, seg(local, 0, 8)), fromBehind = turned < 90;
  const open = talkOpen(local, [[3, 73]], 0.7, 0.2);
  return {
    paper: PORCH_PAL_GLINT.sky, label: true,
    log: {bag: bag && camPoint(c, bag.base, 0.05), facingDeg: Math.round(mix(24, 180, seg(local, 0, 8)))},
    paint: (p: Painter) => {
      paintPorchSet(p, {cam: c, pal: PORCH_PAL_GLINT});
      const a = paintFigureAt(p, c, BANK, {at, facing, pose: 'P01', face: local < 3 ? 'surprised' : 'angry',
        faceState: {sweat: true, look: [0.05 * Math.sin(local * 0.5) * (1 - down), mix(0.1, mix(0.9, 0.1, up), down)], ...(open !== undefined ? {mouth: 'shout', open} : {})},
        t: headT(G0 + local), seed: S + 500, pitchCue: false, shadow: {op: 70},
        fig: {...b, knock: {...b.knock!, back: true}, nod: [0, 0.1 * down], sideShade: 0.1,
          ...(rTo ? {rArm: {to: rTo, ...(rVia ? {via: rVia} : {}), exact: true, ...(fromBehind ? {behind: 'all' as const} : {}), fist: mittenThumbSide('right', 'back')}} : {}),
          ...(lTo ? {lArm: {to: lTo, exact: true, open: mittenThumbSide('left', 'back')}} : {})},
        held: (q, an, uu) => {
          if (turned >= 110) bankLanyard(q, an, uu);
          if (local < DROP) paintBag(q, an.lHand, uu, S + 800);
          // keys in the RIGHT fist: a few brass blades sticking out below it
          for (let k = 0; k < 5 && !fromBehind; k++) {
            const x0 = an.rHand[0] + (k - 2) * 0.012 * uu, y0 = an.rHand[1] + 0.03 * uu, sw = 0.02 * uu * Math.sin(local * 1.7 + k);
            inkLine(q, S + 900 + k, [[x0, y0], [x0 + sw + (k - 2) * 0.008 * uu, y0 + 0.06 * uu]], {closed: false, weight: Math.max(2, 0.012 * uu), color: PORCH_PAL_GLINT.brass, curve: 0});
            hardFill(q, S + 910 + k, PORCH_PAL_GLINT.brass, ell(x0 + sw + (k - 2) * 0.008 * uu, y0 + 0.06 * uu, 0.006 * uu, 0.006 * uu, 8));
          }
        }});
      if (bag) paintBagAt(p, c, bag.base, bag.tip, S + 850);
      return {bank: a};
    },
  };
};
