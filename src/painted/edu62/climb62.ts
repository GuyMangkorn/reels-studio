import {armBones, type CastDef, type FigAnchors} from '../kit/cast';
import {ell, washAt} from '../kit/draw';
import {mittenThumbSide} from '../kit/hand-gestures';
import {charBasis, paintInteractFigureAt, shoulderWorld, solveArmIK3D, standingHipHeight, type InteractFigureOpts, type Leg3D, type ReachTarget3D} from '../kit/interact-3d';
import {type Arm} from '../kit/cast';
import {type Painter} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {paintFigureAt} from '../kit/figure-at';
import {mildBag, MILD, paintFlipFlopFoot, SKIN_MILD} from './cast62';

// EDU-EP62-SHORT K0 kit proof (Boss W5.2, 4 Dec 2026; EDU-EP62-BOARD-R3 D1, D4). Episode code, not `src/painted/kit/` (shared painted code
// is frozen after the look lock); kit intake candidates `new: stair-climb walk`, `new: march-surge`, `new: one-step yank` (KIT-P01) once the
// episode ships. One gait engine for all three:
//   - footsteps in the STEP FRAME of a flight (`Flight62`; a running flight carries the frame up its incline at `carry` m/s, so a planted
//     foot rides its tread and slides 0 m against it), each step = {side, lift frame, land frame, foot point, clearance};
//   - `gaitAt` eases the swing foot along an arc that clears the next nosing, puts the pelvis over the weighted feet and lowers it until
//     neither leg is longer than its bones (thigh and shin constant, AN04), and solves each knee two-bone toward the facing (AN05);
//   - `paintClimber` draws the figure through kit `paintInteractFigureAt`: front, three-quarter and profile lenses get the 3D legs with
//     figure-scale flip-flops (D4, `paintFlipFlopFoot` per foot, the thong strap included); the back view keeps the kit back legs and steps
//     them with `footLift` (the 3D legs cannot hide the back card's own legs without a kit change), plus a contact shadow per planted foot.
// Arms swing opposite the legs from the same gait (3D reach from the world shoulder), or follow explicit world targets (rail grips).

export type Flight62 = {zA: number; dz: number; riser: number; carry: number};
/** RUN flight (brief "RUN flight"): level 0 = the top flat (tread centre z 4.6), level -k = incline step k (y -0.231 k); steps run up (-z) at
 *  0.5 m/s horizontal (rib offset 0.5 m/s mod 0.40, the set's `runSteps`). STOP flight: level -1 = flat step 1 (z -0.2), 0 = flat step 2,
 *  k = incline step k (y 0.235 k). */
export const RUN62: Flight62 = {zA: 4.6, dz: -0.4, riser: 0.231, carry: 0.5};
export const STOP62: Flight62 = {zA: -0.6, dz: -0.4, riser: 0.235, carry: 0};
/** Tread centre of level `m` in the step frame (no clamp: the frame is an endless conveyor; world clamps are the set's). */
export const levelPt = (F: Flight62, m: number, x: number): V3 => [x, F.carry > 0 ? F.riser * m : F.riser * Math.max(0, m), F.zA + F.dz * m];
/** Step frame -> world at world time `t` (s): the running steps' translation along the incline. */
export const carryV = (F: Flight62, t: number): V3 => { const d = F.carry * t; return [0, (d * F.riser) / Math.abs(F.dz), -d]; };
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const lerpV = (a: V3, b: V3, u: number): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
const c01 = (u: number) => Math.min(1, Math.max(0, u));
const sstep = (u: number) => { const v = c01(u); return v * v * (3 - 2 * v); };

export type FootStep = {side: 'r' | 'l'; lift: number; land: number; at: V3; clear?: number; march?: boolean};
export type GaitOpts = {def?: CastDef; facing: [number, number]; flex?: number; ramp?: number};
export type Gait = {r: V3; l: V3; swingR: number; swingL: number; hip: V3; at: V3; legs: [Leg3D, Leg3D]; fwdR: number; drop: number};

