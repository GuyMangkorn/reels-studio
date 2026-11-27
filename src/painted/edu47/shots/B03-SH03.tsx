import type {PaintedShot} from '../../shot';
import {STILL_CAMERA} from '../../kit/camera';
import {ell, hardFill, inkLine, washAt} from '../../kit/draw';
import {hash} from '../../kit/hash';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {mixColor, type Painter, type Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camUnit, type YCam} from '../../kit/ycam';
import {ease, lin, mix, PropText, sleeveArm} from '../easy-lib';
import {paintShop, SHOP, W, ycam} from '../set';

// B03-SH03: this shot's own staging, camera, poses and timing. Shared art (kit, characters, sets) is imported, never copied.
// COUNTER-HIGH (pitch -55, push): the doctor's long spoon scrapes the bottom of the nearly empty MUMIA jar (a few brown grains) while four
// customer hands with coins thrust in from the frame edges and paper packets vanish as fast as they are set down. Hands only, no faces.
// The sheet's f 950 left the jar 90 px wide (bottom unreadable at 270 px): f 1500 and cx centre the jar (estimated camera line).

const J: V3 = [0.5, SHOP.counter.top, -0.62], R = 0.115, H = 0.21;
const camAt = (f: number): YCam => {
  const k = lin(f, 0, 89), y = mix(2.2, 2.05, k), z = mix(0.4, 0.25, k), pitch = -55;
  const c = ycam(0.3, y, z, 0, 1500, 820, pitch);
  // Centre the jar's mouth in the picture.
  const m = W(c, [J[0], J[1] + H, J[2]]);
  return {...c, cx: 540 - m[0]};
};

const circle = (c: YCam, y: number, r: number, n = 30): Pt[] => Array.from({length: n}, (_, i): Pt => { const a = (i / n) * Math.PI * 2; return W(c, [J[0] + r * Math.cos(a), y, J[2] + r * Math.sin(a)]); });

/** The big open MUMIA jar seen from above: glazed body with blue bands, a thick rim, the dark inside and the nearly bare bottom. */
const jar = (p: Painter, c: YCam, spoonA: number) => {
  const top = J[1] + H;
  const base = circle(c, J[1], R * 0.92), mouth = circle(c, top, R), u = camUnit(c, [J[0], top, J[2]]);
  hardFill(p, 5300, '#2a1c14', base.map(([x, y]) => [x + 0.025 * u, y + 0.012 * u] as Pt));
  const near = (pts: Pt[]) => { const cy = pts.reduce((s, q) => s + q[1], 0) / pts.length; return pts.filter((q) => q[1] >= cy - 1).sort((a, b) => a[0] - b[0]); };
  const body: Pt[] = [...near(base), ...near(mouth).reverse()];
  hardFill(p, 5301, '#e7e3d8', base); hardFill(p, 5302, '#e7e3d8', body); inkLine(p, 5303, body, {weight: 1.4, color: '#2a2a3a'});
  for (const [i, k] of [[0, 0.2], [1, 0.8]] as const) inkLine(p, 5304 + i, near(circle(c, J[1] + H * k, R * (0.93 + 0.07 * k))), {closed: false, weight: 3.4, color: '#3c5a8e'});
  hardFill(p, 5307, '#f1eee6', mouth); inkLine(p, 5308, mouth, {weight: 1.4, color: '#2a2a3a'});
  const inner = circle(c, top, R * 0.86);
  hardFill(p, 5309, '#6b625a', inner);
  inkLine(p, 5310, inner, {weight: 1.2, color: '#2a2018'});
  // The bottom: a lit glazed floor set deeper (offset toward the lens side of the mouth), bare except a few grains.
  const floor = circle(c, top - 0.05, R * 0.66);
  hardFill(p, 5311, '#c9bfae', floor); inkLine(p, 5312, floor, {weight: 1, color: '#5a5046'});
  washAt(p, 5313, '#8a6a42', 40, circle(c, top - 0.05, R * 0.4), 0.2, 0.3);
  const o = W(c, [J[0], top - 0.05, J[2]]);
  for (let i = 0; i < 11; i++) {
    const a = hash(i * 3.7) * Math.PI * 2, r = (0.12 + 0.46 * hash(i * 1.9 + 2)) * R * u, g = ell(o[0] + r * Math.cos(a), o[1] + r * 0.72 * Math.sin(a), (0.006 + 0.004 * hash(i)) * u, (0.005 + 0.003 * hash(i + 4)) * u, 8);
    hardFill(p, 5320 + i, i % 3 ? '#6e4624' : '#8a5c30', g);
  }
  // Paper label band on the near side for the lettering.
  const lm = W(c, [J[0], J[1] + H * 0.5, J[2] + R]), lab = ell(lm[0], lm[1], 0.085 * u, 0.03 * u, 20);
  hardFill(p, 5341, '#f3ead2', lab); inkLine(p, 5342, lab, {weight: 0.9, color: '#3c5a8e'});
  // Scrape trace following the spoon.
  const tr: Pt[] = Array.from({length: 10}, (_, i): Pt => { const a = spoonA - i * 0.22; return [o[0] + 0.52 * R * u * Math.cos(a), o[1] + 0.38 * R * u * Math.sin(a)]; });
  inkLine(p, 5340, tr, {closed: false, weight: 2.2, color: '#7a5530', curve: 0.5});
};

