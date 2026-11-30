import type {FigPose} from './cast';
import type {Pt} from './painter';
import {clamp01} from './space';

// Leg and hip solver for the body modes of the pose library (poses P31+): sit on a chair, sit on the floor, kneel, squat, run.
// Pure geometry in the figure's own frame (metres; u toward screen right for the front view and toward the facing side for a
// profile; v up from the ground point). `cast.ts` `bodyFrame` calls it only when one of the mode fields is set, so characters
// that set none keep the original leg code and draw exactly as before.
//
// Modes do not combine: when several fields are set the first of kneel, floorSit, sit, squat, run wins. A motion that
// changes mode fades one field to 0 as the next rises (the cuts are on the pose, not in the solver).

export type LegDims = {hip0: number; ankleV: number; L1: number; L2: number};
export type ModeLeg = {hip: Pt; knee: Pt; ankle: Pt; far: boolean; /** Foot centre and angle (local, radians) when it is not the flat standing shoe. */ foot?: {c: Pt; a: number}; /** Front view: the shin and foot are hidden behind the thigh (kneeling). */ hide?: boolean};
export type ModeKind = 'sit' | 'floor' | 'kneel' | 'squat' | 'run';
export type ModeLegs = {kind: ModeKind; amount: number; hipV: number; /** Hip shift along u (profile: the pelvis moves back onto the seat). */ hipU: number; legs: ModeLeg[]};

/** The mode a pose selects and its amount (run: the phase), or undefined for the original standing/walking legs. */
export const modeOf = (pose: Pick<FigPose, 'sit' | 'floorSit' | 'kneel' | 'squat' | 'run'>): {kind: ModeKind; amount: number} | undefined => {
  if ((pose.kneel ?? 0) > 0) return {kind: 'kneel', amount: clamp01(pose.kneel!)};
  if ((pose.floorSit ?? 0) > 0) return {kind: 'floor', amount: clamp01(pose.floorSit!)};
  if ((pose.sit ?? 0) > 0) return {kind: 'sit', amount: clamp01(pose.sit!)};
  if ((pose.squat ?? 0) > 0) return {kind: 'squat', amount: clamp01(pose.squat!)};
  if (pose.run !== undefined) return {kind: 'run', amount: pose.run};
  return undefined;
};

/** Two-bone IK in (u, v): knee for hip H and ankle target A, bending toward +u (forward). The ankle is pulled in when out of reach. */
export const kneeFor = (H: Pt, A: Pt, L1: number, L2: number): {knee: Pt; ankle: Pt} => {
  const dx = A[0] - H[0], dy = A[1] - H[1];
  const d = Math.max(1e-3, Math.min(Math.hypot(dx, dy), (L1 + L2) * 0.999));
  const base = Math.atan2(dy, dx), a = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))));
  return {knee: [H[0] + L1 * Math.cos(base + a), H[1] + L1 * Math.sin(base + a)], ankle: [H[0] + d * Math.cos(base), H[1] + d * Math.sin(base)]};
};

const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const ease = (u: number) => u * u * (3 - 2 * u);
/** Seated profile: the near ankle's distance ahead of the ground point for the 1.7 m adult (scaled by the leg length). */
export const SIT_FOOT = 0.23;
/**
 * The forward distance (m, along the facing direction) a motion moves the root while the figure sits or stands (`sit` amount `a`):
 * it keeps the ankles at one ground point all the way, so the feet never slide. 0 once seated, `SIT_FOOT * k` standing.
 */
export const sitFootOffset = (a: number, k: number): number => SIT_FOOT * k * (1 - ease(clamp01(a)));
/** Thigh length scale: the numbers below are metres for the 1.7 m adult (L1 = 0.336). */
const sc = (d: LegDims) => d.L1 / 0.336;

