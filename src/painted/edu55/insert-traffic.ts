import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {paintFigureAt} from '../kit/figure-at';
import type {Painter, Pt} from '../kit/painter';
import {clipConvex} from '../kit/clip-circle';
import {beltLipPts, CAR, clipPolyPainter, paintCarExterior, paintWheel, type Tone} from '../kit/sedan';
import type {V3} from '../kit/space';
import {hull} from '../kit/world';
import {camPoint, camPoly, type YCam} from '../kit/ycam';
import {carCam} from '../edu54/set-carpark';
import {BANK, filler, lens, xq, yq, zq} from './cast55';

// EDU-EP55-SHORT INSERT-TRAFFIC (Film W3.1 look pass, 30 Nov 2026; EDU-EP55-BRIEF-R1 "INSERT-TRAFFIC (Oᵗ)", LF-TRAFFIC = B01-SH04).
// The jam Bank survived: smoggy orange sunset, rows of cars to the horizon under a generic elevated concrete rail deck (no signs, no
// logos); Bank's small white car the one clean shape. Space Oᵗ: origin on the road at the centre of Bank's car, cars point -z, +x right,
// four lanes 3.2 wide. The camera stands ahead of the car looking back, so the jam recedes BEHIND his car (+z; BOARD-R1 put the rows at
// z < 0, which is behind this lens): the cars there show headlights, not brake lights (a viewer note to the brief, LF55 open item).
// Kit `sedan` (car space: nose +x, right side +z) recoloured by tone; right-hand drive: Bank in the right seat.

/** CAM-JAM (BOARD-R1 B01-SH04 start, estimate): pos (3.00, 2.00, -4.20), yaw -150, pitch -8, f 900, hy 820. */
export const CAM_JAM_0 = lens(3.0, 2.0, -4.2, -150, -8, 900, 820);
export const TRAF_PAL = {sky: '#f0a35e', skyHi: '#f6c98a', sun: '#fff0c4', smog: '#e3b48a', road: '#6e6460', deck: '#9b8f86', deckShade: '#6f655f', far: '#b98f72'};

/** Recolour the kit red sedan: red-dominant colours go to `to` (a hex) keeping their value. */
const recolour = (to: [number, number, number]): Tone => (col) => {
  const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(col);
  if (!m) return col;
  const [r, g, b] = [1, 2, 3].map((i) => parseInt(m[i], 16));
  if (!(r > g * 1.35 && r > b * 1.35)) return col;
  const v = Math.min(1.25, r / 184), h = (n: number) => Math.max(0, Math.min(255, Math.round(n * v))).toString(16).padStart(2, '0');
  return `#${h(to[0])}${h(to[1])}${h(to[2])}`;
};
const WHITE: [number, number, number] = [236, 238, 236];
const OTHERS: [number, number, number][] = [[120, 130, 150], [70, 74, 82], [170, 160, 140], [60, 90, 120], [150, 150, 152], [110, 70, 60]];

/** LF-TRAFFIC r2 (viewer check look r1: face tiny, closed-eye smile unreadable, thin white line across the glass): the TH-TRAF-B side
 *  lens moved in on his open window (face >= 140 px at 1080). */
export const CAM_JAM_R = lens(1.7, 1.42, -2.0, -144, -5, 1120, 860);
export type TrafficLook = {cam: YCam; draft?: boolean; seed?: number; /** r2: open driver window, end tops painted behind him, eyes shut + smile */ r2?: boolean;
  /** r3 (viewer check look r2, LF55-12): both carriageways jammed, the far one showing tail lights, the rail viaduct on the median. */
  r3?: boolean;
  /** B01-SH04 (Boss easy batch, W5.2): both hands hidden below the sill (user, Q12), the breath, wheel arch lips, a full mirror housing and
   *  the warm flashback edges. Absent = the r3 look frame. */
  shot?: {local: number}};

