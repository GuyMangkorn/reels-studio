import type {Arm, CastDef, FigAnchors, FigPose} from '../kit/cast';
import {H} from '../kit/cast';
import {clipConvex} from '../kit/clip-circle';
import {hardFill, inkLine, limb, washAt} from '../kit/draw';
import type {ExpressionId} from '../kit/expressions';
import {cardSquash, paintFigureAt, type FigureAtOpts} from '../kit/figure-at';
import type {Bite, FaceState} from '../kit/head';
import {blinking} from '../kit/head';
import {mixColor, tintPainter, type Painter, type Pt} from '../kit/painter';
import {PEOPLE} from '../kit/people';
import type {AnyPoseId} from '../kit/poses';
import type {V3} from '../kit/space';
import {dress} from '../kit/wardrobe';
import {hull, wp, type Item} from '../kit/world';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {BACKPACK, paintStraps} from './cast67';
import {armBones} from '../kit/cast';
import {ANKLE_U, paintShoe, type ShoeKind} from './macro';
import {rec} from './measure';

// EDU-EP67-SHORT W5.2 figures (Boss, 5 Dec 2026; EDU-EP67-BOARD-R2 Cast, D4, D6). Episode code, the kit stays frozen after the look lock:
//  - `new: brush-rub` and `new: jeans-cuffed`: the kit card is painted WITHOUT its legs (three clipped passes: above the crotch line, and
//    left and right of the leg band below it) over episode legs built in world metres: hip -> knee -> ankle as one two-bone chain per leg
//    (thigh and shin keep the cast's lengths; a bent knee lowers the hip, AN04), jeans rolled into a cuff with a pale sock band and the 3D
//    shoe of `macro.ts` (the same sneaker / clog as the macros), or the kid's bare foot on a blue flip-flop (`new: flip-flops-blue`).
//  - whistle on a cord (`new: whistle-cord`), held in the teeth through the rig's own bite (AN16, `FaceState.bite` on a `clench` mouth).
//  - a phone in the girl's hand, a sun halo (ENV-GLOW stand-in), a toe sparkle.

const DEG = Math.PI / 180;
export const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const W = (c: YCam, v: V3): Pt => camPoint(c, v) ?? [0, 0];

export const LUNG: CastDef = dress(PEOPLE['man-elder'], 'guard');
export const GIRL: CastDef = PEOPLE['woman-bob'];
export const KID: CastDef = PEOPLE['boy-school'];
export const SCHOOLGIRL: CastDef = PEOPLE['girl-school'];
export const BANK_DEF: CastDef = PEOPLE['man-spiky'];

/** First clock value with the eyes open for this seed (a plate paints at a fixed clock unless it asks for a blink). */
export const calm = (seed: number) => [0, 0.3, 0.7, 1.1, 1.5, 1.9, 2.3].find((t) => [0, 1, 2, 3, 4].every((d) => !blinking(t, seed + d))) ?? 1;

// ------------------------------------------------------------------------------------------------------------------- clipped painter
/** A painter whose marks stay inside a convex picture polygon (the kit `clipPainter` pattern of `clip-circle.ts`, any convex shape). */
export const polyPainter = (p: Painter, poly: Pt[]): Painter => {
  const inside = (q: Pt) => {
    let sgn = 0;
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length], cr = (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]);
      if (cr !== 0) { if (sgn === 0) sgn = Math.sign(cr); else if (Math.sign(cr) !== sgn) return false; }
    }
    return true;
  };
  const raw = p.brush as unknown as Record<string | symbol, unknown>;
  const brush = new Proxy(raw, {get: (t, k) => {
    const v = Reflect.get(t, k, t);
    if (typeof v !== 'function') return v;
    if (k === 'polygon') return (pts: Pt[]) => { const q = clipConvex(pts, poly); if (q.length >= 3) v.call(t, q); };
    if (k === 'spline') return (pts: Pt[], curv?: number) => {
      let run: Pt[] = [];
      const flush = () => { if (run.length >= 2) v.call(t, run, curv); run = []; };
      for (const q of pts) { if (inside(q)) run.push(q); else flush(); }
      flush();
    };
    return v.bind(t);
  }}) as unknown as Painter['brush'];
  return {...p, brush, layer: (a, base) => polyPainter(p.layer(a, base), poly),
    wash: (col, op, pts, bleed, tex) => { const k = clipConvex(pts, poly); if (k.length >= 3) p.wash(col, op, k, bleed, tex); },
    flat: (col, pts) => { const k = clipConvex(pts, poly); if (k.length >= 3) p.flat(col, k); }};
};


