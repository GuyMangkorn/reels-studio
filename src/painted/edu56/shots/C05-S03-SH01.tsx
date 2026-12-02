// EDU-EP56-LONG C05-S03-SH01 [12372, 12508), SET03-H, Z5, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C05-S03-SH01.md).
// Boss G11 (30 Nov 2026). L092 hero reveal: from high above (SET03-H, pitch -70), the bubble glides down and across the slope from
// (3.5, -2.2), just off the top of frame, to its SET03 mark (SLOPE_BUBBLE); from x 10 it came within 1 m of the lens and crossed the gauge box. Its
// lamp pool (A3 `paintSlope(..., {pool})`) grows 1.5 -> 11 m: f0 only the empty slope edge in a small pool, by f114 the pool has found the whole skeleton (cue -b, bone knocks) and holds. Truck x 2.0 -> 0.0 over the whole shot.
// Jo seen from above inside the bubble (`joTop`: the kit has no top view; hair crown and red shoulders, 40-50 px).
import {hardFill, inkLine, washAt} from '../../kit/draw';
import type {Painter, Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {bubbleOf, J_STAND, logDisc, paintBubbleBack, paintBubbleFront} from '../bubble';
import {circlePts, JO_TEE} from '../cast56';
import {paintWater} from '../column';
import {paintSlope, SET03_H, SLOPE, slopeY} from '../set-slope';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {add3, O3, particles3, r2, Z5} from './C05-S03-SH03';

const N = 136, ARRIVE = 114;
/** Height of the bubble centre above the slope at its SET03 mark (2.2 - slopeY(-1.0) = 2.78 m). */
const HOVER = O3[1] - slopeY(O3[0]);

/** Jo from above (pitch -70): feet, legs foreshortened up to red shoulders, the spiky crown; `at` = his feet. */
const joTop = (p: Painter, c: YCam, at: V3, S: number) => {
  const P = (v: V3) => camPoint(c, v, 0.01), u = camUnit(c, at);
  const foot = P(at), sh = P(add3(at, [0, 1.2, 0])), hd = P(add3(at, [0, 1.48, 0.03]));
  if (!foot || !sh || !hd) return null;
  // legs and torso foreshortened down to the feet (pants, then the tee), so head and feet read as one standing body
  inkLine(p, S, [sh, foot], {closed: false, weight: u * 0.2, color: '#8a7a5a', curve: 0, still: true});
  hardFill(p, S + 5, '#1e1b1a', circlePts(foot[0], foot[1], u * 0.11, u * 0.07, 12));
  hardFill(p, S + 1, JO_TEE.lamp, circlePts(sh[0], sh[1], u * 0.27, u * 0.13, 18));
  inkLine(p, S + 2, circlePts(sh[0], sh[1], u * 0.27, u * 0.13, 18), {weight: 2, color: '#3a1412', curve: 0.3, still: true});
  hardFill(p, S + 3, '#8d5a3c', circlePts(hd[0], hd[1] + u * 0.07, u * 0.13, u * 0.08, 14));
  const spikes = Array.from({length: 18}, (_, i) => { const a = (i / 18) * Math.PI * 2, r = u * (i % 2 ? 0.16 : 0.12); return [hd[0] + Math.cos(a) * r, hd[1] + Math.sin(a) * r * 0.85] as [number, number]; });
  hardFill(p, S + 4, '#241d19', spikes);
  return hd;
};

export const shot = (local: number): Pic56 => {
  const k = seg(local, 0, ARRIVE, easeIO), c = {...SET03_H, x: mix(2.0, 0.0, easeIO(local / (N - 1)))}, t = local / 30;
  const bx = mix(3.5, O3[0], k), o: V3 = [bx, slopeY(bx) + HOVER, mix(-2.2, O3[2], k)], lamp = add3(o, [0, 1.1, 0]), pool = mix(1.5, 11, k);
  const look = bubbleOf('Z5', {lampOn: true, o, noFrontBand: false});
  return {paper: Z5.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (q: object) => Object.assign(L, q);
    paintWater(p, Z5);
    paintSlope(p, c, lamp, 57500, {t, pool});
    // A3's pool dims the bones to the slope colour, but on the textured slope fill they still read as a dark ghost skeleton at f0; two
    // keyhole washes of the slope colour outside the pool (screen rectangle minus the pool's circle on the slope) keep the dark empty
    for (const [i, dr, op] of [[0, 0.2, 130], [1, 0.9, 215]] as const) {
      const ring = Array.from({length: 49}, (_, j): V3 => { const a = (j / 48) * Math.PI * 2, x = lamp[0] + Math.cos(a) * (pool + dr); return [x, slopeY(x) + 0.4, lamp[2] + Math.sin(a) * (pool + dr)]; })
        .map((v) => camPoint(c, v, 0.01)).filter((q): q is Pt => !!q);
      if (ring.length > 40) washAt(p, 57450 + i, SLOPE.base, op, [[-80, -80], [2000, -80], [2000, 1160], [-80, 1160], [-80, -80], ...ring.reverse()], 0.05, 0.1);
    }
    particles3(p, c, t, [[-9, -6, -5], [12, 6, 8]], 200);
    logDisc(log, paintBubbleBack(p, c, look));
    const hd = joTop(p, c, add3(o, J_STAND), 57600);
    paintBubbleFront(p, c, look);
    return {...L, camX: r2(c.x), bx: r2(bx), pool: r2(pool), joHead: hd?.map(Math.round)};
  }};
};