/** LF-TRAFFIC r3 (LF55-12). Layout: Thai traffic keeps left, so Bank's carriageway (nose -z) is x < 2.0 with the median on his right:
 *  median kerb x 2.0..2.8, viaduct pillars on it (x 2.4, every 20 m), deck x 0.6..4.2 at y 7.4..8.7; the opposite carriageway (nose +z,
 *  lanes x 4.4, 7.6) is jammed too, so from a lens ahead of Bank looking back its queue shows tail lights nose to tail to the horizon; his
 *  own lanes behind him (x 0, -3.2) show headlights. Lens on the median edge ahead-right of his open window, 1.8 m from his head. */
export const CAM_JAM_R3 = lens(1.5, 1.6, -1.25, -165, -6, 800, 900);
/** B01-SH04 (BOARD-R2): the r3 lens with the frame lifted 120 px so mouth and chin clear the caption band. */
export const CAM_JAM_SH04 = {...CAM_JAM_R3, hy: 780};
const hex = (t: [number, number, number]) => `#${t.map((n) => n.toString(16).padStart(2, '0')).join('')}`;

/** One slow breath: the shoulders rise over local 0..40 and hold. */
const breath = (local: number) => { const u = Math.min(1, Math.max(0, local / 40)); return u * u * (3 - 2 * u); };

/** Viewer check look r3 (P-M): the rear wheel set back into the body (from this grazing lens the kit tyre's full width stuck out of the
 *  door like a drum) with a body-colour lip round its arch. Car space `c`: nose +x, near side toward the lens. (H-M, the grey triangle on
 *  the door, was the kit mirror: off through `noMirror`.) */
const carTrim = (p: Painter, c: YCam, S: number) => {
  const side = c.z > 0 ? 1 : -1, pr = (v: V3) => camPoint(c, v, 0.05), tone = recolour(WHITE), x = -CAR.wheelX;
  const poly = (pts: V3[]) => pts.map(pr).filter((q): q is Pt => !!q);
  const disc = (r: number, z: number, n = 24): V3[] => Array.from({length: n}, (_, i): V3 => { const a = (i / n) * Math.PI * 2; return [x + r * Math.cos(a), Math.max(0, CAR.wheelR + r * Math.sin(a)), side * z]; });
  const arc = (r: number): V3[] => Array.from({length: 17}, (_, i): V3 => { const a = (i / 16) * Math.PI; return [x + r * Math.cos(a), 0.31 + r * Math.sin(a), side * (CAR.zb + 0.002)]; });
  // body over the tyre above the sill, then the wheel again inside its arch opening only
  const tyre = hull(poly([...disc(CAR.wheelR + 0.012, 0.865), ...disc(CAR.wheelR + 0.012, 0.65)]));
  const face = poly([[x - 0.8, 0.285, side * CAR.zb], [x + 0.8, 0.285, side * CAR.zb], [x + 0.8, 0.92, side * CAR.zb], [x - 0.8, 0.92, side * CAR.zb]]);
  const over = tyre.length >= 3 && face.length === 4 ? clipConvex(tyre, face) : [];
  if (over.length >= 3) hardFill(p, S + 2600, tone('#a72d28'), over);
  const rocker = tyre.length >= 3 ? clipConvex(tyre, poly([[x - 0.8, 0.3, side * CAR.zb], [x + 0.8, 0.3, side * CAR.zb], [x + 0.8, 0.45, side * CAR.zb], [x - 0.8, 0.45, side * CAR.zb]])) : [];
  if (rocker.length >= 3) washAt(p, S + 2601, tone(CAR.shade), 190, rocker, 0, 0.1);
  const opening = poly([[x + 0.37, 0, side * (CAR.zb + 0.002)], ...arc(0.37), [x - 0.37, 0, side * (CAR.zb + 0.002)]]);
  hardFill(p, S + 2602, '#111316', poly(arc(0.37)));
  paintWheel(clipPolyPainter(p, opening), c, x, side, tone, S + 2650);
  const outer = poly(arc(0.43)), inner = poly(arc(0.37));
  if (outer.length === 17 && inner.length === 17) {
    hardFill(p, S + 2603, '#f4f5f3', [...outer, ...inner.reverse()]);
    inkLine(p, S + 2604, outer, {closed: false, weight: 1.4, color: '#6d716f'});
  }
};