// ------------------------------------------------------------------------------------------------------------------- body over the feet
// `new: body-over-feet` (fix 5 Dec 2026, B01-SH04 CAM-FEET-TOP): that camera rides 0.45 m in front of Bank at shoulder height looking 62 deg
// down, so his pelvis projects to mid-frame and the plate's old straight 0.9 m jeans tubes per shoe were legs 0.35 m too long, splayed apart and
// detached from the hips (user: "ต้นขาหลุดจากขา"). This paints the real chain in world metres: the episode two-bone legs (paintLegs), then the
// jeans pelvis, the open rust jacket over the cream tee with the backpack straps, and both arms as near-clipped 3D tubes (the card figure
// cannot be drawn from a lens this close). Bones are the cast's own (legRig, armBones).
type Tube = {a: V3; b: V3; ra: number; rb: number};
const cross3 = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/** Silhouette quad of a straight tube a -> b (radii ra, rb) seen from the camera, near-plane clipped. */
const tubeQuad = (c: YCam, t: Tube): Pt[] => {
  const m: V3 = [(t.a[0] + t.b[0]) / 2, (t.a[1] + t.b[1]) / 2, (t.a[2] + t.b[2]) / 2];
  const n = unit3(cross3(sub(t.b, t.a), sub(m, [c.x, c.y, c.z])));
  return wp({...c, near: 0.03}, [add(t.a, n, -t.ra), add(t.a, n, t.ra), add(t.b, n, t.rb), add(t.b, n, -t.rb)]);
};
/** Vertical elliptic cylinder (centre x, z; radii rx across, rz deep) from y0 to y1 as near-clipped bands plus its bottom rim. */
const ellBands = (c: YCam, cx: number, cz: number, r0: [number, number], r1: [number, number], y0: number, y1: number, n = 6): Pt[][] => {
  const out: Pt[][] = [], cn = {...c, near: 0.03};
  const ext = (rx: number, rz: number, y: number): [V3, V3] => {
    const vx = cx - c.x, vz = cz - c.z, l = Math.hypot(vx, vz) || 1, px = -vz / l, pz = vx / l, k = Math.hypot(rx * px, rz * pz) || 1;
    const ex = (rx * rx * px) / k, ez = (rz * rz * pz) / k;
    return [[cx - ex, y, cz - ez], [cx + ex, y, cz + ez]];
  };
  for (let i = 0; i < n; i++) {
    const ta = i / n, tb = (i + 1) / n, ya = y0 + (y1 - y0) * ta, yb = y0 + (y1 - y0) * tb;
    const [a0, a1] = ext(r0[0] + (r1[0] - r0[0]) * ta, r0[1] + (r1[1] - r0[1]) * ta, ya), [b0, b1] = ext(r0[0] + (r1[0] - r0[0]) * tb, r0[1] + (r1[1] - r0[1]) * tb, yb);
    const q = wp(cn, [a0, a1, b1, b0]);
    if (q.length > 2) out.push(q);
  }
  const rim = Array.from({length: 20}, (_, i) => { const a = (i / 20) * 6.283; return camPoint(c, [cx + r0[0] * Math.cos(a), y0, cz + r0[1] * Math.sin(a)]); });
  if (rim.every(Boolean)) out.push(hull(rim as Pt[]));
  return out;
};
const fillAll = (p: Painter, seed: number, col: string, polys: Pt[][], ink?: string) => {
  if (ink) polys.forEach((q, i) => hardFill(p, seed + 20 + i, ink, q.map(([x, y]) => { const cx = q.reduce((a, v) => a + v[0], 0) / q.length, cy = q.reduce((a, v) => a + v[1], 0) / q.length, dx = x - cx, dy = y - cy, l = Math.hypot(dx, dy) || 1; return [x + (dx / l) * 1.4, y + (dy / l) * 1.4] as Pt; })));
  polys.forEach((q, i) => hardFill(p, seed + i, col, q));
};
/** Two-bone arm from shoulder to wrist (cast bones), elbow bent toward `pole`. */
const armChain = (def: CastDef, sh: V3, wr: V3, pole: V3): V3 => {
  const [L1, L2] = armBones(def), d0 = Math.hypot(...sub(wr, sh)), d = Math.min(d0, L1 + L2 - 1e-4), e = unit3(sub(wr, sh));
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  const pr = sub(pole, [e[0] * dot3(pole, e), e[1] * dot3(pole, e), e[2] * dot3(pole, e)]), nn = unit3(pr);
  return [sh[0] + e[0] * a + nn[0] * h, sh[1] + e[1] * a + nn[1] * h, sh[2] + e[2] * a + nn[2] * h];
};

