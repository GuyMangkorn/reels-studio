import {hardFill, inkLine, washAt, ell} from '../kit/draw';
import {charBasis, standingHipHeight, type Leg3D} from '../kit/interact-3d';
import type {CastDef} from '../kit/cast';
import type {Painter, Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {filler, MILD} from './cast62';

// EDU-EP62-SHORT batch C helpers (Boss W5.2, 5 Dec 2026; EDU-EP62-BOARD-R4 B03-SH04, B04-SH07, B05-SH02, B05-SH03). Episode code, not the kit.
//   - `unproject`: the world point at camera depth `d` under a picture point (the inverse of kit `camPoint`), so a 3D hand can be put on a
//     feature of the painted card (B03-SH04: the LEFT hand on her mouth) or an arm's screen chain can be given world joints for `Hands3D`.
//   - `legsAt`: two 3D legs from a pelvis centre to two ankle points with the `gaitAt` bones (thigh = shin = (standing hip − 0.06) / 2, AN04),
//     knees two-bone toward `pole` (the facing by default, AN05), for the deep squat (B04-SH07) and the half kneel (B05-SH02). `at` is the
//     ground point the kit card is drawn from (pelvis − standing hip height), as `gaitAt` returns it.
//   - `paintCarton`: an open cardboard box (0.60 × 0.45 × 0.45 m in B04-SH07) as world quads, rotated about its centre (the tumble).

/** World point at camera-space depth `d` (m) under picture point `pt` (inverse of `camToPicture` + `camSpace`; no `body` cameras). */
export const unproject = (c: YCam, pt: Pt, d: number): V3 => {
  const r = ((pt[0] - 540 - (c.cx ?? 0)) * d) / c.f, u0 = ((c.hy - pt[1]) * d) / c.f;
  const cs = Math.cos(c.pitch ?? 0), sn = Math.sin(c.pitch ?? 0);
  // camSpace: u = u'·cs − d'·sn, d = d'·cs + u'·sn  ->  u' = u·cs + d·sn, d' = d·cs − u·sn
  const u = u0 * cs + d * sn, dd = d * cs - u0 * sn;
  const s = Math.sin(c.yaw), co = Math.cos(c.yaw);
  // r = dx·co + dz·s, dd = dx·s − dz·co  ->  dx = r·co + dd·s, dz = r·s − dd·co
  return [c.x + r * co + dd * s, c.y + u, c.z + r * s - dd * co];
};

const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);

/** Thigh and shin length (m) of `def` in the gait engine's convention. */
export const legBones = (def: CastDef = MILD) => { const L = (standingHipHeight(def) - 0.06) / 2; return [L, L] as const; };

/** Two-bone knee toward `pole`; an out-of-reach ankle is pulled in along the hip line (lengths kept). */
export const knee2 = (H: V3, A: V3, L1: number, L2: number, pole: V3): {knee: V3; ankle: V3} => {
  let d = sub(A, H), dl = len(d);
  const maxL = (L1 + L2) * 0.999;
  if (dl > maxL) { A = add(H, mul(d, maxL / dl)); d = sub(A, H); dl = maxL; }
  const dir = mul(d, 1 / dl), a = (L1 * L1 - L2 * L2 + dl * dl) / (2 * dl), h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  const pd = sub(pole, mul(dir, pole[0] * dir[0] + pole[1] * dir[1] + pole[2] * dir[2])), pl = len(pd) || 1;
  return {knee: add(add(H, mul(dir, a)), mul(pd, h / pl)), ankle: A};
};

