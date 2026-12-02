// EDU-EP56-LONG C04-S03-SH04 [8653, 8873), SET02-A, Z4, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C04-S03-SH04.md).
// Boss G08 (30 Nov 2026). L066/L067: Jo at J-STAND, palms out (kit P15), furious. The anglerfish (A5 `paintAnglerfish`) noses in from the
// right toward the near-right glass and bumps it at f126 (cue -a); the bubble (glass, band, lamp, Jo, cup) jolts over 4 frames, the fish
// rebounds and hangs there. Truck x 0.30 -> 0.45. The fish is outside the glass between the lens and the bubble, so it is painted after
// the bubble's front half (A5 note: depth sandwich creature -> glass -> Jo).
import type {V3} from '../../kit/space';
import {camPoint} from '../../kit/ycam';
import {inkLine} from '../../kit/draw';
import {mixColor} from '../../kit/painter';
import {J_STAND, LAMP, logDisc, SET02, silhouetteGap} from '../bubble';
import {circlePts, figure56} from '../cast56';
import {paintAnglerfish} from '../creatures-c04';
import {easeIn, easeIO, easeOut, mix, mixV, seg, type Pic56} from '../shots56';
import {JO4, JO_LAMP, r2, z4Back, z4Front, Z4} from './C04-S03-SH02';

const N = 220, HIT = 126;
/** VD56-20 (fix R2): her nose bumps the front glass at (0.85, 0.05, 0.85), body across the rim line; she starts outside the silhouette. */
const G: V3 = [0.85, -0.07, 0.85], AT_HIT: V3 = [G[0] + 0.106, G[1] - 0.016, G[2]];
const AT_0: V3 = [1.3, -0.07, 1.6], AT_BACK: V3 = [AT_HIT[0] + 0.07, AT_HIT[1] + 0.015, AT_HIT[2] + 0.03];

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.A, x: mix(0.3, 0.45, easeIO(local / (N - 1)))};
  // the jolt: 4 frames of decaying shake away from the hit (screen left, a little down and back)
  const j = local >= HIT && local < HIT + 4 ? [1, -0.6, 0.35, -0.15][local - HIT] : 0, o: V3 = [-0.035 * j, -0.01 * j, -0.02 * j];
  const at = local < HIT ? mixV(AT_0, AT_HIT, seg(local, 20, HIT, easeIn)) : mixV(AT_HIT, AT_BACK, seg(local, HIT, HIT + 14, easeOut));
  const hover: V3 = [at[0], at[1] + 0.008 * Math.sin(t * 1.4) * seg(local, HIT + 14, HIT + 30), at[2]];
  return {paper: Z4.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o2: object) => Object.assign(L, o2);
    logDisc(log, z4Back(p, c, t, o));
    figure56(p, c, {def: JO4, at: [J_STAND[0] + o[0], J_STAND[1] + o[1], J_STAND[2] + o[2]], pose: 'P15', face: 'furious', t, ...JO_LAMP}, 56040, log);
    log({cup: z4Front(p, c, o)});
    const a = paintAnglerfish(p, c, hover, 0.2, {t, dir: -1, jaw: 0.15 + 0.25 * seg(local, HIT - 6, HIT) * (1 - seg(local, HIT + 4, HIT + 24)), lit: 0.75, lampAt: camPoint(c, LAMP) ?? undefined, S: 57800});
    // ripple flash on the glass at the contact (f126-144)
    const rip = seg(local, HIT, HIT + 18, easeOut), q = camPoint(c, G);
    if (q && local >= HIT && rip < 1) [1, 0.55].forEach((s, i) => inkLine(p, 57990 + i, circlePts(q[0], q[1], (14 + 80 * rip) * s, (22 + 110 * rip) * s, 28), {weight: 4 * (1 - rip) + 1, color: mixColor('#f4fbff', '#3a3428', rip * 0.8), curve: 0.2, still: true}));
    if (a) log({angler: {lure: a.lure.map(Math.round), mouth: a.mouth.map(Math.round), nose: a.nose.map(Math.round), px: a.px, box: a.box.map(Math.round), gap: Math.round(silhouetteGap(c, a.box))}, glass: q?.map(Math.round)});
    return {...L, jolt: j, camX: r2(c.x)};
  }};
};