/** Bank seen from a lens over his feet (facing -z): legs, pelvis, jacket, straps, arms (RIGHT fist toward the strap at `rHand`, LEFT hanging). */
export const paintBodyOverFeet = (p: Painter, c: YCam, def: CastDef, at: V3, lg: Legs, seed: number, o: {rHand?: V3; rElbow?: V3; id?: string} = {}) => {
  const S = paintLegs(p, c, def, at, -1, lg, seed);
  const R = S.R, base = at[1] + (S.hipY - at[1] - R.hip0), y = (v: number) => base + v; // the hip drop of a bent knee lowers the body too
  const HD = H * (def.headScale ?? 1), shV = def.height - HD - 0.16 * HD, shHalf = (def.outfit.shoulder ?? 0.4) / 2;
  const jacket = def.outfit.jacket ?? def.outfit.shirt, ink = mixColor(jacket, '#10141c', 0.6), pants = lg.pants ?? def.outfit.pants;
  // jeans pelvis from the crotch to the waist
  fillAll(p, seed + 200, pants, ellBands(c, at[0], at[2], [0.15, 0.1], [0.155, 0.105], y(R.crotch - 0.005), y(R.hip0 + 0.14), 4), mixColor(pants, '#10141c', 0.6));
  // open jacket (hip length) and the tee between its fronts
  const j0 = y(R.hip0 + 0.08), j1 = y(shV + 0.02);
  fillAll(p, seed + 240, jacket, ellBands(c, at[0], at[2], [0.175, 0.115], [0.19, 0.12], j0, j1, 6), ink);
  const fz = at[2] - 0.118, tee = wp({...c, near: 0.03}, [[at[0] - 0.075, j0 + 0.01, fz], [at[0] + 0.075, j0 + 0.01, fz], [at[0] + 0.05, j1, fz], [at[0] - 0.05, j1, fz]]);
  if (tee.length > 2) { hardFill(p, seed + 280, def.outfit.shirt, tee); inkLine(p, seed + 281, tee, {color: mixColor(def.outfit.shirt, '#20242c', 0.5), weight: 0.8}); }
  // backpack straps down the chest front to the armpits
  for (const sx of [1, -1]) {
    const st = wp({...c, near: 0.03}, [[at[0] + sx * 0.085, j1, fz - 0.004], [at[0] + sx * 0.125, j1, fz - 0.004], [at[0] + sx * 0.17, y(shV - 0.24), fz + 0.01], [at[0] + sx * 0.14, y(shV - 0.24), fz + 0.004]]);
    if (st.length > 2) hardFill(p, seed + 285 + (sx > 0 ? 0 : 1), BACKPACK.strap, st);
  }
  // arms: LEFT hangs beside the hip (wrist at the crotch, AN14), RIGHT up to the strap fist
  const skin = def.head.skin, sleeve = def.outfit.sleeve ?? jacket;
  const arms: {sh: V3; el: V3; wr: V3; hand: boolean}[] = [];
  const shL: V3 = [at[0] - shHalf, y(shV), at[2]], wrL: V3 = [at[0] - shHalf - 0.03, y(R.crotch + 0.01), at[2] + 0.01];
  arms.push({sh: shL, el: armChain(def, shL, wrL, [-0.2, 0, 1]), wr: wrL, hand: true});
  if (o.rHand) { const shR: V3 = [at[0] + shHalf, y(shV), at[2]]; arms.push({sh: shR, el: o.rElbow ?? armChain(def, shR, o.rHand, [1, -0.3, 0.3]), wr: o.rHand, hand: false}); }
  arms.forEach((a, i) => {
    const sd = seed + 300 + i * 20, up: Tube = {a: a.sh, b: a.el, ra: 0.045, rb: 0.037}, fo: Tube = {a: a.el, b: a.wr, ra: 0.036, rb: 0.03};
    for (const [t, j] of [[up, 0], [fo, 1]] as const) { const q = tubeQuad(c, t); if (q.length > 2) { hardFill(p, sd + j * 2, ink, q.map(([x, yy]) => [x, yy] as Pt)); } }
    const qU = tubeQuad(c, up), qF = tubeQuad(c, fo), el = camPoint(c, a.el);
    if (qU.length > 2) hardFill(p, sd + 4, sleeve, qU);
    if (qF.length > 2) hardFill(p, sd + 5, sleeve, qF);
    if (el) { const r = 0.037 * camUnit(c, a.el); hardFill(p, sd + 6, sleeve, Array.from({length: 16}, (_, k) => [el[0] + r * Math.cos((k / 16) * 6.283), el[1] + r * Math.sin((k / 16) * 6.283)] as Pt)); }
    if (qU.length > 2) inkLine(p, sd + 7, qU, {color: ink, weight: 1.0});
    if (qF.length > 2) inkLine(p, sd + 8, qF, {color: ink, weight: 1.0});
    if (a.hand) {
      // relaxed mitten hanging from the wrist, back of the hand outward (AN14)
      const tip = add(a.wr, unit3(sub(a.wr, a.el)), 0.085), hq = tubeQuad(c, {a: a.wr, b: tip, ra: 0.026, rb: 0.022}), tp = camPoint(c, tip);
      if (hq.length > 2) { hardFill(p, sd + 9, skin, hq); inkLine(p, sd + 10, hq, {color: mixColor(skin, '#2a1a10', 0.55), weight: 0.9}); }
      if (tp) { const r = 0.022 * camUnit(c, tip); hardFill(p, sd + 11, skin, Array.from({length: 14}, (_, k) => [tp[0] + r * Math.cos((k / 14) * 6.283), tp[1] + r * Math.sin((k / 14) * 6.283)] as Pt)); }
      const cuff = tubeQuad(c, {a: add(a.wr, unit3(sub(a.el, a.wr)), 0.03), b: a.wr, ra: 0.033, rb: 0.033});
      if (cuff.length > 2) hardFill(p, sd + 12, mixColor(sleeve, '#10141c', 0.2), cuff);
    }
  });
  const pt = (v: V3) => String(camPoint(c, v)?.map(Math.round));
  rec(o.id ?? 'body-over-feet', {hipR: pt(S.legs[0].hip), hipL: pt(S.legs[1].hip), ankR: pt(S.legs[0].ankle), ankL: pt(S.legs[1].ankle), kneeR: pt(S.legs[0].knee), kneeL: pt(S.legs[1].knee)});
  return S;
};

// ------------------------------------------------------------------------------------------------------------------- legs
/** Leg dimensions of a cast card (kit `drawFigure` front-view formulas): hip and crotch height, bones, hip half spacing, tube radii. */
export const legRig = (def: CastDef) => {
  const HD = H * (def.headScale ?? 1), chin = def.height - HD, shV = chin - 0.16 * HD, torso = (chin - 0.068) * 0.44;
  const hip0 = shV - torso + 0.034, ankleV = 0.038, L = (hip0 - ankleV) / 2, k = def.height / 1.72;
  return {hip0, crotch: hip0 - 0.0425, ankleV, L1: L, L2: L, hipHalf: 0.0725 * Math.max(0.75, k), rThigh: 0.064 * Math.max(0.72, k), rShin: 0.052 * Math.max(0.72, k), k};
};

