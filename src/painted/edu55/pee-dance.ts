import type {Knock} from '../kit/legs';
import type {Motion} from '../kit/motions';

// EDU-EP55-SHORT pee dance (Boss K0 kit proof, 30 Nov 2026; EDU-EP55-BRIEF-R1 "Technical handoff" VD55-14, "Smallest spike"). The leg
// geometry is the kit rig's `FigPose.knock` (`kit/legs.ts` `knockLegs`, drawn by `kit/cast.ts`, front and three-quarter front views);
// the presets and the two cycles live here because shot-timed motions stay in the episode (KIT-P01; promote on a second use).
// Use: `paintFigureAt(..., {fig: {knock: KNOCK_KNEES}})` for the rest pose, or `layerMotion({motion: peeBounce(), ...})` /
// `peeBounce()(t, ctx).body` merged into `fig` for the cycle. Figure frame: the character's RIGHT leg is on screen left in the front view.

/** `new: knock-knees bounce` at rest: knees pressed together (centres 0.03 m off the centre line), feet apart, toes in 15 deg. */
export const KNOCK_KNEES: Knock = {amount: 1};
/** `new: cross-leg stand`: the RIGHT leg crossed in front of the LEFT at the knee, RIGHT foot planted outside the LEFT foot, weight on both. */
export const CROSS_LEG: Knock = {cross: 1};

/** Bounce rate in heel lifts per second (R and L alternate, so each foot lifts at half this rate): 3 Hz on the porch, drifting to 4 in B05-B06. */
export const BOUNCE_HZ = 3;
/** Heel lift (toe planted) and the pelvis dip at each lift, metres (brief VD55-14). */
export const BOUNCE_HEEL = 0.04;
export const BOUNCE_DIP = 0.015;

/**
 * `new: knock-knees bounce` cycle: heels lift in turn with the toes planted, the pelvis dips at each lift (both knees bend more, bone
 * lengths fixed by the rig solver), the upper body sways a little over the planted foot and the shoulders stay hunched. Pure function of
 * `t`. `hz` is the start rate; with `hz1` and `ramp` (s) the rate eases linearly from `hz` to `hz1` over `ramp` seconds (B05-B06 drift),
 * integrated so the phase never jumps. `base` is merged under the knock (e.g. `{cross: 1}` for a crossed bounce).
 */
export const peeBounce = (o: {hz?: number; hz1?: number; ramp?: number; base?: Knock; heel?: number; dip?: number} = {}): Motion => {
  const hz0 = o.hz ?? BOUNCE_HZ, hz1 = o.hz1 ?? hz0, ramp = Math.max(1e-6, o.ramp ?? 1), H = o.heel ?? BOUNCE_HEEL, D = o.dip ?? BOUNCE_DIP;
  return (t) => {
    // lifts done by time t (cycles of lifts), integrated over the rate ramp
    const n = t < ramp ? hz0 * t + ((hz1 - hz0) * t * t) / (2 * ramp) : hz0 * ramp + ((hz1 - hz0) * ramp) / 2 + hz1 * (t - ramp);
    const th = Math.PI * n, s = Math.sin(th);
    return {body: {knock: {amount: 1, ...o.base, heel: {r: H * Math.max(0, s), l: H * Math.max(0, -s)}, dip: D * Math.abs(s), shift: 0.012 * s}, lean: 0.025 * s, rise: 0.004 * Math.abs(s)}};
  };
};

/** Waddle step length (m per step) and cadence (steps per second); the shot moves the figure's `at` forward along its facing at `WADDLE_SPEED`. */
export const WADDLE_STEP = 0.11;
export const WADDLE_CADENCE = 2.6;
export const WADDLE_SPEED = WADDLE_STEP * WADDLE_CADENCE;
const STANCE = 0.6;
const ease = (u: number) => u * u * (3 - 2 * u);
const frac = (x: number) => x - Math.floor(x);

/** One foot of the waddle at its own phase `p` (0..1 of the two-step cycle): forward offset (m, local) and lift. Stance moves it back at
 *  exactly `WADDLE_SPEED`, so with the root advancing at that speed the planted foot holds its floor spot (AN10). */
export const waddleFoot = (p: number): {fwd: number; lift: number} => {
  const S = 2 * WADDLE_STEP;
  if (p < STANCE) return {fwd: S * (STANCE / 2 - p), lift: 0};
  const u = (p - STANCE) / (1 - STANCE);
  return {fwd: S * (-STANCE / 2 + STANCE * ease(u)), lift: 0.035 * Math.sin(Math.PI * u)};
};

/**
 * `new: waddle`: short knock-kneed steps (knees stay pressed together, feet apart and toed in), the body rocking over each planted foot,
 * a small dip at each step. In place: the shot advances `at` by `WADDLE_SPEED * t` along the facing (front or three-quarter front view).
 */
export const waddle: Motion = (t) => {
  const T = 2 / WADDLE_CADENCE, c = t / T, r = waddleFoot(frac(c)), l = waddleFoot(frac(c + 0.5));
  const sway = Math.sin(2 * Math.PI * (c - 0.05));
  return {body: {knock: {amount: 1, step: {r: r.fwd, l: l.fwd}, lift: {r: r.lift, l: l.lift}, dip: 0.012 * Math.abs(Math.sin(2 * Math.PI * c)), shift: -0.03 * sway}, lean: -0.035 * sway}};
};
