import {armBones, shoulderPoint, type Arm, type CastDef, type FigPose} from '../kit/cast';
import {hipAnchor} from '../kit/figure-at';
import {mittenThumbSide} from '../kit/hand-gestures';
import type {FaceState} from '../kit/head';
import {charBasis, shoulderWorld, solveArmIK3D, standingHipHeight, type ReachTarget3D} from '../kit/interact-3d';
import {type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {gaitAt, type FootStep, type Gait} from '../edu62/climb62';
import {camPoint, type YCam} from '../kit/ycam';
import {type CrewMember} from './crew63';
import {nosingY, TREAD} from './set-stairs';
import {easeOut, keysAt, mix, seg} from './shots63';

// EDU-EP63-SHORT K0 motions (Boss W5.2, 5 Dec 2026; EDU-EP63-BOARD-R3 batch K0, D2). Episode code, not `src/painted/kit/` (shared painted
// code is frozen after the look lock); kit-intake candidates once the episode ships (KIT-P01): `rope-lower`, `point-own-legs`, `hand-on-back`,
// `eye-roll`, the backward stair walk and the x-flight stair gait. Every motion is a pure function of the shot-local frame (direct-seekable).
//   - Stairs: footsteps on SET-STAIRS (+x down the flight, tread k top y -0.17k) through the EDU-EP62 gait engine (`climb62.ts` `gaitAt`:
//     planted feet do not move in world space, pelvis over the weighted feet, thigh and shin constant, knees toward the facing). That module is
//     imported, not copied (third episode-level use would be the kit-intake trigger; EP62 is shipped, so its code is stable).
//   - Arms: world targets solved from the world shoulder (`armTo`, 3D two-bone on `armBones`) or 2D two-bone in px (`ik2`), never a free `via`,
//     so every arm keeps its bone lengths on every frame (AN04).

// ------------------------------------------------------------------ shared helpers
/** 2D two-bone elbow from shoulder `s` to wrist `w` (px) with bones `l1`, `l2`; `bend` +1 puts the elbow on the screen-right side of s->w. */
export const ik2 = (s: Pt, w: Pt, l1: number, l2: number, bend: 1 | -1): {via: Pt; to: Pt; ratio: number} => {
  let dx = w[0] - s[0], dy = w[1] - s[1], d = Math.hypot(dx, dy);
  const max = (l1 + l2) * 0.995;
  if (d > max) { dx *= max / d; dy *= max / d; d = max; }
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a)), ux = dx / d, uy = dy / d;
  // screen right of the direction (ux, uy) is (-uy, ux) in y-down px
  const via: Pt = [s[0] + ux * a - bend * uy * h, s[1] + uy * a + bend * ux * h];
  return {via, to: [s[0] + dx, s[1] + dy], ratio: (Math.hypot(via[0] - s[0], via[1] - s[1]) + Math.hypot(s[0] + dx - via[0], s[1] + dy - via[1])) / (l1 + l2)};
};
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];

// ------------------------------------------------------------------ new: hand-on-back
/**
 * `new: hand-on-back` (B03-SH02, B03-SH03, B05-SH01): the hand flat on the lower back, the wrist 0.14 m behind the pelvis at belt height and
 * 0.07 m to that side, the elbow back and out. World target for `armTo` / `reachR` (3D legs) from the figure's ground point and facing.
 * Hand line: open mitten, palm toward the body, so the picture shows its back or edge (`mittenThumbSide(side, 'back')`).
 */
export const handOnBack = (def: CastDef, at: V3, facing: [number, number], side: 'r' | 'l', o: {drop?: number; lean?: number} = {}): ReachTarget3D => {
  const {fwd, right} = charBasis(facing), s = side === 'r' ? 1 : -1, hipY = standingHipHeight(def) - (o.drop ?? 0);
  const to = add(add(add(at, [0, hipY + 0.07, 0]), mul(fwd, -0.15 - 0.25 * (o.lean ?? 0))), mul(right, s * 0.07));
  const pole = add(add(mul(fwd, -0.7), mul(right, s * 0.55)), [0, -0.15, 0]);
  return {to, pole, hand: {open: mittenThumbSide(side === 'r' ? 'right' : 'left', 'back')}};
};