/** Foot point (tread contact under the ankle) of one side at `local`, and its swing progress (-1 = planted). */
const footAt = (steps: FootStep[], side: 'r' | 'l', start: V3, local: number): {p: V3; s: number; since: number; march: boolean} => {
  let prev = start, since = 99;
  for (const st of steps) {
    if (st.side !== side) continue;
    if (local < st.lift) return {p: prev, s: -1, since, march: false};
    if (local < st.land) {
      const s = (local - st.lift) / (st.land - st.lift), m = !!st.march;
      // march: the knee comes up first (thigh to about horizontal), then the foot goes forward and down onto the tread
      const h = m ? sstep(s / 0.45) * (1 - sstep((s - 0.55) / 0.45)) : Math.sin(Math.PI * s);
      const fwd = m ? sstep((s - 0.2) / 0.7) : sstep(s);
      const up = m ? sstep((s - 0.3) / 0.6) : 1 - (1 - s) ** 2;
      const p: V3 = [lerp(prev[0], st.at[0], fwd), lerp(prev[1], st.at[1], up) + (st.clear ?? 0.13) * h, lerp(prev[2], st.at[2], fwd)];
      return {p, s, since: 0, march: m};
    }
    prev = st.at; since = local - st.land;
  }
  return {p: prev, s: -1, since, march: false};
};

/** Two-bone knee toward `pole` (unit, the facing): thigh `L1`, shin `L2`; the ankle is pulled in if out of reach. */
const knee2 = (H: V3, A: V3, L1: number, L2: number, pole: V3): {knee: V3; ankle: V3} => {
  let d = sub(A, H), dl = len(d);
  const maxL = (L1 + L2) * 0.999;
  if (dl > maxL) { A = add(H, mul(d, maxL / dl)); d = sub(A, H); dl = maxL; }
  const dir = mul(d, 1 / dl), a = (L1 * L1 - L2 * L2 + dl * dl) / (2 * dl), h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  const pd = sub(pole, mul(dir, pole[0] * dir[0] + pole[1] * dir[1] + pole[2] * dir[2])), pl = len(pd) || 1;
  return {knee: add(add(H, mul(dir, a)), mul(pd, h / pl)), ankle: A};
};

/**
 * The gait at `local` in the step frame: feet from `steps` (each side starts at `start.r` / `start.l`), pelvis over the weighted planted feet
 * (`ramp` frames to take the weight after a landing), hip height = standing hip − `flex`, lowered until both legs reach (bone lengths kept).
 */
export const gaitAt = (steps: FootStep[], start: {r: V3; l: V3}, local: number, o: GaitOpts): Gait => {
  const def = o.def ?? MILD, {fwd, right} = charBasis(o.facing), up: V3 = [0, 1, 0];
  const hipH = standingHipHeight(def), ankH = 0.06, L1 = (hipH - ankH) * 0.5, L2 = L1, ramp = o.ramp ?? 5;
  const R = footAt(steps, 'r', start.r, local), Lf = footAt(steps, 'l', start.l, local);
  // the weight leaves a lifting foot over its first 35 % of swing and comes onto a landed one over `ramp` frames: the pelvis never jumps
  const w = (f: typeof R) => (f.s >= 0 ? 1 - c01(f.s / 0.35) : Math.max(0.05, c01(f.since / ramp)));
  let wr = w(R), wl = w(Lf);
  if (wr + wl === 0) { wr = 1; wl = 1; }
  const baseY = (R.p[1] * wr + Lf.p[1] * wl) / (wr + wl);
  const mid = lerpV(R.p, Lf.p, 0.5), wsum = wr + wl;
  // pelvis between the feet midpoint and the weighted support (weights ramp after each landing, so it never jumps), then clamp the height
  const sx = (R.p[0] * wr + Lf.p[0] * wl) / wsum, sz = (R.p[2] * wr + Lf.p[2] * wl) / wsum;
  const px = lerp(mid[0], sx, 0.6), pz = lerp(mid[2], sz, 0.6);
  let hipY = baseY + hipH - (o.flex ?? 0.03);
  const ankle = (f: V3): V3 => add(add(f, mul(fwd, -0.02)), mul(up, ankH));
  const hipOf = (s: 1 | -1, y: number): V3 => add([px, y, pz], mul(right, s * 0.105));
  for (const [f, s] of [[R.p, 1], [Lf.p, -1]] as const) {
    const A = ankle(f), H = hipOf(s, 0), dh = Math.hypot(A[0] - H[0], A[2] - H[2]), maxL = (L1 + L2) * 0.985;
    if (dh < maxL) hipY = Math.min(hipY, A[1] + Math.sqrt(maxL * maxL - dh * dh));
  }
  const drop = baseY + hipH - hipY;
  const leg = (f: V3, s: 1 | -1, side: 'r' | 'l', planted: boolean): Leg3D => {
    const H = hipOf(s, hipY), {knee, ankle: A} = knee2(H, ankle(f), L1, L2, fwd);
    return {side, hip: H, knee, ankle: A, toe: add(add(A, mul(fwd, 0.16)), mul(up, -0.025)), shadow: planted};
  };
  const fwdR = c01(0.5 + ((R.p[0] - Lf.p[0]) * fwd[0] + (R.p[2] - Lf.p[2]) * fwd[2]) / 0.8) * 2 - 1;
  return {r: R.p, l: Lf.p, swingR: R.s, swingL: Lf.s, hip: [px, hipY, pz], at: [px, hipY - hipH, pz],
    legs: [leg(R.p, 1, 'r', R.s < 0), leg(Lf.p, -1, 'l', Lf.s < 0)], fwdR, drop};
};

