// EDU-EP56-LONG C03-S01-SH04 [4886, 5065), SET02-G glass side, Z3, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C03-S01-SH04.md).
// Boss G05 (30 Nov 2026). Approved look LF56-03 followed as painted (look.tsx): side-on at the bubble's right wall, Jo view right leaning
// in, face and both flat palms on the glass (A1 `faceSquash56`, k 1 = the approved frame, cheek pushed), happy; the glow critter (Film's
// LF56-03 design, A4 `paintCritter`) hovers just outside at CRIT_X. Added motion: push z 2.50 -> 2.38; the critter bobs, blinks at f123
// and f133 (`blinkAt`), turns round f141-147 (its picture squeezed through zero to a mirror, `mirrorX` below: the kit critter faces left
// only) and swims off to the right f147-178 (at the frame edge at f173) with a short swish trail. Living lights drift behind (A4 glow
// field, 4-16 m behind the glass). L039.
// Also exports `mirrorX` (a painter whose brush mirrors x about a picture column, scale `s`; 1 = as drawn, -1 = mirrored), used by SH05.
import {inkLine} from '../../kit/draw';
import type {Painter, Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint} from '../../kit/ycam';
import {bubbleOf, CRIT_X, GLASS_X, logDisc, paintBubbleBack, paintBubbleFront, SET02} from '../bubble';
import {jo, JO_TEE, paintHalo} from '../cast56';
import {paintParticles, paintWater, ZONES} from '../column';
import {blinkAt, paintCritter, paintGlowField, type Field} from '../creatures-c0203';
import {faceSquash56, paintPosed56} from '../poses56';
import {easeIn, easeIO, mix, seg, type Pic56} from '../shots56';

const N = 179;
const FIELD_G: Field = {ref: SET02.G, x: [-40, 1960], y: [20, 860], d: [4, 16], layer: 'all'};

/** A painter that draws through a brush mirrored about picture column `cx` with x scale `s` (1 as drawn, 0 edge-on, -1 mirrored). */
export const mirrorX = (p: Painter, cx: number, s: number): Painter => {
  const fx = (pts: Pt[]) => pts.map(([x, y]): Pt => [cx + (x - cx) * s, y]);
  const b = p.brush as unknown as Record<string | symbol, unknown>;
  const brush = new Proxy(b, {get: (o, k) => {
    const v = o[k];
    if (k === 'polygon' || k === 'spline') return (pts: Pt[], ...rest: unknown[]) => (v as (...a: unknown[]) => unknown).call(o, fx(pts), ...rest);
    return typeof v === 'function' ? (v as (...a: unknown[]) => unknown).bind(o) : v;
  }});
  return {...p, brush: brush as unknown as Painter['brush']};
};
/** The critter at world `at`, facing screen left at `s` 1 and screen right at `s` -1 (turns through 0). Returns its picture point. */
export const paintCritterFacing = (p: Painter, c: Parameters<typeof paintCritter>[1], at: V3, size: number, s: number, S: number, blink = 1) => {
  const q = camPoint(c, at, 0.3);
  if (!q) return null;
  const sx = Math.sign(s || 1) * Math.max(0.08, Math.abs(s));
  return paintCritter(Math.abs(sx - 1) < 1e-6 ? p : mirrorX(p, q[0], sx), c, at, size, S, blink);
};

export const shot = (local: number): Pic56 => {
  const t = local / 30, z = ZONES.Z3, c = {...SET02.G, z: mix(2.5, 2.38, easeIO(local / (N - 1)))};
  const turn = seg(local, 141, 147), swim = seg(local, 147, 178, easeIn), s = 1 - 2 * turn;
  const crit: V3 = [CRIT_X + 0.02 * Math.sin(t * 1.1) + (2.75 - CRIT_X) * swim, 0.72 + 0.03 * Math.sin(t * 1.4) + 0.12 * swim, 0];
  const LOOK = bubbleOf('Z3', {glassOp: 80, noFrontBand: true});
  return {paper: z.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintWater(p, z);
    paintGlowField(p, c, t, {field: FIELD_G, n: 60, S: 59200});
    paintParticles(p, c, z, {n: 90, t});
    const d = paintBubbleBack(p, c, LOOK);
    logDisc(log, d);
    const wall = (y: number) => d.x + Math.sqrt(Math.max(0, d.r * d.r - (y - d.y) ** 2));
    // a lighter patch of water behind his back so the dark shirt keeps its outline (LF56-03)
    paintHalo(p, 56060, [d.x + d.r * 0.25, d.y + 60], d.r * 0.62, '#3f5c9a', 90, 5);
    const pl = {c, def: jo(JO_TEE.black), at: [GLASS_X, -0.85, 0] as V3}, posed = faceSquash56(pl, {wall, k: 1});
    paintPosed56(p, pl, posed, {face: 'happy', S: 56070, t, tint: {to: '#0b1024', u: 0.16}}, log);
    // the swish: two short pale streaks behind the critter while it darts off
    const q0 = camPoint(c, crit, 0.3);
    if (q0 && swim > 0.02) for (let i = 0; i < 2; i++) {
      const y = q0[1] + (i ? 18 : -14), len = 160 * Math.min(1, swim * 3);
      inkLine(p, 57300 + i, [[q0[0] - 70 - len, y], [q0[0] - 70, y]] as Pt[], {closed: false, weight: 3, color: '#9fdcff', curve: 0, still: true});
    }
    const q = paintCritterFacing(p, c, crit, 0.3, s, 56800, blinkAt(t, [123 / 30, 133 / 30]));
    paintBubbleFront(p, c, bubbleOf('Z3', {noFrontBand: true, sheenFrom: 196, sheenTo: 232}));
    posed.over?.(p);
    return {...L, critter: q?.map(Math.round), face: s < 0 ? 'right' : 'left', camZ: Math.round(c.z * 100) / 100};
  }};
};
