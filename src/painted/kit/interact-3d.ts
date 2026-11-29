// General 2.5D character-to-3D-object interaction helpers for the painted 3D camera:
//   1. `paintSandwich` + `splitSides` — split 3D furniture/props into back / actor / front depth passes.
//   2. `paintLegs3D` + presets (`seatedLegs3D`, `stepLegs3D`, `kneelLegs3D`) — 3D-projected two-bone legs
//      (hip -> knee -> ankle -> toe) sorted far-to-near and styled from `CastDef.outfit`, paired with
//      `fig: { seated: true }` so the flat 2D legs are replaced by true 3D-depth legs across 0..90 deg.
//   3. `reachWorldArm` — 3D two-bone arm IK from the character's world shoulder to any 3D world point
//      (table bowl, doorknob, armrest, steering wheel, railing), projected with `Arm.exact: true`.
//   4. `paintInteractFigureAt` — unified entry point combining `paintFigureAt`, optional `legs3D`, and
//      optional 3D world hand targets (`reachR` / `reachL`).
import {BONE, bodyFrame, type Arm, type BodyFields, type CastDef, type FigAnchors, type FigPose} from './cast';
import {seatedGround} from './car-seat';
import {ell, hardFill, inkLine, limb, washAt} from './draw';
import {cardSquash, paintFigureAt, viewAtCam, type FigureAtOpts} from './figure-at';
import {mixColor, tintPainter, type Painter, type Pt} from './painter';
import {quarterGeo} from './quarter';
import type {V3} from './space';
import {camDist, camPoint, camUnit, type YCam} from './ycam';

const HEAD_M = 0.425; // matches H in cast.ts (4-head card)

const add3 = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul3 = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const len3 = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** Unit horizontal basis for a character facing `[fx, fz]` (+x right, +y up, +z front):
 *  `fwd` is facing direction, `right` is character's anatomical right (`[-fz, 0, fx]`), `up` is `[0, 1, 0]`. */
export const charBasis = (facing: [number, number]): {fwd: V3; right: V3; up: V3} => {
  const n = Math.hypot(facing[0], facing[1]) || 1;
  const fx = facing[0] / n, fz = facing[1] / n;
  return {fwd: [fx, 0, fz], right: [-fz, 0, fx], up: [0, 1, 0]};
};

/** Convert character-local `[right, up, forward]` metres to world coordinates around `origin`. */
export const localToWorld = (origin: V3, facing: [number, number], [r, u, f]: V3): V3 => {
  const {fwd, right} = charBasis(facing);
  return [
    origin[0] + r * right[0] + f * fwd[0],
    origin[1] + u,
    origin[2] + r * right[2] + f * fwd[2],
  ];
};

// ------------------------------------------------------------------------------------------------ 1. Depth sandwich

export type SandwichLayers = {
  /** 3D parts behind the character (e.g. backrest, seat cushion, far armrest, far door). */
  back?: (p: Painter, c: YCam) => void;
  /** The character (and any props attached to the character). */
  actor: (p: Painter, c: YCam) => void;
  /** 3D parts in front of the character (e.g. near armrest, table edge, steering wheel, counter lip). */
  front?: (p: Painter, c: YCam) => void;
};

/** Paint a 3D prop + character interaction in three explicit depth passes: back -> actor -> front. */
export const paintSandwich = (p: Painter, c: YCam, layers: SandwichLayers) => {
  layers.back?.(p, c);
  layers.actor(p, c);
  layers.front?.(p, c);
};

/** Given two symmetric side parts (`rightPart` on character's right, `leftPart` on character's left),
 *  return `{far, near}` ordered by camera distance so `far` paints in `back` and `near` in `front`. */
