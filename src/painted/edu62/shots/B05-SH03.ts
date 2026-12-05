import {armBones} from '../../kit/cast';
import {ell, hardFill, inkLine, washAt} from '../../kit/draw';
import {handFacing} from '../../kit/hand-gestures';
import {elbowIK, forwardFor, LANDMARKS, specHand, toneFromSkin} from '../../kit/hand-place';
import {shoulderWorld} from '../../kit/interact-3d';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {filler, lens, MILD, paintFlipFlopFoot, SKIN_MILD} from '../cast62';
import {kneelLegs, KNEEL, paintLimb} from '../pose62';
import {MALL_PAL, paintMall} from '../set-mall';
import {bump, camLine, easeOut, seg, type Pic62} from '../shots62';

// EDU-EP62-SHORT B05-SH03 (Boss W5.2 batch C, 5 Dec 2026; EDU-EP62-BOARD-R4): "มายด์ใส่รองเท้าแตะ", [1547, 1602), 55 f; the video's last shot.
// The bookend of frame 0's low lens (VD62-16). CAM-FOOT-SIDE (0.55, 0.15, 0.00) -> (0.52, 0.15, 0.00), yaw -90 -> -87, pitch -6, f 900, hy 840,
// slow push local 0-54. MILD-KNEEL (`pose62.ts` KNEEL, same legs as the B05-SH02 end): LEFT foot flat, heel (0.12, 0, -0.16), toes toward +z
// (screen left), the B01-SH01 hero painter `paintFlipFlopFoot` (red rubber sole, bare toes, thong strap) at macro scale; her LEFT shin and
// thigh (cream shorts) and the kneeling RIGHT leg behind as world limbs (`paintLimb`). LEFT hand: five-finger `Hands3D` (UT14), back of the
// hand to the lens, fingers down toward the strap, hovering 0.04 m over it (pinch point (0.14, 0.115, -0.02)); `relaxed` -> one empty
// `pinch` on "ใส่" (local 22-30, closed at 24) -> `relaxed`; forearm up to the elbow (off frame, `elbowIK` from her kneeling shoulder, elbow out toward the lens and the toes so the forearm crosses
// in front of her vertical shin instead of lying along it, c4).
// On "แตะ" the foot lifts 0.02 m over local 41-44 and slaps down at 45 (the slap), still to the last frame. A paper veil over the set keeps
// everything but the foot and hand soft; skylight light on the steel ribs; the flip-flop red is the brightest colour.
export const FRAMES = 55;
const G0 = 1547;
export const camAt = (l: number): YCam => camLine(lens(0.55, 0.15, 0, -90, -6, 900, 840), lens(0.52, 0.15, 0, -87, -6, 900, 840), l, 0, 54, easeOut);
const LEGS = kneelLegs(), [B1, B2] = armBones(MILD);
const SH = shoulderWorld(MILD, LEGS.at, KNEEL.facing, 'l', {}, 0.5);
const TONE = toneFromSkin(SKIN_MILD, SKIN_MILD);
const PINCH: V3 = [0.14, 0.115, -0.02];
const ORIENT = forwardFor('left', [0, 0, 1], [1, 0.3, 0]);
const SHORTS = MILD.outfit.pants;

const handAt = (l: number) => {
  const hover = 0.006 * Math.sin((2 * Math.PI * l) / 26), at: V3 = [PINCH[0], PINCH[1] + hover, PINCH[2]];
  const pinch = specHand({gesture: 'pinch', side: 'left', ...ORIENT, put: {landmark: LANDMARKS.pinch, at}, size: 1.1, tone: TONE, base: 62500});
  const gesture = l >= 22 && l < 30 ? 'pinch' : 'relaxed';
  const hand = gesture === 'pinch' ? pinch : specHand({gesture: 'relaxed', side: 'left', ...ORIENT, wrist: pinch.wrist, size: 1.1, tone: TONE, base: 62500});
  return {hand, gesture, elbow: elbowIK(SH, hand.wrist, [1, 0.2, 0.8], B1, B2)};
};

