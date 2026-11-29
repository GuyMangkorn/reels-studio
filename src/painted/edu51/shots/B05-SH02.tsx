import type {Pt} from '../../kit/painter';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import type {V3} from '../../kit/space';
import type {Painter} from '../../kit/painter';
import {BOWL_FLOOR} from '../looks';
import {camOf, easeIn, lerp, orbitMix, shot51, smooth, span, type Orbit} from '../shot51';
import {CURL, paintNoodle, paintSofaCurlFrame} from '../sofa51';
import {breathB05} from './B05-SH01';

// B05-SH02 (boss-apply W5.2 G4, 28 Nov 2026; BOARD-R3; 173 f: 143 + 30 f W6 hold for the ending button): crane up and back to a high wide over 0-76 (76-143 r 3.40 -> 3.45): the warm room,
// lamp, Jay a small ball, the bowl on the rug. Hold: 84-90 the seat-edge noodle slides off the seat, 90-96 falls, 96 lands on the bowl's rim;
// 96-136 the bowl rocks (damped sine, 6 deg, 10 f period, 0 by 136) carrying the noodle; still 136-173. Only Jay's breathing otherwise.
const ID = 'B05-SH02';
const A: Orbit = {pivot: [0.10, 0.45, -0.20], r: 2.00, yaw: 20, eye: 0.90, f: 1050, pitch: -10};
const B: Orbit = {...A, r: 3.40, yaw: 10, eye: 2.30, pitch: -30};
const orbitAt = (f: number): Orbit => f < 76 ? orbitMix(A, B, smooth(span(f, 0, 76))) : {...B, r: lerp(3.40, 3.45, smooth(span(f, 76, 143)))};
const rockAt = (f: number) => (f < 96 || f >= 136 ? 0 : (6 * Math.PI / 180) * Math.sin((2 * Math.PI * (f - 96)) / 10) * (1 - (f - 96) / 40));

/** The noodle off the seat edge: 84-90 it slides forward over the edge, 90-96 falls, from 96 it lies draped over the rim and rocks with it. */
const paintFallingNoodle = (q: Painter, c: YCam, f: number) => {
  const [x, y, z] = CURL.seatNoodle, slide = smooth(span(f, 84, 90)), fall = easeIn(span(f, 90, 96));
  const hanging: V3[] = [[x - 0.03, y + 0.02, z - 0.06], [x - 0.01, y + 0.025, z - 0.02], [x, y + 0.01, z], [x + 0.01, y - 0.06, z + 0.005], [x - 0.005, y - 0.12, z + 0.01]];
  const off: V3[] = [[x - 0.01, y + 0.01, z], [x + 0.005, y - 0.03, z + 0.012], [x - 0.01, y - 0.08, z + 0.016], [x + 0.008, y - 0.13, z + 0.02], [x - 0.006, y - 0.18, z + 0.025]];
  // rim: centre height 0.08, radius 0.09; the noodle drapes over the near rim, one end inside, one hanging outside
  const [bx, , bz] = BOWL_FLOOR;
  const rest: V3[] = [[bx - 0.03, 0.082, bz + 0.03], [bx - 0.005, 0.095, bz + 0.07], [bx + 0.015, 0.088, bz + 0.095], [bx + 0.032, 0.055, bz + 0.10], [bx + 0.022, 0.02, bz + 0.097]];
  const w = hanging.map((h, i): Pt | null => {
    const s: V3 = [lerp(h[0], off[i][0], slide), lerp(h[1], off[i][1], slide), lerp(h[2], off[i][2], slide)];
    return camPoint(c, [lerp(s[0], rest[i][0], fall), lerp(s[1], rest[i][1], fall), lerp(s[2], rest[i][2], fall)]);
  });
  if (w.some((v) => !v)) return;
  let pts = w as Pt[];
  const rot = rockAt(f), rim = camPoint(c, [bx, 0.08, bz]), u = camUnit(c, BOWL_FLOOR);
  if (rot && rim) {
    // the same turn about the base as `paintBowlR`
    const sq = Math.max(0.25, Math.sin(Math.atan2(c.y - 0.08, Math.hypot(c.x - bx, c.z - bz)))), px = rim[0], py = rim[1] + 0.09 * u * sq + 0.075 * u * 0.8, cs = Math.cos(rot), sn = Math.sin(rot);
    pts = pts.map(([a, b]): Pt => [px + (a - px) * cs - (b - py) * sn, py + (a - px) * sn + (b - py) * cs]);
  }
  paintNoodle(q, 51880, pts, 2.4);
};

export const shot = shot51(ID, '#e9dcc4', (p, f) => {
  const cam = camOf(orbitAt(f));
  paintSofaCurlFrame(p, cam, {
    rise: breathB05(85 + f), shiver: false, seatNoodle: f < 84 ? {} : false, floorBowl: {rot: rockAt(f)},
    after: (q) => { if (f >= 84) paintFallingNoodle(q, cam, f); },
  });
});
