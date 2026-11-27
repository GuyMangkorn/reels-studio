import type {PaintedShot} from '../../shot';
import {STILL_CAMERA} from '../../kit/camera';
import {ell, hardFill, inkLine, washAt} from '../../kit/draw';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {FigAnchors} from '../../kit/cast';
import {mixColor, type Painter, type Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camUnit, type YCam} from '../../kit/ycam';
import {hull, type Item} from '../../kit/world';
import {ease, lin, mix, PropText, sleeveArm} from '../easy-lib';
import {COUNT, DOCTOR, fig} from '../looks';
import {C, jarLabel, paintShop, SHOP, W, ycam} from '../set';

// B02-SH04: this shot's own staging, camera, poses and timing. Shared art (kit, characters, sets) is imported, never copied.
// COUNTER: the count (back view, screen left) drops two coins, the doctor slides a paper packet and a goblet of red wine across (f6-f20), then
// the camera trucks right (f14-f46) and finds the pine coffin leaning in the shelf gap (new prop here: `coffin` false on the set), a broom
// and a coil of twine beside it. The coffin x is 1.56 (set value 1.50) so the counter end never covers its foot.

const COUNT_AT: V3 = [-0.4, 0, -0.1], DOC_AT: V3 = [0.55, 0, -0.95];
const COFFIN: V3 = [2.3, 0, -1.72];
const camAt = (f: number): YCam => { const k = ease(f, 14, 46); return ycam(mix(0.05, 1.0, k), 1.45, 1.2, mix(0, 15, k), 900, 645); };

const coffin = (p: Painter, c: YCam) => {
  const [cx, , cz] = COFFIN, w = 0.58, h = 1.95, t = 0.13, d = 0.17;
  const V = (x: number, y: number, back = 0): V3 => [cx + x, y, cz - y * t + 0.08 - back];
  const prof: [number, number][] = [[-w * 0.34, 0], [w * 0.34, 0], [w * 0.5, h * 0.73], [w * 0.3, h], [-w * 0.3, h], [-w * 0.5, h * 0.73]];
  // Contact shadow, the box depth (the +x flank and head), then the lid: light planed pine.
  hardFill(p, 5100, '#2a1c14', [W(c, V(-w * 0.45, 0.001, d)), W(c, V(w * 0.55, 0.001, d)), W(c, V(w * 0.42, 0.001, -0.12)), W(c, V(-w * 0.4, 0.001, -0.12))]);
  const sil = hull(prof.flatMap(([x, y]) => [W(c, V(x, y)), W(c, V(x, y, d))]));
  hardFill(p, 5101, '#8a6a40', sil); inkLine(p, 5102, sil, {weight: 1.6, color: '#241508'});
  const lid = prof.map(([x, y]) => W(c, V(x, y)));
  hardFill(p, 5103, '#d9b67c', lid); inkLine(p, 5104, lid, {weight: 2, color: '#241508'});
  const inner = prof.map(([x, y]) => W(c, V(x * 0.84, h * 0.04 + y * 0.92)));
  inkLine(p, 5105, inner, {weight: 1.1, color: '#6e4e2a'});
  for (const [i, x] of [-0.09, 0.075].entries()) inkLine(p, 5106 + i, [W(c, V(x, 0.1)), W(c, V(x * 1.25, h * 0.7)), W(c, V(x * 0.8, h * 0.94))], {closed: false, weight: 0.9, color: '#a5804c', curve: 0.2});
  for (const [i, [x, y]] of ([[-0.17, 0.14], [0.17, 0.14], [-0.22, h * 0.72], [0.22, h * 0.72], [-0.12, h * 0.95], [0.12, h * 0.95]] as [number, number][]).entries()) {
    const q = W(c, V(x, y)), u = camUnit(c, V(x, y));
    hardFill(p, 5110 + i, '#3a2a1c', ell(q[0], q[1], 0.012 * u, 0.012 * u, 8));
  }
  // Knot.
  const kn = W(c, V(0.06, h * 0.5)), ku = camUnit(c, COFFIN);
  inkLine(p, 5117, ell(kn[0], kn[1], 0.018 * ku, 0.032 * ku, 12), {weight: 0.9, color: '#8a6236'});
};
const broomAndTwine = (p: Painter, c: YCam) => {
  const foot: V3 = [2.77, 0, -1.5], top: V3 = [2.74, 1.55, -1.78], neck: V3 = [2.764, 0.34, -1.56], u = camUnit(c, foot);
  inkLine(p, 5130, [W(c, top), W(c, neck)], {closed: false, weight: 0.034 * u, color: '#9a7648'});
  const a = W(c, neck), l = W(c, [2.64, 0.02, -1.5]), r = W(c, [2.92, 0.02, -1.5]);
  const straw: Pt[] = [[a[0] - 0.03 * u, a[1]], [a[0] + 0.03 * u, a[1]], r, l];
  hardFill(p, 5131, '#b8944e', straw); inkLine(p, 5132, straw, {weight: 1, color: '#4e3a1c'});
  for (let i = 1; i < 6; i++) inkLine(p, 5133 + i, [[a[0] + (i - 3) * 0.008 * u, a[1] + 0.02 * u], [mix(l[0], r[0], i / 6), mix(l[1], r[1], i / 6)]], {closed: false, weight: 0.8, color: '#6e5428'});
  inkLine(p, 5140, [[a[0] - 0.045 * u, a[1] + 0.03 * u], [a[0] + 0.045 * u, a[1] + 0.03 * u]], {closed: false, weight: 0.018 * u, color: '#5a3a22'});
  // Twine coil on a peg beside the coffin lid.
  const m = W(c, [2.76, 0.98, -1.55]);
  for (let i = 0; i < 5; i++) inkLine(p, 5150 + i, ell(m[0] + (i - 2) * 0.004 * u, m[1] + i * 0.006 * u, (0.11 - i * 0.006) * u, (0.14 - i * 0.008) * u, 22), {weight: 0.012 * u, color: i % 2 ? '#c9ab72' : '#8f7444'});
  hardFill(p, 5156, '#2a1a10', ell(m[0], m[1] - 0.14 * u, 0.022 * u, 0.022 * u, 8));
  inkLine(p, 5157, [[m[0] + 0.1 * u, m[1] + 0.04 * u], [m[0] + 0.13 * u, m[1] + 0.2 * u], [m[0] + 0.1 * u, m[1] + 0.3 * u]], {closed: false, weight: 0.01 * u, color: '#b0925c', curve: 0.5});
};

