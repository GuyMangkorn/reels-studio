import type {CastDef, FigAnchors} from './cast';
import {bodyFrame} from './cast';
import {ell, hardFill, inkLine, washAt} from './draw';
import type {FigureAtOpts} from './figure-at';
import {mixColor, type Painter, type Pt} from './painter';
import type {V3} from './space';
import {camPoint, camUnit, type YCam} from './ycam';

// Prize scooter and the ride pose (EDU-EP44-SHORT A06, Boss W3.1, 23 Nov 2026; proposed until the episode's look lock and delivery intake).
// `paintPrizeScooter`: a red Thai step-through scooter seen in profile (the length runs along world x), in world metres for any YCam: two
// small wheels that turn (`wheel` in radians), rear body cowl with the seat at 0.78 m, floorboard 0.30 m, front leg shield up to the
// handlebar at 1.02 m, chrome muffler, headlight, front wire basket, mirrors; prize dressing: a big red ribbon bow on the seat and a red sash
// over the front shield (`prize`), or a pineapple top in the basket (`basket: 'crown'`, the ending). `facing` +1 = front wheel toward +x.
// `rideScooter`: FigureAtOpts for a seated rider in profile (P31 body) with the hip on the seat, both hands on the grips (exact world points),
// the feet on the floorboard; returns the grip points so the shot can check reach. Dimensions: SCOOTER. Test: tests/fair-props.test.ts.

export const SCOOTER = {len: 1.85, wheelR: 0.22, seatY: 0.78, floorY: 0.3, barY: 1.02, wheelBase: 1.28, seatX: -0.04, gripX: 0.36, gripZ: 0.3};
export const SCOOTER_RED = '#cf2f2a';

type SP = [number, number]; // (along, up) in metres from the ground point under the scooter's middle
export type ScooterOpts = {facing?: 1 | -1; wheel?: number; prize?: boolean; basket?: 'empty' | 'crown'; lit?: number};

/** Closed Catmull-Rom curve through key points (scooter-local metres), `n` samples per segment: rounded body outlines. */
const roundPath = (k: SP[], n = 6): SP[] => {
  const out: SP[] = [], m = k.length;
  for (let i = 0; i < m; i++) {
    const [a, b, c, d] = [k[(i - 1 + m) % m], k[i], k[(i + 1) % m], k[(i + 2) % m]];
    for (let j = 0; j < n; j++) {
      const t = j / n, t2 = t * t, t3 = t2 * t;
      const f = (q: 0 | 1) => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t3);
      out.push([f(0), f(1)]);
    }
  }
  return out;
};

