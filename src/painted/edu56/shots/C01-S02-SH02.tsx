// EDU-EP56-LONG C01-S02-SH02 [540, 706), SET01-C, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C01-S02-SH02.md). Boss G02
// (30 Nov 2026). Jo at the rail, head turned to Tom (off frame, screen left), furious; f55-79 his RIGHT arm points down over the rail at the
// water (A1 `pointDown56`); f96-106 smug, chin up, and a small magic glint just past the pointing finger (VD56-14). L006.
// Camera SET01-C pushed z -1.20 -> -1.10 (eye 1.35, as every SET01-C shot). Order: back, Jo, rail, pointing hand over the rail, fore.
import {PLAIN_ARM} from '../../kit/cast';
import {capsule, hardFill, INK, inkLine} from '../../kit/draw';
import {mixColor} from '../../kit/painter';
import {camPoint, camUnit, mixYCam} from '../../kit/ycam';
import {jo, lens56, paintHalo} from '../cast56';
import {faceCam56, local56, paintPosed56, pointDown56} from '../poses56';
import {paintSparkle} from '../props-top';
import {JO_RAIL, paintBoatBack, paintBoatFore, paintBoatRail} from '../set-boat';
import {easeIO, seg, type Pic56} from '../shots56';

const N = 166;
/** Eye lowered from the SET01-C 1.35 for this shot only (fix R1 F10): Jo sits higher in frame so a 30-degree point clears the captions. */
const C0 = lens56(-0.6, 1.2, -1.2, 180), C1 = lens56(-0.6, 1.2, -1.1, 180);
const SUN = {to: '#ffd08a', u: 0.06};
/** Point aim, Jo-local metres (x to his right, y up, z toward the lens). */
const AIM: [number, number, number] = [1.1, 0.68, 1.05];

export const shot = (local: number): Pic56 => {
  const c = mixYCam(C0, C1, easeIO(local / (N - 1))), t = local / 30;
  const k = seg(local, 55, 79), smug = seg(local, 96, 106);
  return {paper: '#86aed3', paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintBoatBack(p, c);
    // k from 0.1: at A1's k 0 rest the RIGHT arm measures 1.059 (1.055 at 0.1) x bone at this push (AN04 limit 1.05); k 0.2 (eased 0.10) measures 1.03 and is still a hanging arm
    // fix R1 F10: aim about 30 degrees below level to screen left (his right), so the hand and glint stay above the caption band
    const pl = {c, def: jo(), at: JO_RAIL}, posed = pointDown56(pl, {k: 0.2 + 0.8 * k, aim: local56(JO_RAIL, faceCam56(c, JO_RAIL), AIM)});
    // head toward Tom (screen left) while furious, back to the lens as he points; chin up for the smug beat
    // (front three-quarter toward screen left, 30 -> 15 deg by f60, squared to the lens at f62 while the arm is still low)
    const chin = -0.07 * smug, turned = local < 62;
    posed.fig = {...posed.fig, nod: [0, chin], ...(turned ? {quarter: 'left' as const, quarterDeg: 30 - 15 * seg(local, 30, 60)} : {})};
    paintPosed56(p, pl, posed, {face: smug > 0.5 ? 'smug' : 'furious', S: 57010, t, tint: SUN, shadow: '#3b3226'}, log, 'jo');
    paintBoatRail(p, c);
    // the forearm reaches out over the rail: paint it again over the rail (elbow to wrist) so the hand is joined to the arm
    if (k > 0.5) {
      const arm = posed.fig!.rArm!, u = camUnit(c, JO_RAIL), fore = capsule(arm.via!, arm.to, PLAIN_ARM.foreElbow * u, PLAIN_ARM.wrist * u);
      const skin = jo().head.skin;
      hardFill(p, 57045, mixColor(skin, SUN.to, SUN.u), fore); inkLine(p, 57046, fore, {weight: 1.2, color: INK, curve: 0.1, still: true});
    }
    posed.over?.(p);
    paintBoatFore(p);
    // glint at the point of aim, f103 (in over f97-103, full at f103, out by f136): just past the fingertip and above the finger so the hand
    // stays whole (fix R1 F10); painted after the foreground so the mooring line does not cover it.
    const g = seg(local, 97, 103) * (1 - seg(local, 124, 136));
    const hand = posed.marks.rHand, aim = posed.marks.aim, dx = aim[0] - hand[0], dy = aim[1] - hand[1], d = Math.hypot(dx, dy) || 1;
    const glint: [number, number] = [hand[0] + (dx / d) * 150, hand[1] + (dy / d) * 150 - 80];
    if (g > 0) { paintHalo(p, 59150, glint, 75 * g, '#fff6c8', 150, 4); paintSparkle(p, glint, 60 * g, local / 30, 6, 59160); }
    return {...L, bonePct: Math.round(posed.arms.r!.ratio * 100), glint: glint.map(Math.round), railY: Math.round(camPoint(c, [JO_RAIL[0], 1.0, 0])![1])};
  }};
};
