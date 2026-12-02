// EDU-EP56-LONG C04-S05-SH02 [9798, 9984), SET02-D, Z4, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C04-S05-SH02.md).
// Boss G09 (30 Nov 2026). L074 (F012): the foam cup outside the glass, lamp-lit, shrinks evenly to a shot glass (scale 1 -> 0.5, f12-72,
// one inOutSine tween, the same shape: `paintCupBody` keeps every proportion). The string holds the foot, so the foot stays on its point
// and the cup shrinks toward it. Air pressed out of the foam leaves as a few tiny bubbles rising off the cup during the squeeze. The
// `สู้ ๆ` shrinks with the cup and smears as it goes (marker bled into crushed foam, `paintWordSmudged`), so it is legible at f0 and
// cannot be read by f72 (VD56-08 "too small to read after": with the push the cup keeps 130+ px, so size alone would not hide it).
// Jo stands behind the glass at J-STAND facing the cup (front to D), softer (tint 0.4), worried. Camera: SET02-D on the cup's line of
// sight, 0.60 -> 0.45 m from it (the sheet's numbers, as G04 C02-S01-SH05), inOutSine over the shot.
import {inkLine, washAt} from '../../kit/draw';
import {mixColor, type Painter, type Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {camK, CUP_AT, cupProbe, EYELET, J_CUP, logDisc, paintBubbleFront, SET02, silhouetteGap} from '../bubble';
import {poseMix} from '../../kit/poses';
import {circlePts, h01} from '../cast56';
import {CUP56, paintCupBody, paintThaiSuSu} from '../props-top';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {joAt, sinkBack} from './C04-S05-SH01';
import {JO4, LOOK4, r2, Z4} from './C04-S03-SH02';

const D = SET02.D;
/** The point SET02-D was aimed at (the pre-R2 cup mark), so the no-cup D shots keep their framing. */
const D_AIM: V3 = [0.95, 0.03, 0.95];
const FWD: V3 = [Math.sin(D.yaw), 0, -Math.cos(D.yaw)];
/** SET02-D moved along the cup's line of sight to `dist` m from the cup centre. */
export const camD = (dist: number): YCam => ({...D, x: D_AIM[0] - FWD[0] * dist, z: D_AIM[2] - FWD[2] * dist});
/** The cup's foot (string end) stays put; the centre at `scale`. */
export const cupCentre = (scale: number, sway = 0, bob = 0): V3 => [CUP_AT[0] + sway, CUP_AT[1] - (CUP56.h / 2) * (1 - scale) + bob, CUP_AT[2] - sway * 0.5];
/** `สู้ ๆ` smeared by `k` (0 crisp, 1 an unreadable blue smudge): offset copies in a paler blue, the faded word on top, a foam wash over. */
export const paintWordSmudged = (p: Painter, mid: Pt, w: number, a: number, k: number, S = 59260) => {
  const blue = mixColor(CUP56.marker, '#0b1024', 0.1);
  if (k > 0.02) {
    const r = w * 0.07 * k;
    for (let i = 0; i < 6; i++) {
      const th = (i / 6) * Math.PI * 2 + 0.4;
      paintThaiSuSu(p, [mid[0] + Math.cos(th) * r, mid[1] + Math.sin(th) * r * 0.7], w * (1 + 0.08 * k), a, mixColor(blue, CUP56.white, 0.25 + 0.2 * k), S + i * 40);
    }
  }
  paintThaiSuSu(p, mid, w, a, mixColor(blue, CUP56.white, 0.35 * k), S + 300);
  if (k > 0.02) washAt(p, S + 400, CUP56.white, 140 * k, circlePts(mid[0], mid[1], w * 0.62, w * 0.36, 20), 0.25, 0.2);
};
/** The D-close cup: string from the eyelet to the foot, body, smeared word. Returns its picture rim/foot and height. */
export const paintCupD = (p: Painter, c: YCam, at: V3, scale: number, smudge: number, S = 59250) => {
  const half = (CUP56.h / 2) * scale;
  const top = camPoint(c, [at[0], at[1] + half, at[2]], 0.02)!, bot = camPoint(c, [at[0], at[1] - half, at[2]], 0.02)!, ey = camPoint(c, EYELET, 0.02);
  if (ey) inkLine(p, S - 10, [ey, bot], {closed: false, weight: Math.max(1.5, camUnit(c, at) * 0.004), color: '#e8dcc0', curve: 0, still: true});
  paintCupBody(p, top, bot, {mark: false, tint: 0.06}, S);
  const h = Math.hypot(bot[0] - top[0], bot[1] - top[1]), wr = (h * CUP56.rim) / CUP56.h / 2;
  const box = [Math.min(top[0], bot[0]) - wr, Math.min(top[1], bot[1]), Math.max(top[0], bot[0]) + wr, Math.max(top[1], bot[1])], gap = silhouetteGap(c, box);
  cupProbe.on?.(box, gap);
  const ang = Math.atan2(bot[1] - top[1], bot[0] - top[0]) - Math.PI / 2;
  paintWordSmudged(p, [mix(top[0], bot[0], 0.53), mix(top[1], bot[1], 0.53)], h * 0.62, ang, smudge, S + 10);
  return {top, bot, h, gap: Math.round(gap)};
};

const N = 186;

export const shot = (local: number): Pic56 => {
  const t = local / 30, dist = mix(1, 0.8, easeIO(local / (N - 1))), c = camK(dist);
  const k = seg(local, 12, 72), scale = mix(1, 0.5, k), smudge = seg(local, 20, 72);
  const sway = 0.01 * Math.sin(t * 1.7) * (1 - 0.5 * k), bob = 0.006 * Math.sin(t * 2.3 + 1);
  return {paper: Z4.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    logDisc(log, sinkBack(p, c, t, 0.35, 100));
    const g = camPoint(c, J_CUP)!, body = poseMix('P01', 'P35', 0.55, JO4, g, camUnit(c, J_CUP), 'front');
    joAt(p, c, {at: J_CUP, pose: 'P01', face: 'worried', t, tint: {to: '#2a1a10', u: 0.15}, faceState: {look: [0.6, 0.35]},
      fig: {crouch: body.crouch, rArm: body.rArm, lArm: body.lArm, nod: [0, 0]}}, 56040, log);
    paintBubbleFront(p, c, {...LOOK4, sheenFrom: 345, sheenTo: 375});
    const at = cupCentre(scale, sway, bob), cup = paintCupD(p, c, at, scale, smudge);
    // air squeezed out of the foam: tiny bubbles leave the cup's sides and rise (f14-90), seeded, seek-safe
    for (let i = 0; i < 14; i++) {
      const born = 14 + h01(59600 + i) * 56, age = (local - born) / 30;
      if (age < 0 || age > 1.2) continue;
      const side = h01(59620 + i) < 0.5 ? -1 : 1, q = camPoint(c, [at[0] + side * 0.02 * scale + Math.sin(age * 6 + i) * 0.004, at[1] + (h01(59640 + i) - 0.5) * 0.06 * scale + age * 0.07, at[2]], 0.02);
      if (!q) continue;
      const r = (1.6 + h01(59660 + i) * 2.4) * (1 - age / 1.6);
      washAt(p, 59700 + i, '#f6ead2', 200 * (1 - age / 1.2), circlePts(q[0], q[1], r, r, 10), 0.02, 0.02);
    }
    return {...L, cupTop: cup.top.map(Math.round), cupBot: cup.bot.map(Math.round), cupH: Math.round(cup.h), gap: cup.gap, scale: r2(scale), smudge: r2(smudge), dist: r2(dist)};
  }};
};