export const splitSides = <T>(
  c: YCam,
  origin: V3,
  facing: [number, number],
  rightPart: T,
  leftPart: T,
  halfSpan = 0.8,
): {far: T; near: T; nearSide: 'r' | 'l'} => {
  const rPt = localToWorld(origin, facing, [halfSpan, 0, 0]);
  const lPt = localToWorld(origin, facing, [-halfSpan, 0, 0]);
  const dr = camDist(c, rPt), dl = camDist(c, lPt);
  return dr <= dl ? {far: leftPart, near: rightPart, nearSide: 'r'} : {far: rightPart, near: leftPart, nearSide: 'l'};
};

// ------------------------------------------------------------------------------------------------ 2. 3D-projected legs

export type Leg3D = {
  side: 'r' | 'l';
  hip: V3;
  knee: V3;
  ankle: V3;
  toe: V3;
  /** Draw a soft contact shadow under the foot (default true). */
  shadow?: boolean;
  /** Draw a soft contact shadow under the knee (for kneeling; default false). */
  kneeShadow?: boolean;
};

export type SeatedStance = 'normal' | 'tuck' | 'brace' | 'spread';

export type SeatedLegsOpts = {
  /** Horizontal distance from hip to knee along `facing` (default 0.40 m). */
  seatDepth?: number;
  /** Floor height under the feet (default 0 m). */
  floorY?: number;
  /** Lateral hip half-spacing (default 0.105 m). */
  hipSpread?: number;
  /** Lateral knee half-spacing (default varies by `stance`). */
  kneeSpread?: number;
  /** Vertical drop from hip to knee (default 0.03 m). */
  kneeDrop?: number;
  /** Foot forward offset from knee (positive = feet further forward; default 0.02 m). */
  footForward?: number;
  /** Preset variation: `normal`, `tuck` (knees pinched, feet tucked back — C181 flinch), `brace` (tense), `spread`. */
  stance?: SeatedStance;
};

export type SeatedLegsResult = {
  legs: [Leg3D, Leg3D];
  /** World point on the lap (mid-thigh, just above the thighs) for placing a bowl, phone or hands. */
  lap: V3;
  kneeR: V3;
  kneeL: V3;
  footR: V3;
  footL: V3;
};

/** Build 3D seated legs for any `hip` and `facing`, returning the two legs plus lap/knee/foot world anchors. */
export const seatedLegs3D = (hip: V3, facing: [number, number], o: SeatedLegsOpts = {}): SeatedLegsResult => {
  const stance = o.stance ?? 'normal';
  const depth = o.seatDepth ?? (stance === 'tuck' ? 0.36 : 0.40);
  const floorY = o.floorY ?? 0;
  const hipHalf = o.hipSpread ?? 0.105;
  const kneeHalf = o.kneeSpread ?? (stance === 'tuck' ? 0.065 : stance === 'spread' ? 0.19 : stance === 'brace' ? 0.10 : 0.125);
  const kneeDrop = o.kneeDrop ?? (stance === 'tuck' ? -0.04 : 0.03);
  const footFwd = o.footForward ?? (stance === 'tuck' ? -0.08 : stance === 'brace' ? -0.04 : 0.02);
  const ankleY = floorY + 0.06;
  const toeY = floorY + 0.035;

  const makeLeg = (side: 'r' | 'l'): Leg3D => {
    const s = side === 'r' ? 1 : -1;
    const h = localToWorld(hip, facing, [s * hipHalf, 0, 0]);
    const k = localToWorld(hip, facing, [s * kneeHalf, -kneeDrop, depth]);
    const a: V3 = [
      localToWorld(hip, facing, [s * kneeHalf, 0, depth + footFwd])[0],
      ankleY,
      localToWorld(hip, facing, [s * kneeHalf, 0, depth + footFwd])[2],
    ];
    const t: V3 = [
      localToWorld(hip, facing, [s * (kneeHalf + 0.015), 0, depth + footFwd + 0.14])[0],
      toeY,
      localToWorld(hip, facing, [s * (kneeHalf + 0.015), 0, depth + footFwd + 0.14])[2],
    ];
    return {side, hip: h, knee: k, ankle: a, toe: t, shadow: true};
  };

  const legR = makeLeg('r'), legL = makeLeg('l');
  const lap = localToWorld(hip, facing, [0, 0.05 - kneeDrop * 0.5, depth * 0.55]);
  return {legs: [legR, legL], lap, kneeR: legR.knee, kneeL: legL.knee, footR: legR.ankle, footL: legL.ankle};
};