export const paintPrizeScooter =(p: Painter, c: YCam, seed: number, at: V3, o: ScooterOpts = {}): {seat: V3; grips: [V3, V3]; top: number} | null => {
  const s = o.facing ?? 1, lit = o.lit ?? 1, [X, Y, Z] = at;
  const W = (q: SP, dz = 0): V3 => [X + s * q[0], Y + q[1], Z + dz];
  const P = (pts: SP[], dz = 0): Pt[] | null => { const r = pts.map((q) => camPoint(c, W(q, dz))); return r.every(Boolean) ? (r as Pt[]) : null; };
  const k = camUnit(c, at);
  const red = mixColor(SCOOTER_RED, '#ff7a5a', 0.12 * lit), redD = mixColor(SCOOTER_RED, '#5a1a18', 0.35), ink = '#3a1f1c', chrome = '#d9dde0';
  const hw = SCOOTER.wheelBase / 2, R = SCOOTER.wheelR;
  // ground shadow
  const sh = P([[-hw - 0.3, 0], [hw + 0.3, 0], [hw + 0.25, 0], [-hw - 0.25, 0]]);
  const g0 = camPoint(c, W([0, 0])); if (sh && g0) washAt(p, seed, '#3b3226', 70, ell(g0[0] + 0.05 * k, g0[1], (Math.abs(sh[1][0] - sh[0][0])) / 2, 0.07 * k, 20), 0.2, 0.3);
  // far handlebar grip and mirror (behind the body)
  const wheelAt = (ax: number, seedW: number) => {
    const ctr = camPoint(c, W([ax, R])); if (!ctr) return;
    const r = R * k;
    hardFill(p, seedW, '#26211f', ell(ctr[0], ctr[1], r, r, 22));
    hardFill(p, seedW + 1, '#b8bcc0', ell(ctr[0], ctr[1], r * 0.55, r * 0.55, 18));
    hardFill(p, seedW + 2, '#6c7074', ell(ctr[0], ctr[1], r * 0.18, r * 0.18, 10));
    const a0 = o.wheel ?? 0;
    for (let i = 0; i < 5; i++) { const a = a0 * s + (i / 5) * Math.PI * 2; inkLine(p, seedW + 3 + i, [[ctr[0] + Math.cos(a) * r * 0.2, ctr[1] + Math.sin(a) * r * 0.2], [ctr[0] + Math.cos(a) * r * 0.52, ctr[1] + Math.sin(a) * r * 0.52]], {closed: false, weight: 0.6, color: '#7c8084'}); }
  };
  wheelAt(-hw, seed + 10);
  wheelAt(hw, seed + 20);
  // chrome muffler under the rear cowl
  const muf = P([[-hw - 0.25, 0.2], [-0.2, 0.22], [-0.2, 0.3], [-hw - 0.22, 0.3]], 0.12);
  if (muf) { hardFill(p, seed + 30, chrome, muf); inkLine(p, seed + 31, muf, {weight: 0.5, color: '#7c8084'}); }
  // rear cowl (body over the rear wheel up to the seat), floorboard, front shield and steering column. Design pass (A06, W5.2 G7, 24 Nov 2026):
  // the cowl and the leg shield are closed Catmull-Rom curves through key points (a round egg-shaped rear body, a full curved shield), and a
  // red front fender arcs over the front wheel.
  const cowl = P(roundPath([[-1.0, 0.5], [-0.9, 0.66], [-0.62, 0.755], [-0.2, 0.75], [0.05, 0.68], [0.13, 0.5], [0.11, 0.33], [-0.25, 0.3], [-0.5, 0.37], [-0.8, 0.38], [-0.97, 0.42]]));
  const floor = P([[-0.2, SCOOTER.floorY - 0.06], [0.42, SCOOTER.floorY - 0.06], [0.42, SCOOTER.floorY + 0.02], [-0.2, SCOOTER.floorY + 0.02]]);
  const shield = P(roundPath([[0.34, 0.27], [0.4, 0.5], [0.45, 0.78], [0.5, 0.95], [0.6, 0.97], [0.68, 0.8], [0.7, 0.56], [0.64, 0.36], [0.5, 0.26]]));
  const fork = P([[hw - 0.03, R], [0.58, 0.78], [0.62, 0.78], [hw + 0.02, R]]);
  if (fork) hardFill(p, seed + 32, '#5c6064', fork);
  // front fender: an arc band over the front wheel, 150° to 20° (rear end lower, a short lip at the front)
  const fArc: SP[] = [];
  for (let i = 0; i <= 12; i++) { const a = ((150 - (130 * i) / 12) * Math.PI) / 180; fArc.push([hw + Math.cos(a) * (R + 0.095), R + Math.sin(a) * (R + 0.095)]); }
  for (let i = 12; i >= 0; i--) { const a = ((150 - (130 * i) / 12) * Math.PI) / 180; fArc.push([hw + Math.cos(a) * (R + 0.03), R + Math.sin(a) * (R + 0.03)]); }
  const fender = P(fArc, 0.01);
  if (floor) hardFill(p, seed + 34, '#3a3634', floor);
  if (cowl) { hardFill(p, seed + 35, red, cowl); inkLine(p, seed + 36, cowl, {weight: 0.7, color: ink}); }
  if (shield) { hardFill(p, seed + 37, mixColor(red, redD, 0.15), shield); inkLine(p, seed + 38, shield, {weight: 0.7, color: ink}); }
  if (fender) { hardFill(p, seed + 33, red, fender); inkLine(p, seed + 29, fender, {weight: 0.6, color: ink}); }
  // body highlight stripe (sun) and a chrome trim line along the cowl
  const stripe = P([[-0.9, 0.6], [-0.12, 0.69], [-0.12, 0.71], [-0.86, 0.635]]);
  if (stripe) hardFill(p, seed + 39, mixColor(red, '#ffd0b0', 0.35 * lit), stripe);
  // seat (dark vinyl), taillight, headlight on the handlebar cowl, handlebar, near grip and mirror
  const seat = P([[-0.62, SCOOTER.seatY - 0.04], [0.04, SCOOTER.seatY - 0.06], [0.03, SCOOTER.seatY + 0.01], [-0.25, SCOOTER.seatY + 0.03], [-0.6, SCOOTER.seatY + 0.01]]);
  if (seat) { hardFill(p, seed + 40, '#2e2a2a', seat); inkLine(p, seed + 41, seat, {weight: 0.5, color: '#151212'}); }
  const tail = camPoint(c, W([-0.98, 0.55])); if (tail) hardFill(p, seed + 42, '#ff9a5a', ell(tail[0], tail[1], 0.03 * k, 0.025 * k, 10));
  const head = P([[0.5, 0.9], [0.66, 0.9], [0.7, 1.0], [0.48, 1.0]]);
  if (head) hardFill(p, seed + 43, red, head);
  const lamp = camPoint(c, W([0.7, 0.95])); if (lamp) hardFill(p, seed + 44, '#fff4cf', ell(lamp[0], lamp[1], 0.025 * k, 0.035 * k, 10));
  // front wire basket ahead of the headlight
  const bk = P([[0.68, 0.72], [0.93, 0.74], [0.95, 0.94], [0.68, 0.94]]);
  if (bk) {
    washAt(p, seed + 45, '#d8dcdf', 120, bk, 0.05, 0.1);
    for (let i = 0; i <= 4; i++) { const q = P([[0.68 + i * 0.065, 0.72], [0.68 + i * 0.065, 0.94]]); if (q) inkLine(p, seed + 46 + i, q, {closed: false, weight: 0.45, color: '#8c9094'}); }
    for (let j = 0; j <= 2; j++) { const q = P([[0.68, 0.72 + j * 0.11], [0.95, 0.73 + j * 0.105]]); if (q) inkLine(p, seed + 52 + j, q, {closed: false, weight: 0.45, color: '#8c9094'}); }
    if (o.basket === 'crown') {
      const cr = camPoint(c, W([0.81, 0.94]));
      if (cr) for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.28; hardFill(p, seed + 56 + i, i % 2 ? '#4f8a3c' : '#3f7a34', [[cr[0] - 0.012 * k, cr[1]], [cr[0] + Math.cos(a) * 0.13 * k, cr[1] + Math.sin(a) * 0.13 * k], [cr[0] + 0.012 * k, cr[1]]]); }
    }
  }
  const bar = P([[SCOOTER.gripX - 0.02, SCOOTER.barY], [0.62, SCOOTER.barY - 0.01]]);
  if (bar) inkLine(p, seed + 64, bar, {closed: false, weight: 1.6, color: '#3a3634'});
  const mir = P([[0.47, SCOOTER.barY], [0.44, SCOOTER.barY + 0.18]]);
  const mh = camPoint(c, W([0.44, SCOOTER.barY + 0.2]));
  if (mir && mh) { inkLine(p, seed + 65, mir, {closed: false, weight: 0.8, color: '#3a3634'}); hardFill(p, seed + 66, chrome, ell(mh[0], mh[1], 0.03 * k, 0.022 * k, 10)); }
  if (o.prize) {
    // red sash over the front shield and a big ribbon bow on the seat
    const sash = P([[0.42, 0.5], [0.62, 0.78], [0.6, 0.86], [0.38, 0.58]], 0.01);
    if (sash) hardFill(p, seed + 70, '#e03a32', sash);
    const b = camPoint(c, W([-0.3, SCOOTER.seatY + 0.05]));
    if (b) {
      const L2 = (sx: number): Pt[] => [[b[0], b[1]], [b[0] + sx * 0.17 * k, b[1] - 0.12 * k], [b[0] + sx * 0.2 * k, b[1] + 0.02 * k]];
      hardFill(p, seed + 71, '#e03a32', L2(-1)); hardFill(p, seed + 72, '#e03a32', L2(1));
      inkLine(p, seed + 73, L2(-1), {weight: 0.5, color: '#8a1c18'}); inkLine(p, seed + 74, L2(1), {weight: 0.5, color: '#8a1c18'});
      hardFill(p, seed + 75, '#b82a24', [[b[0] - 0.02 * k, b[1]], [b[0] - 0.08 * k, b[1] + 0.12 * k], [b[0] - 0.04 * k, b[1] + 0.13 * k]]);
      hardFill(p, seed + 76, '#b82a24', [[b[0] + 0.02 * k, b[1]], [b[0] + 0.07 * k, b[1] + 0.12 * k], [b[0] + 0.1 * k, b[1] + 0.1 * k]]);
      hardFill(p, seed + 77, '#a02420', ell(b[0], b[1], 0.03 * k, 0.03 * k, 10));
    }
  }
  const top = camPoint(c, W([0.44, SCOOTER.barY + 0.22]));
  return {seat: W([SCOOTER.seatX, SCOOTER.seatY]), grips: [W([SCOOTER.gripX, SCOOTER.barY], 0.06), W([SCOOTER.gripX + 0.02, SCOOTER.barY], -0.3)], top: top ? Math.round(top[1]) : 0};
};