export type FootShoe = ShoeKind | 'flip';
export type Foot = {/** world x of the foot centre */ x: number; /** along-z offset of the foot centre from the pelvis ground point (scrub) */ dz?: number; /** foot off the tread, m */ lift?: number; /** toe turn, rad (+ = toward +x when facing -z) */ toe?: number};
export type Legs = {
  /** Feet: the character's right and left. */
  r: Foot; l: Foot;
  shoe: FootShoe;
  /** Knee pushed out from the hip-ankle line (m): a bent knee lowers the hip so both bones keep their length. */
  kneeOut?: {r?: number; l?: number};
  /** Extra hip drop (m): knees bend forward on a landing (AN09). */
  dip?: number;
  pants?: string;
  /** Jeans rolled into a cuff with a pale sock (D4); false = trousers to the shoe (the kid). */
  cuff?: boolean;
};

/** Ankle offset (m) from the foot centre toward the heel: the sneaker collar centre (u ANKLE_U of a 0.28 m shoe centred on the foot), and
 *  a quarter of the 0.2 m flip-flop. */
const SHOE_ANKLE_BACK = 0.14 - ANKLE_U * 0.28, FLIP_ANKLE_BACK = 0.05;
const unit3 = (v: V3): V3 => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];

/** Solve both legs: returns hip, knee, ankle per leg (world) and the hip drop used. `at` = pelvis ground point, `fz` = facing along z (-1 up the escalator). */
export const solveLegs = (def: CastDef, at: V3, fz: 1 | -1, lg: Legs, lift = 0) => {
  const R = legRig(def), right = -fz; // facing -z: the character's right is +x
  const legs = (['r', 'l'] as const).map((side) => {
    const ft = lg[side], s = side === 'r' ? 1 : -1;
    const hipX = at[0] + right * s * R.hipHalf;
    // the foot (x, dz) is the centre of the shoe / flip-flop; the ankle stands over the heel end, in the shoe's collar (AN03; fix 5 Dec 2026:
    // before, the ankle was the foot centre, so the leg landed on the laces and the shoe read as offset from the leg)
    const yaw = (fz < 0 ? 0 : Math.PI) + (ft.toe ?? 0), back = lg.shoe === 'flip' ? FLIP_ANKLE_BACK : SHOE_ANKLE_BACK;
    const foot: V3 = [ft.x, at[1] + (ft.lift ?? 0) + lift, at[2] + (ft.dz ?? 0)];
    const ankle: V3 = [foot[0] - Math.sin(yaw) * back, foot[1] + R.ankleV, foot[2] + Math.cos(yaw) * back];
    const out = lg.kneeOut?.[side] ?? 0;
    return {side, s, hipX, ankle, foot, yaw, out};
  });
  // highest hip from which each leg reaches its ankle with its knee offset (bent knee = shorter hip-ankle distance)
  let hipY = at[1] + R.hip0 + lift - Math.max(0, lg.dip ?? 0);
  for (const l of legs) {
    const hOff = Math.max(0.004, Math.abs(l.out)), reach = 2 * Math.sqrt(Math.max(0, R.L1 * R.L1 - hOff * hOff));
    const dx = l.ankle[0] - l.hipX, dz = l.ankle[2] - at[2];
    hipY = Math.min(hipY, l.ankle[1] + Math.sqrt(Math.max(0, reach * reach - dx * dx - dz * dz)));
  }
  return {hipY, R, legs: legs.map((l) => {
    const hip: V3 = [l.hipX, hipY, at[2]], d = Math.hypot(...sub(l.ankle, hip)), e = unit3(sub(l.ankle, hip));
    const a = Math.min(R.L1, (R.L1 * R.L1 - R.L2 * R.L2 + d * d) / (2 * d)), h = Math.sqrt(Math.max(0, R.L1 * R.L1 - a * a));
    // pole: forward (knee toward the facing side) plus outward for a pushed-out knee
    // a knee bends forward (AN05): a pushed-out knee goes forward and a little out over the turned toe, never sideways in the frontal plane
    // (fix 5 Dec 2026: the old 2.5 : 1 outward pole folded the shin sideways under the thigh, a zigzag that read as a broken leg in B01-SH05)
    const outward = right * l.s, pole0: V3 = [outward * (l.out > 0 ? 0.5 : 0.15), 0, fz];
    const pr = sub(pole0, [e[0] * dot3(pole0, e), e[1] * dot3(pole0, e), e[2] * dot3(pole0, e)]), n = unit3(pr);
    const knee: V3 = [hip[0] + e[0] * a + n[0] * h, hip[1] + e[1] * a + n[1] * h, hip[2] + e[2] * a + n[2] * h];
    return {...l, hip, knee};
  })};
};

/** The kid's bare foot on a blue flip-flop (`new: flip-flops-blue`): footprint 0.2 m, toe toward the facing side. */
const paintFlip = (p: Painter, c: YCam, ctr: V3, fz: 1 | -1, toe: number, skin: string, seed: number) => {
  const len = 0.2, fw = 0.042, fx = Math.sin(toe) * -fz, fzz = Math.cos(toe) * fz, sx = -fzz, sz = fx;
  const pt = (u: number, v: number, h: number): V3 => { const a = (u - 0.5) * len, w = v * fw; return [ctr[0] + fx * a + sx * w, ctr[1] + h, ctr[2] + fzz * a + sz * w]; };
  const us = Array.from({length: 11}, (_, i) => i / 10);
  const P = (vs: V3[]) => vs.map((v) => camPoint(c, v)).filter((q): q is Pt => !!q);
  const sh = P(us.flatMap((u) => [pt(u, -1.4, 0.001), pt(u, 1.4, 0.001)]));
  if (sh.length > 2) washAt(p, seed, '#2a2f3a', 110, hull(sh), 0.25, 0.2);
  const sole = P(us.flatMap((u) => [pt(u, -1.1, 0), pt(u, 1.1, 0), pt(u, -1.1, 0.014), pt(u, 1.1, 0.014)]));
  if (sole.length > 2) { const S = hull(sole); hardFill(p, seed + 1, '#2f6fd0', S); inkLine(p, seed + 2, S, {color: '#1b3a70', weight: 0.8}); }
  const foot = P(us.flatMap((u) => { const hh = 0.014 + (u < 0.75 ? 0.045 - 0.02 * u : 0.03 * (1 - u) / 0.25 + 0.006); const w = u < 0.15 ? 0.7 : u > 0.85 ? 0.85 : 0.92; return [pt(u, -w, 0.016), pt(u, w, 0.016), pt(u, -w * 0.7, hh), pt(u, w * 0.7, hh)]; }));
  if (foot.length > 2) { const F = hull(foot); hardFill(p, seed + 3, skin, F); inkLine(p, seed + 4, F, {color: mixColor(skin, '#2a1a10', 0.55), weight: 0.8}); }
  // thong strap: from between the first toes to both sides of the instep
  const a = camPoint(c, pt(0.82, 0, 0.03)), b = camPoint(c, pt(0.5, -0.95, 0.03)), d = camPoint(c, pt(0.5, 0.95, 0.03));
  if (a && b && d) { inkLine(p, seed + 5, [b, a, d], {closed: false, color: '#173a80', weight: 2.4, still: true}); }
};