export type StepLegsOpts = {
  /** Character definition, used to match the torso's exact hip height (falls back to 0.76 m). */
  def?: CastDef;
  /** Which leg steps up onto the 3D object (default 'r'). */
  stepSide?: 'r' | 'l';
  /** Top height of the 3D step/box/curb (default 0.34 m). */
  stepHeight?: number;
  /** Forward reach of the stepped foot along `facing` (default 0.34 m). */
  stepForward?: number;
  /** Explicit hip height above ground (overrides `def`). */
  hipHeight?: number;
};

/** Standing hip height above ground for `def` (matches `bodyFrame(def, {view: 'front'}).hipV`). */
export const standingHipHeight = (def: CastDef): number => bodyFrame(def, {view: 'front'}).hipV;

/** Build 3D legs for standing with one foot stepped up onto a 3D box, curb or stair. */
export const stepLegs3D = (ground: V3, facing: [number, number], o: StepLegsOpts = {}): [Leg3D, Leg3D] => {
  const stepSide = o.stepSide ?? 'r';
  const stepH = o.stepHeight ?? 0.34;
  const stepF = o.stepForward ?? 0.34;
  const hipH = o.hipHeight ?? (o.def ? standingHipHeight(o.def) : 0.76);
  const baseY = ground[1];

  const makeLeg = (side: 'r' | 'l'): Leg3D => {
    const s = side === 'r' ? 1 : -1;
    const h = localToWorld(ground, facing, [s * 0.105, hipH, 0]);
    if (side === stepSide) {
      const k = localToWorld(ground, facing, [s * 0.12, Math.max(hipH * 0.85, stepH + 0.28), stepF * 0.9]);
      const a = localToWorld(ground, facing, [s * 0.12, stepH + 0.06, stepF]);
      const t = localToWorld(ground, facing, [s * 0.13, stepH + 0.035, stepF + 0.14]);
      return {side, hip: h, knee: k, ankle: a, toe: t, shadow: true};
    }
    const k = localToWorld(ground, facing, [s * 0.105, hipH * 0.52, -0.02]);
    const a = localToWorld(ground, facing, [s * 0.105, baseY + 0.06 - ground[1], -0.04]);
    const t = localToWorld(ground, facing, [s * 0.115, baseY + 0.035 - ground[1], 0.10]);
    return {side, hip: h, knee: k, ankle: a, toe: t, shadow: true};
  };

  return [makeLeg('r'), makeLeg('l')];
};

export type KneelLegsOpts = {
  /** Which knee is on the ground when half-kneeling; omit for both knees down. */
  downKnee?: 'r' | 'l';
  /** Hip height above ground (default 0.42 m). */
  hipHeight?: number;
};

/** Build 3D legs for kneeling (both knees down, or half-kneeling with one foot planted forward). */
export const kneelLegs3D = (ground: V3, facing: [number, number], o: KneelLegsOpts = {}): [Leg3D, Leg3D] => {
  const hipH = o.hipHeight ?? 0.42;
  const makeLeg = (side: 'r' | 'l'): Leg3D => {
    const s = side === 'r' ? 1 : -1;
    const h = localToWorld(ground, facing, [s * 0.105, hipH, 0]);
    const up = o.downKnee !== undefined && side !== o.downKnee;
    if (up) {
      const k = localToWorld(ground, facing, [s * 0.12, hipH + 0.02, 0.34]);
      const a = localToWorld(ground, facing, [s * 0.12, 0.06, 0.36]);
      const t = localToWorld(ground, facing, [s * 0.13, 0.035, 0.50]);
      return {side, hip: h, knee: k, ankle: a, toe: t, shadow: true};
    }
    const k = localToWorld(ground, facing, [s * 0.11, 0.06, 0.05]);
    const a = localToWorld(ground, facing, [s * 0.11, 0.06, -0.30]);
    const t = localToWorld(ground, facing, [s * 0.11, 0.035, -0.40]);
    return {side, hip: h, knee: k, ankle: a, toe: t, shadow: false, kneeShadow: true};
  };
  return [makeLeg('r'), makeLeg('l')];
};