/** The flashback: warm soft edges round the whole frame, built from thin nested rings (each a screen rectangle outside, a rounded
 *  superellipse inside, shrinking step by step) so the edge fades with no line in it. */
const flashbackEdges = (p: Painter, S: number) => {
  const N = 64, STEPS = 10;
  for (let k = 0; k < STEPS; k++) {
    const rx = 720 - k * 11, ry = 1200 - k * 15;
    const inner: Pt[] = Array.from({length: N + 1}, (_, i): Pt => { const a = (i / N) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      return [540 + rx * Math.sign(c) * Math.abs(c) ** 0.7, 960 + ry * Math.sign(s) * Math.abs(s) ** 0.7]; });
    const outer: Pt[] = Array.from({length: N + 1}, (_, i): Pt => { const a = (i / N) * Math.PI * 2; return [540 + 1500 * Math.cos(a), 960 + 2200 * Math.sin(a)]; });
    washAt(p, S + 2700 + k, '#ffdca8', 12, [...outer, ...inner.reverse()], 0, 0);
  }
};

const paintTrafficR3 = (p: Painter, o: TrafficLook) => {
  const c = o.cam, P = TRAF_PAL, S = (o.seed ?? 0) + 59000, {f, w} = filler(p, c, S);
  hardFill(p, S + 1, P.sky, [[-50, -50], [1130, -50], [1130, 1970], [-50, 1970]]);
  washAt(p, S + 2, P.skyHi, 160, [[-50, 520], [1130, 520], [1130, 980], [-50, 980]], 0.5, 0.2);
  const sunAt = camPoint(c, [30, 9, 230], 0.05);
  if (sunAt) { washAt(p, S + 3, P.sun, 140, ell(sunAt[0], sunAt[1], 150, 150, 24), 0.6, 0.2); hardFill(p, S + 4, '#fff6dc', ell(sunAt[0], sunAt[1], 44, 44, 20)); }
  for (let k = 0; k < 12; k++) f(10 + k, k % 2 ? P.far : '#c79a7a', zq(200, -150 + k * 26, -130 + k * 26, 0, 18 + (k * 7) % 22));
  w(20, P.smog, 170, zq(190, -220, 220, 0, 12), 0.6, 0.3);
  f(30, P.road, yq(0, -10, 12, -8, 260));
  for (const lx of [-1.6, 6.0]) for (let k = 0; k < 44; k++) f(31 + k * 0.01 + (lx > 0 ? 0.5 : 0), '#d8cfb8', yq(0.003, lx - 0.06, lx + 0.06, -6 + k * 6, -3 + k * 6));
  f(33, '#a99a8c', yq(0.15, 2.0, 2.8, -8, 260));
  f(34, '#8a7d72', xq(2.0, -8, 260, 0, 0.15));
  w(40, '#4f4548', 90, yq(0.004, 0.2, 4.6, -8, 260), 0.3, 0.2);
  const items: {d: number; draw: () => void}[] = [];
  const dist = (x: number, z: number) => Math.hypot(x - c.x, z - c.z);
  // lamp pair on a car end at zEnd: red tail lights or warm headlights, size by distance; crisp core + soft glow
  const lamps = (lx: number, zEnd: number, s: number, red: boolean) => {
    for (const sx of [-0.66, 0.66]) {
      const t = camPoint(c, [lx + sx, 0.78, zEnd], 0.05);
      if (!t) continue;
      const r = Math.max(4, 0.11 * c.f / Math.max(1, dist(lx + sx, zEnd)));
      washAt(p, S + s + (sx > 0 ? 1 : 0), red ? '#ff4030' : '#fff1c0', red ? 190 : 150, ell(t[0], t[1], r * (red ? 3.4 : 2.4), r * (red ? 2.2 : 1.6), 12), 0.5, 0.1);
      hardFill(p, S + s + 2 + (sx > 0 ? 1 : 0), red ? '#ff2a1e' : '#fff6dc', ell(t[0], t[1], r * (red ? 1.4 : 1.1), r * (red ? 0.8 : 0.6), 10));
    }
  };
  for (let k = 0; k < 12; k++) { const z = 14 + k * 20; items.push({d: dist(2.4, z), draw: () => {
    f(41 + k, P.deckShade, zq(z - 0.6, 1.8, 3.0, 0.15, 7.4)); f(41.5 + k, P.deck, xq(1.8, z - 0.6, z + 0.6, 0.15, 7.4));
  }}); }
  // the queues: opposite carriageway nose +z (rears toward the lens), Bank's carriageway behind him nose -z (fronts toward the lens)
  const queues: {lx: number; dir: 1 | -1; z0: number}[] = [{lx: 4.4, dir: 1, z0: 1.0}, {lx: 7.6, dir: 1, z0: 3.2}, {lx: 0, dir: -1, z0: 6.2}, {lx: -3.2, dir: -1, z0: 3.6}];
  for (const [qi, q] of queues.entries()) for (let row = 0; row < 30; row++) {
    const z = q.z0 + row * 5.4, red = q.dir > 0, zEnd = z - q.dir * 2.24, tone = OTHERS[(row * 3 + qi) % OTHERS.length], s = S + 300 + row * 16 + qi * 4;
    items.push({d: dist(q.lx, zEnd), draw: row < 3 ? () => {
      paintCarExterior(p, carCam(c, [q.lx, z], q.dir > 0 ? 0 : 180), {softShadow: true, dry: true, glassOp: 90, seed: S + 1000 + row * 40 + qi * 10, tone: recolour(tone)});
      lamps(q.lx, zEnd - q.dir * 0.03, s, red);
    } : () => {
      w(0, '#3b3236', 130, yq(0.004, q.lx - 1.0, q.lx + 1.0, z - 2.5, z + 2.5), 0.3, 0.2);
      f(100 + row * 4 + qi, hex(tone), zq(zEnd, q.lx - 0.85, q.lx + 0.85, 0.28, 0.92));
      f(101 + row * 4 + qi, '#2f343c', zq(zEnd + q.dir * 0.4, q.lx - 0.66, q.lx + 0.66, 0.92, 1.45));
      f(102 + row * 4 + qi, '#1f2226', zq(zEnd - q.dir * 0.01, q.lx - 0.86, q.lx + 0.86, 0.28, 0.4));
      lamps(q.lx, zEnd - q.dir * 0.02, s, red);
    }});
  }
  items.sort((a, b) => b.d - a.d).forEach((it) => it.draw());
  // the viaduct deck over the median: underside, lit side face toward Bank's carriageway, parapet strip and panel joints (beam on pillars)
  f(60, P.deckShade, yq(7.4, 0.6, 4.2, -8, 262));
  f(61, P.deck, xq(0.6, -8, 262, 7.4, 8.7));
  f(62, '#b5a99e', xq(0.599, -8, 262, 8.45, 8.7));
  for (let k = 0; k < 40; k++) f(63 + k * 0.01, '#857a72', xq(0.598, -4 + k * 7, -3.85 + k * 7, 7.45, 8.45));
  // Bank's white car; he slouches toward his open window (body 30 deg toward the door), RIGHT forearm on the sill, LEFT hand low on the wheel (below the sill, no target)
  const cc = carCam(c, [0, 0], 180);
  paintCarExterior(p, cc, {softShadow: true, dry: true, glassOp: 45, seed: S + 2000, tone: recolour(WHITE), clearDriverWindow: true, bonnetBehind: true, noMirror: !!o.shot, inside: (q, cam) => {
    const fs: 1 | -1 = cam.z > 0 ? -1 : 1, lip = camPoly(cam, beltLipPts(fs));
    if (lip.length >= 3) hardFill(q, S + 2490, CAR.inside, lip);
    const trim = camPoly(cam, [[1.2, 0.88, fs * 0.79], [-2.0, 0.92, fs * 0.79], [-2.0, 1.03, fs * 0.79], [1.2, 0.99, fs * 0.79]]);
    if (trim.length >= 3) hardFill(q, S + 2491, CAR.inside, trim);
    const rh = o.shot ? null : camPoint(cam, [0.12, 0.97, 0.79], 0.05);
    paintFigureAt(q, cam, BANK, {at: [-0.25, -0.5, 0.38], facing: [0.87, 0.5], pose: 'P01', face: 'relieved', faceState: {eyes: 'shut' as const, mouth: 'smile' as const, brow: 'flat' as const},
      t: o.shot ? o.shot.local / 30 + 0.3 : 0.3, seed: S + 2500, shadow: false,
      fig: {seated: true, ...(rh ? {rArm: {to: rh, exact: true}} : {}), ...(o.shot ? {rise: 0.01 * breath(o.shot.local)} : {})}});
  }});
  if (o.shot) { carTrim(p, cc, S); flashbackEdges(p, S); }
  const pq = (v: V3) => camPoint(c, v, 0.05);
  return {car: pq([0, 0.8, 0]), sill: pq([0.85, 0.96, 0.25]), head: pq([0.38, 1.25, 0.25]), sun: sunAt as Pt | null};
};