/** Footsteps for a steady climb: footfall k lands on level `m0 + k` at local `f0 + k·P`, sides alternating from `first`; each lift starts
 *  `dbl`·P after the other foot's landing (double support). Feet `±0.1` m from `x`. */
export const climbSteps = (F: Flight62, o: {x: number; m0: number; f0: number; P: number; first: 'r' | 'l'; k0?: number; k1: number; dbl?: number; clear?: number; march?: boolean}) => {
  const side = (k: number): 'r' | 'l' => ((k % 2) + 2) % 2 === 0 ? o.first : o.first === 'r' ? 'l' : 'r';
  const off = (s: 'r' | 'l') => (s === 'r' ? 0.1 : -0.1), dbl = o.dbl ?? 0.18, k0 = o.k0 ?? -1;
  const steps: FootStep[] = [];
  for (let k = k0 + 1; k <= o.k1; k++) {
    const s = side(k), land = o.f0 + k * o.P; // the lift of footfall k starts dbl·P after footfall k-1 lands
    steps.push({side: s, lift: land - o.P + dbl * o.P, land, at: levelPt(F, o.m0 + k, o.x + off(s)), clear: o.clear, march: o.march});
  }
  const start = {r: levelPt(F, o.m0 + (side(k0) === 'r' ? k0 : k0 - 1), o.x + 0.1), l: levelPt(F, o.m0 + (side(k0) === 'l' ? k0 : k0 - 1), o.x - 0.1)};
  return {steps, start};
};

/** Level of footfall 0 so the pelvis passes world z `zWorld` at `local` (world time `tSec`), rounded to a whole tread. */
export const m0For = (F: Flight62, zWorld: number, local: number, f0: number, P: number, tSec: number) =>
  Math.round((zWorld - carryV(F, tSec)[2] - F.zA) / F.dz + 0.5 - (local - f0) / P);

/** Arm swing target (world wrist) from the shoulder: `a` −1..1 forward amount, `bend` 0 (straight hang) .. 1 (march pump, elbow 90°). */
export const swingHand = (def: CastDef, at: V3, facing: [number, number], side: 'r' | 'l', a: number, bend = 0.15, lean = 0): ReachTarget3D => {
  const sh = shoulderWorld(def, at, facing, side, {}, lean), {fwd, right} = charBasis(facing), s = side === 'r' ? 1 : -1;
  const [b1, b2] = armBones(def);
  const th = a * (0.42 + 0.5 * bend) + lean * 0.6, L = (b1 + b2) * (0.93 - 0.3 * bend);
  const to = add(add(add(sh, mul(fwd, Math.sin(th) * L)), [0, -Math.cos(th) * L + 0.12 * bend * Math.max(0, a), 0]), mul(right, s * 0.05));
  // `pole` is a direction for the kit IK (reachWorldArm), not a point: the elbow points back and down, a little out
  const pole = add(mul(fwd, -(0.3 + 0.3 * bend)), add([0, -(0.8 - 0.3 * bend), 0], mul(right, s * 0.15)));
  const ts = mittenThumbSide(side === 'r' ? 'right' : 'left', 'back');
  return {to, pole, hand: bend > 0.5 ? {fist: ts} : {open: ts}};
};