// ------------------------------------------------------------------ new: point-own-legs (front view, figure scale)
/**
 * `new: point-own-legs` (B05-SH02 from local 46, held into B05-SH03): from hands on the hips (k 0, the P09 read, authored here so the blend
 * has one chain) to both hands pointing down at the own thighs (k 1): wrists at the hip line in front of each thigh, elbows bent out, the
 * mitten fingers hanging down onto the thigh (K0 v1: wrists 0.13 m down read as arms hanging; v2: wrists 0.055 m out met at the crotch),
 * open mittens with the fingers down showing the back (figure scale: no drawn index finger, UT14). Arms solved two-bone in px from the
 * kit shoulder (`ik2`, bones from `armBones`), the wrist travelling on an outward arc. Front view only (the shots that use it).
 */
export const pointOwnLegs = (def: CastDef, g: Pt, u: number, body: Partial<FigPose>, k: number): {rArm: Arm; lArm: Arm; ratio: number} => {
  const b = {...body, view: 'front' as const}, hip = hipAnchor(def, g, u, b), [bu, bf] = armBones(def), kk = Math.min(1, Math.max(0, k));
  const arm = (side: 'r' | 'l'): {a: Arm; ratio: number} => {
    const sd = side === 'r' ? -1 : 1, sh = shoulderPoint(def, g, u, b, side);
    const hipW: Pt = [hip[0] + sd * 0.2 * u, hip[1] - 0.03 * u], pt: Pt = [hip[0] + sd * 0.12 * u, hip[1] + 0.0 * u];
    const w: Pt = [mix(hipW[0], pt[0], kk) + sd * 0.05 * u * Math.sin(Math.PI * kk), mix(hipW[1], pt[1], kk)];
    const s = ik2(sh, w, bu * u, bf * u, sd > 0 ? -1 : 1);
    const nm = side === 'r' ? 'right' : 'left';
    return {a: {to: s.to, via: s.via, exact: true, ...(kk < 0.5 ? {fist: mittenThumbSide(nm, 'back')} : {open: mittenThumbSide(nm, 'back')})}, ratio: s.ratio};
  };
  const r = arm('r'), l = arm('l');
  return {rArm: r.a, lArm: l.a, ratio: Math.max(r.ratio, l.ratio)};
};
/** B05-SH02 point blend: hands on hips to local 46, the point lands on "ไม่ปวด" at local 58 with a small overshoot, held. */
export const pointK = (local: number) => keysAt(local, [[46, 0], [56, 1.06], [60, 1]]);

// ------------------------------------------------------------------ new: eye-roll
/**
 * `new: eye-roll` (B05-SH03): the pupils travel up on an arc to the side and stay rolled up at the top of the eye; the brow goes flat, the
 * mouth stays shut (she is not speaking). `a` start, `b` rolled-up frame (shot-local).
 */
export const eyeRoll = (local: number, a = 11, b = 32): Partial<FaceState> => {
  // K0 v1 dropped the lids to `half` past mid-roll: under her glasses the half lids with the pupils up read as shut eyes; the lids stay open
  const u = seg(local, a, b);
  if (u <= 0) return {look: [0.1, 0.25]};
  return {look: [0.1 + 0.6 * Math.sin(Math.PI * Math.min(1, u * 1.15)) + 0.2 * u, mix(0.25, -1, u)], eyes: 'dot', brow: u > 0.5 ? 'flat' : undefined, mouth: 'flat'};
};

