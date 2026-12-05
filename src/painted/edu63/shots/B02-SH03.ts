import {armBones, shoulderPoint} from '../../kit/cast';
import {hipAnchor, paintFigureAt} from '../../kit/figure-at';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit} from '../../kit/ycam';
import {JAE, lens, PAL63, PONG_GYM, paintHeadband} from '../cast63';
import {jaeSideSquat} from '../motion63';
import {GYM_PAL, paintGym, paintGymNear} from '../set-gym';
import {camLine, keysAt, type Pic63, type ShotFn63} from '../shots63';
import {fig, jaeHeld, r1} from './B02-SH01';
import {voiceOpen} from './B02-SH02';

// EDU-EP63-SHORT B02-SH03 (Boss H2 GYM, 5 Dec 2026; EDU-EP63-BOARD-R3 shot file; LF-GYM r1 is this frame). [421, 512), 91 f.
// JAE L05 "จ้า… พรุ่งนี้มาเล่าใหม่นะลูก" (f424-506). Side two-shot facing the off-screen mirror at screen left: Jae Muay low in the
// foreground holding the profile squat 0.90 + bend 0.30, phone in her near LEFT hand at the ear (LF63-01), far RIGHT arm forward at
// shoulder height, talking with her eyes half closed; she starts to rise at local 85. Pong behind holds the P22 flex, one small bob on
// "นะลูก" (down 62, bottom 69, up by 75).

/** Jae Muay's L05 mouth envelope from f424 (scripts/mouth-envelope.mjs on the locked narration, `open`, 2 dp). */
const ENV_L05 = [0.8,0.88,0.92,0.93,0.92,0.92,0.91,0.91,0.89,0.88,0.86,0.86,0.84,0.83,0.82,0.83,0.83,0.83,0.83,0.85,0.85,0.84,0.81,0.75,0.64,0.39,0.16,0,0,0.01,0.02,0.1,0.36,0.67,0.92,0.97,0.99,1,1,1,1,0.98,0.98,0.97,0.96,0.94,0.91,0.91,0.91,0.9,0.88,0.87,0.87,0.85,0.85,0.86,0.89,0.9,0.9,0.87,0.82,0.76,0.71,0.7,0.71,0.73,0.74,0.76,0.79,0.81,0.85,0.89,0.91,0.92,0.92,0.91,0.76,0.45,0.17,0,0.02,0.04,0.04];

/** CAM-GYM-SIDE: pos (2.40, 1.15, 0.25) -> (2.30, 1.15, 0.25), yaw -90, f 1400, hy 760, push 4 % over the shot. */
const cam = (local: number) => camLine(lens(2.4, 1.15, 0.25, -90, 0, 1400, 760), lens(2.3, 1.15, 0.25, -90, 0, 1400, 760), local, 0, 90);
const JAE_AT: V3 = [0.45, 0, 0], PONG_AT: V3 = [-0.45, 0, 0.55];

export const shot: ShotFn63 = (local: number): Pic63 => {
  const c = cam(local), G = 421 + local, S = jaeSideSquat(local), lv = local - 3, open = voiceOpen(ENV_L05, lv, 0.5);
  return {paper: GYM_PAL.paper, label: true, paint: (p) => {
    paintGym(p, c);
    const bob = keysAt(local, [[62, 0], [69, 0.2], [75, 0]]);
    const b = paintFigureAt(p, c, PONG_GYM, {at: PONG_AT, view: 'left', pose: 'P22', face: 'smug', t: G / 30 + 0.4, seed: 63500, fig: {squat: bob || undefined},
      held: (q, an, u) => paintHeadband(q, an, u, PAL63.headRed, 'left', 63560)});
    const g = camPoint(c, JAE_AT)!, u = camUnit(c, JAE_AT), body = {view: 'left' as const, squat: S.squat, bend: S.bend};
    const sh = shoulderPoint(JAE, g, u, body, 'r'), [bu, bf] = armBones(JAE), shL = shoulderPoint(JAE, g, u, body, 'l');
    // far RIGHT arm forward at shoulder height (counterweight), lowering as she rises after the line; near LEFT hand at the ear (LF63-01)
    const fwdK = keysAt(local, [[85, 1], [125, 0]]);
    const fwd: Pt = [sh[0] - (0.92 * fwdK + 0.2 * (1 - fwdK)) * (bu + bf) * u, sh[1] + (0.03 * fwdK + 0.9 * (1 - fwdK)) * (bu + bf) * u * (1 - fwdK * 0.97)];
    const ear: Pt = [shL[0] - 0.03 * u, shL[1] - 0.27 * u], elb: Pt = [shL[0] - 0.17 * u, shL[1] - 0.1 * u];
    const a = paintFigureAt(p, c, JAE, {at: JAE_AT, view: 'left', pose: 'P01', face: 'happy', faceState: {eyes: 'half', ...(lv >= 0 && lv < ENV_L05.length ? {mouth: 'talk', open} : {})},
      t: G / 30 + 0.4, seed: 63600,
      fig: {...body, rArm: {to: fwd, exact: true, open: mittenThumbSide('right', 'back')}, lArm: {to: ear, via: elb, exact: true, fist: mittenThumbSide('left', 'back')}, lHold: {kind: 'phone'}},
      held: jaeHeld('left', 63600)});
    paintGymNear(p, c);
    const hip = hipAnchor(JAE, g, u, body), dist = (q: Pt, r: Pt) => Math.hypot(q[0] - r[0], q[1] - r[1]);
    return {jae: fig(a), pong: fig(b), squat: Math.round(S.squat * 100) / 100, bend: Math.round(S.bend * 100) / 100, hipJ: hip.map(r1), groundJ: g.map(r1),
      armL: Math.round(((dist(shL, elb) + dist(elb, ear)) / ((bu + bf) * u)) * 100) / 100, armR: Math.round((dist(sh, fwd) / ((bu + bf) * u)) * 100) / 100, open: Math.round(open * 100) / 100};
  }};
};