/** Paint 3D-projected two-bone legs sorted far-to-near, matching `def.outfit` (pants, shorts, shoes, ink, optional tint). */
export const paintLegs3D = (
  p: Painter,
  c: YCam,
  def: CastDef,
  legs: readonly Leg3D[],
  o: {seed?: number; tint?: FigureAtOpts['tint']; /** Width multiplier for a card drawn larger than true size (default 1; EDU-EP51 trial 1.12). */ scale?: number;
    /** Round joints (default false = square-ended quads as before): each segment is a capsule (quad + end discs) whose strokes go under the
     *  fills, so only the outer edge of thigh + knee + shin keeps a line (no corner at the knee), and the foot is a rounded sock. */ round?: boolean;
    /** Paint only the knee cap and the top `partShin` (0..1) of the shin: a second pass over a torso card that covered the knees. */ kneesOnly?: number} = {},
) => {
  const W = o.scale ?? 1;
  const q = o.tint ? tintPainter(p, o.tint.to, o.tint.u, o.tint.mul ? {mul: o.tint.mul} : undefined) : p;
  const seed0 = (o.seed ?? def.seed) * 100 + 800;
  const sorted = legs
    .map((leg) => ({leg, d: camDist(c, mul3(add3(leg.hip, leg.knee), 0.5))}))
    .sort((a, b) => b.d - a.d);

  sorted.forEach(({leg}, idx) => {
    const far = sorted.length > 1 && idx === 0;
    const shade = (hex: string) => (far ? mixColor(hex, '#000000', 0.16) : hex);
    const pants = shade(def.outfit.pants);
    const shoes = shade(def.outfit.shoes);

    const hP = camPoint(c, leg.hip), kP = camPoint(c, leg.knee);
    const aP = camPoint(c, leg.ankle), tP = camPoint(c, leg.toe);
    if (!hP || !kP || !aP || !tP) return;

    const uh = camUnit(c, leg.hip) * W, uk = camUnit(c, leg.knee) * W, ua = camUnit(c, leg.ankle) * W;
    const s = seed0 + idx * 30;
    if (o.round || o.kneesOnly !== undefined) {
      const oc = mixColor(pants, '#1b1612', 0.6), ow = 2.4;
      const cap = (a: Pt, b: Pt, wa: number, wb: number): Pt[][] => [limb(a, b, wa, wb), ell(a[0], a[1], wa / 2, wa / 2, 16), ell(b[0], b[1], wb / 2, wb / 2, 16)];
      const shinTo: Pt = o.kneesOnly !== undefined ? [kP[0] + (aP[0] - kP[0]) * o.kneesOnly, kP[1] + (aP[1] - kP[1]) * o.kneesOnly] : aP;
      const shinW1 = o.kneesOnly !== undefined ? 0.095 * uk + (0.078 * ua - 0.095 * uk) * o.kneesOnly : 0.078 * ua;
      const shin = cap(kP, shinTo, 0.095 * uk, shinW1), thigh = o.kneesOnly !== undefined ? [ell(kP[0], kP[1], 0.052 * uk, 0.052 * uk, 16)] : cap(hP, kP, 0.115 * uh, 0.104 * uk);
      const foot = cap(aP, tP, 0.07 * ua, 0.06 * ua);
      if (leg.shadow !== false && o.kneesOnly === undefined) washAt(q, s, '#3b3226', 60, ell(tP[0], tP[1] + 0.012 * ua, 0.11 * ua, 0.042 * ua, 14), 0.25, 0.3);
      const parts = o.kneesOnly !== undefined ? [shin, thigh] : [foot, shin, thigh];
      if (o.kneesOnly !== undefined) {
        // second pass: fills only (the first pass already drew the outline; a stroke here would ring the knee and cut across the shin)
        hardFill(q, s + 64, mixColor(pants, '#000000', 0.08), limb(kP, shinTo, 0.095 * uk, shinW1));
        thigh.forEach((sh, j) => hardFill(q, s + 68 + j, pants, sh));
        return;
      }
      parts.forEach((g, i) => g.forEach((sh, j) => inkLine(q, s + 40 + i * 4 + j, sh, {color: g === foot ? mixColor(shoes, '#1b1612', 0.5) : oc, weight: g === foot ? 1.0 : ow})));
      if (o.kneesOnly === undefined) foot.forEach((sh, j) => hardFill(q, s + 60 + j, shoes, sh));
      shin.forEach((sh, j) => hardFill(q, s + 64 + j, mixColor(pants, '#000000', 0.08), sh));
      thigh.forEach((sh, j) => hardFill(q, s + 68 + j, pants, sh));
      return;
    }

    if (leg.shadow !== false) {
      washAt(q, s, '#3b3226', 60, ell(tP[0], tP[1] + 0.012 * ua, 0.11 * ua, 0.042 * ua, 14), 0.25, 0.3);
    }
    if (leg.kneeShadow) {
      washAt(q, s + 1, '#3b3226', 60, ell(kP[0], kP[1] + 0.02 * uk, 0.09 * uk, 0.036 * uk, 14), 0.25, 0.3);
    }

    // Shin (behind thigh when thigh comes toward camera, or sorted by depth)
    const drawShin = () => {
      if (def.outfit.shorts) {
        const at = (k: number): Pt => [kP[0] + (aP[0] - kP[0]) * k, kP[1] + (aP[1] - kP[1]) * k];
        const skinC = shade(def.head.skin);
        const sockC = shade(def.outfit.shorts.sock);
        const bare = limb(at(0.12), aP, 0.088 * uk, 0.068 * ua);
        hardFill(q, s + 2, skinC, bare);
        inkLine(q, s + 3, bare, {weight: 1.0});
        const sock = limb(at(0.84), aP, 0.072 * ua, 0.068 * ua);
        hardFill(q, s + 4, sockC, sock);
        inkLine(q, s + 5, sock, {weight: 1.0});
        const cuff = limb(kP, at(0.18), 0.098 * uk, 0.102 * uk);
        hardFill(q, s + 6, pants, cuff);
        inkLine(q, s + 7, cuff, {weight: 1.0});
      } else {
        const shin = limb(kP, aP, 0.095 * uk, 0.078 * ua);
        hardFill(q, s + 2, pants, shin);
        inkLine(q, s + 3, shin, {weight: 1.0});
      }
      const shoe = limb(aP, tP, 0.066 * ua, 0.052 * ua);
      hardFill(q, s + 8, shoes, shoe);
      inkLine(q, s + 9, shoe, {weight: 1.0});
    };

    const drawThigh = () => {
      const thigh = limb(hP, kP, 0.115 * uh, 0.104 * uk);
      hardFill(q, s + 10, pants, thigh);
      inkLine(q, s + 11, thigh, {weight: 1.0});
      const cap = ell(kP[0], kP[1], 0.054 * uk, 0.054 * uk, 14);
      hardFill(q, s + 12, pants, cap);
    };

    // Paint whichever of shin or thigh is farther from the camera first
    const dThigh = camDist(c, mul3(add3(leg.hip, leg.knee), 0.5));
    const dShin = camDist(c, mul3(add3(leg.knee, leg.ankle), 0.5));
    if (dShin >= dThigh) {
      drawShin();
      drawThigh();
    } else {
      drawThigh();
      drawShin();
    }
  });
};

