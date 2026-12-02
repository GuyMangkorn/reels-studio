// EDU-EP56-LONG C02-S01-SH05 [2861, 2988), SET02-D, Z1, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C02-S01-SH05.md).
// Boss G04 (30 Nov 2026). The foam cup outside the glass at full size on its taut string from the band eyelet (pushed up and out by the
// water), bobbing; `สู้ ๆ` on its side turned a little away (the word narrow and off centre) until f43, when the cup turns a few degrees
// and the writing faces the lens flat. Jo grins behind the glass, softer by value only (a slight pale lift, 0.1; fix R1 F09: skin stays warm brown, tee red). Camera SET02-D (A0 setup:
// yaw -35, eye 0.07) pushes 0.08 m along its view (0.60 -> 0.52 m on the sheet's numbers). L024.
import {mixColor} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit} from '../../kit/ycam';
import {bubbleOf, camK, CUP_AT, cupProbe, EYELET, J_CUP, logDisc, paintBubbleBack, paintBubbleFront, silhouetteGap} from '../bubble';
import {figure56, jo} from '../cast56';
import {paintParticles, paintShafts, paintWater, ZONES} from '../column';
import {CUP56, paintCupBody, paintThaiSuSu} from '../props-top';
import {inkLine} from '../../kit/draw';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {causticsAt} from './C02-S01-SH03';

const N = 127;

export const shot = (local: number): Pic56 => {
  // the push: the lens on the cup's line of sight, 0.60 m -> 0.52 m from it (the sheet's numbers; A0's D sits 0.73 m out)
  const t = local / 30, z = ZONES.Z1, c = camK(mix(1, 0.9, easeIO(local / (N - 1))));
  // the cup sways on its string (+-4 deg seeded, brief) and bobs; the turn: 28 deg away -> 4 deg by f43-58
  const sway = 0.008 * Math.sin(t * 1.7), bob = 0.008 * Math.sin(t * 2.3 + 1);
  const turn = mix(28, 4, seg(local, 43, 58)) + 3 * Math.sin(t * 1.1), rad = (turn * Math.PI) / 180;
  return {paper: z.top, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintWater(p, z); paintShafts(p, 1, t);
    paintParticles(p, c, z, {n: 120, t, box: [[-4, -3, -4], [5, 3, 3]]});
    logDisc(log, paintBubbleBack(p, c, bubbleOf('Z1', {sheenFrom: 345, sheenTo: 375}))); causticsAt(p, c, t, 56050);
    figure56(p, c, {def: jo(), at: J_CUP, pose: 'P01', face: 'happy', t, tint: {to: '#fff1e2', u: 0.08}}, 56040, log);
    paintBubbleFront(p, c, bubbleOf('Z1', {sheenFrom: 345, sheenTo: 375}));
    // the cup: world centre swaying round CUP_AT, string from the eyelet to its foot
    const at: V3 = [CUP_AT[0] + sway, CUP_AT[1] + bob, CUP_AT[2] - sway * 0.5], half = CUP56.h / 2;
    const top = camPoint(c, [at[0] + sway * 0.4, at[1] + half, at[2]], 0.02)!, bot = camPoint(c, [at[0], at[1] - half, at[2]], 0.02)!, ey = camPoint(c, EYELET, 0.02);
    if (ey) inkLine(p, 57890, [ey, bot], {closed: false, weight: Math.max(1.5, camUnit(c, at) * 0.004), color: '#e8e2d0', curve: 0, still: true});
    paintCupBody(p, top, bot, {mark: false}, 59250);
    // the word on the turned cup: narrower and pushed toward the far edge while turned away
    const h = Math.hypot(bot[0] - top[0], bot[1] - top[1]), wTop = h * (CUP56.rim / CUP56.h);
    const mid: [number, number] = [mix(top[0], bot[0], 0.53) + Math.sin(rad) * wTop * 0.55, mix(top[1], bot[1], 0.53)];
    paintThaiSuSu(p, mid, h * 0.62 * Math.cos(rad), Math.atan2(bot[1] - top[1], bot[0] - top[0]) - Math.PI / 2, mixColor(CUP56.marker, '#0b3050', 0.05), 59260);
    const wr = (h * CUP56.rim) / CUP56.h / 2, box = [Math.min(top[0], bot[0]) - wr, top[1], Math.max(top[0], bot[0]) + wr, bot[1]], gap = silhouetteGap(c, box);
    cupProbe.on?.(box, gap);
    return {...L, gap: Math.round(gap), cupTop: top.map(Math.round), cupBot: bot.map(Math.round), cupH: Math.round(h), turn: Math.round(turn)};
  }};
};