export type LegSpec = {ankle: V3; toe?: V3; pole?: V3; shadow?: boolean; kneeShadow?: boolean};
/** Legs from pelvis centre `hip` (world) to `r` / `l` ankles; returns the legs, the card ground point `at` and the measured bone lengths. */
export const legsAt = (hip: V3, r: LegSpec, l: LegSpec, facing: [number, number], def: CastDef = MILD) => {
  const {fwd, right} = charBasis(facing), [L1, L2] = legBones(def), hipH = standingHipHeight(def);
  const leg = (s: LegSpec, side: 'r' | 'l'): Leg3D & {kneeShadow?: boolean} => {
    const H = add(hip, mul(right, (side === 'r' ? 1 : -1) * 0.105)), {knee, ankle} = knee2(H, s.ankle, L1, L2, s.pole ?? fwd);
    return {side, hip: H, knee, ankle, toe: s.toe ?? add(add(ankle, mul(fwd, 0.16)), [0, -0.025, 0]), shadow: s.shadow ?? true, ...(s.kneeShadow ? {kneeShadow: true} : {})};
  };
  const legs = [leg(r, 'r'), leg(l, 'l')] as [Leg3D, Leg3D];
  const bones = legs.map((g) => [len(sub(g.knee, g.hip)), len(sub(g.ankle, g.knee))]);
  return {legs, at: [hip[0], hip[1] - hipH, hip[2]] as V3, bones};
};

const rotX = (v: V3, a: number): V3 => [v[0], v[1] * Math.cos(a) - v[2] * Math.sin(a), v[1] * Math.sin(a) + v[2] * Math.cos(a)];
const rotZ = (v: V3, a: number): V3 => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a), v[2]];
export const CARTON = {kraft: '#c99a5e', side: '#b5844a', dark: '#8e6334', inside: '#7a5530', tape: '#e2c79a', ink: '#5a3d1e'};

/**
 * An open cardboard box through `c`: `ctr` = centre of its bottom face before rotation, size [x, y, z] (m), tumbled `tumble` radians about the
 * world z axis and `roll` about x (both about the box centre). Four open flaps hinged on the top edges, splayed `flap` radians outward.
 * Faces are painted back to front (centre depth), so the open inside shows when the box tips toward the lens. Returns the projected centre.
 */
export const paintCarton = (p: Painter, c: YCam, ctr: V3, size: V3, o: {tumble?: number; roll?: number; flap?: number; S?: number} = {}) => {
  const [W, H, D] = size, S = o.S ?? 62870, F = filler(p, c, S), fl = o.flap ?? 0.5;
  const mid: V3 = [ctr[0], ctr[1] + H / 2, ctr[2]];
  const T = (v: V3): V3 => add(mid, rotZ(rotX(v, o.roll ?? 0), o.tumble ?? 0));
  const x0 = -W / 2, x1 = W / 2, y0 = -H / 2, y1 = H / 2, z0 = -D / 2, z1 = D / 2;
  type Face = {pts: V3[]; col: string; ink?: boolean};
  const faces: Face[] = [
    {pts: [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], col: CARTON.dark},
    {pts: [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], col: CARTON.kraft, ink: true},
    {pts: [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], col: CARTON.kraft, ink: true},
    {pts: [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], col: CARTON.side, ink: true},
    {pts: [[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], col: CARTON.side, ink: true},
  ];
  // flaps: hinged on each top edge, splayed outward by `fl` from vertical
  const fx = (H * 0.5) * Math.sin(fl), fy = (H * 0.5) * Math.cos(fl);
  const fd = D * 0.5;
  faces.push(
    {pts: [[x0, y1, z0], [x1, y1, z0], [x1, y1 + fy * 0.9, z0 - fx * 0.9], [x0, y1 + fy * 0.9, z0 - fx * 0.9]], col: CARTON.kraft, ink: true},
    {pts: [[x0, y1, z1], [x1, y1, z1], [x1, y1 + fy * 0.9, z1 + fx * 0.9], [x0, y1 + fy * 0.9, z1 + fx * 0.9]], col: CARTON.kraft, ink: true},
    {pts: [[x0, y1, z0], [x0, y1, z1], [x0 - fx * (fd / (H * 0.5)), y1 + fy * (fd / (H * 0.5)), z1], [x0 - fx * (fd / (H * 0.5)), y1 + fy * (fd / (H * 0.5)), z0]], col: CARTON.side, ink: true},
    {pts: [[x1, y1, z0], [x1, y1, z1], [x1 + fx * (fd / (H * 0.5)), y1 + fy * (fd / (H * 0.5)), z1], [x1 + fx * (fd / (H * 0.5)), y1 + fy * (fd / (H * 0.5)), z0]], col: CARTON.side, ink: true},
  );
  const camV: V3 = [c.x, c.y, c.z];
  const depth = (f: Face) => { const m = f.pts.map(T).reduce((a, b) => add(a, b), [0, 0, 0] as V3); return len(sub(mul(m, 1 / f.pts.length), camV)); };
  // inside of the box (dark), drawn first: the open top's rim seen from above or when tipped
  F.f(0, CARTON.inside, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]].map((v) => T(v as V3)));
  faces.map((f, i) => ({f, i, d: depth(f)})).sort((a, b) => b.d - a.d).forEach(({f, i}) => {
    const w = f.pts.map(T);
    F.f(10 + i, f.col, w);
    if (f.ink) F.ink(30 + i, [...w, w[0]], {color: CARTON.ink, weight: 1.6});
  });
  // a strip of tape down the front face (x1 side faces the lens in B04-SH07) for scale and the "parcel" read
  F.f(60, CARTON.tape, [[x1 + 0.001, y0, -0.04], [x1 + 0.001, y0, 0.04], [x1 + 0.001, y1, 0.04], [x1 + 0.001, y1, -0.04]].map((v) => T(v as V3)));
  return camPoint(c, mid);
};