// ------------------------------------------------------------------------------------------------ 3. 3D world-target arm reach

export type ReachTarget3D = {
  /** 3D world point the wrist reaches for (e.g. doorknob, table bowl, counter edge, lap). */
  to: V3;
  /** Optional elbow bend hint in world coordinates (default: outward + down + slightly back). */
  pole?: V3;
  /** Optional hand/arm styling flags passed straight through to `cast.ts` `Arm`. */
  hand?: Pick<Arm, 'fist' | 'open' | 'noThumb' | 'noHand' | 'flatFist' | 'onFlatFist' | 'over'>;
};

/** World-metre shoulder position for `def` placed at `at` facing `facing`. */
export const shoulderWorld = (
  def: CastDef,
  at: V3,
  facing: [number, number],
  side: 'r' | 'l',
  body: BodyFields = {},
): V3 => {
  const f = bodyFrame(def, {...body, view: 'front'});
  const HD = HEAD_M * (def.headScale ?? 1);
  const sw = def.outfit.shoulder * HD - 0.0255;
  const r = f.shV - 0.0255 - f.hip0;
  const shY = f.hipV + r * f.tScale;
  const s = side === 'r' ? 1 : -1;
  return localToWorld(at, facing, [s * sw, shY, 0]);
};

/** Solve 2-bone 3D arm IK (`BONE` = 0.26 m each) from shoulder `sh` to target `to`, bending toward `pole`. */
export const solveArmIK3D = (sh: V3, to: V3, pole: V3): {wrist: V3; elbow: V3; dist: number; reach: number} => {
  const L = BONE, max = 2 * L * 0.999;
  const d0 = sub3(to, sh), dist = len3(d0);
  const dir = mul3(d0, 1 / (dist || 1));
  const d = Math.min(dist, max);
  const wrist = add3(sh, mul3(dir, d));
  const pd = sub3(pole, mul3(dir, dot3(pole, dir)));
  const pl = len3(pd) || 1;
  const h = Math.sqrt(Math.max(0, L * L - (d / 2) * (d / 2)));
  const elbow = add3(add3(sh, mul3(dir, d / 2)), mul3(pd, h / pl));
  return {wrist, elbow, dist, reach: max};
};