// ----------------------------------------------------------------------------------------------------------------- kneeling down
// `kneel` 0..1 is the whole kneel-down, in three stages (a pure function of the amount, so the motion and poseMix need nothing else):
//   0 - 0.40  step one foot back and lower onto that (far) knee while the other (near) foot steps forward and stays planted: a lunge;
//   0.40 - 0.70  the planted foot lifts, swings back and the second knee drops beside the first: both knees on the floor, thighs vertical;
//   0.70 - 1  the hips settle back and down along the arc round the knees (the knees and the shins on the floor stay where they are)
//   to the kneel of P34: hips 0.26 m above the floor for the 1.7 m adult, thighs 52 deg from vertical, torso upright.
// A foot that is on the ground never moves while it is there: the near foot is planted from 0.18 to 0.40, the far foot from 0.28 on.
export const KNEEL_STAGES = [0.4, 0.7] as const;
const KNEEL_FLOOR = 0.05; // knee height on the floor, m
const KNEEL_PHI = (52 * Math.PI) / 180; // thigh angle from vertical in the final kneel
const FAR_U = -0.02; // the far leg sits 2 cm behind the near one in a profile (as in the standing legs)
const ease01 = (u: number) => ease(clamp01(u));
const hump = (u: number) => Math.sin(Math.PI * clamp01(u));
/** The foot ellipse for a foot rotated `th` from toes forward (0) through toes down (-pi/2) to toes back (-pi): where the foot's weight is on the toes the foot trails the shin. */
const footAt = (ankle: Pt, th: number): {c: Pt; a: number} => {
  const w = (1 + Math.cos(th)) / 2;
  return {c: [ankle[0] + w * 0.035 + (1 - w) * 0.07 * Math.cos(th), ankle[1] - w * 0.017 + (1 - w) * 0.07 * Math.sin(th)], a: th};
};

export type KneelSolution = {hipU: number; hipV: number; legs: {hip: Pt; knee: Pt; ankle: Pt; far: boolean; foot: {c: Pt; a: number}}[]};
/** Profile legs of the kneel-down at amount `a` (0..1), far leg first. Metres in the figure's frame; bone lengths are exact. */
export const kneelSolution = (d: LegDims, a0: number): KneelSolution => {
  const {hip0, ankleV, L1, L2} = d, k = sc(d), a = clamp01(a0);
  const uK = 0.06 * k, hip1: Pt = [uK, KNEEL_FLOOR + L1];
  const s1 = ease01(a / KNEEL_STAGES[0]), s2 = ease01((a - KNEEL_STAGES[0]) / (KNEEL_STAGES[1] - KNEEL_STAGES[0])), s3 = ease01((a - KNEEL_STAGES[1]) / (1 - KNEEL_STAGES[1]));
  const dxF = Math.sqrt(L2 * L2 - (KNEEL_FLOOR - ankleV) ** 2); // knee on the floor, shin lying back along it
  // Hips: down and a little forward onto the first knee, held while the second comes down, then round the knees.
  const phi = KNEEL_PHI * s3;
  const H: Pt = a <= KNEEL_STAGES[1] ? [lerp(0, hip1[0], s1), lerp(hip0, hip1[1], s1)] : [uK - L1 * Math.sin(phi), KNEEL_FLOOR + L1 * Math.cos(phi)];
  // Far leg: stands, then its foot lifts, swings back and lands on the toes behind (planted from s1 = 0.7), the knee follows it to the floor.
  const rStart: Pt = [FAR_U, ankleV], rEnd: Pt = [uK + FAR_U - dxF, ankleV];
  const tR = clamp01((s1 - 0.1) / 0.6), eR = ease(tR);
  const rAnkle: Pt = [lerp(rStart[0], rEnd[0], eR), ankleV + 0.1 * k * hump(tR)];
  const rHip: Pt = [H[0] + FAR_U, H[1]];
  const R = kneeFor(rHip, rAnkle, L1, L2);
  // Near leg: its foot steps forward 0.28 m and stays planted for the lunge, then lifts and swings back with the knee dropping onto the floor.
  const lLead: Pt = [uK + 0.28 * k, ankleV], lEnd: Pt = [uK - dxF, ankleV];
  let lKnee: Pt, lAnkle: Pt, lTh = 0;
  if (a <= KNEEL_STAGES[0] + 1e-12) {
    const tL = clamp01((s1 - 0.05) / 0.4), eL = ease(tL);
    const t: Pt = [lerp(0, lLead[0], eL), ankleV + 0.1 * k * hump(tL)];
    ({knee: lKnee, ankle: lAnkle} = kneeFor(H, t, L1, L2));
  } else if (a < KNEEL_STAGES[1]) {
    // Angles from the lunge at s1 = 1 to the kneel (thigh straight down, shin back along the floor); the shin goes back first so the foot clears the floor.
    const start = kneeFor(hip1, lLead, L1, L2);
    const th1s = Math.atan2(start.knee[1] - hip1[1], start.knee[0] - hip1[0]), th2s = Math.atan2(lLead[1] - start.knee[1], lLead[0] - start.knee[0]);
    const th1e = -Math.PI / 2, th2e = Math.atan2(ankleV - KNEEL_FLOOR, -dxF);
    const th1 = lerp(th1s, th1e, ease01((s2 - 0.35) / 0.65)), e2 = ease01(s2 / 0.65), th2 = lerp(th2s, th2e, e2);
    lKnee = [H[0] + L1 * Math.cos(th1), H[1] + L1 * Math.sin(th1)];
    lAnkle = [lKnee[0] + L2 * Math.cos(th2), lKnee[1] + L2 * Math.sin(th2)];
    lTh = -Math.PI * e2;
  } else {
    ({knee: lKnee, ankle: lAnkle} = kneeFor(H, lEnd, L1, L2));
    lTh = -Math.PI;
  }
  return {
    hipU: H[0], hipV: H[1],
    legs: [
      {hip: rHip, knee: R.knee, ankle: R.ankle, far: true, foot: footAt(R.ankle, -Math.PI * eR)},
      {hip: H, knee: lKnee, ankle: lAnkle, far: false, foot: footAt(lAnkle, lTh)},
    ],
  };
};