/** Episode legs (brush-rub and every Bank / kid full figure): ink-under silhouettes, jeans tubes with a round knee, cuff, sock, shoe. */
export const paintLegs = (p: Painter, c: YCam, def: CastDef, at: V3, fz: 1 | -1, lg: Legs, seed: number, lift = 0, pin?: (side: 'r' | 'l') => Pt) => {
  const S = solveLegs(def, at, fz, lg, lift), R = S.R, pants = lg.pants ?? def.outfit.pants, cuff = lg.cuff !== false;
  const ink = mixColor(pants, '#10141c', 0.6), cuffCol = mixColor(pants, '#ffffff', 0.12);
  // far leg first: the one farther from the camera
  const order = S.legs.slice().sort((a, b) => Math.hypot(...sub(b.knee, [c.x, c.y, c.z])) - Math.hypot(...sub(a.knee, [c.x, c.y, c.z])));
  for (const l of order) {
    const sd = seed + (l.side === 'r' ? 0 : 100);
    const shoeTop = l.ankle[1] - R.ankleV + (lg.shoe === 'flip' ? 0.05 : lg.shoe === 'clog' ? 0.07 : 0.1);
    const cuffY = l.ankle[1] - R.ankleV + (cuff ? 0.17 * Math.max(0.8, R.k) : 0.06);
    // cuff point along the shin from the knee toward the ankle where the height is cuffY
    const kk = (l.knee[1] - cuffY) / Math.max(1e-6, l.knee[1] - l.ankle[1]), cuffP: V3 = add(l.knee, sub(l.ankle, l.knee), Math.min(1, Math.max(0, kk)));
    // `pin`: the picture hip of the card body this leg hangs from (figItem). The chain is one piece from that hip: the knee takes half the hip's
    // shift (it sits halfway between hip and ankle), the ankle, cuff and shoe stay on their 3D points (fix 5 Dec 2026, user: "ขากับต้นขาหลุดจากกัน").
    const h3 = W(c, l.hip), hp = pin?.(l.side) ?? h3, dh: Pt = [hp[0] - h3[0], hp[1] - h3[1]], k3 = W(c, l.knee);
    const hip = hp, knee: Pt = [k3[0] + dh[0] / 2, k3[1] + dh[1] / 2], cp = W(c, cuffP), u = camUnit(c, l.knee);
    // widths at each joint's own depth (a camera over the feet sees the hips much nearer than the cuff)
    const uH = camUnit(c, l.hip), uC = camUnit(c, cuffP);
    const wT = 2 * R.rThigh * uH, wS = 2 * R.rShin * u, wC = 2 * R.rShin * uC * 1.08;
    // foot first (under the trouser hem)
    const fc = l.foot;
    const toe = (l.side === 'r' ? lg.r.toe : lg.l.toe) ?? 0;
    if (lg.shoe === 'flip') paintFlip(p, c, fc, fz, toe, def.head.skin, sd + 10);
    else {
      const yaw = l.yaw, half = 0.14;
      paintShoe(p, c, {kind: lg.shoe, heel: [fc[0] - Math.sin(yaw) * half, fc[1], fc[2] + Math.cos(yaw) * half], yaw}, {seed: sd + 10, noLeg: true, color: lg.shoe === 'sneaker' ? def.outfit.shoes : undefined});
    }
    // sock (pale band) or bare shin, from the shoe top to the cuff
    if (cuff || lg.shoe === 'flip') {
      const st = W(c, [l.ankle[0], shoeTop - 0.012, l.ankle[2]]), sc = W(c, cuffP);
      // sock close to the cuff width (0.8 of the shin tube; the cuff is 1.08): one limb from shoe to cuff, not a thin stick (fix 5 Dec 2026)
      const col = lg.shoe === 'flip' ? def.head.skin : '#d9d6cf', w = 2 * R.rShin * (lg.shoe === 'flip' ? 0.62 : 0.8) * uC;
      hardFill(p, sd + 30, mixColor(col, '#20242c', 0.45), limb(st, sc, w + 2.4, w + 2.4));
      hardFill(p, sd + 31, col, limb(st, sc, w, w));
    }
    // jeans: ink under, then fill (one silhouette, round knee: AN15)
    const disc = (q: Pt, r: number): Pt[] => Array.from({length: 18}, (_, i) => [q[0] + r * Math.cos((i / 18) * 6.283), q[1] + r * Math.sin((i / 18) * 6.283)]);
    const e = 2.6;
    hardFill(p, sd + 40, ink, limb(hip, knee, wT + e, wS + e));
    hardFill(p, sd + 41, ink, limb(knee, cp, wS + e, wC + e));
    hardFill(p, sd + 42, ink, disc(knee, (wS + e) / 2));
    hardFill(p, sd + 43, pants, limb(hip, knee, wT, wS));
    hardFill(p, sd + 44, pants, limb(knee, cp, wS, wC));
    hardFill(p, sd + 45, pants, disc(knee, wS / 2));
    // shade on the leg's outer half (sun from the glass side, a soft cool wash) and the rolled cuff band
    washAt(p, sd + 46, mixColor(pants, '#0c1020', 0.35), 70, limb([(hip[0] + knee[0]) / 2 + wT * 0.18, (hip[1] + knee[1]) / 2], [(knee[0] + cp[0]) / 2 + wS * 0.18, (knee[1] + cp[1]) / 2], wT * 0.4, wS * 0.4), 0.1, 0.2);
    if (cuff) {
      const c2 = W(c, add(cuffP, unit3(sub(l.knee, l.ankle)), 0.045));
      hardFill(p, sd + 47, ink, limb(cp, c2, wC + e + 2, wC + e + 2));
      hardFill(p, sd + 48, cuffCol, limb(cp, c2, wC + 2, wC + 2));
    }
  }
  return S;
};