/** MILD with skin "shoes" for the 3D legs (the flip-flop is painted over each foot by `paintFlipFlopFoot`). */
export const MILD_BARE: CastDef = {...MILD, outfit: {...MILD.outfit, shoes: SKIN_MILD}};

export type ClimberOpts = Omit<InteractFigureOpts, 'at' | 'legs3D' | 'facing' | 't'> & {
  gait: Gait; facing: [number, number]; global: number; carry?: V3;
  /** Lens sees her back (back or back three-quarter): kit back legs stepped with `footLift` instead of the 3D legs. */
  back?: boolean;
  /** Draw the figure-scale flip-flops (D4); off for AUTO's feet in the back view. */
  flipFlops?: boolean; bag?: boolean; def?: CastDef;
  /** Mild's bag sideways swing in metres (screen x, `mildBag`; B04-SH06 F2-06: forward swing from behind), default 0. */
  bagSwing?: number;
};

/**
 * One climbing figure through `c`: the gait (step frame) moved by `carry` (world), 3D legs + flip-flops for front / profile lenses, kit back
 * legs with `footLift` for the back. Returns the anchors and the world feet (for the slide check) and the projected planted-foot points.
 */
export const paintClimber = (p: Painter, c: YCam, o: ClimberOpts) => {
  const g = o.gait, cv = o.carry ?? [0, 0, 0], W = (v: V3) => add(v, cv), def = o.def ?? MILD;
  const {fwd} = charBasis(o.facing);
  let anchors: FigAnchors | null;
  const held = (q: Painter, an: FigAnchors, uu: number) => { if (o.bag !== false && def === MILD) mildBag(q, an, uu, 62400, o.bagSwing ?? 0); o.held?.(q, an, uu); };
  if (o.back) {
    const base = Math.min(g.r[1], g.l[1]), at: V3 = W([g.at[0], base, g.at[2]]);
    for (const [f, sw] of [[g.r, g.swingR], [g.l, g.swingL]] as const) {
      if (sw >= 0) continue;
      const q = camPoint(c, W(f)), u = camUnit(c, W(f));
      if (q) washAt(p, 62950 + (f === g.r ? 0 : 1), '#3b3226', 60, ell(q[0], q[1], 0.11 * u, 0.035 * u, 14), 0.25, 0.3);
    }
    // no forwardLean from behind: it turns into `crouch`, and any crouch switches the kit back legs to the pose legs, which ignore `footLift`
    // (K0 v2: the yank and the surge showed straight legs); the effort reads from the head dropping (`headTilt` < 0) and the arms instead
    const r = paintInteractFigureAt(p, c, def, {...o, forwardLean: 0, at, facing: o.facing, t: o.global / 30 + 0.3, shadow: false, held,
      fig: {...o.fig, headTilt: (o.fig?.headTilt ?? 0) - (o.forwardLean ?? 0) * 0.6, footLift: {r: g.r[1] - base, l: g.l[1] - base}}});
    anchors = r.anchors;
  } else {
    const legs = g.legs.map((l) => ({...l, hip: W(l.hip), knee: W(l.knee), ankle: W(l.ankle), toe: W(l.toe)}));
    const r = paintInteractFigureAt(p, c, o.flipFlops === false ? def : def === MILD ? MILD_BARE : def, {...o, at: W(g.at), facing: o.facing, t: o.global / 30 + 0.3, legs3D: legs, held});
    anchors = r.anchors;
    if (o.flipFlops !== false) paintClimberFeet(p, c, o);
  }
  return {anchors, feet: {r: W(g.r), l: W(g.l)}, swing: {r: g.swingR, l: g.swingL}, drop: g.drop};
};