// ------------------------------------------------------------------------------------------------- knock knees and crossed legs
/**
 * Standing knock-kneed legs (`FigPose.knock`; EDU-EP55 K0, 30 Nov 2026: the pee dance). Front and three-quarter front views only (the
 * profile and back views ignore it). All fields default-absent. Per-leg fields: `r`/`l` = the character's right/left.
 */
export type Knock = {
  /** 0..1 knees pulled together: knee centres from the standing 0.077 m to 0.03 m off the centre line (the trouser legs press together),
   *  ankles out to 0.15 m, toes in 15 deg, hips 0.025 m lower. Default 1. */
  amount?: number;
  /** Heel lift with the toe planted, metres (the bounce). */
  heel?: {r?: number; l?: number};
  /** Whole foot off the ground, metres (a waddle swing). */
  lift?: {r?: number; l?: number};
  /** Foot forward along the facing, metres (a waddle step; negative = back). */
  step?: {r?: number; l?: number};
  /** Extra pelvis drop, metres (the dip at each bounce). */
  dip?: number;
  /** Pelvis shift toward screen right in the front view (the character's left), metres: the weight rocking over one foot (waddle). Added to
   *  the crossed stance's own shift, which keeps the pelvis over the middle of the two feet. */
  shift?: number;
  /** 0..1 the RIGHT leg crosses in front of the LEFT at the knee, its foot planted outside the LEFT foot; weight on both (blends from the knock). */
  cross?: number;
  /** Opt-in: draw the knock in the back view too (`back.ts`, mirrored: the character's right leg on screen right; EDU-EP55 D1b, 30 Nov 2026).
   *  Default absent = the back view ignores the knock and draws its standing legs as before. */
  back?: boolean;
};
type V3k = [number, number, number];
export type KnockLeg = {
  /** -1 = the character's right leg (screen left in the front view), +1 = the left. */
  side: -1 | 1;
  /** Figure frame metres: x toward screen right in the front view, y up, z forward (toward the facing side). */
  hip: V3k; knee: V3k; ankle: V3k;
  /** Foot angle in the ground plane, radians from forward, + toward screen right in the front view; heel lift and whole-foot lift, m. */
  toe: number; heel: number; lift: number;
};
/** Knee for a hip and ankle with the knee held on the plane x = kx (the knock's lateral knee line): the circle intersection in (y, z)
 *  that bends the knee forward. Bone lengths exact when reachable (the caller lowers the hip until it is). */