// ------------------------------------------------------------------------------------------------------------------- figures
export type ArmW = {to: V3; via?: V3; out?: number; fist?: 1 | -1; open?: 1 | -1};
const armPx = (c: YCam, a?: ArmW): Arm | undefined => a && {to: W(c, a.to), via: a.via && W(c, a.via), exact: true, out: a.out, fist: a.fist, open: a.open};

export type FigSpec = {
  id: string; who: string; def: CastDef; at: V3; facing: [number, number];
  pose?: AnyPoseId; face?: ExpressionId; faceState?: Partial<FaceState>; t?: number; seed: number;
  rArm?: ArmW; lArm?: ArmW; fig?: Partial<FigPose>; opts?: Partial<FigureAtOpts>;
  /** Replace the kit legs with episode legs (D4 / D6). */
  legs?: Legs;
  /** Whole figure off the tread (m): a hop. */
  lift?: number;
  backpack?: boolean;
  /** Strap under the RIGHT fist (Bank's strap hold). */
  strapHold?: boolean;
  whistle?: {cord: string; inMouth: boolean};
  phone?: boolean;
  held?: (p: Painter, c: YCam, a: FigAnchors, u: number) => void;
  bias?: number;
};

/** The whistle in the teeth (AN16): a small chrome barrel leaving the mouth on the screen side `side`. */
export const whistleBite = (side: 1 | -1, scale = 1): Bite => ({side, dy: 1, draw: ({p, tip, mouth}) => {
  const dx = tip[0] - mouth[0], dy = tip[1] - mouth[1], L = Math.hypot(dx, dy) || 1, len = Math.max(9, 16 * scale);
  const end: Pt = [mouth[0] + (dx / L) * len, mouth[1] + (dy / L) * len + 2];
  hardFill(p, 67990, '#3a3d42', limb(mouth, end, 8 * scale + 2, 9 * scale + 2));
  hardFill(p, 67991, '#c9ccd2', limb(mouth, end, 8 * scale, 9 * scale));
  hardFill(p, 67992, '#f4f6f8', limb([mouth[0] + (end[0] - mouth[0]) * 0.3, mouth[1] - 2], [end[0], end[1] - 2], 2, 2));
}});

const paintCordAndWhistle = (p: Painter, a: FigAnchors, u: number, cord: string, inMouth: boolean, seed: number) => {
  const mid: Pt = [(a.rShoulder[0] + a.lShoulder[0]) / 2, (a.rShoulder[1] + a.lShoulder[1]) / 2];
  const nl: Pt = [mid[0] - 0.05 * u, a.chin + 0.03 * u], nr: Pt = [mid[0] + 0.05 * u, a.chin + 0.03 * u];
  const w: Pt = inMouth ? [a.head[0] + (a.rHand[0] < a.head[0] ? -0.04 : 0.04) * u, a.chin - 0.02 * u] : [mid[0] + 0.02 * u, a.chin + 0.3 * u];
  inkLine(p, seed, [nl, [(nl[0] + w[0]) / 2 - 0.01 * u, (nl[1] + w[1]) / 2 + (inMouth ? 0.08 * u : 0)], w], {closed: false, color: cord, weight: 1.6, still: true, curve: 0.4});
  inkLine(p, seed + 1, [nr, [(nr[0] + w[0]) / 2 + 0.01 * u, (nr[1] + w[1]) / 2 + (inMouth ? 0.08 * u : 0)], w], {closed: false, color: cord, weight: 1.6, still: true, curve: 0.4});
  if (!inMouth) {
    const r = 0.022 * u, body: Pt[] = [[w[0] - r * 1.4, w[1]], [w[0] + r * 1.2, w[1] - r * 0.5], [w[0] + r * 1.4, w[1] + r * 0.6], [w[0] - r * 1.2, w[1] + r * 0.9]];
    hardFill(p, seed + 2, '#3a3d42', body.map(([x, y]) => [x + (x - w[0]) * 0.15, y + (y - w[1]) * 0.15] as Pt));
    hardFill(p, seed + 3, '#c9ccd2', body);
  }
};

