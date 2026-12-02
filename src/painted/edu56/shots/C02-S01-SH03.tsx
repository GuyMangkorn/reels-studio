// EDU-EP56-LONG C02-S01-SH03 [2549, 2664), SET02-A, Z1, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C02-S01-SH03.md).
// Boss G04 (30 Nov 2026). Approved look LF56-02 followed as painted (look.tsx): Jo at J-STAND, P23 hands behind his head, smug; caustics on
// him and the floor disc; four background reef fish 3-5 m out; cup at 2x (approved as it is). Added motion: dolly z 3.40 -> 3.20 (eased),
// the caustic lines and the light spots on Jo move all shot, particles rise, the fish drift, and a lazy chin lift from f86. L021.
// Also exports the G04 helpers the batch's other SET02 shots share (`causticsAt`, `zoneMix`, `gradeWash`): one batch file, no shared edit.
import {washAt} from '../../kit/draw';
import {mixColor, type Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {bubbleOf, logDisc, paintBubbleBack, paintBubbleFront, paintCup, SET02, J_STAND} from '../bubble';
import {circlePts, filler, H56, jo, W56} from '../cast56';
import {paintParticles, paintShafts, paintWater, ZONES, type Zone} from '../column';
import {paintFish} from '../creatures-c0203';
import {paintPosed56} from '../poses56';
import {easeIO, mix, seg, type Pic56} from '../shots56';

/** Caustic light lines on the floor disc that ripple with time `t` s (LF56-02's `paintCaustics` set in motion). */
export const causticsAt = (p: Painter, c: Parameters<typeof filler>[1], t: number, S: number, k = 1) => {
  const F = filler(p, c, S);
  for (let i = 0; i < 7; i++) F.ink(i, Array.from({length: 6}, (_, j): V3 => [-0.7 + j * 0.28, -0.845, -0.6 + i * 0.2 + Math.sin(j * 1.7 + i + t * 1.6) * 0.06 * k]), {color: '#f4ffff', weight: 1.6, closed: false});
};
/** A zone between two zone keys (the grade sliding Z1 -> Z2 -> Z3 inside one shot). */
export const zoneMix = (a: Zone, b: Zone, u: number): Zone => {
  const m = (x: string, y: string) => mixColor(x, y, Math.min(1, Math.max(0, u)));
  return {...a, top: m(a.top, b.top), bottom: m(a.bottom, b.bottom), via: a.via && b.via ? m(a.via, b.via) : a.via ? m(a.via, b.top) : b.via, haze: m(a.haze, b.haze),
    particle: m(a.particle, b.particle), partOp: mix(a.partOp, b.partOp, u), shafts: mix(a.shafts ?? 0, b.shafts ?? 0, u), glass: m(a.glass, b.glass),
    glassOp: mix(a.glassOp, b.glassOp, u), rim: m(a.rim, b.rim), brass: m(a.brass, b.brass)};
};
/** The light-arc grade as a full-frame wash over the finished plate (B56-05: the deeper water takes the warm colours out of everything). */
export const gradeWash = (p: Painter, col: string, op: number, S: number) => {
  if (op > 0.5) washAt(p, S, col, op, [[-20, -20], [W56 + 20, -20], [W56 + 20, H56 + 20], [-20, H56 + 20]], 0.02, 0.02);
};

const N = 115;
const FISH: [V3, string, number][] = [[[2.6, 0.8, -3], '#f29a2e', 1], [[3.4, 0.2, -4.5], '#f2d33a', -1], [[-3.6, -0.6, -3.5], '#5fc46a', 1], [[3.0, -0.9, -2.2], '#f29a2e', 1]];

export const shot = (local: number): Pic56 => {
  const t = local / 30, z = ZONES.Z1, c = {...SET02.A, z: mix(3.4, 3.2, easeIO(local / (N - 1)))};
  const chin = seg(local, 86, 104);
  return {paper: z.top, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintWater(p, z); paintShafts(p, 1, t);
    FISH.forEach(([v, col, d], i) => paintFish(p, c, [v[0] + d * 0.06 * t, v[1] + 0.03 * Math.sin(t + i), v[2]], 0.2, col, d, 56700 + i * 10, undefined, t));
    paintParticles(p, c, z, {n: 140, t});
    logDisc(log, paintBubbleBack(p, c, bubbleOf('Z1'))); causticsAt(p, c, t, 56050);
    const pl = {c, def: jo(), at: J_STAND};
    const a = paintPosed56(p, pl, {pose: 'P23', view: 'front', fig: {nod: [0, 0.05 * chin]}, faceState: {look: [0.4, -0.25 * chin]}, arms: {}, marks: {}},
      {face: 'smug', S: 56040, t, shadow: '#2f6f8a', tint: {to: '#7fd0dc', u: 0.08}}, log);
    // the caustic spots on Jo drift across him (LF56-02 placed four; here they slide and breathe)
    if (a) for (let i = 0; i < 4; i++) {
      const dx = Math.sin(t * 1.3 + i * 1.9) * 22, op = 45 + 20 * Math.sin(t * 2.1 + i);
      washAt(p, 56060 + i, '#f4ffff', op, circlePts(a.head[0] - 40 + i * 30 + dx, a.top + (a.bottom - a.top) * (0.3 + i * 0.08), 26, 8, 10), 0.1, 0.1);
    }
    paintBubbleFront(p, c, bubbleOf('Z1')); log({cup: paintCup(p, c, [0, 0, 0], 1, 56300, 0, t)});
    return {...L, camZ: Math.round(c.z * 100) / 100, chin: Math.round(chin * 100) / 100};
  }};
};