/** The figure-scale flip-flops of a front / profile climber alone (same seeds as `paintClimber`), far foot first, heel 0.05 behind the ankle's
 *  ground point. B04-SH01 repaints them over the GHOST in the layer pass, so the GHOST is masked below Mild's ankles (BOARD-R4 K0-06, CL01). */
export const paintClimberFeet = (p: Painter, c: YCam, o: Pick<ClimberOpts, 'gait' | 'carry' | 'facing'>) => {
  const cv = o.carry ?? [0, 0, 0], W = (v: V3) => add(v, cv), {fwd} = charBasis(o.facing);
  const legs = o.gait.legs.map((l) => ({...l, knee: W(l.knee), ankle: W(l.ankle)}));
  const order = legs.map((l, i) => ({l, i, d: Math.hypot(l.ankle[0] - c.x, l.ankle[2] - c.z)})).sort((a, b) => b.d - a.d);
  for (const {l, i} of order) {
    const foot: V3 = [l.ankle[0] - fwd[0] * 0.05, l.ankle[1] - 0.06, l.ankle[2] - fwd[2] * 0.05];
    const kq = camPoint(c, lerpV(l.knee, l.ankle, 0.8));
    paintFlipFlopFoot(p, c, foot, [fwd[0], fwd[2]], 62600 + i * 100, kq ?? undefined);
  }
};

/** A rider on a moving flight (BOARD-R4 K0-09): the tread level whose centre is nearest `z` at world time `t`. */
export const riderLevel = (F: Flight62, z: number, t: number) => Math.round((z - F.zA + F.carry * t) / F.dz);
/** A rider's ground point on tread level `m` at world time `t` (the tread carried by `carryV`, no gait). */
export const riderAt = (F: Flight62, m: number, x: number, t: number): V3 => add(levelPt(F, m, x), carryV(F, t));

/** Standing 3D legs (both feet planted at `r` / `l` world points) for a front or profile lens, so the flip-flops show (D4). */
export const standGait = (r: V3, l: V3, facing: [number, number], def: CastDef = MILD, flex = 0.03): Gait =>
  gaitAt([], {r, l}, 0, {def, facing, flex});

/**
 * A painted arm from the world shoulder to a world target (3D two-bone IK on `armBones`), projected with plain `camPoint` for `fig.rArm` /
 * `fig.lArm`. Use instead of `reachR`/`reachL` in the back three-quarter views: kit `reachWorldArm` mirrors the projected targets there and
 * divides their offsets by the turn factor, which flung both of AUTO's arms out sideways in K0 v1-v2 (kit list KIT-EP62-02). Pair it with
 * `backQuarter: false, pitchCue: false` on the figure so the card is drawn in the view these points were projected for.
 */
export const armTo = (c: YCam, def: CastDef, at: V3, facing: [number, number], side: 'r' | 'l', t: ReachTarget3D, lean = 0): Arm | undefined => {
  const sh = shoulderWorld(def, at, facing, side, {}, lean), {fwd, right} = charBasis(facing), s = side === 'r' ? 1 : -1;
  const ik = solveArmIK3D(sh, t.to, t.pole ?? [s * right[0] * 0.45 - fwd[0] * 0.25, -0.85, s * right[2] * 0.45 - fwd[2] * 0.25], armBones(def));
  const W = camPoint(c, ik.wrist), E = camPoint(c, ik.elbow);
  return W && E ? {via: E, to: W, exact: true, ...t.hand} : undefined;
};

/** A RIDER (K0-09) through `c`: kit card in P01, hands relaxed, facing up the flight, standing on its tread (`riderAt`), no gait. */
export const paintRider = (p: Painter, c: YCam, def: CastDef, at: V3, global: number, seed: number) =>
  paintFigureAt(p, c, def, {at, facing: [0, -1], pose: 'P01', face: 'neutral', t: global / 30 + 0.7, seed});
