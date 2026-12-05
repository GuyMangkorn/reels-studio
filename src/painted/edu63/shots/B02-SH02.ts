import {mittenThumbSide} from '../../kit/hand-gestures';
import {speechOpen} from '../../kit/lip-sync';
import {poseFor, poseMix} from '../../kit/poses';
import type {V3} from '../../kit/space';
import {camPoint, camUnit} from '../../kit/ycam';
import {lens, PONG_GYM} from '../cast63';
import {GYM_PAL, paintGym, paintGymNear} from '../set-gym';
import {camLine, keysAt, seg, type Pic63, type ShotFn63} from '../shots63';
import {fig, pongFront, PONG_AT} from './B02-SH01';

// EDU-EP63-SHORT B02-SH02 (Boss H2 GYM, 5 Dec 2026; EDU-EP63-BOARD-R3 shot file). [271, 421), 150 f. PONG L04 "ร้อยทีไม่ปวดเลยเจ๊!
// กรดแลคติกผมไม่มี!" (f274-414). Pong alone in the mirror frame: two quick bobs (bottoms local 10, 28), upright by 40, talking with his
// hands on his hips; on "กรดแลคติก" (local 68) a small dip and pop, both fists rise into P22 flex_biceps landing on "ผมไม่มี" (local 99),
// laughing, held to the cut. Jae Muay is out of frame right.

/** Pong's L04 mouth envelope from f274 (scripts/mouth-envelope.mjs on public/narration/EDU-EP63-SHORT-narration-v1.wav, `open`, 2 dp). */
const ENV_L04 = [0.37,0.58,0.8,0.93,0.95,0.89,0.86,0.88,0.94,0.95,0.87,0.73,0.51,0.38,0.43,0.62,0.81,0.83,0.82,0.81,0.81,0.77,0.68,0.42,0.18,0,0,0,0,0,0,0,0.28,0.58,0.89,0.9,0.71,0.39,0.11,0.07,0.34,0.65,0.88,0.91,0.93,0.96,0.97,0.84,0.72,0.72,0.85,0.95,0.88,0.7,0.42,0.44,0.61,0.91,0.99,1,1,1,0.98,0.96,0.92,0.86,0.77,0.62,0.36,0.14,0,0,0,0,0,0,0.1,0.34,0.64,0.87,0.94,0.86,0.56,0.26,0.2,0.45,0.77,0.9,0.84,0.57,0.27,0.11,0.36,0.67,0.91,0.85,0.59,0.33,0.3,0.54,0.82,0.95,0.97,0.93,0.85,0.76,0.62,0.37,0.14,0,0,0,0.13,0.39,0.7,0.88,0.89,0.83,0.74,0.67,0.67,0.73,0.81,0.86,0.86,0.85,0.86,0.86,0.86,0.88,0.9,0.91,0.91,0.89,0.88,0.87,0.82,0.74,0.6,0.44,0.23];
/** Talk mouth on a voice envelope: closed in the pauses, a 3-frame syllable flutter on top of the smoothed loudness. */
export const voiceOpen = (env: readonly number[], l: number, max = 0.6) => { if (l < 0) return 0; const o = speechOpen(env, l, max); return o * (Math.floor(l / 3) % 2 ? 0.55 : 1); };

/** CAM-GYM-MIRROR-PONG: pos (-0.40, 1.40, 2.20) -> (-0.40, 1.40, 2.10), f 1500, hy 700, push 5 % over the shot. */
const cam = (local: number) => camLine(lens(-0.4, 1.4, 2.2, 0, 0, 1500, 700), lens(-0.4, 1.4, 2.1, 0, 0, 1500, 700), local, 0, 149);
/** Crouch: in mid-bob from SH01's last frame (pongBob(97) = 0.39), bottoms at local 10 and 28, upright by 40; dip 66-71 on "กรดแลคติก" (local 68), pop to standing by 77. */
export const crouchB0202 = (local: number) => keysAt(local, [[0, 0.36], [10, 0.4], [19, 0.04], [28, 0.4], [40, 0], [66, 0], [71, 0.12], [77, 0]]);
/** Arms P09 hands on hips -> P22 flex: rise 77-96 (lands by 99) with a small overshoot settling at 104. */
export const flexK = (local: number) => keysAt(local, [[77, 0], [96, 1.06], [104, 1]]);

export const shot: ShotFn63 = (local: number): Pic63 => {
  const c = cam(local), G = 271 + local, cr = crouchB0202(local), k = flexK(local), at: V3 = PONG_AT;
  const lv = local - 3, open = voiceOpen(ENV_L04, lv), talking = lv >= 0 && lv < ENV_L04.length;
  const laugh = local >= 99;
  return {paper: GYM_PAL.paper, label: true, paint: (p) => {
    paintGym(p, c);
    const g = camPoint(c, at)!, u = camUnit(c, at);
    // the flex arms: P09 -> P22 blended standing (the dip is over at 77, when the blend starts, so the standing-shoulder table holds);
    // fists turn to show the curled fingers past the half-way point (hand line: palm side of the fist toward the lens)
    const pm = k <= 0 ? poseFor('P09', PONG_GYM, g, u, 'front') : poseMix('P09', 'P22', Math.min(1, k), PONG_GYM, g, u, 'front');
    const over = Math.max(0, k - 1), lift = over * 0.35 * u;
    const fistR = mittenThumbSide('right', k > 0.5 ? 'palm' : 'back'), fistL = mittenThumbSide('left', k > 0.5 ? 'palm' : 'back');
    const arms = k > 0 ? {rArm: {...pm.rArm!, to: [pm.rArm!.to[0], pm.rArm!.to[1] - lift] as [number, number], exact: true, fist: fistR},
      lArm: {...pm.lArm!, to: [pm.lArm!.to[0], pm.lArm!.to[1] - lift] as [number, number], exact: true, fist: fistL}} : {};
    const b = pongFront(p, c, at, cr, G, {...arms, face: laugh ? 'laugh' : 'smug', rise: 0.025 * Math.min(1, k),
      faceState: {...(laugh ? {} : {eyes: 'dot', brow: local >= 40 ? 'up' : 'quirk'}), ...(talking && open > 0 ? {mouth: 'talk', open} : laugh ? {mouth: 'grin'} : {})}});
    paintGymNear(p, c);
    return {pong: fig(b.a), crouch: Math.round(cr * 100) / 100, flex: Math.round(k * 100) / 100, open: Math.round(open * 100) / 100, rise: Math.round(seg(local, 77, 99) * 100) / 100};
  }};
};