const packet = (p: Painter, c: YCam, at: V3) => {
  const q = W(c, at), u = camUnit(c, at);
  const body: Pt[] = [[q[0] - 0.055 * u, q[1]], [q[0] + 0.05 * u, q[1] + 0.006 * u], [q[0] + 0.035 * u, q[1] - 0.06 * u], [q[0] - 0.04 * u, q[1] - 0.065 * u]];
  hardFill(p, 5160, '#2a1c14', ell(q[0] + 0.006 * u, q[1] + 0.004 * u, 0.065 * u, 0.012 * u, 12));
  hardFill(p, 5161, '#efe2c2', body); inkLine(p, 5162, body, {weight: 1, color: '#6b5636'});
  const twist: Pt[] = [[q[0] - 0.012 * u, q[1] - 0.062 * u], [q[0] - 0.035 * u, q[1] - 0.105 * u], [q[0], q[1] - 0.088 * u], [q[0] + 0.03 * u, q[1] - 0.11 * u], [q[0] + 0.012 * u, q[1] - 0.062 * u]];
  hardFill(p, 5163, '#e4d4ae', twist); inkLine(p, 5164, twist, {weight: 0.9, color: '#6b5636'});
};
const goblet = (p: Painter, c: YCam, at: V3) => {
  const q = W(c, at), u = camUnit(c, at);
  const x = q[0], y = q[1];
  hardFill(p, 5170, '#2a1c14', ell(x + 0.006 * u, y, 0.05 * u, 0.014 * u, 12));
  hardFill(p, 5171, '#b9a06a', ell(x, y - 0.006 * u, 0.04 * u, 0.012 * u, 14));
  hardFill(p, 5172, '#b9a06a', [[x - 0.008 * u, y - 0.01 * u], [x + 0.008 * u, y - 0.01 * u], [x + 0.008 * u, y - 0.075 * u], [x - 0.008 * u, y - 0.075 * u]]);
  const bowl: Pt[] = [[x - 0.05 * u, y - 0.165 * u], [x - 0.042 * u, y - 0.1 * u], [x - 0.012 * u, y - 0.072 * u], [x + 0.012 * u, y - 0.072 * u], [x + 0.042 * u, y - 0.1 * u], [x + 0.05 * u, y - 0.165 * u]];
  hardFill(p, 5173, '#c9b27c', bowl); inkLine(p, 5174, bowl, {weight: 1, color: '#5a4624'});
  hardFill(p, 5175, '#6e1420', ell(x, y - 0.162 * u, 0.046 * u, 0.013 * u, 16));
  inkLine(p, 5176, ell(x, y - 0.165 * u, 0.05 * u, 0.015 * u, 18), {weight: 0.9, color: '#5a4624'});
  inkLine(p, 5177, [[x - 0.032 * u, y - 0.145 * u], [x - 0.026 * u, y - 0.1 * u]], {closed: false, weight: 1.4, color: '#f4e8c4'});
};
const coin = (p: Painter, c: YCam, seed: number, at: V3, flat: number) => {
  const q = W(c, at), u = camUnit(c, at), e = ell(q[0], q[1], 0.022 * u, 0.022 * u * flat, 14);
  hardFill(p, seed, '#e2bd54', e); inkLine(p, seed + 1, e, {weight: 1, color: '#5c4310'});
};

