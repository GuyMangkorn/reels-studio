// EDU-EP56-LONG C03-S02-SH05 [5905, 5938), SET02-A, Z3, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C03-S02-SH05.md).
// Boss G06 (30 Nov 2026). L046 "งูทะเลยักษ์!": Jo leaning at J-LEAN in P02 (as SH02) startles: kit motion `startle-jump` layered on P02
// (arms blend to P12 hands at the jaw from f4, lift peaks f10 at 0.55 of the kit's 0.14 m so the hair clears the hatch, lands f18, knees soak it f18-f27), the feet travelling 0.32 m back to J-STAND
// while airborne (f4-f18; SH07 starts there), face terrified from f3. Dolly z 3.40 -> 3.60. The chain is off frame (it passes outside, SH03/SH04).
import {J_STAND, logDisc, paintBubbleBack, paintBubbleFront, paintCup, SET02} from '../bubble';
import {figure56, jo, JO_TEE} from '../cast56';
import {ZONES} from '../column';
import {layerMotion} from '../../kit/motions';
import type {V3} from '../../kit/space';
import {camPoint, camUnit} from '../../kit/ycam';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {J_LEAN, joFace, joRim, LOOK_Z3A as LOOK_Z3, TINT_Z3, z3Water} from './C03-S02-SH01';

const N = 33;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.A, z: mix(3.4, 3.6, easeIO(local / (N - 1)))};
  const back = seg(local, 4.5, 18), at: V3 = [J_LEAN[0] + (J_STAND[0] - J_LEAN[0]) * back, J_LEAN[1], J_LEAN[2] + (J_STAND[2] - J_LEAN[2]) * back];
  const def = jo(JO_TEE.black), scared = local >= 3;
  return {paper: ZONES.Z3.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    z3Water(p, c, t);
    logDisc(log, paintBubbleBack(p, c, LOOK_Z3));
    joRim(p, c, at);
    const g = camPoint(c, at)!, unit = camUnit(c, at);
    const m = layerMotion({person: def, motion: 'startle-jump', t, g, unit, pose: 'P02'});
    const lean = 1 - seg(local, 3, 6);
    figure56(p, c, {def, at, pose: 'P02', face: scared ? 'terrified' : 'suspicious', t, tint: TINT_Z3,
      fig: {...m.pose, lift: 0.55 * (m.pose.lift ?? 0), nod: [m.pose.nod?.[0] ?? 0, (m.pose.nod?.[1] ?? 0) - 0.08 * lean], face: joFace(scared ? 'terrified' : 'suspicious', scared ? [0, 0] : [0.9, -0.1])}}, 57010, log);
    paintBubbleFront(p, c, LOOK_Z3); paintCup(p, c, [0, 0, 0], 1, 56300, 0.6, t);
    return {...L, lift: Math.round((m.pose.lift ?? 0) * 1000) / 1000, back: Math.round(back * 100) / 100, armsU: m.frame.arms?.u, camZ: Math.round(c.z * 100) / 100};
  }};
};
