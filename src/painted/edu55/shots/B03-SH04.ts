import {armBones} from '../../kit/cast';
import {ell, hardFill, inkLine} from '../../kit/draw';
import {paintFigureAt} from '../../kit/figure-at';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {elbowIK} from '../../kit/hand-place';
import type {Painter} from '../../kit/painter';
import {add3, type V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {BANK, BANK_TONE, bankLanyard, lens} from '../cast55';
import {peeBounce} from '../pee-dance';
import {BAG_FLOOR, BANK_DOOR, PORCH_PAL_GLINT, paintBagAt} from '../set-porch';
import {bump, camLine, headT, mix, seg, talkOpen, type Pic55} from '../shots55';
import {fistKeyVec, paintFigureRing, paintLookOut} from '../street55';

// EDU-EP55-SHORT B03-SH04 (Boss W5.2 P2, 30 Nov 2026; EDU-EP55-BOARD-R3): BANK "ยังไม่ถึงโว้ย!", [822, 889), 67 f. CAM-DOOR-LOW from inside the
// door (the leaf not painted; `paintLookOut`, no frame: F04), looking up 18 -> 20 deg, ease in-out local 0..66. Bank at BANK-DOOR
// facing -z (`front`), head tilted up from local 3, furious shout flap on L10 (local 3..61). LEFT fist with the index out to his LEFT temple
// (0.14, 1.55, 0.38): elbow out to his left (two-bone, pole out and down, CP-P08), the finger meets the temple at local 3, 15, 27, 39 and
// pulls 0.03 m off between taps. RIGHT fist on the key in the lock. Hard bounce every 6 f (`peeBounce` 5 lifts/s). Bag at BAG_FLOOR.
// Head seed S (rig head, seed + 1: no blink in this shot).
export const FRAMES = 67;
const G0 = 822, S = 57100;
const BOUNCE = peeBounce({hz: 5, heel: 0.05, dip: 0.02});
const CAM0 = lens(0.25, 0.70, -1.25, 180, 18, 900, 900), CAM1 = lens(0.25, 0.72, -1.15, 180, 20, 900, 900);
export const camAt = (local: number): YCam => camLine(CAM0, CAM1, local, 0, FRAMES - 1);
const TIP: V3 = [0.38, 1.05, 0.017], FIST: V3 = [0.384, 1.054, 0.077];
export const TEMPLE: V3 = [0.03, 1.745, 0.38];
const TAPS = [3, 15, 27, 39];

export const shot = (local: number): Pic55 => {
  const c = camAt(local), b = BOUNCE((G0 + local) / 30, {} as never).body!, at = BANK_DOOR;
  const up = seg(local, 0, 3);
  // finger tip: from the hang to the temple by local 3, then 0.03 m off (out to his left, -x) between taps
  const tap = Math.max(...TAPS.map((t) => bump(local, t, 3))), away = local < 3 ? 0 : 0.03 * (1 - tap);
  const fingerTip: V3 = add3(TEMPLE, [-0.012 - away, 0, -0.02]);
  const lHand: V3 = add3(fingerTip, [-0.07, -0.06, -0.01]);
  const lRest: V3 = [at[0] - 0.2, 0.78, at[2]];
  const lW: V3 = local < 3 ? [mix(lRest[0], lHand[0], up), mix(lRest[1], lHand[1], up), mix(lRest[2], lHand[2], up)] : lHand;
  const [ub, lb] = armBones(BANK), lS: V3 = [at[0] - 0.18, 1.4, at[2]], rS: V3 = [at[0] + 0.18, 1.4, at[2]];
  const lE = elbowIK(lS, lW, [-1, -0.6, 0.1], ub, lb), rE = elbowIK(rS, FIST, [0.12, -1, 0.6], ub, lb);
  const rTo = camPoint(c, FIST, 0.05), rVia = camPoint(c, rE, 0.05), lTo = camPoint(c, lW, 0.05), lVia = camPoint(c, lE, 0.05);
  const open = talkOpen(local, [[3, 61]], 0.95, 0.6);
  const len = (a: V3, q: V3) => Math.hypot(a[0] - q[0], a[1] - q[1], a[2] - q[2]);
  return {
    paper: PORCH_PAL_GLINT.sky, label: true,
    vec: fistKeyVec(c, FIST, TIP, 0.7),
    log: {temple: camPoint(c, TEMPLE, 0.05), finger: camPoint(c, fingerTip, 0.05), gap: +len(fingerTip, TEMPLE).toFixed(3), feet: camPoint(c, at, 0.05),
      armRatio: [len(lS, lE) / ub, len(lE, lW) / lb, len(rS, rE) / ub, len(rE, FIST) / lb].map((x) => +x.toFixed(3))},
    paint: (p: Painter) => {
      paintLookOut(p, {cam: c, pal: PORCH_PAL_GLINT, portal: false});
      paintBagAt(p, c, BAG_FLOOR, -1.35, S + 850);
      const a = paintFigureAt(p, c, BANK, {at, view: 'front', pose: 'P01', face: 'furious',
        faceState: {sweat: true, look: [0.05, -0.6 * up], ...(open !== undefined ? {mouth: 'shout', open} : {})},
        t: headT(G0 + local), seed: S, pitchCue: false, shadow: {op: 70},
        fig: {...b, knock: b.knock, nod: [0, -0.09 * up], rise: 0.02 + (b.rise ?? 0),
          ...(rTo ? {rArm: {to: rTo, ...(rVia ? {via: rVia} : {}), exact: true, fist: mittenThumbSide('right', 'back')}} : {}),
          ...(lTo ? {lArm: {to: lTo, ...(lVia ? {via: lVia} : {}), exact: true, fist: mittenThumbSide('left', 'back')}} : {})},
        held: (q, an, uu) => {
          bankLanyard(q, an, uu);
          // the index finger out of the LEFT fist to the temple (mitten scale: one skin capsule with an ink edge)
          const f0 = camPoint(c, add3(lW, [0.012, 0.02, 0]), 0.05), f1 = camPoint(c, fingerTip, 0.05);
          if (f0 && f1 && local >= 2) {
            const w = 0.024 * camUnit(c, fingerTip);
            inkLine(q, S + 700, [f0, f1], {closed: false, weight: w + 3, color: '#3a2a20', curve: 0});
            inkLine(q, S + 701, [f0, f1], {closed: false, weight: w, color: BANK_TONE.skin, curve: 0});
            hardFill(q, S + 702, BANK_TONE.skin, ell(f1[0], f1[1], w / 2, w / 2, 10));
          }
        }});
      paintFigureRing(p, c, add3(FIST, [0.004, -0.03, 0.006]), local, S + 600);
      return {bank: a};
    },
  };
};
