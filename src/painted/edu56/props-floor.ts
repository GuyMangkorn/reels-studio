import {hardFill, inkLine} from '../kit/draw';
import type {Painter, Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {circlePts, h01} from './cast56';
import {paintBag} from './set-floor';

// EDU-EP56-LONG floor props (B56-07; Boss batch A3, EDU-EP56-BOARD-R2): the thin plastic bag and the sunken twig. The bag's paint lives in
// set-floor.ts (the look frame LF56-06 imports it there) and is re-exported here; the whale skeleton is part of `paintSlope` (set-slope.ts).

export {paintBag};
/** The bag's real height (m), handles included. */
export const BAG_H = 0.32;
/** The bag standing in the world: `at` is its lowest point (the brief floats it 0–0.3 m above the ooze); `t` seconds sways it. Returns its picture centre and height. */
export const paintBagAt = (p: Painter, c: YCam, at: V3, t = 0, S = 59600) => {
  const mid: V3 = [at[0], at[1] + BAG_H / 2, at[2]], q = camPoint(c, mid);
  if (!q) return null;
  const h = camUnit(c, mid) * BAG_H;
  paintBag(p, q, h, t, S);
  return {centre: q, h};
};

/** A waterlogged twig, `len` px long, centred at `[cx, cy]`, tilted `angle` rad (C06-S02-SH03, the amphipod's meal). `bite` 0..1 deepens the chewed
 *  notch. Returns `chew` (the notch, where the amphipod's jaws meet the wood) and `up` (unit vector out of the wood there). */
export const paintTwig = (p: Painter, [cx, cy]: Pt, len: number, angle = -0.12, bite = 0, S = 59700) => {
  const co = Math.cos(angle), si = Math.sin(angle), k = len / 1000;
  const P = ([x, y]: Pt): Pt => [cx + (x * co - y * si) * k, cy + (x * si + y * co) * k];
  const R = (q: Pt[]) => q.map(P);
  const branch = (s: number, q: Pt[], w: number) => {
    inkLine(p, s, R(q), {closed: false, weight: (w + 14) * k, color: '#1e140c', curve: 0.35, still: true});
    inkLine(p, s + 1, R(q), {closed: false, weight: w * k, color: '#6e5038', curve: 0.35, still: true});
  };
  branch(S, [[110, -10], [200, -105], [300, -150], [345, -215]], 30);
  branch(S + 2, [[-240, 8], [-300, 80], [-390, 108]], 24);
  const d = 14 + 30 * Math.max(0, Math.min(1, bite));
  const body: Pt[] = [[-500, -22], [-330, -40], [-150, -34], [-62, -46], [-40, -46 + d], [-5, -46 + d * 0.75], [22, -46 + d], [50, -44], [190, -52], [350, -34], [500, -30], [478, -8], [506, 10], [470, 34], [300, 36], [90, 50], [-110, 36], [-320, 46], [-500, 24], [-478, 4]];
  hardFill(p, S + 4, '#7a5a40', R(body));
  hardFill(p, S + 5, '#573e2a', R([[-480, 14], [-320, 14], [-110, 8], [90, 20], [300, 6], [478, 14], [470, 34], [300, 36], [90, 50], [-110, 36], [-320, 46], [-496, 24]]));
  inkLine(p, S + 6, R(body), {weight: 7 * k, color: '#1e140c', curve: 0.15, still: true});
  hardFill(p, S + 7, '#c9a878', R([[-62, -46], [-40, -46 + d], [-5, -46 + d * 0.75], [22, -46 + d], [50, -44], [22, -30 + d], [-5, -34 + d], [-40, -28 + d]]));
  for (let i = 0; i < 9; i++) { // bark grain
    const x = -440 + i * 105 + h01(S + 10 + i) * 40, y = -14 + h01(S + 30 + i) * 36;
    if (Math.abs(x) > 80 || y > 4) inkLine(p, S + 8 + i, R([[x, y], [x + 40, y + (h01(S + 50 + i) - 0.5) * 12], [x + 82, y]]), {closed: false, weight: 4 * k, color: '#2e1f13', curve: 0.4, still: true});
  }
  hardFill(p, S + 20, '#2e1f13', R(circlePts(230, -8, 22, 13, 14)));
  const chew = P([-8, -46 + d * 0.75]);
  return {chew, up: [si, -co] as Pt};
};
