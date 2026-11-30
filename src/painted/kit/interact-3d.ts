// General 2.5D character-to-3D-object interaction helpers for the painted 3D camera:
//   1. `paintSandwich` + `splitSides` — split 3D furniture/props into back / actor / front depth passes.
//   2. `paintLegs3D` + presets (`seatedLegs3D`, `stepLegs3D`, `kneelLegs3D`) — 3D-projected two-bone legs
//      (hip -> knee -> ankle -> toe) sorted far-to-near and styled from `CastDef.outfit`, paired with
//      `fig: { seated: true }` so the flat 2D legs are replaced by true 3D-depth legs across 0..90 deg.
//   3. `reachWorldArm` — 3D two-bone arm IK from the character's world shoulder to any 3D world point
//      (table bowl, doorknob, armrest, steering wheel, railing), projected with `Arm.exact: true`.
//   4. `paintInteractFigureAt` — unified entry point combining `paintFigureAt`, optional `legs3D`, and
//      optional 3D world hand targets (`reachR` / `reachL`).
import {armBones, bodyFrame, type Arm, type BodyFields, type CastDef, type FigAnchors, type FigPose} from './cast';
import {seatedGround} from './car-seat';
import {ell, hardFill, inkLine, limb, shapedLimb, washAt} from './draw';
import {EXPRESSIONS} from './expressions';
import {cardSquash, paintFigureAt, viewAtCam, withRoll, type FigureAtOpts} from './figure-at';
import {HEAD_SPAN, paintHeadFront, paintHeadSide, type FaceState} from './head';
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
  /** Draw a soft contact shadow along the underside of the thigh on the seat (default false; true for seatedLegs3D). */
  seatShadow?: boolean;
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
  /** Subtle fore/aft stagger between right and left foot (default 0.035 m) so side views never collapse both legs into one stick. */
  stagger?: number;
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
  const stagger = o.stagger ?? 0.035;
  const ankleY = floorY + 0.06;
  const toeY = floorY + 0.035;

  const makeLeg = (side: 'r' | 'l'): Leg3D => {
    const s = side === 'r' ? 1 : -1;
    const st = side === 'r' ? stagger * 0.5 : -stagger * 0.5;
    const h = localToWorld(hip, facing, [s * hipHalf, 0, 0]);
    const k = localToWorld(hip, facing, [s * kneeHalf, -kneeDrop, depth + st * 0.4]);
    const a: V3 = [
      localToWorld(hip, facing, [s * kneeHalf, 0, depth + footFwd + st])[0],
      ankleY,
      localToWorld(hip, facing, [s * kneeHalf, 0, depth + footFwd + st])[2],
    ];
    const t: V3 = [
      localToWorld(hip, facing, [s * (kneeHalf + 0.015), 0, depth + footFwd + st + 0.14])[0],
      toeY,
      localToWorld(hip, facing, [s * (kneeHalf + 0.015), 0, depth + footFwd + st + 0.14])[2],
    ];
    return {side, hip: h, knee: k, ankle: a, toe: t, shadow: true, seatShadow: true};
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

export type PaintLegs3DOpts = {
  seed?: number;
  tint?: FigureAtOpts['tint'];
  /** Draw a rounded pelvis/seat mass bridging the two hips and torso hem (default true). Prevents a V-notch when leaning forward. */
  pelvis?: boolean;
  /** Use legacy straight `limb` tubes without muscle taper or crease (default false — uses `shapedLimb` + knee crease). */
  flatTubes?: boolean;
  /** Width multiplier for a card drawn larger than true size (default 1; EDU-EP51 uses 1.12). */
  scale?: number;
  /** Round joints (default false): each segment is a capsule (quad + end discs) whose strokes go under the fills, so only the outer
   *  edge of thigh + knee + shin keeps a line, and the foot is a rounded sock. */
  round?: boolean;
  /** Paint only the knee cap and the top part (0..1) of the shin: a second pass over a torso card that covered the knees. */
  kneesOnly?: number;
};

/** Paint 3D-projected two-bone legs sorted far-to-near, matching `def.outfit` (pants, shorts, shoes, ink, optional tint). */
export const paintLegs3D = (
  p: Painter,
  c: YCam,
  def: CastDef,
  legs: readonly Leg3D[],
  o: PaintLegs3DOpts = {},
) => {
  const W = o.scale ?? 1;
  const q = o.tint ? tintPainter(p, o.tint.to, o.tint.u, o.tint.mul ? {mul: o.tint.mul} : undefined) : p;
  const seed0 = (o.seed ?? def.seed) * 100 + 800;
  const shaped = !o.flatTubes;
  const sorted = legs
    .map((leg) => ({leg, d: camDist(c, mul3(add3(leg.hip, leg.knee), 0.5))}))
    .sort((a, b) => b.d - a.d);

  // Soft seat contact shadow under seated thighs so legs press into the cushion instead of floating over it
  if (shaped) {
    sorted.forEach(({leg}, idx) => {
      if (!leg.seatShadow) return;
      const hS = camPoint(c, [leg.hip[0], leg.hip[1] - 0.055, leg.hip[2]]);
      const kS = camPoint(c, [leg.knee[0], leg.knee[1] - 0.048, leg.knee[2]]);
      if (!hS || !kS) return;
      const uh = camUnit(c, leg.hip), uk = camUnit(c, leg.knee);
      washAt(q, seed0 - 20 + idx * 3, '#2d251d', 52, limb(hS, kS, 0.095 * uh, 0.08 * uk), 0.35, 0.3);
    });
  }

  // Pelvis / buttock mass covering the torso-to-thigh seam so forward leans stay joined cleanly
  if (o.pelvis !== false && legs.length >= 2) {
    const hipMid = mul3(add3(legs[0].hip, legs[1].hip), 0.5);
    const kneeMid = mul3(add3(legs[0].knee, legs[1].knee), 0.5);
    const fwdDir = sub3(kneeMid, hipMid);
    const fLen = Math.hypot(fwdDir[0], fwdDir[2]) || 1;
    // Extend slightly back behind the hip crease so the buttock rests on the seat when leaning forward
    const back3: V3 = [hipMid[0] - (fwdDir[0] / fLen) * 0.045, hipMid[1] - 0.015, hipMid[2] - (fwdDir[2] / fLen) * 0.045];
    const front3: V3 = [hipMid[0] + (fwdDir[0] / fLen) * 0.045, hipMid[1] + 0.01, hipMid[2] + (fwdDir[2] / fLen) * 0.045];
    const bP = camPoint(c, back3), fP = camPoint(c, front3);
    if (bP && fP) {
      const um = camUnit(c, hipMid);
      const pelvisPoly = shapedLimb(bP, fP, 0.128 * um, 0.128 * um, {bulge: 0.016 * um, peak: 0.45, asym: 0.1});
      hardFill(q, seed0 - 10, def.outfit.pants, pelvisPoly);
      inkLine(q, seed0 - 9, pelvisPoly, {weight: 0.9});
    }
  }

  sorted.forEach(({leg}, idx) => {
    const far = sorted.length > 1 && idx === 0;
    const shade = (hex: string) => (far ? mixColor(hex, '#000000', 0.18) : hex);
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

    const drawShin = () => {
      if (def.outfit.shorts) {
        const at = (k: number): Pt => [kP[0] + (aP[0] - kP[0]) * k, kP[1] + (aP[1] - kP[1]) * k];
        const skinC = shade(def.head.skin);
        const sockC = shade(def.outfit.shorts.sock);
        const bare = shaped
          ? shapedLimb(at(0.12), aP, 0.088 * uk, 0.064 * ua, {bulge: 0.018 * uk, peak: 0.35, asym: 0.3})
          : limb(at(0.12), aP, 0.088 * uk, 0.068 * ua);
        hardFill(q, s + 2, skinC, bare);
        inkLine(q, s + 3, bare, {weight: 1.0});
        const sock = limb(at(0.84), aP, 0.072 * ua, 0.068 * ua);
        hardFill(q, s + 4, sockC, sock);
        inkLine(q, s + 5, sock, {weight: 1.0});
        const cuff = limb(kP, at(0.18), 0.098 * uk, 0.102 * uk);
        hardFill(q, s + 6, pants, cuff);
        inkLine(q, s + 7, cuff, {weight: 1.0});
      } else {
        const shin = shaped
          ? shapedLimb(kP, aP, 0.098 * uk, 0.072 * ua, {bulge: 0.022 * uk, peak: 0.32, asym: 0.28})
          : limb(kP, aP, 0.095 * uk, 0.078 * ua);
        hardFill(q, s + 2, pants, shin);
        inkLine(q, s + 3, shin, {weight: 1.0});
      }
      const shoe = shaped
        ? shapedLimb(aP, tP, 0.068 * ua, 0.052 * ua, {bulge: 0.012 * ua, peak: 0.55, asym: 0.2})
        : limb(aP, tP, 0.066 * ua, 0.052 * ua);
      hardFill(q, s + 8, shoes, shoe);
      inkLine(q, s + 9, shoe, {weight: 1.0});
    };

    const drawThigh = () => {
      // Asymmetrical fullness on top of thigh + flatter underside pressing onto seat
      const thigh = shaped
        ? shapedLimb(hP, kP, 0.126 * uh, 0.104 * uk, {bulge: 0.024 * uh, peak: 0.38, asym: hP[0] <= kP[0] ? -0.35 : 0.35})
        : limb(hP, kP, 0.115 * uh, 0.104 * uk);
      hardFill(q, s + 10, pants, thigh);
      inkLine(q, s + 11, thigh, {weight: 1.0});
      const cap = ell(kP[0], kP[1], 0.054 * uk, 0.054 * uk, 14);
      hardFill(q, s + 12, pants, cap);
      // Short cloth crease ink at the inner knee bend for volume
      if (shaped) {
        const v1 = [hP[0] - kP[0], hP[1] - kP[1]], v2 = [aP[0] - kP[0], aP[1] - kP[1]];
        const l1 = Math.hypot(v1[0], v1[1]) || 1, l2 = Math.hypot(v2[0], v2[1]) || 1;
        const bx = v1[0] / l1 + v2[0] / l2, by = v1[1] / l1 + v2[1] / l2;
        const bl = Math.hypot(bx, by) || 1;
        const c0: Pt = [kP[0] + (bx / bl) * 0.032 * uk, kP[1] + (by / bl) * 0.032 * uk];
        const c1: Pt = [kP[0] + (bx / bl) * 0.068 * uk, kP[1] + (by / bl) * 0.068 * uk];
        inkLine(q, s + 13, [c0, c1], {closed: false, weight: 0.85});
      }
    };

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

/** World-metre shoulder position for `def` placed at `at` facing `facing` (with optional `forwardLean` radians). */
export const shoulderWorld = (
  def: CastDef,
  at: V3,
  facing: [number, number],
  side: 'r' | 'l',
  body: BodyFields = {},
  forwardLean = 0,
): V3 => {
  const f = bodyFrame(def, {...body, view: 'front'});
  const HD = HEAD_M * (def.headScale ?? 1);
  const sw = def.outfit.shoulder * HD - 0.0255;
  const r = f.shV - 0.0255 - f.hip0;
  const armH = r * f.tScale;
  const shY = f.hipV + armH * Math.cos(forwardLean);
  const shFwd = armH * Math.sin(forwardLean);
  const s = side === 'r' ? 1 : -1;
  return localToWorld(at, facing, [s * sw, shY, shFwd]);
};

/** Solve 2-bone 3D arm IK from shoulder `sh` to target `to`, bending toward `pole`, on the cast's bones `[upper, forearm]`
 *  (`armBones(def)`, user 30 Nov 2026; was `BONE` 0.26 m for both bones of every cast). */
export const solveArmIK3D = (sh: V3, to: V3, pole: V3, [l1, l2]: [number, number]): {wrist: V3; elbow: V3; dist: number; reach: number} => {
  const max = (l1 + l2) * 0.999;
  const d0 = sub3(to, sh), dist = len3(d0);
  const dir = mul3(d0, 1 / (dist || 1));
  const d = Math.min(dist, max);
  const wrist = add3(sh, mul3(dir, d));
  const pd = sub3(pole, mul3(dir, dot3(pole, dir)));
  const pl = len3(pd) || 1;
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d || 1), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const elbow = add3(add3(sh, mul3(dir, a)), mul3(pd, h / pl));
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
  forwardLean = 0,
): {arm: Arm; wrist: V3; elbow: V3} | null => {
  const g = camPoint(c, at);
  if (!g) return null;
  const unit = camUnit(c, at);
  const sh = shoulderWorld(def, at, facing, side, body, forwardLean);
  const s = side === 'r' ? 1 : -1;
  const {fwd, right} = charBasis(facing);
  const defaultPole: V3 = [
    s * right[0] * 0.45 - fwd[0] * 0.25,
    -0.85,
    s * right[2] * 0.45 - fwd[2] * 0.25,
  ];
  const ik = solveArmIK3D(sh, target.to, target.pole ?? defaultPole, armBones(def));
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

// ------------------------------------------------------------------------------------------------ 3b. C-curve deep-bend torso (40-90 deg)

/** Paint a 3D-projected arm chain (upper arm + forearm + hand) in `def.outfit` colours for deep C-curve bends. */
const paintArm3D = (
  p: Painter,
  c: YCam,
  def: CastDef,
  sh: V3,
  el: V3,
  wr: V3,
  far: boolean,
  seed: number,
) => {
  const sP = camPoint(c, sh), eP = camPoint(c, el), wP = camPoint(c, wr);
  if (!sP || !eP || !wP) return;
  const us = camUnit(c, sh), ue = camUnit(c, el), uw = camUnit(c, wr);
  const shade = (hex: string) => (far ? mixColor(hex, '#000000', 0.16) : hex);
  const sleeveC = shade(def.outfit.sleeve);
  const skinC = shade(def.head.skin);
  const foreC = def.outfit.longSleeves ? sleeveC : skinC;

  const upper = shapedLimb(sP, eP, 0.088 * us, 0.072 * ue, {bulge: 0.01 * us, peak: 0.4});
  hardFill(p, seed, sleeveC, upper);
  inkLine(p, seed + 1, upper, {weight: 0.95});

  const fore = shapedLimb(eP, wP, 0.068 * ue, 0.056 * uw, {bulge: 0.008 * ue, peak: 0.3});
  hardFill(p, seed + 2, foreC, fore);
  inkLine(p, seed + 3, fore, {weight: 0.95});

  const hand = ell(wP[0], wP[1], 0.044 * uw, 0.036 * uw, 14);
  hardFill(p, seed + 4, skinC, hand);
  inkLine(p, seed + 5, hand, {weight: 0.9});
};

/** Paint a smooth C-curve hunched upper body (torso + neck + CastDef head + 3D arms) for deep forward leans (`forwardLean >= 0.72`, ~41-90 deg).
 *  Avoids the stiff-plank tilt and thigh-clipping limit of `cast.ts`'s straight trapezoid torso. */
const paintHunchedUpper3D = (
  p: Painter,
  c: YCam,
  def: CastDef,
  hip: V3,
  facing: [number, number],
  fl: number,
  o: InteractFigureOpts,
): {wristR?: V3; wristL?: V3} => {
  const q = o.tint ? tintPainter(p, o.tint.to, o.tint.u, o.tint.mul ? {mul: o.tint.mul} : undefined) : p;
  const seed = (o.seed ?? def.seed) * 100 + 900;
  const HD = HEAD_M * (def.headScale ?? 1);
  const torsoLen = 0.42 * (def.height / 1.76);
  const sw = (def.outfit.shoulder * HD - 0.0255) * 0.9;

  // Quadratic Bezier 3D spine from waist (`p0`) over arched mid-back (`p1`) to hunched shoulder centre (`p2`)
  const p0 = localToWorld(hip, facing, [0, 0.03, -0.02]);
  const shFwd = torsoLen * Math.sin(fl);
  const shUp = Math.max(0.11, torsoLen * Math.cos(fl) + 0.06);
  const p2 = localToWorld(hip, facing, [0, shUp, shFwd]);
  // Outward arch lifts the mid-back into a natural C-curve above the thighs
  const arch = Math.min(0.16, 0.08 + fl * 0.06);
  const p1 = localToWorld(hip, facing, [0, shUp * 0.55 + arch, shFwd * 0.42 - arch * 0.35]);

  const bez = (t: number): V3 => {
    const a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, d = t * t;
    return [a * p0[0] + b * p1[0] + d * p2[0], a * p0[1] + b * p1[1] + d * p2[1], a * p0[2] + b * p1[2] + d * p2[2]];
  };

  // Sample 9 spine points and build a thick rounded C-curve torso polygon in screen space
  const N = 8;
  const spinePts: Pt[] = [];
  const spineU: number[] = [];
  for (let i = 0; i <= N; i++) {
    const v = bez(i / N);
    const pt = camPoint(c, v);
    if (!pt) return {};
    spinePts.push(pt);
    spineU.push(camUnit(c, v));
  }

  // Determine which screen side is the "back" (upward/rearward normal) vs "belly" (inward toward thighs)
  const sp0 = spinePts[0], spN = spinePts[N];
  const facingScreenRight = spN[0] >= sp0[0];
  const backSign = facingScreenRight ? -1 : 1; // in screen coords (y down), normal of (dx, dy) is (-dy, dx)

  const backEdge: Pt[] = [];
  const bellyEdge: Pt[] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const prev = spinePts[Math.max(0, i - 1)], next = spinePts[Math.min(N, i + 1)];
    const dx = next[0] - prev[0], dy = next[1] - prev[1];
    const len = Math.hypot(dx, dy) || 1;
    const nx = (-dy / len) * backSign, ny = (dx / len) * backSign;
    const u = spineU[i];
    // Wider at shoulders/chest, snug at waist, rounded dome along the back
    const backW = (0.095 + 0.032 * Math.sin(Math.PI * t)) * u;
    const bellyW = (0.075 + 0.015 * t) * u;
    backEdge.push([spinePts[i][0] + nx * backW, spinePts[i][1] + ny * backW]);
    bellyEdge.push([spinePts[i][0] - nx * bellyW, spinePts[i][1] - ny * bellyW]);
  }
  const torsoPoly: Pt[] = [...backEdge, ...bellyEdge.reverse()];

  // Solve 3D shoulders + arms (far arm behind torso, near arm in front)
  const shR = localToWorld(p2, facing, [sw, -0.02, 0]);
  const shL = localToWorld(p2, facing, [-sw, -0.02, 0]);
  const {fwd, right} = charBasis(facing);

  const solveSide = (side: 'r' | 'l', target?: ReachTarget3D) => {
    const sh = side === 'r' ? shR : shL;
    const s = side === 'r' ? 1 : -1;
    const to = target?.to ?? localToWorld(p2, facing, [s * 0.10, -0.26, 0.14]);
    const pole: V3 = target?.pole ?? [s * right[0] * 0.5 - fwd[0] * 0.2, -0.8, s * right[2] * 0.5 - fwd[2] * 0.2];
    const ik = solveArmIK3D(sh, to, pole, armBones(def));
    return {side, sh, el: ik.elbow, wr: ik.wrist, d: camDist(c, sh)};
  };

  const armR = solveSide('r', o.reachR);
  const armL = solveSide('l', o.reachL);
  const farArm = armR.d >= armL.d ? armR : armL;
  const nearArm = armR.d >= armL.d ? armL : armR;

  // 1. Far arm behind torso
  paintArm3D(q, c, def, farArm.sh, farArm.el, farArm.wr, true, seed + 10);

  // 2. C-curve torso (shirt / jacket)
  const shirtC = def.outfit.jacket ?? def.outfit.shirt;
  hardFill(q, seed + 20, shirtC, torsoPoly);
  inkLine(q, seed + 21, torsoPoly, {weight: 1.0});

  // 3. Neck + CastDef Head pitched naturally forward with the hunched shoulders
  const neck3 = localToWorld(p2, facing, [0, 0.04, 0.05]);
  const headPitchAng = Math.min(1.15, fl * 0.72);
  const head3 = localToWorld(neck3, facing, [0, 0.18 * Math.cos(headPitchAng * 0.65), 0.19 * Math.sin(headPitchAng * 0.65)]);
  const nP = camPoint(c, neck3), hP = camPoint(c, head3);
  if (nP && hP) {
    const uh = camUnit(c, head3);
    const neckPoly = limb(nP, hP, 0.068 * uh, 0.062 * uh);
    hardFill(q, seed + 24, def.head.skin, neckPoly);

    const Kpx = (HD / HEAD_SPAN) * uh;
    const baseFace = EXPRESSIONS[o.face ?? 'neutral'];
    const face: FaceState = {...baseFace, ...o.faceState};
    const vf = viewAtCam(c, {at: hip, facing});
    // Scale head roll by horizontal screen-facing projection so 0 deg front view pitches straight down instead of tilting sideways
    const u0 = spineU[0] || 1;
    const sideProj = Math.max(-1, Math.min(1, (spN[0] - sp0[0]) / Math.max(1, 0.28 * u0)));
    const rollDeg = sideProj * Math.min(34, ((headPitchAng * 180) / Math.PI) * 0.55);
    withRoll(q, hP, rollDeg, () => {
      if (vf.view === 'left' || vf.view === 'right') {
        paintHeadSide(q, seed + 30, hP[0], hP[1], Kpx, face, def.head, vf.view === 'left' ? -1 : 1, o.t);
      } else {
        const qdir = facingScreenRight ? 1 : -1;
        const turnRad = (vf.quarterDeg ? (vf.quarterDeg * Math.PI) / 180 : 0) * qdir;
        paintHeadFront(q, seed + 30, hP[0], hP[1], Kpx, face, def.head, o.t, 0, undefined, turnRad, 0.34);
      }
    });
  }

  // 4. Near arm over torso & thighs
  paintArm3D(q, c, def, nearArm.sh, nearArm.el, nearArm.wr, false, seed + 40);

  return {wristR: armR.wr, wristL: armL.wr};
};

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
  /** Optional options forwarded to `paintLegs3D` (`pelvis`, `flatTubes`). */
  legsOpts?: Pick<PaintLegs3DOpts, 'pelvis' | 'flatTubes'>;
  /** Forward torso lean in radians (positive = lean forward along `facing`, e.g. 0.35–0.65). Works consistently across front, 3/4, and profile camera angles. */
  forwardLean?: number;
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
  const fl = o.forwardLean ?? 0;

  // Deep forward bend (>= 0.72 rad, ~41-90 deg): switch to the 3D C-curve hunched torso so the back arches cleanly without piercing the thighs
  if (fl >= 0.72 && (o.hip !== undefined || o.at !== undefined)) {
    const hip3: V3 = o.hip ?? [o.at![0], o.at![1] + 0.54, o.at![2]];
    if (o.legs3D) {
      paintLegs3D(p, c, def, o.legs3D, {seed: o.seed, tint: o.tint, ...o.legsOpts});
    }
    const {wristR, wristL} = paintHunchedUpper3D(p, c, def, hip3, o.facing, fl, o);
    return {anchors: null, wristR, wristL};
  }

  // Softly saturate rigid torso tilt so moderate bends hunch with `crouch` instead of rotating a stiff plank past ~27 deg
  const effLean = fl === 0 ? 0 : Math.tanh(fl / 0.55) * 0.48;
  // Lift seated torso origin slightly to the waist/hip crease so the shirt hem meets the pelvis cleanly instead of piercing into the thighs/buttock
  const hipAdjusted: V3 | undefined = o.hip
    ? [o.hip[0], o.hip[1] + 0.035 + Math.max(0, effLean) * 0.055, o.hip[2]]
    : undefined;
  const at: V3 = o.at ?? (hipAdjusted ? seatedGround(def, hipAdjusted, 'front') : [0, 0, 0]);

  // Map angle-independent `forwardLean` into cast.ts `lean`, `crouch` (hunch compression), and `headCock` (head follows spine)
  let autoLean = o.fig?.lean ?? 0;
  let autoCrouch = o.fig?.crouch ?? 0;
  let autoHeadCock = o.fig?.headCock ?? 0;
  if (fl !== 0) {
    const hip3 = o.hip ?? [at[0], at[1] + 0.55, at[2]];
    const {fwd} = charBasis(o.facing);
    const p0 = camPoint(c, hip3);
    const p1 = camPoint(c, add3(hip3, mul3(fwd, 0.4)));
    if (p0 && p1) {
      const u = camUnit(c, hip3) || 1;
      const sx = (p1[0] - p0[0]) / (0.4 * u); // +1 = facing screen right, -1 = facing screen left, 0 = straight at lens
      const sideFactor = Math.max(-1, Math.min(1, sx));
      const tiltAdd = effLean * sideFactor;
      autoLean += tiltAdd;
      // Blend hunch compression (crouch) for both front and side leans so deep bends curl instead of tilting stiffly
      autoCrouch = Math.min(0.45, autoCrouch + Math.max(0, fl) * 0.38);
      // Head follows ~45% of the spine tilt so the neck flows naturally into the shoulders
      autoHeadCock += Math.max(-20, Math.min(20, ((tiltAdd * 180) / Math.PI) * 0.48));
    }
  }

  const body: BodyFields = {
    ...o.fig,
    ...(isSeated ? {sit: o.fig?.sit ?? 1} : {}),
    ...(fl !== 0 ? {lean: autoLean, crouch: autoCrouch} : {}),
  };
  const pitchCue = o.pitchCue ?? true;

  const fig: Partial<FigPose> = {
    ...o.fig,
    ...(isSeated ? {sit: o.fig?.sit ?? 1} : {}),
    ...(o.legs3D ? {seated: true} : {}),
    ...(fl !== 0 ? {lean: autoLean, crouch: autoCrouch, headCock: autoHeadCock} : {}),
  };

  let wristR: V3 | undefined;
  let wristL: V3 | undefined;
  if (o.reachR) {
    const r = reachWorldArm(def, c, at, o.facing, 'r', o.reachR, body, pitchCue, effLean);
    if (r) {
      fig.rArm = r.arm;
      wristR = r.wrist;
    }
  }
  if (o.reachL) {
    const l = reachWorldArm(def, c, at, o.facing, 'l', o.reachL, body, pitchCue, effLean);
    if (l) {
      fig.lArm = l.arm;
      wristL = l.wrist;
    }
  }

  // Paint 3D legs BEFORE torso/arms when seated so the shirt hem & arms naturally overlap the pelvis and thighs!
  if (o.legs3D && isSeated) {
    paintLegs3D(p, c, def, o.legs3D, {seed: o.seed, tint: o.tint, ...o.legsOpts});
  }

  const anchors = paintFigureAt(p, c, def, {
    ...o,
    at,
    facing: o.facing,
    fig,
    shadow: o.legs3D ? false : o.shadow,
  });

  if (o.legs3D && !isSeated) {
    paintLegs3D(p, c, def, o.legs3D, {seed: o.seed, tint: o.tint, ...o.legsOpts});
  }

  return {anchors, wristR, wristL};
};