/** Project a 3D world-target reach into a kit `Arm` (`exact: true`) for `paintFigureAt`. */
export const reachWorldArm = (
  def: CastDef,
  c: YCam,
  at: V3,
  facing: [number, number],
  side: 'r' | 'l',
  target: ReachTarget3D,
  body: BodyFields = {},
  pitchCue = true,
): {arm: Arm; wrist: V3; elbow: V3} | null => {
  const g = camPoint(c, at);
  if (!g) return null;
  const unit = camUnit(c, at);
  const sh = shoulderWorld(def, at, facing, side, body);
  const s = side === 'r' ? 1 : -1;
  const {fwd, right} = charBasis(facing);
  const defaultPole: V3 = [
    s * right[0] * 0.45 - fwd[0] * 0.25,
    -0.85,
    s * right[2] * 0.45 - fwd[2] * 0.25,
  ];
  const ik = solveArmIK3D(sh, target.to, target.pole ?? defaultPole);
  const W = camPoint(c, ik.wrist), E = camPoint(c, ik.elbow);
  if (!W || !E) return null;

  const sy = pitchCue ? cardSquash(c, at, def.height, g, unit) : 1;
  const unsq = (q: Pt): Pt => [q[0], g[1] + (q[1] - g[1]) / sy];
  const vf = viewAtCam(c, {at, facing});

  let toPt = unsq(W), viaPt = unsq(E);
  if (vf.view === 'back') {
    const qb = quarterGeo(vf);
    const k = qb ? qb.kt * qb.kr * (qb.qdir === -1 ? 1 : 0.85) : 1;
    const inv = (q: Pt): Pt => [2 * g[0] - (g[0] + (q[0] - g[0]) / k), q[1]];
    toPt = inv(toPt);
    viaPt = inv(viaPt);
  }

  // If the target is in front of the torso along `facing`, mark `over: true` so the far arm doesn't clip behind the chest in 3/4 view.
  const fwdDist = dot3(sub3(ik.wrist, sh), fwd);
  const over = target.hand?.over ?? (fwdDist > 0.08);
  return {
    arm: {via: viaPt, to: toPt, exact: true, ...(over ? {over: true} : {}), ...target.hand},
    wrist: ik.wrist,
    elbow: ik.elbow,
  };
};

