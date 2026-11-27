import {shoulderHeight} from '../../kit/cast';
import {elbowIK} from '../../kit/hand-place';
import type {V3} from '../../kit/space';
import type {YCam} from '../../kit/ycam';
import {CK_DOCTOR_CAM, DOCTOR, DOC_AT, L_ELB0, MORTAR, RIM_L0, ckDoctor} from '../looks';
import {rec} from '../measure';
import {easeInOut, easeOut, lerp, lerp3, shot47, span} from '../shot47';

// B02-SH03 (Boss W5.2, 26 Nov 2026; BOARD-R5): COUNTER over the count's LEFT shoulder, push (-0.03, 1.51, 1.02) -> CK-DOCTOR (-0.05, 1.50, 0.90).
// The doctor grinds from f0, two circles a second (pestle top on a 0.03 m circle; the grip 0.05 m lower than the look so the knob clears his
// chin, viewer r3), talks from f6; on "ของแพง" (f44) the LEFT hand leaves the bowl and opens palm-up toward the count by f52, holds. The dried
// hand is fully wrapped in linen strips (OI-1). Elbows from a two-bone solve every frame (bones 0.26 m).
const ID = 'B02-SH03';
const cam = (f: number): YCam => { const e = easeOut(f / 77); return {...CK_DOCTOR_CAM, x: lerp(-0.03, -0.05, e), y: lerp(1.51, 1.5, e), z: lerp(1.02, 0.9, e)}; };
const SH = (side: 1 | -1): V3 => [DOC_AT[0] + side * 0.17, shoulderHeight(DOCTOR), DOC_AT[2]];
const TOP0: V3 = [MORTAR[0] - 0.02, MORTAR[1] + 0.19, MORTAR[2] - 0.03], OFFER: V3 = [0.26, 1.18, -0.6];
export const shot = shot47(ID, '#3b2a1e', (p, f) => {
  const a = (f / 15) * Math.PI * 2, top: V3 = [TOP0[0] + 0.03 * Math.cos(a), TOP0[1], TOP0[2] + 0.03 * Math.sin(a)];
  const rElb = elbowIK(SH(-1), top, [-0.5, -1, 0.4], 0.26, 0.26), off = easeInOut(span(f, 44, 52)), lTo = lerp3(RIM_L0, OFFER, off);
  const lElb = off > 0 ? elbowIK(SH(1), lTo, [0.7, -1, 0], 0.26, 0.26) : L_ELB0;
  const L = (x: V3, y: V3) => Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]) / 0.26;
  rec(ID, {[`f${f} arm max / bone`]: +Math.max(L(SH(-1), rElb), L(rElb, top), off > 0 ? Math.max(L(SH(1), lElb), L(lElb, lTo)) : 0).toFixed(2)});
  const open = f < 6 ? 0.1 : 0.2 + 0.3 * Math.abs(Math.sin((f - 6) * 0.55));
  ckDoctor(cam(f), {top, rElb, lTo, lElb, lShows: f >= 48 ? 'palm' : 'back', open}).paint(p);
});