const kneeOnX = (H: V3k, A: V3k, kx: number, L1: number, L2: number): V3k => {
  const r1 = Math.sqrt(Math.max(1e-8, L1 * L1 - (kx - H[0]) ** 2)), r2 = Math.sqrt(Math.max(1e-8, L2 * L2 - (kx - A[0]) ** 2));
  const dy = A[1] - H[1], dz = A[2] - H[2], d = Math.max(1e-6, Math.hypot(dy, dz));
  const a = Math.min(r1, (r1 * r1 - r2 * r2 + d * d) / (2 * d)), h = Math.sqrt(Math.max(0, r1 * r1 - a * a));
  const ey = dy / d, ez = dz / d;
  // the two solutions are +/- h along the in-plane normal (-ez, ey); take the one with the knee forward (larger z)
  const c1: V3k = [kx, H[1] + a * ey - h * ez, H[2] + a * ez + h * ey], c2: V3k = [kx, H[1] + a * ey + h * ez, H[2] + a * ez - h * ey];
  return c1[2] >= c2[2] ? c1 : c2;
};
/** Lateral reach of the knock legs at rest (m): standing knee and ankle offsets, the knock targets, and the crossed stance. */
const KNOCK_X = {knee0: 0.077, ankle0: 0.08, knee: 0.03, ankle: 0.15, toe: (15 * Math.PI) / 180, drop: 0.025};
const CROSS_X = {rKnee: 0.025, rAnkle: 0.155, rFwd: 0.04, lKnee: 0.06, lAnkle: 0.055, drop: 0.035, shift: 0.075};
/** A lifted heel rolls that knee in toward and over the other one by up to this much (m at a 0.04 m lift): the knees rub in turn. */
const KNEE_ROLL = 0.022;
/**
 * Hip height and 3D legs of `FigPose.knock` (character's right first). Thigh and shin keep their lengths on every frame: the hip is lowered
 * until both legs reach, so bending a knee (heel lift, dip) lowers the hips (AN04).
 */
export const knockLegs = (d: LegDims, kn: Knock): {hipV: number; /** pelvis shift along x, m */ hipX: number; legs: KnockLeg[]} => {
  const {hip0, ankleV, L1, L2} = d, k = sc(d), a = ease(clamp01(kn.amount ?? 1)), cr = ease(clamp01(kn.cross ?? 0));
  const hipX = CROSS_X.shift * cr + (kn.shift ?? 0);
  const spec = ([-1, 1] as const).map((s) => {
    const key = s < 0 ? 'r' : 'l';
    let kx = s * lerp(KNOCK_X.knee0, KNOCK_X.knee, a), ax = s * lerp(KNOCK_X.ankle0, KNOCK_X.ankle, a), az = 0, toe = -s * KNOCK_X.toe * a;
    if (cr > 0) {
      // crossed: the right knee comes over to the left side in front of the left knee, the right foot lands outside the left foot
      const ckx = s < 0 ? CROSS_X.rKnee : CROSS_X.lKnee, cax = s < 0 ? CROSS_X.rAnkle : CROSS_X.lAnkle;
      kx = lerp(kx, ckx, cr); ax = lerp(ax, cax, cr); az = lerp(az, s < 0 ? CROSS_X.rFwd : 0, cr); toe = lerp(toe, s < 0 ? 0.1 : 0, cr);
    }
    const heel = Math.max(0, kn.heel?.[key] ?? 0), lift = Math.max(0, kn.lift?.[key] ?? 0);
    kx -= s * KNEE_ROLL * a * (1 - cr) * Math.min(1, heel / 0.04);
    return {s, kx, hx: hipX + s * 0.0725, A: [ax, ankleV + heel + lift, az + (kn.step?.[key] ?? 0)] as V3k, toe, heel, lift};
  });
  let hipV = hip0 - (lerp(KNOCK_X.drop * a, CROSS_X.drop, cr) * k + Math.max(0, kn.dip ?? 0));
  for (const l of spec) {
    // highest hip from which this leg still reaches its ankle with the knee on its x line (2 mm short of straight)
    const r1 = Math.sqrt(Math.max(0, L1 * L1 - (l.kx - l.hx) ** 2)), r2 = Math.sqrt(Math.max(0, L2 * L2 - (l.kx - l.A[0]) ** 2));
    const reach = r1 + r2 - 0.002;
    hipV = Math.min(hipV, l.A[1] + Math.sqrt(Math.max(0, reach * reach - l.A[2] ** 2)));
  }
  const legs = spec.map((l): KnockLeg => {
    const hip: V3k = [l.hx, hipV, 0];
    return {side: l.s, hip, knee: kneeOnX(hip, l.A, l.kx, L1, L2), ankle: l.A, toe: l.toe, heel: l.heel, lift: l.lift};
  });
  return {hipV, hipX, legs};
};