const paint = (p: Painter, tl: number) => {
  const f = tl * 30, c = camAt(f);
  // The slide: done by f20. After it the doctor keeps working (a small tidying circle of the hands).
  const s = ease(f, 6, 20), busy = lin(f, 20, 26), a = f * 0.32;
  const pk: V3 = [mix(0.3, 0.2, s), SHOP.counter.top, mix(-0.76, -0.56, s)];
  const gb: V3 = [mix(0.74, 0.7, s), SHOP.counter.top, mix(-0.74, -0.54, s)];
  const back = ease(f, 20, 28);
  const rHand: V3 = [mix(pk[0] + 0.03, 0.33 + 0.04 * Math.cos(a), back), mix(1.04, 1.0, back), mix(pk[2] - 0.07, -0.7 + 0.03 * Math.sin(a) * busy, back)];
  const lHand: V3 = [mix(gb[0] + 0.06, 0.7 - 0.03 * Math.cos(a), back), mix(1.05, 1.0, back), mix(gb[2] - 0.03, -0.7 + 0.03 * Math.sin(a + 1.4) * busy, back)];
  const rEl: V3 = [0.27, 1.03, -0.86], lEl: V3 = [0.83, 1.03, -0.86];
  let doc: FigAnchors | null = null;
  const items: Item[] = [
    {at: DOC_AT, draw: (q, cc) => {
      doc = fig(q, cc, DOCTOR, {at: DOC_AT, view: 'front', pose: 'P01', face: 'neutral', faceState: {look: [mix(-0.8, -0.2, back), mix(0.35, 0.9, back)]}, t: tl, seed: 5201, tint: {to: C.candle, u: 0.12},
        fig: {rArm: {to: W(cc, rHand), via: W(cc, rEl), exact: true, noHand: true}, lArm: {to: W(cc, lHand), via: W(cc, lEl), exact: true, noHand: true}}}, {id: 'physician-1600s', coif: true, wig: false}, 'B02-SH04', 'doctor');
    }},
    {at: COFFIN, draw: (q, cc) => { coffin(q, cc); broomAndTwine(q, cc); }},
  ];
  paintShop(p, c, {extra: items, coffin: false});
  packet(p, c, pk);
  goblet(p, c, gb);
  const d = doc as FigAnchors | null;
  if (d) {
    const look = {sleeve: '#4b4148', cuff: '#ece6d8'};
    sleeveArm(p, 5210, d.rShoulder, W(c, rEl), W(c, rHand), camUnit(c, rHand), look, mittenThumbSide('right', 'back'), false);
    sleeveArm(p, 5230, d.lShoulder, W(c, lEl), W(c, lHand), camUnit(c, lHand), look, mittenThumbSide('left', 'back'), false);
  }
  // The count: reaches over the counter edge, the two coins leave his mitten at f4 and settle by f8.
  const draw = ease(f, 8, 18), cHand: V3 = [mix(-0.06, -0.14, draw), mix(1.1, 1.0, draw), mix(-0.37, -0.22, draw)], cEl: V3 = [-0.08, 1.05, -0.14];
  const fall = lin(f, 4, 8) ** 2;
  for (const [i, [x, z]] of ([[-0.04, -0.42], [0.03, -0.37]] as [number, number][]).entries()) {
    if (f >= 4) coin(p, c, 5250 + i * 3, [mix(-0.05 + i * 0.03, x, fall), mix(1.07, SHOP.counter.top + 0.004, fall), mix(-0.42, z, fall)], mix(0.9, 0.38, fall));
  }
  fig(p, c, COUNT, {at: COUNT_AT, view: 'back', pose: 'P01', face: 'neutral', t: tl, seed: 5260, tint: {to: '#2a1d16', u: 0.12},
    fig: {rArm: {to: W(c, cHand), via: W(c, cEl), exact: true, open: mittenThumbSide('right', 'back')}}}, {id: 'count-1600s', wig: {askew: 0.18}, mud: true}, 'B02-SH04', 'count');
  if (f < 4) for (let i = 0; i < 2; i++) { const h = W(c, cHand), u = camUnit(c, cHand), e = ell(h[0] + (0.02 + 0.025 * i) * u, h[1] - 0.02 * u, 0.022 * u, 0.018 * u, 12); hardFill(p, 5270 + i * 2, '#e2bd54', e); inkLine(p, 5271 + i * 2, e, {weight: 1, color: '#5c4310'}); }
  // A warm lift on the coffin so it holds against the dark gap (R4-07: the caption fall-off is removed).
  const k = W(c, [COFFIN[0], 1.15, COFFIN[2] - 0.1]);
  washAt(p, 5280, mixColor(C.candle, '#fff1d0', 0.4), 10, ell(k[0], k[1], 130, 330, 24), 0.3, 0.2);
};

export const shot: PaintedShot = {
  id: 'EDU47-B02-SH04',
  serves: ['B02-SH04'],
  paper: C.umber,
  camera: () => STILL_CAMERA,
  paint: (p, {tl}) => paint(p, tl),
  Overlay: ({tl, camera}) => {
    const c = camAt(tl * 30), l = jarLabel(c);
    // The count's back covers the jar while it is left of x 330 in the picture.
    return l && l.x > 300 && l.x < 1060 ? <PropText camera={camera} x={l.x} y={l.y} size={l.size} text="MUMIA" /> : null;
  },
};