const paintPhone = (p: Painter, a: FigAnchors, u: number, seed: number) => {
  const h = a.rHand, w = 0.07 * u, l = 0.13 * u;
  const q: Pt[] = [[h[0] - w * 0.2, h[1] - l * 0.75], [h[0] + w * 0.8, h[1] - l * 0.75], [h[0] + w * 0.8, h[1] + l * 0.25], [h[0] - w * 0.2, h[1] + l * 0.25]];
  hardFill(p, seed, '#22262e', q);
  hardFill(p, seed + 1, '#6f8aa8', q.map(([x, y]) => [x + (h[0] + w * 0.3 - x) * 0.18, y + (h[1] - l * 0.25 - y) * 0.12] as Pt));
};

/** One figure as a depth-sorted world item. With `legs`, the kit card is painted without its legs over the episode legs. */
export const figItem = (s: FigSpec): Item => ({
  at: s.at, bias: s.bias,
  draw: (p, c) => {
    const lift = s.lift ?? 0, fz: 1 | -1 = s.facing[1] >= 0 ? 1 : -1;
    const u0 = camUnit(c, s.at);
    if (s.backpack) {
      // the pack's top shows behind the shoulders from a high camera (painted first, behind the card)
      const back = add(s.at, [0, lift, 0.14 * -fz]);
      const sx = 0.15 * -fz;
      const tl = W(c, add(back, [sx, 1.36, 0])), tr = W(c, add(back, [-sx, 1.36, 0])), bl = W(c, add(back, [sx * 1.07, 0.95, 0])), br = W(c, add(back, [-sx * 1.07, 0.95, 0]));
      const pack: Pt[] = [bl, [tl[0], tl[1] + 0.03 * u0], [tl[0] - 0.04 * u0 * Math.sign(tl[0] - tr[0] || 1), tl[1]], [tr[0] + 0.04 * u0 * Math.sign(tl[0] - tr[0] || 1), tr[1]], [tr[0], tr[1] + 0.03 * u0], br];
      hardFill(p, 67960, BACKPACK.body, pack);
      inkLine(p, 67961, pack, {color: BACKPACK.edge, weight: 0.8});
    }
    // One hip drives body and legs (fix 5 Dec 2026, user: "ขากับต้นขาหลุดจากกัน" / "ตัวไม่ตามขา"): the kit card is a flat figure scaled by the
    // px/m at its ground point and squashed by `cardSquash` (sy) about it, so its hip is NOT where the perspective projection puts the 3D hip
    // (measured before: card shoulder 30 px above the legs' in B05-SH01, 42 px below in B05-SH04). The legs now hang from the card's own hip
    // (`pin`), and the card's leg cut runs at the card's own crotch in its unsquashed space, so none of the card's thigh shows.
    const scale = s.opts?.scale ?? 1, g = camPoint(c, s.at), uc = u0 * scale;
    const sy = g && (s.opts?.pitchCue ?? true) ? cardSquash(c, s.at, s.def.height * scale, g, uc) : 1;
    const S0 = s.legs ? solveLegs(s.def, s.at, fz, s.legs, lift) : undefined;
    const dropHip = S0 ? Math.max(0, s.at[1] + S0.R.hip0 + lift - S0.hipY) : 0;
    const figLift = s.fig?.lift ?? lift - dropHip;
    /** Picture y of a body height h (m above the ground point, card frame) on the squashed card. */
    const cardY = (h: number) => (g ? g[1] - (h + figLift) * uc * sy : 0);
    const pin = S0 && g ? (side: 'r' | 'l'): Pt => {
      const l = S0.legs.find((q) => q.side === side)!, h3 = W(c, l.hip), mid = (W(c, S0.legs[0].hip)[0] + W(c, S0.legs[1].hip)[0]) / 2;
      return [h3[0] + (g[0] - mid), cardY(S0.R.hip0)];
    } : undefined;
    const lp = s.opts?.tint ? tintPainter(p, s.opts.tint.to, s.opts.tint.u, {mul: s.opts.tint.mul, brush: true}) : p;
    let S: ReturnType<typeof solveLegs> | undefined;
    if (s.legs) S = paintLegs(lp, c, s.def, s.at, fz, s.legs, s.seed * 10 + 7, lift, pin);
    const fs: Partial<FaceState> = {...s.faceState};
    if (s.whistle?.inMouth) Object.assign(fs, {mouth: 'clench', bite: whistleBite(-1, Math.min(1.4, u0 / 300))});
    const run = (q: Painter) => paintFigureAt(q, c, s.def, {
      at: s.at, facing: s.facing, pose: s.pose ?? 'P01', face: s.face ?? 'neutral', faceState: fs, t: s.t ?? calm(s.seed), seed: s.seed,
      shadow: s.legs ? false : undefined,
      fig: {rArm: armPx(c, s.rArm), lArm: armPx(c, s.lArm), ...(figLift !== 0 ? {lift: figLift} : {}), ...s.fig},
      held: (q2, anc, u) => {
        if (s.backpack) paintStraps(q2, anc, u, !!s.strapHold);
        if (s.whistle) paintCordAndWhistle(q2, anc, u, s.whistle.cord, s.whistle.inMouth, 67980 + (s.seed % 7) * 4);
        if (s.phone) paintPhone(q2, anc, u, 67970);
        s.held?.(q2, c, anc, u);
      }, ...s.opts});
    let an: FigAnchors | null | undefined;
    if (!S) an = run(p);
    else {
      // three clipped passes: everything above the crotch line, and beside the leg band below it
      // the clip polygons act before the card's squash (withSquash scales the brush about g), so the lines are in the card's unsquashed frame:
      // the crotch at g - (crotch + lift) * u; before the fix the cut used the projected 3D crotch, which on a squashed card lies below the
      // card's crotch, so a band of the card's own thighs showed above the 3D legs (the "thigh" that did not join the shin)
      const R = S.R, gy = g ? g[1] : 0, cy = gy - (R.crotch + figLift) * uc;
      // leg band = the 3D thighs' own outer edge (+6 mm): a wider band cut the hanging hands where they cross it below the crotch line
      const half = (R.hipHalf + R.rThigh + 0.006) * uc, cx = g ? g[0] : W(c, s.at)[0];
      // the side passes stop at the knee line (hands hang no lower than mid-thigh): below it they let the card's own shoe show beside the 3D
      // shoe as a second foot (fix 5 Dec 2026, user "เหมือนมีเท้า 2 อันซ้อนกัน")
      const ky = Math.max(cy, gy - (R.ankleV + R.L2 + figLift) * uc);
      const A = run(polyPainter(p, [[-400, -400], [1480, -400], [1480, cy], [-400, cy]]));
      run(polyPainter(p, [[-400, cy], [cx - half, cy], [cx - half, ky], [-400, ky]]));
      run(polyPainter(p, [[cx + half, cy], [1480, cy], [1480, ky], [cx + half, ky]]));
      // a hanging hand that crosses into the leg band below the crotch line: its own small pass (an octagon round the hand, inside the band),
      // painted over the 3D thigh as a hand beside the hip is (the band cut it straight before)
      if (A && g) for (const hnd of [A.rHand, A.lHand]) {
        const hx = hnd[0], hy = gy + (hnd[1] - gy) / sy, r = 0.05 * uc;
        if (hy + r < cy || Math.abs(hx - cx) > half + r) continue;
        const oct = Array.from({length: 8}, (_, i) => [hx + r * Math.cos((i + 0.5) * 0.7854), hy + r * Math.sin((i + 0.5) * 0.7854)] as Pt);
        const q = clipConvex(oct, [[cx - half, cy], [cx + half, cy], [cx + half, ky], [cx - half, ky]]);
        if (q.length >= 3) run(polyPainter(p, q));
      }
      an = A;
    }
    if (an) {
      const feet = S ? Math.max(...S.legs.map((l) => W(c, [l.ankle[0], l.ankle[1] - S!.R.ankleV, l.ankle[2]])[1])) : an.bottom;
      if (S) {
        // body-vs-legs check (user hint 5 Dec 2026): the card's hip (squashed card frame) against the projected 3D hip and the hip the legs are drawn from
        const h3 = S.legs.map((l) => W(c, l.hip)), drawn = S.legs.map((l) => pin?.(l.side) ?? W(c, l.hip));
        rec(s.id, {[`${s.who} card hip y`]: Math.round(cardY(S.R.hip0)), [`${s.who} 3D hip y`]: Math.round(h3[0][1]), [`${s.who} leg hip y drawn`]: Math.round(drawn[0][1]),
          [`${s.who} card mid x`]: Math.round(g ? g[0] : 0), [`${s.who} leg hip mid x drawn`]: Math.round((drawn[0][0] + drawn[1][0]) / 2), [`${s.who} 3D hip mid x`]: Math.round((h3[0][0] + h3[1][0]) / 2)});
      }
      rec(s.id, {[`${s.who} lead px`]: Math.round(feet - an.top), [`${s.who} head top y`]: Math.round(an.top), [`${s.who} chin y`]: Math.round(an.chin), [`${s.who} feet y`]: Math.round(feet), [`${s.who} head x`]: Math.round(an.head[0])});
      for (const [k, arm, sh] of [['R', s.rArm, an.rShoulder], ['L', s.lArm, an.lShoulder]] as const) if (arm) {
        const hand = k === 'R' ? an.rHand : an.lHand;
        rec(s.id, {[`${s.who} ${k} shoulder->hand px`]: Math.round(Math.hypot(hand[0] - sh[0], hand[1] - sh[1])), [`${s.who} px per m`]: Math.round(u0)});
      }
    }
  },
});