export const paintTraffic = (p: Painter, o: TrafficLook) => {
  if (o.r3) return paintTrafficR3(p, o);
  const c = o.cam, P = TRAF_PAL, S = (o.seed ?? 0) + 59000, {f, w} = filler(p, c, S);
  // sky: orange smog bands, the low sun near the vanishing point
  hardFill(p, S + 1, P.sky, [[-50, -50], [1130, -50], [1130, 1970], [-50, 1970]]);
  washAt(p, S + 2, P.skyHi, 160, [[-50, 300], [1130, 300], [1130, 760], [-50, 760]], 0.5, 0.2);
  const sunAt = camPoint(c, [-30, 9, 220], 0.05);
  if (sunAt) { washAt(p, S + 3, P.sun, 140, ell(sunAt[0], sunAt[1], 150, 150, 24), 0.6, 0.2); hardFill(p, S + 4, '#fff6dc', ell(sunAt[0], sunAt[1], 46, 46, 20)); }
  // far city silhouettes and smog
  for (let k = 0; k < 9; k++) f(10 + k, k % 2 ? P.far : '#c79a7a', zq(200, -120 + k * 28, -100 + k * 28, 0, 18 + (k * 7) % 22));
  w(20, P.smog, 170, zq(190, -200, 200, 0, 14), 0.6, 0.3);
  // road with lane lines
  f(30, P.road, yq(0, -12, 12, -10, 240));
  for (const lx of [-1.6, 1.6]) for (let k = 0; k < 40; k++) f(31 + k * 0.01 + (lx > 0 ? 0.5 : 0), '#d8cfb8', yq(0.003, lx - 0.06, lx + 0.06, -8 + k * 6, -5 + k * 6));
  f(32, '#e8dcc0', yq(0.003, 4.75, 4.85, -10, 240));
  // elevated rail deck along x -2.0 at y 8 on pillars, its long shadow band on the road
  w(40, '#4f4548', 90, yq(0.002, -5.0, 0.4, -10, 240), 0.3, 0.2);
  for (let k = 0; k < 8; k++) { const z = -2 + k * 30; f(41 + k, P.deckShade, zq(z, -2.6, -1.4, 0, 7.4)); f(50 + k, P.deck, xq(-1.4, z - 1.2, z, 0, 7.4)); }
  f(60, P.deckShade, yq(7.4, -4.4, 0.4, -10, 260));
  f(61, P.deck, xq(0.4, -10, 260, 7.4, 8.6));
  f(62, '#b5a99e', xq(0.401, -10, 260, 8.4, 8.6));
  // the jam: far rows as boxes with headlights, near rows as kit sedans (painted far to near)
  const lanes = [-3.2, 0, 3.2];
  for (let row = 30; row >= 4; row--) for (const [li, lx] of lanes.entries()) {
    const z = row * 5.5 + (li % 2) * 1.7;
    const tone = OTHERS[(row * 3 + li) % OTHERS.length];
    const body = `#${tone.map((n) => n.toString(16).padStart(2, '0')).join('')}`;
    f(100 + row * 4 + li, body, zq(z - 2.1, lx - 0.85, lx + 0.85, 0.15, 0.85));
    f(101.5 + row * 4 + li, '#3a3f48', zq(z - 2.2, lx - 0.65, lx + 0.65, 0.85, 1.35));
    for (const sx of [-0.62, 0.62]) { const hl = camPoint(c, [lx + sx, 0.6, z - 2.21], 0.05); if (hl) { const r = Math.max(2, 900 / Math.max(1, z + 4) * 0.12); washAt(p, S + 300 + row * 8 + li * 2 + (sx > 0 ? 1 : 0), '#fff1c0', 200, ell(hl[0], hl[1], r * 1.8, r * 1.2, 10), 0.4, 0.1); } }
  }
  for (let row = 3; row >= 1; row--) for (const [li, lx] of lanes.entries()) {
    const z = row * 5.5 + (li % 2) * 1.7;
    const cc = carCam(c, [lx, z], 180);
    paintCarExterior(p, cc, {softShadow: true, dry: true, glassOp: 90, seed: S + 1000 + row * 40 + li * 10, tone: recolour(OTHERS[(row + li * 2) % OTHERS.length])});
  }
  // the lane beside him (ahead row) is empty road: nothing in front of his car, so the bonnet and windscreen read clean
  // Bank's small white car at the origin, Bank in the right seat (car +z), eyes closed, serene, both hands on the wheel
  const cc = carCam(c, [0, 0], 180);
  paintCarExterior(p, cc, {softShadow: true, dry: true, glassOp: 45, seed: S + 2000, tone: recolour(WHITE), ...(o.r2 ? {clearDriverWindow: true, bonnetBehind: true} : {}), inside: (q, cam) => {
    const rw = camPoint(cam, [0.36, 1.06, 0.53], 0.05), lw = camPoint(cam, [0.36, 1.08, 0.23], 0.05);
    // r2: the far door top (kit `beltLip`, light metal) ran as a thin white line across the windscreen from this high side lens (the
    // critic's "line on the glass"); in shadow inside the cabin it is painted the cabin colour before Bank.
    if (o.r2) {
      const fs: 1 | -1 = cam.z > 0 ? -1 : 1, lip = camPoly(cam, beltLipPts(fs));
      if (lip.length >= 3) hardFill(q, S + 2490, CAR.inside, lip);
      // and the far window-base trim above it (same light strip through the rear windows)
      const trim = camPoly(cam, [[1.2, 0.88, fs * 0.79], [-2.0, 0.92, fs * 0.79], [-2.0, 1.03, fs * 0.79], [1.2, 0.99, fs * 0.79]]);
      if (trim.length >= 3) hardFill(q, S + 2491, CAR.inside, trim);
    }
    paintFigureAt(q, cam, BANK, {at: [-0.25, -0.5, 0.38], facing: [1, 0], pose: 'P01', face: 'relieved', ...(o.r2 ? {faceState: {eyes: 'shut' as const, mouth: 'smile' as const, brow: 'flat' as const}} : {}), t: 0, seed: S + 2500, shadow: false,
      // r2: the r1 LEFT arm target ran as a thin white sleeve across the windscreen (the critic's "white line on the glass"); here the
      // hands rest low on the wheel below the sill (hidden by the door), so no arm target is set.
      fig: {seated: true, ...(o.r2 ? {} : {...(rw ? {rArm: {to: rw, exact: true}} : {}), ...(lw ? {lArm: {to: lw, exact: true}} : {})})}});
  }});
  const pq = (v: V3) => camPoint(c, v, 0.05);
  return {car: pq([0, 0.8, 0]), sun: sunAt as Pt | null};
};
