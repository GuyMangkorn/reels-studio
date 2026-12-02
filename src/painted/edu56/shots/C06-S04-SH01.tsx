// EDU-EP56-LONG C06-S04-SH01 [16309, 16543), SET04-H, Z6, easy, HERO (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S04-SH01.md).
// Boss G13 (30 Nov 2026). L117, the landing at the deepest point, seen from above (pitch -65): the lamp-lit bubble sinks from 2.6 m above
// its rest point and decelerates onto the ooze, touchdown at f123 (cue -b), the silt ring blooms f123 -> f233 (A3 `paintSiltBloom`).
// Crane y 8.0 -> 7.0 over f0-233. F28: Jo is a small plan figure under the glass (`paintJoTop`). Gauge is Hud56.
import {hardFill, inkLine, washAt} from '../../kit/draw';
import type {Painter, Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit} from '../../kit/ycam';
import {logDisc} from '../bubble';
import {FLOOR_BUBBLE, paintSiltBloom, SET04_H} from '../set-floor';
import {easeIO, easeOut, mix, seg, type Pic56} from '../shots56';
import {circlePts} from '../cast56';
import {add, floorBack, floorFront, joAt, r2, Z6} from './C06-S03-SH01';

const N = 234, LAND = 123;

/** Jo seen from above, `u` px per metre, `[x, y]` the middle of his shoulders; screen up is away from the camera. */
const paintJoTop = (p: Painter, [x, y]: Pt, u: number, S = 58120) => {
  const P = ([a, b]: Pt): Pt => [x + a * u, y + b * u], M = (q: Pt[]) => q.map(P);
  const limb = (n: number, q: Pt[], w: number, col: string) => {
    inkLine(p, S + n, M(q), {closed: false, weight: (w * u) + 4, color: '#1e1410', curve: 0.1, still: true});
    inkLine(p, S + n + 1, M(q), {closed: false, weight: w * u, color: col, curve: 0.1, still: true});
  };
  const blob = (n: number, c: Pt, rx: number, ry: number, col: string) => {
    hardFill(p, S + n, col, circlePts(x + c[0] * u, y + c[1] * u, rx * u, ry * u, 18));
    inkLine(p, S + n + 1, circlePts(x + c[0] * u, y + c[1] * u, rx * u, ry * u, 18), {weight: 2, color: '#1e1410', curve: 0.3, still: true});
  };
  washAt(p, S, '#14100c', 110, circlePts(x + 0.05 * u, y + 0.26 * u, 0.38 * u, 0.28 * u, 24), 0.1, 0.1); // his shadow on the floor of the glass
  for (const s of [-1, 1]) { limb(10 + (s + 1) * 2, [[s * 0.07, 0.14], [s * 0.09, 0.34]], 0.1, '#b8a27a'); blob(20 + (s + 1) * 2, [s * 0.1, 0.41], 0.062, 0.085, '#1e1b1a'); }
  for (const s of [-1, 1]) { // arms out from the shoulders: tee sleeve, bare forearm, hand
    limb(40 + (s + 1) * 4, [[s * 0.18, 0], [s * 0.31, 0.08]], 0.1, '#c8302c');
    limb(44 + (s + 1) * 4, [[s * 0.31, 0.08], [s * 0.36, 0.24]], 0.072, '#8a573c');
    blob(56 + (s + 1) * 2, [s * 0.37, 0.275], 0.048, 0.052, '#8a573c');
  }
  const torso: Pt[] = [[-0.23, -0.04], [-0.14, -0.1], [0.14, -0.1], [0.23, -0.04], [0.17, 0.08], [0.13, 0.19], [-0.13, 0.19], [-0.17, 0.08]];
  hardFill(p, S + 70, '#c8302c', M(torso));
  inkLine(p, S + 71, M(torso), {weight: 2.5, color: '#1e1410', curve: 0.25, still: true});
  for (const s of [-1, 1]) blob(74 + (s + 1) * 2, [s * 0.145, -0.13], 0.032, 0.042, '#8a573c'); // ears
  const crown: Pt[] = Array.from({length: 22}, (_, i) => { const a = (i / 22) * Math.PI * 2, r = i % 2 ? 0.135 : 0.195 + 0.015 * Math.sin(i * 2.3); return [Math.cos(a) * r, -0.14 + Math.sin(a) * r * 0.92]; });
  hardFill(p, S + 80, '#241712', M(crown));
  inkLine(p, S + 81, M(crown), {weight: 2, color: '#0e0806', curve: 0.05, still: true});
  for (let i = 0; i < 5; i++) { const a = i * 1.35 + 0.4; inkLine(p, S + 82 + i, M([[0.005, -0.145], [Math.cos(a) * 0.06, -0.14 + Math.sin(a) * 0.055], [Math.cos(a + 0.4) * 0.115, -0.14 + Math.sin(a + 0.4) * 0.105]]), {closed: false, weight: 2.5, color: '#5a4032', curve: 0.4, still: true}); }
};

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET04_H, y: mix(8.0, 7.0, easeIO(local / (N - 1)))};
  // height above rest: 2.6 m at f0, eased out to 0 at f123 (slowing into the touch), resting from there
  const h = local < LAND ? 2.6 * (1 - easeOut(local / LAND)) : 0;
  const o: V3 = [FLOOR_BUBBLE[0], FLOOR_BUBBLE[1] + h, FLOOR_BUBBLE[2]];
  const bloom = seg(local, LAND, N - 1, easeOut);
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (q: object) => Object.assign(L, q);
    logDisc(log, floorBack(p, c, t, o, {pool: mix(0.6, 1, seg(local, 0, LAND))}));
    floorFront(p, c, o);
    paintSiltBloom(p, c, FLOOR_BUBBLE, bloom);
    // Jo from above (the kit rig has no top view; F28: the first build read as a red button): feet, legs, shoulders, two arms and the spiky
    // crown, drawn as a plan figure about the point where his shoulders project, inside the glass; painted after the front glass
    // and the silt, whose pale disc covered him from above
    const shAt = add(joAt(o), [0.12, 1.2, 0.05]), sh = camPoint(c, shAt);
    if (sh) {
      paintJoTop(p, sh, camUnit(c, shAt) * 1.12);
      log({jo: sh.map(Math.round), across: Math.round(camUnit(c, shAt) * 1.12 * 0.82)});
    }
    return {...L, camY: r2(c.y), h: r2(o[1] - FLOOR_BUBBLE[1]), bloom: r2(bloom)};
  }};
};