// ------------------------------------------------------------------------------------------------ 4. Unified entry point

export type InteractFigureOpts = Omit<FigureAtOpts, 'at' | 'facing'> & {
  /** Ground point under the feet (for standing/step/kneel), OR omit and pass `hip` for seated. */
  at?: V3;
  /** World 3D hip point when seated (automatically computes `at` via `seatedGround` and sets `sit: 1`). */
  hip?: V3;
  /** World facing direction `[x, z]` (required for 3D legs and 3D arm reach). */
  facing: [number, number];
  /** Optional 3D-projected legs (from `seatedLegs3D`, `stepLegs3D`, `kneelLegs3D` or custom).
   *  When supplied, hides the flat 2D legs (`seated: true`) and draws these 3D legs instead. */
  legs3D?: readonly Leg3D[];
  /** Optional 3D world-space reach target for the character's right hand. */
  reachR?: ReachTarget3D;
  /** Optional 3D world-space reach target for the character's left hand. */
  reachL?: ReachTarget3D;
};

export type InteractFigureResult = {
  anchors: FigAnchors | null;
  wristR?: V3;
  wristL?: V3;
};

/** Paint a kit figure interacting with 3D objects: combines `paintFigureAt` with optional 3D legs (`legs3D`)
 *  and optional 3D world-space arm reaches (`reachR` / `reachL`). Works across standing, seated, stepping, kneeling. */
export const paintInteractFigureAt = (
  p: Painter,
  c: YCam,
  def: CastDef,
  o: InteractFigureOpts,
): InteractFigureResult => {
  const isSeated = o.hip !== undefined || (o.fig?.sit ?? 0) > 0;
  const at: V3 = o.at ?? (o.hip ? seatedGround(def, o.hip, 'front') : [0, 0, 0]);
  const body: BodyFields = {...o.fig, ...(isSeated ? {sit: o.fig?.sit ?? 1} : {})};
  const pitchCue = o.pitchCue ?? true;

  const fig: Partial<FigPose> = {
    ...o.fig,
    ...(isSeated ? {sit: o.fig?.sit ?? 1} : {}),
    ...(o.legs3D ? {seated: true} : {}),
  };

  let wristR: V3 | undefined;
  let wristL: V3 | undefined;
  if (o.reachR) {
    const r = reachWorldArm(def, c, at, o.facing, 'r', o.reachR, body, pitchCue);
    if (r) {
      fig.rArm = r.arm;
      wristR = r.wrist;
    }
  }
  if (o.reachL) {
    const l = reachWorldArm(def, c, at, o.facing, 'l', o.reachL, body, pitchCue);
    if (l) {
      fig.lArm = l.arm;
      wristL = l.wrist;
    }
  }

  // Paint figure (torso, head, arms); when 3D legs exist, paint them over the lower hip seam cleanly
  const anchors = paintFigureAt(p, c, def, {
    ...o,
    at,
    facing: o.facing,
    fig,
    shadow: o.legs3D ? false : o.shadow,
  });

  if (o.legs3D) {
    paintLegs3D(p, c, def, o.legs3D, {seed: o.seed, tint: o.tint});
  }

  return {anchors, wristR, wristL};
};