const coin = (p: Painter, seed: number, x: number, y: number, r: number) => {
  const e = ell(x, y, r, r * 0.78, 18);
  hardFill(p, seed, '#e6c25a', e); inkLine(p, seed + 1, e, {weight: 1.6, color: '#4c3408'});
  inkLine(p, seed + 2, ell(x, y, r * 0.55, r * 0.43, 14), {weight: 0.9, color: '#9a7420'});
};
/** A customer's arm from off frame: sleeve to a cuff, a pinch mitten (back shown) holding a coin. Picture px. */
const customer = (p: Painter, seed: number, from: Pt, to: Pt, k: number, sleeve: string, right: boolean) => {
  if (k <= 0) return;
  const dx = to[0] - from[0], dy = to[1] - from[1], l = Math.hypot(dx, dy) || 1, ax = dx / l, ay = dy / l;
  const back = (1 - k) * (l + 80), wr: Pt = [to[0] - ax * (back + 92), to[1] - ay * (back + 92)];
  const el: Pt = [wr[0] - ax * 300, wr[1] - ay * 300], sh: Pt = [wr[0] - ax * 820, wr[1] - ay * 820];
  const tip = sleeveArm(p, seed, sh, el, wr, 1180, {sleeve, cuff: mixColor(sleeve, '#efe6d4', 0.35)}, mittenThumbSide(right ? 'right' : 'left', 'back'), false);
  coin(p, seed + 14, tip[0] + ax * 12, tip[1] + ay * 12, 31);
};

const packet = (p: Painter, seed: number, x: number, y: number, k: number) => {
  const s = 1 + 0.25 * (1 - k);
  const body: Pt[] = [[x - 70 * s, y - 38 * s], [x + 66 * s, y - 52 * s], [x + 76 * s, y + 36 * s], [x - 60 * s, y + 50 * s]];
  hardFill(p, seed, '#2a1c14', body.map(([a, b]) => [a + 10, b + 12] as Pt));
  hardFill(p, seed + 1, '#efe2c2', body); inkLine(p, seed + 2, body, {weight: 1.4, color: '#5a4428'});
  inkLine(p, seed + 3, [body[0], [x + 4, y + 4], body[1]], {closed: false, weight: 1, color: '#a8906a'});
  inkLine(p, seed + 4, [[x - 66 * s, y + 8], [x + 70 * s, y - 6]], {closed: false, weight: 3, color: '#8a2a22'});
};