// ------------------------------------------------------------------------------------------------------------------- small effects
/** Four-point sparkle (kit-glitter stand-in): `k` 0..1 grows and fades it. */
export const sparkle = (p: Painter, q: Pt, r: number, k: number, seed: number) => {
  if (k <= 0) return;
  const R = r * Math.sin(Math.PI * Math.min(1, k)), t = R * 0.16;
  if (R < 1) return;
  hardFill(p, seed, '#fff7c2', [[q[0] - R, q[1]], [q[0] - t, q[1] - t], [q[0], q[1] - R], [q[0] + t, q[1] - t], [q[0] + R, q[1]], [q[0] + t, q[1] + t], [q[0], q[1] + R], [q[0] - t, q[1] + t]]);
  hardFill(p, seed + 1, '#ffffff', Array.from({length: 10}, (_, i) => [q[0] + t * 1.6 * Math.cos(i * 0.628), q[1] + t * 1.6 * Math.sin(i * 0.628)] as Pt));
};

/** Soft warm halo behind a figure (ENV-GLOW stand-in): three nested washes at picture point q, radius r px. */
export const halo = (p: Painter, q: Pt, r: number, seed: number) => {
  for (let i = 0; i < 3; i++) {
    const k = 1 - i * 0.28;
    washAt(p, seed + i, i === 2 ? '#fffbe8' : '#fff1c8', 70 + i * 25, Array.from({length: 24}, (_, j) => [q[0] + r * k * Math.cos(j * 0.2618), q[1] + r * k * 1.15 * Math.sin(j * 0.2618)] as Pt), 0.4, 0.1);
  }
};

export {DEG};