export const shot = (local: number): Pic62 => {
  const c = camAt(local), H = handAt(local);
  const lift = local >= 41 && local < 45 ? 0.02 * seg(local, 41, 44, easeOut) : 0;
  const hf = handFacing(c, H.hand);
  return {
    paper: MALL_PAL.paper, label: true,
    hands3d: {cam: c, arms: [{hand: H.hand, elbow: H.elbow}]},
    paint: (p: Painter) => {
      paintMall(p, {cam: c, t: (G0 + local) / 30});
      const {ink, w} = filler(p, c, 62880);
      // steel ribs of the flat step around the foot (they run with the travel, along z), a skylight glint across them
      for (let i = 0; i < 14; i++) { const x = -0.3 + i * 0.05; ink(i, [[x, 0.002, -0.8], [x, 0.002, 0.0]], {color: MALL_PAL.treadLine, weight: 1.6}); }
      w(20, '#ffffff', 70, [[0.3, 0.003, -0.6], [0.45, 0.003, -0.6], [0.0, 0.003, 0.0], [-0.15, 0.003, 0.0]], 0.4, 0.3);
      // the veil: everything painted so far goes soft and light (nothing else in focus)
      washAt(p, 62899, MALL_PAL.paper, 120, [[-40, -40], [1120, -40], [1120, 1960], [-40, 1960]], 0.1, 0.15);
      // kneeling RIGHT leg behind (thigh in the cream shorts, shin on the step), then her LEFT thigh and shin
      const [R, L] = LEGS.legs;
      paintLimb(p, c, R.hip, R.knee, 0.075, 0.06, SHORTS, 62960, '#8f8468');
      paintLimb(p, c, R.knee, R.ankle, 0.05, 0.035, SKIN_MILD, 62965);
      paintLimb(p, c, L.hip, L.knee, 0.075, 0.06, SHORTS, 62970, '#8f8468');
      const ank: V3 = [L.ankle[0], L.ankle[1] + 0.03 + lift, L.ankle[2]];
      paintLimb(p, c, ank, L.knee, 0.034, 0.05, SKIN_MILD, 62975);
      // contact shadow under the flip-flop (smaller while it is lifted), then the foot
      w(30, '#3b3226', lift > 0 ? 40 : 70, [[0.06, 0.001, -0.2], [0.18, 0.001, -0.2], [0.18, 0.001, 0.15], [0.06, 0.001, 0.15]], 0.3, 0.3);
      // macro foot: the near side wall of the foot (the hero painter draws only its top, which reads as a sliver from 0.15 m), the painter,
      // then larger toes over its figure-scale ones (big toe on the far, medial side)
      const fy = (a: number) => (a < 0.15 ? 0.077 - a * 0.12 : Math.max(0.04, 0.059 - (a - 0.15) * 0.25));
      const wall: V3[] = [];
      for (const a of [0, 0.05, 0.1, 0.15, 0.2, 0.235]) wall.push([0.16, lift + 0.022, -0.16 + a]);
      for (const a of [0.235, 0.2, 0.15, 0.1, 0.05, 0]) wall.push([0.16 - (a > 0.2 ? 0.006 : 0), lift + fy(a), -0.16 + a]);
      w(40, SKIN_MILD, 255, wall, 0.05, 0.1);
      const f = paintFlipFlopFoot(p, c, [0.12, lift, -0.16], [0, 1], 62600);
      for (let k = 0; k < 5; k++) {
        const s = 0.032 - k * 0.016, a = 0.258 - Math.abs(k - 0.6) * 0.01, q = camPoint(c, [0.12 - s, lift + 0.036, -0.16 + a]), uu = camUnit(c, [0.12 - s, lift + 0.036, -0.16 + a]);
        if (q) { const rx = (k === 0 ? 0.017 : 0.012) * uu, ry = (k === 0 ? 0.014 : 0.011) * uu; hardFill(p, 62760 + k, SKIN_MILD, ell(q[0], q[1], rx, ry, 16)); inkLine(p, 62770 + k, ell(q[0], q[1], rx, ry, 16), {closed: true, weight: 1.6, color: '#7a4a32', curve: 0.4});
          hardFill(p, 62780 + k, '#f6dcc8', ell(q[0] - rx * 0.35, q[1] - ry * 0.2, rx * 0.4, ry * 0.35, 10)); }
      }
      return {toe: f.toe?.map(Math.round), heel: f.heel?.map(Math.round), pinch: camPoint(c, PINCH)?.map(Math.round), gesture: H.gesture, hand: hf,
        knee: camPoint(c, L.knee)?.map(Math.round), lift100: Math.round(lift * 1000)};
    },
  };
};