// ------------------------------------------------------------------ squats (Jae Muay deeper and slower, VD63-06)
/** B02-SH01 front crouch: Jae Muay down from "ป๋อง" (local 15) to the bottom on "หกสิบ" (local 73), held. */
export const jaeCrouchB0201 = (local: number) => keysAt(local, [[15, 0], [73, 0.9]]);
/** Pong's shallow fast front bob (B02-SH01, B05-SH02): crouch 0 <-> 0.40, bottoms every `period` frames from `first`. */
export const pongBob = (local: number, first = 8, period = 15, depth = 0.4) => depth * 0.5 * (1 - Math.cos((2 * Math.PI * (local - first)) / period + Math.PI)) ;
/** B02-SH03 profile squat 0.90 + bend 0.30 held, rising from local 85 (the K0 proof runs the rise to local 125: standing). */
export const jaeSideSquat = (local: number) => ({squat: keysAt(local, [[85, 0.9], [125, 0]]), bend: keysAt(local, [[85, 0.3], [112, 0.18], [125, 0.03]])});
/** Slow profile or front squat cycle (B04-SH03 behind Pong: down 0-58, bottom 58-70, up 70-99). */
export const jaeCycle = (local: number, k: readonly (readonly [number, number])[] = [[0, 0], [58, 0.9], [70, 0.9], [99, 0]]) => keysAt(local, k);

// ------------------------------------------------------------------ new: rope-lower (B03-SH01)
/** Rope from the door handle (B03-SH01 staging) toward the grips; `ropeY(z)` is its height on the taut run. */
export const ROPE_HANDLE: V3 = [0.02, 1.0, 1.06];
const ropeY = (z: number) => 0.95 + ((z - 0.28) * 0.05) / 0.78;
const ropeX = (z: number) => 0.0 + ((z - 0.28) * 0.02) / 0.78;
/**
 * `new: rope-lower`: Pong lowers onto the throne hand over hand. Profile squat 0.30 -> 0.50 over local 0-80, held; lean -0.20 (back).
 * Regrips every 10 f from local 2, alternating hands (even: the near RIGHT hand, odd: the far LEFT): the moving hand lifts 0.04 m off the
 * rope and re-grips 0.09 m further along it (z 0.22 -> 0.31) over 6 f, then pulls back to 0.22 over the next 14 f while the other hand
 * moves; the big regrip at local 62 ("โหนเชือก") reaches to z 0.32 with a 0.07 m lift. Hands stay within z 0.20-0.32.
 * Returns the squat, lean, both wrist targets (world, on the rope) and the rope polyline (handle -> front hand -> back hand -> slack tail).
 */
export const ropeLower = (local: number) => {
  const zOf = (side: 'r' | 'l') => {
    // regrips of this side at 2 + 10k (k even: r, odd: l)
    const first = side === 'r' ? 2 : 12, k = Math.floor((local - first) / 20), t0 = first + 20 * k;
    if (local < first) return {z: side === 'r' ? 0.22 : 0.27, lift: 0};
    const big = t0 === 62, zf = big ? 0.32 : 0.31, u = local - t0;
    if (u < 6) { const e = seg(u, 0, 6); return {z: mix(0.22, zf, e), lift: (big ? 0.07 : 0.04) * Math.sin(Math.PI * Math.min(1, u / 6))}; }
    return {z: mix(zf, 0.22, seg(u, 6, 20)), lift: 0};
  };
  const r = zOf('r'), l = zOf('l');
  const grip = (g: {z: number; lift: number}, dx: number): V3 => [ropeX(g.z) + dx, ropeY(g.z) + g.lift, g.z];
  const R = grip(r, -0.025), L = grip(l, 0.03);
  const onR = r.lift < 0.002, onL = l.lift < 0.002;
  const held = [onR ? R : null, onL ? L : null].filter(Boolean) as V3[];
  const front = held.sort((a, b) => b[2] - a[2]), back = front[front.length - 1] ?? R;
  const tail: V3[] = [back, [back[0], back[1] - 0.12, back[2] - 0.05], [back[0] + 0.02, back[1] - 0.3, back[2] - 0.06], [back[0] + 0.03, back[1] - 0.42, back[2] - 0.02]];
  return {squat: keysAt(local, [[0, 0.3], [80, 0.5]]), lean: -0.2, r: R, l: L, rope: [ROPE_HANDLE, ...front, ...tail.slice(1)] as V3[]};
};