/** Soft contact shadow ellipse on the floor at `g` (world), `rx` × `rz` metres. */
export const floorShadow = (p: Painter, c: YCam, g: V3, rx: number, rz: number, S: number, op = 60) => {
  const q = camPoint(c, g), u = camUnit(c, g);
  if (q) washAt(p, S, '#3b3226', op, ell(q[0], q[1], rx * u, rz * u, 18), 0.25, 0.3);
};

/** A tapered limb (skin tube) between two world points, radius `ra` -> `rb` (m), crisp fill + ink: the macro shins of B05-SH03. */
export const paintLimb = (p: Painter, c: YCam, a: V3, b: V3, ra: number, rb: number, col: string, S: number, ink = '#7a4a32') => {
  const A = camPoint(c, a), B = camPoint(c, b);
  if (!A || !B) return;
  const ua = camUnit(c, a), ub = camUnit(c, b), dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
  const pts: Pt[] = [[A[0] + nx * ra * ua, A[1] + ny * ra * ua], [B[0] + nx * rb * ub, B[1] + ny * rb * ub], [B[0] - nx * rb * ub, B[1] - ny * rb * ub], [A[0] - nx * ra * ua, A[1] - ny * ra * ua]];
  hardFill(p, S, col, pts);
  hardFill(p, S + 1, col, ell(A[0], A[1], ra * ua, ra * ua, 16));
  inkLine(p, S + 2, [pts[0], pts[1]], {closed: false, weight: 2, color: ink, curve: 0.2});
  inkLine(p, S + 3, [pts[3], pts[2]], {closed: false, weight: 2, color: ink, curve: 0.2});
};

/**
 * MILD-KNEEL (B05-SH02 end, B05-SH03), facing +z on the flat steps: RIGHT knee down on flat step 2, LEFT foot planted forward (CL01 foot).
 * Board (0.32, 0, -0.55) / (0.12, 0, -0.06) put the RIGHT knee on her LEFT side (facing +z her RIGHT is -x) and the RIGHT shin across the
 * incline step-1 riser (z -0.8); built: LEFT ankle (0.12, 0.06, -0.11) as boarded (B05-SH03's foot), RIGHT knee (-0.08, 0.06, -0.40), RIGHT
 * ankle behind it (-0.08, 0.075, -0.71), toe at the riser line, pelvis (0.02, 0.371, -0.36) so the right thigh is one bone long (C-09).
 */
export const KNEEL = {facing: [0, 1] as [number, number], pelvis: [0.02, 0.371, -0.36] as V3, knee: [-0.08, 0.06, -0.4] as V3,
  ankR: [-0.08, 0.075, -0.71] as V3, toeR: [-0.08, 0.03, -0.8] as V3, ankL: [0.12, 0.06, -0.11] as V3};
/** The kneel legs (lengths kept; the RIGHT knee lands within a few mm of `KNEEL.knee`, measured in the QA log). */
export const kneelLegs = () => legsAt(KNEEL.pelvis, {ankle: KNEEL.ankR, toe: KNEEL.toeR, shadow: false, kneeShadow: true}, {ankle: KNEEL.ankL}, KNEEL.facing);