/**
 * Hip height, hip shift and legs of a mode. `ph` is the run phase in radians. Profile legs are IK or explicit angles from the
 * hip; front legs are foreshortened by hand (thighs toward the camera). The far leg of a profile is listed first (drawn first).
 */
export const modeLegs = (d: LegDims, view: 'front' | 'profile', mode: {kind: ModeKind; amount: number; mix?: number; /** front `sit`: knees together 0..1 */ kneesIn?: number}): ModeLegs => {
  const {hip0, ankleV, L1, L2} = d, k = sc(d), a = mode.amount;
  const legs: ModeLeg[] = [];
  const prof = view === 'profile';
  let hipV = hip0, hipU = 0;

  if (mode.kind === 'sit') {
    // Thigh horizontal at 1, shin near vertical; the pelvis moves back onto the seat and the feet stay planted: the ankle is
    // SIT_FOOT m ahead of the ground point at s = 1, so the standing figure (s = 0) stands that far forward of the seat to keep its
    // feet where they are (`motions.ts` sit-down moves the root by `sitFootOffset`). The front feet do not move at all.
    const s = ease(a);
    hipV = ankleV + L2 + L1 * Math.cos(s * Math.PI / 2);
    hipU = prof ? -0.14 * k * s : 0;
    for (const far of prof ? [true, false] : [false]) {
      if (prof) {
        const hip: Pt = [hipU + (far ? -0.02 : 0), hipV], ank: Pt = [SIT_FOOT * k * s + (far ? -0.02 : 0), ankleV];
        const {knee, ankle} = kneeFor(hip, ank, L1, L2);
        legs.push({hip, knee, ankle, far});
      } else {
        // `kneesIn` (EDU-EP51 twinge/jolt): the knee centres move in to 0.052 m off the centre line, so the two trouser legs meet at the
        // knee (knee disc r 0.05); hips and ankles stay, the shins splay a little. 0 or absent paints exactly as before.
        const kin = clamp01(mode.kneesIn ?? 0), kx = 0.077 + 0.04 * s;
        for (const sg of [-1, 1]) {
          const hip: Pt = [sg * 0.0725, hipV], knee: Pt = [sg * (kin > 0 ? lerp(kx, 0.052, ease(kin)) : kx), ankleV + L2 + 0.025 * s], ankle: Pt = [sg * 0.08, ankleV];
          legs.push({hip, knee, ankle, far: false});
        }
      }
    }
  } else if (mode.kind === 'kneel') {
    // Kneeling down in steps (`kneelSolution`). The front view takes the heights of the same legs: the thigh points toward the camera
    // while a foot is forward, and a foot that has swung back is hidden behind its thigh.
    const ks = kneelSolution(d, a);
    hipV = ks.hipV;
    hipU = prof ? ks.hipU : 0;
    if (prof) {
      for (const l of ks.legs) legs.push({hip: l.hip, knee: l.knee, ankle: l.ankle, far: l.far, foot: l.foot});
    } else {
      ks.legs.forEach((l, i) => {
        const sg = i === 0 ? -1 : 1, behind = l.ankle[0] - l.hip[0] < -0.05 * k;
        const ankle: Pt = [sg * 0.08, Math.max(ankleV, l.ankle[1])];
        legs.push({hip: [sg * 0.0725, hipV], knee: [sg * (0.077 + 0.035 * a), l.knee[1]], ankle, far: false, hide: behind});
      });
    }
  } else if (mode.kind === 'floor') {
    // Sitting on the ground, knees up, feet flat in front of the hips (hug-knees seat).
    const s = ease(a);
    hipV = lerp(hip0, 0.075, s);
    hipU = prof ? -0.04 * k * s : 0;
    for (const far of prof ? [true, false] : [false]) {
      if (prof) {
        const hip: Pt = [hipU + (far ? -0.02 : 0), hipV], ank: Pt = [0.44 * k * s + (far ? 0.03 : 0), ankleV];
        const {knee, ankle} = kneeFor(hip, ank, L1, L2);
        legs.push({hip, knee, ankle, far});
      } else {
        for (const sg of [-1, 1]) {
          const hip: Pt = [sg * 0.0725, hipV], knee: Pt = [sg * lerp(0.077, 0.15, s), lerp(ankleV + L2, 0.075 + 0.27 * k, s)], ankle: Pt = [sg * lerp(0.08, 0.125, s), ankleV];
          legs.push({hip, knee, ankle, far: false});
        }
      }
    }
  } else if (mode.kind === 'squat') {
    // Deep knee bend (profile; the front view uses crouch): hips drop and move back, feet stay under the body.
    const s = ease(a);
    hipV = lerp(hip0, ankleV + 0.22 * k, s);
    hipU = prof ? -0.11 * k * s : 0;
    for (const far of [true, false]) {
      const hip: Pt = [hipU + (far ? -0.02 : 0), hipV], ank: Pt = [0.03 + (far ? 0.03 : 0), ankleV];
      const {knee, ankle} = kneeFor(hip, ank, L1, L2);
      legs.push({hip, knee, ankle, far});
    }
  } else {
    // Run: phase a (radians). Profile: swing and knee flexion from the hip, hip height set so the stance foot meets the ground,
    // plus a flight bounce. Front: alternate lifted feet, bob.
    const ph = a;
    const fly = 0.03 * k * Math.max(0, Math.sin(2 * ph + 0.4));
    if (prof) {
      // `mix` (default 1) blends the profile stride from a planted stance (both soles down, feet ~0.12 apart along the facing, legs straight) to the
      // run phase `ph`; the pelvis shifts along u so the foot that is lowest in the stride stays where it stands (no slide). EDU-EP05 R1.9 FR28.
      const m = mode.mix ?? 1, stanceSw = (far: boolean) => (far ? -0.077 : 0.077);
      const rel: {far: boolean; knee: Pt; ankle: Pt}[] = [];
      for (const far of [true, false]) {
        const th = ph + (far ? Math.PI : 0);
        const sw = stanceSw(far) + (0.2 + 0.78 * Math.sin(th) - stanceSw(far)) * m, bend = (0.8 + 0.7 * Math.cos(th - 0.2)) * m, b2 = sw - bend;
        const knee: Pt = [L1 * Math.sin(sw), -L1 * Math.cos(sw)];
        rel.push({far, knee, ankle: [knee[0] + L2 * Math.sin(b2), knee[1] - L2 * Math.cos(b2)]});
      }
      hipV = ankleV - Math.min(...rel.map((r) => r.ankle[1])) + fly * m;
      if (m < 1) {
        // the stride's grounded leg (lowest ankle at m = 1) keeps its stance x
        const full = [true, false].map((far) => { const th = ph + (far ? Math.PI : 0), sw = 0.2 + 0.78 * Math.sin(th), b2 = sw - (0.8 + 0.7 * Math.cos(th - 0.2)); return {far, y: -L1 * Math.cos(sw) - L2 * Math.cos(b2)}; });
        const gFar = full[0].y < full[1].y, st = rel.find((r) => r.far === gFar)!;
        const sw0 = stanceSw(gFar), x0 = L1 * Math.sin(sw0) + L2 * Math.sin(sw0);
        hipU = x0 - st.ankle[0];
      }
      for (const r of rel) legs.push({hip: [hipU + (r.far ? -0.02 : 0), hipV], knee: [hipU + r.knee[0] + (r.far ? -0.02 : 0), hipV + r.knee[1]], ankle: [hipU + r.ankle[0] + (r.far ? -0.02 : 0), hipV + r.ankle[1]], far: r.far});
    } else {
      hipV = hip0 - 0.045 * k + 0.02 * k * Math.abs(Math.sin(ph));
      for (const sg of [-1, 1]) {
        const lift = 0.14 * k * (mode.mix ?? 1) * Math.max(0, Math.sin(ph + (sg > 0 ? Math.PI : 0)));
        const hip: Pt = [sg * 0.0725, hipV], ankle: Pt = [sg * 0.08, ankleV + lift];
        legs.push({hip, knee: [sg * 0.077, (hipV + ankle[1]) / 2 + 0.35 * lift], ankle, far: false});
      }
    }
  }
  return {kind: mode.kind, amount: a, hipV, hipU, legs};
};