// ------------------------------------------------------------------ stairs (SET-STAIRS: +x down, tread k top y -0.17k)
/** Foot point (tread contact) at horizontal x on the flight or a landing, `side` offset 0.1 m along the figure's right. */
export const stairFoot = (x: number, z: number, facing: [number, number], side: 'r' | 'l'): V3 => {
  const {right} = charBasis(facing), s = side === 'r' ? 0.1 : -0.1;
  return [x + right[0] * s, nosingY(x), z + right[2] * s];
};
/** Tread k centre x (k 1..11; 0 = the top landing edge cell, 12+ = the bottom landing). */
export const treadX = (k: number) => TREAD * (k - 0.5);
export type StairWalk = {steps: FootStep[]; start: {r: V3; l: V3}; facing: [number, number]; z: number};
/** Footfalls `[landFrame, x, side]` (lift `dbl`·P after the other foot's landing, i.e. `land - P + dbl·P`), feet starting at `start`. */
export const stairWalk = (facing: [number, number], z: number, start: {r: number; l: number}, falls: [number, number, 'r' | 'l'][], P: number, o: {dbl?: number; clear?: number} = {}): StairWalk => ({
  facing, z,
  start: {r: stairFoot(start.r, z, facing, 'r'), l: stairFoot(start.l, z, facing, 'l')},
  steps: falls.map(([land, x, side]) => ({side, lift: land - P + (o.dbl ?? 0.18) * P, land, at: stairFoot(x, z, facing, side), clear: o.clear ?? 0.1})),
});
export const walkAt = (w: StairWalk, local: number, def: CastDef, flex = 0.03): Gait => gaitAt(w.steps, w.start, local, {def, facing: w.facing, flex});

/** B03-SH02 Pong backs down (faces up the flight, -x): the trailing LEFT foot joins him on tread 3 at local 3, then RIGHT tread 4 at 24,
 *  LEFT tread 5 at 45, RIGHT tread 6 at 66 (one per 21 f), held to the cut. Steps are lowered toward the back of each tread (+0.03 m). */
export const PONG_BACK_B0302 = stairWalk([-1, 0], 0.25, {r: treadX(3) + 0.03, l: treadX(2) + 0.03},
  [[3, treadX(3) - 0.02, 'l'], [24, treadX(4) + 0.03, 'r'], [45, treadX(5) + 0.03, 'l'], [66, treadX(6) + 0.03, 'r']], 21, {dbl: 0.3, clear: 0.07});
/** B03-SH02 Jae Muay trots down forwards (+x) at 10 f a step (C1): RIGHT tread 1 at local 4, LEFT tread 2 at 14 ... LEFT tread 8 at 74, RIGHT
 *  lifting toward tread 9 at the cut. Starts with LEFT on the top landing edge, RIGHT behind it mid-swing. */
export const JAE_TROT_B0302 = stairWalk([1, 0], -0.2, {r: -0.405, l: -0.135},
  [1, 2, 3, 4, 5, 6, 7, 8, 9].map((k): [number, number, 'r' | 'l'] => [4 + 10 * (k - 1), treadX(k), k % 2 ? 'r' : 'l']), 10, {dbl: 0.15, clear: 0.08});
/** B05-SH01 Jae Muay's talking stroll (C2): 18 f a step, RIGHT tread 9 at local 3, LEFT 10 at 21, RIGHT 11 at 39, LEFT onto the bottom landing at
 *  57 (x 3.18), then 0.40 m steps on the landing at 75, 93, 111, 129. Starts with LEFT on tread 8, RIGHT on tread 7 mid-swing. */
export const JAE_STROLL_B0501 = stairWalk([1, 0], -0.2, {r: treadX(7), l: treadX(8)},
  [[3, treadX(9), 'r'], [21, treadX(10), 'l'], [39, treadX(11), 'r'], [57, 3.18, 'l'], [75, 3.58, 'r'], [93, 3.98, 'l'], [111, 4.38, 'r'], [129, 4.78, 'l'], [147, 5.18, 'r']], 18, {dbl: 0.2, clear: 0.08});