const paint = (p: Painter, tl: number) => {
  const f = tl * 30, c = camAt(f);
  paintShop(p, c, {});
  // Spoon passes: f6-f30 and f40-f62 round the bottom; rests at the end of each pass.
  const a = 0.6 + Math.PI * 3.2 * ease(f, 6, 30) + Math.PI * 3.2 * ease(f, 40, 62);
  jar(p, c, a);
  const top = J[1] + H, o = W(c, [J[0], top - 0.05, J[2]]), u = camUnit(c, [J[0], top, J[2]]);
  const bowl: Pt = [o[0] + 0.52 * R * u * Math.cos(a), o[1] + 0.38 * R * u * Math.sin(a)];
  const mouth = W(c, [J[0], top, J[2]]);
  // Doctor's RIGHT fist (screen left, he faces the lens from behind the counter) on the long spoon; LEFT hand tips the jar toward him.
  const fist: Pt = [mouth[0] - 175 + (bowl[0] - o[0]) * 0.55, mouth[1] - 250 + (bowl[1] - o[1]) * 0.4];
  inkLine(p, 5350, [[fist[0] - 40, fist[1] - 55], bowl], {closed: false, weight: 17, color: '#4a3418'});
  inkLine(p, 5351, [[fist[0] - 40, fist[1] - 55], bowl], {closed: false, weight: 10, color: '#c9a24a'});
  const sp = ell(bowl[0], bowl[1], 34, 22, 14, a + 1.2);
  hardFill(p, 5352, '#c9a24a', sp); inkLine(p, 5353, sp, {weight: 1.4, color: '#4a3418'});
  const gown = {sleeve: '#4b4148', cuff: '#ece6d8'};
  // Sleeves from behind the counter (top of frame).
  sleeveArm(p, 5360, [fist[0] - 330, fist[1] - 620], [fist[0] - 215, fist[1] - 170], [fist[0] - 42, fist[1] - 16], 1180, gown, mittenThumbSide('right', 'back'), true);
  const side: Pt = [mouth[0] + R * u * 1.05, mouth[1] + 40];
  sleeveArm(p, 5380, [side[0] + 270, side[1] - 820], [side[0] + 220, side[1] - 240], [side[0] + 44, side[1] - 30], 1180, gown, mittenThumbSide('left', 'back'), false);
  // Packets: set down, then snatched toward the nearest edge.
  const spots: [number, Pt, Pt][] = [[0, [mouth[0] - 300, mouth[1] + 70], [-200, mouth[1] + 220]], [22, [mouth[0] + 300, mouth[1] + 40], [1300, mouth[1] + 30]], [40, [mouth[0] - 170, mouth[1] + 250], [-200, mouth[1] + 560]], [58, [mouth[0] + 190, mouth[1] + 255], [1300, mouth[1] + 520]], [72, [mouth[0] - 290, mouth[1] + 80], [-200, mouth[1] + 200]]];
  for (const [i, [at, to, gone]] of spots.entries()) {
    const set = ease(f, at, at + 5), take = ease(f, at + 15, at + 21);
    if (f < at || take >= 1) continue;
    packet(p, 5400 + i * 6, mix(to[0], gone[0], take), mix(mix(to[1] - 90, to[1], set), gone[1], take), set);
  }
  // Four customers with coins (f18, f26, f34, f44): brown, green, grey, dark red. A small insisting jab after arrival.
  const hands: [number, Pt, Pt, string, boolean][] = [
    [18, [-120, mouth[1] - 130], [mouth[0] - 255, mouth[1] - 40], '#6b4a2e', true],
    [26, [1200, mouth[1] + 200], [mouth[0] + 290, mouth[1] + 150], '#4a5c3a', false],
    [34, [-60, mouth[1] + 760], [mouth[0] - 235, mouth[1] + 225], '#55524e', false],
    [44, [1000, mouth[1] + 820], [mouth[0] + 135, mouth[1] + 235], '#6e1a24', true],
  ];
  for (const [i, [at, from, to, col, right]] of hands.entries()) {
    const k = ease(f, at - 6, at), jab = k >= 1 ? 14 * Math.sin((f - at) * 0.5 + i) : 0;
    const dx = to[0] - from[0], dy = to[1] - from[1], l = Math.hypot(dx, dy) || 1;
    customer(p, 5440 + i * 30, from, [to[0] + (dx / l) * jab, to[1] + (dy / l) * jab], k, col, right);
  }
};

export const shot: PaintedShot = {
  id: 'EDU47-B03-SH03',
  serves: ['B03-SH03'],
  paper: '#3b2a1e',
  camera: () => STILL_CAMERA,
  paint: (p, {tl}) => paint(p, tl),
  Overlay: ({tl, camera}) => {
    const c = camAt(tl * 30), m = W(c, [J[0], J[1] + H * 0.5, J[2] + R]), u = camUnit(c, J);
    // Lettering on the near side of the jar, under a paper label painted by the same position.
    return <PropText camera={camera} x={m[0]} y={m[1]} size={0.036 * u} text="MUMIA" color="#1d3a6e" />;
  },
};