/** The rider's CastDef for `rideScooter`: the skirt is taken off the rig (its lap wedge is a fixed 3-point shape) and `rideScooter` paints the drape itself. */
export const riderDef = (def: CastDef): CastDef => ({...def, outfit: {...def.outfit, skirt: undefined, skirtHem: undefined, pants: def.outfit.skirt ? def.head.skin : def.outfit.pants}});

/**
 * Ride pose `ride-scooter` for any CastDef on the prize scooter at `at` (same `at` and `facing` as `paintPrizeScooter`): P31 seated body in
 * profile facing the scooter's front, hip joint on the seat, near hand (the rider's RIGHT when facing +x, hand-drawing section 1) and far hand on the grips as exact
 * picture targets. Pass the original `def` here and draw the figure with `riderDef(def)`. The sit amount is solved so the soles land flat on the floorboard (a short rider's thigh slopes down
 * to the knee; a tall rider stays at sit 1), and `held` repaints the leg as one clean chain over the rig's two offset legs: thigh under a skirt drape that
 * covers it to just below the knee (hem along the seat behind), one shin, the sandal flat on the floorboard. Pass `held` on through any wrapper
 * (`paintFigureAt` calls it with the anchors). Returns null when a grip is off camera.
 */
export const rideScooter = (c: YCam, def: CastDef, at: V3, facing: 1 | -1 = 1, extra: Partial<FigureAtOpts> = {}): FigureAtOpts | null => {
  const view = facing > 0 ? 'right' : 'left';
  const hip: V3 = [at[0] + facing * (SCOOTER.seatX + 0.02), at[1] + SCOOTER.seatY + 0.02, at[2]];
  const near = camPoint(c, [at[0] + facing * SCOOTER.gripX, at[1] + SCOOTER.barY, at[2] + 0.06]);
  const far = camPoint(c, [at[0] + facing * (SCOOTER.gripX + 0.02), at[1] + SCOOTER.barY + 0.01, at[2] - 0.3]);
  if (!near || !far) return null;
  const u = camUnit(c, hip);
  // sit amount: the sole (0.009 m under the ground point) rests on the floorboard top
  const floorTop = at[1] + SCOOTER.floorY + 0.02, want = hip[1] - (floorTop + 0.009);
  let lo = 0.3, hi = 1;
  for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (bodyFrame(def, {view, sit: m}).hipV > want) lo = m; else hi = m; }
  const sit = bodyFrame(def, {view, sit: hi}).hipV > want + 0.002 ? 1 : hi;
  const f = bodyFrame(def, {view, sit});
  const g: V3 = [hip[0], hip[1] - f.hipV, hip[2]]; // ground point under the feet
  const leg = f.mode?.legs.find((l) => !l.far);
  const held = (p: Painter, _a: FigAnchors, _u: number) => {
    if (!leg) return;
    const L2W = (q: Pt): Pt | null => camPoint(c, [g[0] + facing * q[0], g[1] + q[1], g[2]]);
    const poly = (pts: Pt[]): Pt[] | null => { const r = pts.map(L2W); return r.every(Boolean) ? (r as Pt[]) : null; };
    const o = def.outfit, skin = o.skirt ? def.head.skin : o.pants, skinD = mixColor(skin, '#6a3a22', 0.4);
    const sk = o.skirt ?? o.pants;
    const unit = (q: Pt): Pt => { const l = Math.hypot(q[0], q[1]) || 1; return [q[0] / l, q[1] / l]; };
    const add2 = (a: Pt, b: Pt, k = 1): Pt => [a[0] + b[0] * k, a[1] + b[1] * k];
    const [h, kn, an] = [leg.hip, leg.knee, leg.ankle];
    const d = unit([an[0] - kn[0], an[1] - kn[1]]), fr: Pt = [-d[1], d[0]]; // shin direction, front normal (toward the toes side)
    const th = unit([kn[0] - h[0], kn[1] - h[1]]), up: Pt = [-th[1], th[0]];
    // one clean shin over both rig legs (the far leg sits 0.02 behind): knee to ankle, a little calf at the back
    const shin = poly([add2(kn, fr, 0.052), add2(add2(kn, d, 0.12), fr, 0.055), add2(an, fr, 0.04), add2(an, fr, -0.05), add2(add2(kn, d, 0.1), fr, -0.075), add2(kn, fr, -0.07)]);
    if (shin) { hardFill(p, 4801, skin, shin); inkLine(p, 4802, shin, {weight: 0.6, color: skinD}); }
    // sandal flat on the floorboard (sole 0.009 under the ground point), toes forward; a strap
    const toe = poly(ell(an[0] + 0.03, an[1] - 0.017, 0.098, 0.03, 16));
    if (toe) { hardFill(p, 4803, o.shoes, toe); inkLine(p, 4804, toe, {weight: 0.5, color: mixColor(o.shoes, '#000000', 0.4)}); }
    const strap = poly([[an[0] - 0.035, an[1] + 0.0], [an[0] + 0.07, an[1] - 0.014]]);
    if (strap) inkLine(p, 4805, strap, {closed: false, weight: 0.9, color: mixColor(o.shoes, '#d9c3a0', 0.3)});
    // skirt drape: waist, over the thigh to just below the knee, hem across the shin, back along the thigh underside to the seat and up behind
    const wide = 0.088;
    const drape: Pt[] = [
      [h[0] - 0.12, h[1] + 0.045], [h[0] + 0.07, h[1] + 0.045],
      add2(add2(h, th, 0.16), up, wide + 0.005), add2(add2(kn, th, -0.05), up, wide + 0.012),
      add2(add2(kn, d, 0.0), fr, 0.075), add2(add2(kn, d, 0.085), fr, 0.066),
      add2(add2(kn, d, 0.09), fr, -0.072), add2(add2(kn, d, 0.03), fr, -0.085),
      add2(add2(kn, th, -0.08), up, -wide),
      add2(add2(h, th, 0.12), up, -wide - 0.005), [h[0] - 0.05, h[1] - wide - 0.01], [h[0] - 0.14, h[1] - 0.07], [h[0] - 0.15, h[1] - 0.0],
    ];
    const dr = poly(drape);
    if (dr) { hardFill(p, 4806, sk, dr); inkLine(p, 4807, dr, {weight: 0.7, color: mixColor(sk, '#000000', 0.5)}); }
    // a fold line down the thigh and a lighter hem edge
    const fold = poly([add2(add2(h, th, 0.1), up, -0.01), add2(add2(kn, th, -0.1), up, 0.0)]);
    if (fold) inkLine(p, 4808, fold, {closed: false, weight: 0.5, color: mixColor(sk, '#000000', 0.35)});
  };
  return {
    at: g, view, pose: 'P31', face: 'neutral', t: 0, shadow: false, held, ...extra,
    fig: {
      sit,
      ...(facing > 0 ? {rArm: {to: near, exact: true}, lArm: {to: [far[0] - 0.01 * u, far[1]], exact: true}} : {lArm: {to: near, exact: true}, rArm: {to: far, exact: true}}),
      ...(extra.fig ?? {}),
    },
  };
};