/** Rail grip (LEFT hand on the near rail, B03-SH02/SH03, B05-SH01): world point on the rail 0.10 m up-flight of the pelvis. */
export const railGrip = (pelvisX: number): ReachTarget3D => {
  const x = pelvisX - 0.1;
  return {to: [x, -0.63 * x + 0.9 + 0.035, 0.6 - 0.04], pole: [0.1, -0.8, 0.5], hand: {fist: mittenThumbSide('left', 'back')}};
};
/** Painted arm for a world target, for the kit card path: 3D two-bone on `armBones` from the world shoulder of the posed body (`body`: the
 *  card's crouch, so the shoulder the IK starts from is the one the card draws), projected with `camPoint` (`exact`). Returns the arm and
 *  the world wrist and elbow (for the bone check). Unlike `climb62.ts` `armTo`, the body pose reaches the shoulder. */
export const worldArm = (c: YCam, def: CastDef, at: V3, facing: [number, number], side: 'r' | 'l', t: ReachTarget3D, body: Partial<FigPose> = {}, lean = 0): Arm | undefined => {
  const sh = shoulderWorld(def, at, facing, side, body as never, lean), {fwd, right} = charBasis(facing), s = side === 'r' ? 1 : -1;
  const ik = solveArmIK3D(sh, t.to, t.pole ?? [s * right[0] * 0.45 - fwd[0] * 0.25, -0.85, s * right[2] * 0.45 - fwd[2] * 0.25], armBones(def));
  const W = camPoint(c, ik.wrist), E = camPoint(c, ik.elbow);
  return W && E ? {via: E, to: W, exact: true, ...t.hand} : undefined;
};
/** World shoulder (for the reach and bone checks in the QA log). */
export const shoulderAt = (def: CastDef, at: V3, facing: [number, number], side: 'r' | 'l', lean = 0) => shoulderWorld(def, at, facing, side, {}, lean);

// ------------------------------------------------------------------ crew walk-in (B04-SH04)
/** Toy walk cycle length: the kit walk covers 1.1 m per cycle for a 1.7 m person; the crew is drawn at scale 0.15. */
const CREW_CYCLE = 1.1 * 0.15;
const STATIONS: [number, CrewMember['act']][] = [[-0.12, 'carry'], [0.06, 'carry'], [0.26, 'reach'], [0.46, 'reach']];
/**
 * B04-SH04 crew walk-in (LF63-06 stations): the siren cart zips in from x -2.0 to its front at -0.23 (local 10 -> 36, ease out; it crosses the
 * frame edge on "ทีมซ่อม", local 23) with the rider on it; four walkers trot in behind it from x -1.6 (local 18 + 4j) to their stations by
 * local 50 + 3j, walk phase = distance / the toy cycle (no planted-foot slide by the kit relation), stride easing to 0 on arrival; the two
 * tapers turn front and reach 3 f after arriving. Returns the crew list for `paintCrew` and the cart x.
 */
export const crewAt = (local: number): {members: CrewMember[]; cartX: number; light: number} => {
  const cartX = keysAt(local, [[10, -2.0], [36, -0.23]], easeOut);
  const members: CrewMember[] = STATIONS.map(([sx, act], j) => {
    const a = 18 + 4 * j, b = 50 + 3 * j, x = keysAt(local, [[a, -1.6], [b, sx]], easeOut), moving = local < b;
    const v = Math.abs(keysAt(local + 0.5, [[a, -1.6], [b, sx]], easeOut) - keysAt(local - 0.5, [[a, -1.6], [b, sx]], easeOut));
    if (act === 'reach' && local >= b + 3) return {i: j, x, act: 'reach', facing: 'front'};
    return {i: j, x, act: 'carry', walk: moving ? (x + 1.6) / CREW_CYCLE : undefined, facing: 'right', speed: v} as CrewMember;
  });
  members.push({i: 4, x: cartX - 0.15, act: 'ride', facing: 'right'});
  return {members, cartX, light: (local / 30) * 1.4};
};
