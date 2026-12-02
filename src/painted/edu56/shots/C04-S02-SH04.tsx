// EDU-EP56-LONG C04-S02-SH04 [8153, 8287), SET02-B, Z4 lamp, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C04-S02-SH04.md).
// Boss G07 (30 Nov 2026). The tail slides out of the light (A5 staging A5-W-SH04: snout [-8.5 - 1.4 t, 1.4, -3.2], heading 180, pitch 4,
// stroke 0.07, lit by the lamp); the wake reaches the bubble at f4 (cue -a): the bubble rocks (a damped side sway and bob of the whole
// bubble with Jo inside, 0.9 Hz, still visible at f116) and the cup swings on its string from the eyelet (a damped pendulum lagging the
// bubble, up to 34 deg, string creak cue -b at f20). Jo P01 surprised, riding the sway. Dolly z 9.0 -> 9.4. L062.
import type {V3} from '../../kit/space';
import {BUBBLE_R, CUP_AT, CUP_READ, EYELET, silhouetteGap, J_STAND, LAMP, logDisc, paintBubbleBack, paintBubbleFront, type BubbleLook} from '../bubble';
import {figure56, jo, JO_TEE, lens56} from '../cast56';
import {ZONES} from '../column';
import {paintSpermWhale} from '../creatures-c04';
import {paintCupAt} from '../props-top';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {LIT, litPlate} from './C04-S02-SH01';

const N = 134;
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = lens56(2.2, 0, mix(9, 9.4, easeIO(local / (N - 1))), 0);
  // the wake: arrives f4, peaks by f14, decays slowly (e^-t/4.5) so the rock still reads at f116
  const tw = Math.max(0, t - 4 / 30), env = seg(local, 4, 14) * Math.exp(-tw / 4.5), w = 2 * Math.PI * 0.9 * tw;
  const o: V3 = [0.15 * env * Math.sin(w), 0.03 * env * Math.sin(2 * w), 0];
  const look: BubbleLook = {...LIT, o};
  // the cup: string from the eyelet (0.43 m), pendulum angle in the x-y plane, lagging the bubble a quarter turn
  const ang = -0.6 * env * Math.sin(w - Math.PI / 2), s0: V3 = [CUP_AT[0] - EYELET[0], CUP_AT[1] - EYELET[1], CUP_AT[2] - EYELET[2]];
  const cs = Math.cos(ang), sn = Math.sin(ang), eye = add(EYELET, o);
  const cup = add(eye, [s0[0] * cs - s0[1] * sn, s0[0] * sn + s0[1] * cs, s0[2]]);
  return {paper: ZONES.Z4.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o2: object) => Object.assign(L, o2);
    litPlate(p, c, t);
    const wh = paintSpermWhale(p, c, [-8.5 - 1.4 * t, 1.4, -3.2], {t, heading: 180, pitch: 4, lamp: add(LAMP, o), reach: 3, fog: '#0b111d', fogDist: 22, stroke: 0.07});
    if (wh) L.whaleBbox = wh.bbox?.map(Math.round);
    logDisc(log, paintBubbleBack(p, c, look));
    figure56(p, c, {def: jo(JO_TEE.lamp), at: add(J_STAND, o), pose: 'P01', face: local < 6 ? 'neutral' : 'surprised', t, tint: {to: '#3a2414', u: 0.1}, shadow: '#3a2a1c'}, 57500, log);
    paintBubbleFront(p, c, look);
    // VD56-16: outside the glass, after its front half, at the 1.5x read size
    const cp = paintCupAt(p, c, cup, {from: eye, scale: CUP_READ});
    if (cp) L.cupGap = Math.round(silhouetteGap(c, [Math.min(cp.top[0], cp.bot[0]) - 6, cp.top[1], Math.max(cp.top[0], cp.bot[0]) + 6, cp.bot[1]], o));
    L.rock = {ox: Math.round(o[0] * 1000), cupDeg: Math.round((ang * 180) / Math.PI), cupTop: cp?.top.map(Math.round), R: BUBBLE_R};
    return L;
  }};
};
