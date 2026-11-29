// EDU-EP51-SHORT W5.2 SET-SOFA per-frame base (Boss, G1, 28 Nov 2026; EDU-EP51-BOARD-R3 Boss groups: "the per-frame `sofaShot` and
// card-on-mitten anchor, steam drift, bowl flight, spill with phone"). The look frames keep `looks.ts` `sofaShot` unchanged; shots paint
// through `paintSofaFrame`, which takes every per-frame value (pose, arms, face, hop, knees, bowl, steam, spill) from the shot file.
// Used by G1 (B01-SH01, B01-SH02, B02-SH01, B02-SH03) and later by G2/G4 (the spill state, the floor bowl, `jayHandPx` for the card).
import type {FigAnchors, FigPose} from '../kit/cast';
import {ell, hardFill, inkLine, INK, washAt} from '../kit/draw';
import type {ExpressionId} from '../kit/expressions';
import type {FaceState} from '../kit/head';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {paintPhoneDown, paintPhoneHeld, paintSeated, paintSofaCurl, paintSofaFetal, paintSpillOn, PROP, type ArmM, type Lap, type SpillParts} from './jay';
import {BOWL_FLOOR, FEET_Z, JAY_HIP, MEASURE} from './looks';
import {contact, lampGlow, paintPillow, paintRoomBack, paintSofa} from './set';
import {jitter, lerp} from './shot51';

export type Arms = {r: ArmM; l: ArmM};
const mixPt = (a: Pt, b: Pt, e: number): Pt => [lerp(a[0], b[0], e), lerp(a[1], b[1], e)];
/** Two seated arm sets mixed at `e` (each hand travels on the straight line between targets; the kit solves the elbow every frame). */
export const mixArms = (a: Arms, b: Arms, e: number): Arms => ({
  r: {via: mixPt(a.r.via, b.r.via, e), to: mixPt(a.r.to, b.r.to, e)}, l: {via: mixPt(a.l.via, b.l.via, e), to: mixPt(a.l.to, b.l.to, e)},
});

/** Round 6 W1 (Film, 29 Nov 2026; waist-up close shots): a seated arm set with both mittens `dy` m higher and the elbows `dy / 2` higher
 *  (shoulder-relative), so the bowl and phone sit at belly height above the frame's bottom edge instead of on the (now unseen) lap. */
export const raiseArms = (a: Arms, dy = 0.10): Arms => {
  const up = (m: ArmM): ArmM => ({via: [m.via[0], m.via[1] + dy / 2], to: [m.to[0], m.to[1] + dy]});
  return {r: up(a.r), l: up(a.l)};
};

/** A painter that records nothing: runs the figure solver for its anchors only (the card anchor in the Overlay, measure scripts). */
const NOOP: Painter = new Proxy(function () {}, {get: (_t, k) => (k === 'alpha' ? 1 : k === 't' || k === 'frame' ? 0 : NOOP), apply: () => NOOP}) as unknown as Painter;
/** Jay's painted RIGHT (or LEFT) mitten point (px) for these arms and pose fields, solved exactly as `paintSofaFrame` paints it (no pixels).
 *  The PHONE-UI card's corner rides on it. */
export const jayHandPx = (c: YCam, arms: Arms, side: 'r' | 'l' = 'r', fig?: Partial<FigPose>, roll?: number, lap: Lap = {}, legs3d = true): Pt | null => {
  const {a} = paintSeated(NOOP, c, {hip: JAY_HIP, feetZ: FEET_Z, face: 'neutral', arms, fig, armsRide: true, roll, lap, legs3d});
  return a ? (side === 'r' ? a.rHand : a.lHand) : null;
};

/** Round 9: `arms` with the `side` mitten moved (and its elbow half as far) so the painted mitten lands on picture point `target` (px): a hand
 *  aimed at a world point such as a knee. Two figure solves give the picture scale of the shoulder-relative metres. */
export const armTo = (c: YCam, arms: Arms, side: 'r' | 'l', target: Pt, fig?: Partial<FigPose>): Arms => {
  const h0 = jayHandPx(c, arms, side, fig), m = arms[side];
  const h1 = jayHandPx(c, {...arms, [side]: {via: m.via, to: [m.to[0] + 0.05, m.to[1] + 0.05]}}, side, fig);
  if (!h0 || !h1) return arms;
  const ux = (h1[0] - h0[0]) / 0.05 || 1, uy = (h1[1] - h0[1]) / 0.05 || -1, dx = (target[0] - h0[0]) / ux, dy = (target[1] - h0[1]) / uy;
  return {...arms, [side]: {via: [m.via[0] + dx / 2, m.via[1] + dy / 2], to: [m.to[0] + dx, m.to[1] + dy]}};
};

// ---------------------------------------------------------------------------------------------------------------- bowl and steam
/** The bowl at rim centre (cx, cy), rotated `rot` radians about its base (a held wobble, the flight spin; π = upside down). `full` = broth,
 *  noodles and chopsticks. Same shapes as `jay.ts` `paintBowl` at rot 0. */
export const paintBowlR = (p: Painter, cx: number, cy: number, rx: number, ry: number, h: number, seed: number, {full = false, rot = 0, chop = true}: {full?: boolean; rot?: number; chop?: boolean} = {}) => {
  const bx = cx, by = cy + ry + h * 0.8, cs = Math.cos(rot), sn = Math.sin(rot);
  const R = (q: Pt): Pt => [bx + (q[0] - bx) * cs - (q[1] - by) * sn, by + (q[0] - bx) * sn + (q[1] - by) * cs];
  const body = Array.from({length: 11}, (_, i): Pt => { const t = Math.PI * (i / 10); return [cx + rx * Math.cos(t), cy + Math.sin(t) * (ry + h * Math.sin(t) ** 0.6)]; }).map(R);
  hardFill(p, seed, PROP.bowl, body);
  washAt(p, seed + 1, '#c8c2b4', 120, body.filter((_, i) => i <= 5), 0.2, 0);
  inkLine(p, seed + 2, body, {color: mixColor(PROP.bowl, INK, 0.6), weight: 0.8, closed: false});
  const band = Array.from({length: 11}, (_, i): Pt => { const t = Math.PI * (i / 10); return [cx + rx * 0.98 * Math.cos(t), cy + ry * Math.sin(t) + h * 0.18]; }).map(R);
  inkLine(p, seed + 3, band, {color: PROP.bowlRim, weight: 1.6, closed: false});
  const rim = ell(cx, cy, rx, ry, 22).map(R);
  hardFill(p, seed + 4, full ? PROP.broth : '#e9e2d4', rim);
  if (full) {
    for (let i = 0; i < 5; i++) inkLine(p, seed + 10 + i, Array.from({length: 5}, (_, k): Pt => [cx - rx * 0.7 + k * rx * 0.35, cy - ry * 0.4 + (i - 2) * ry * 0.22 + Math.sin(k * 2 + i) * ry * 0.18]).map(R), {color: PROP.noodle, weight: 1.6, closed: false, curve: 0.5});
    if (chop) {
      inkLine(p, seed + 20, [R([cx - rx * 1.05, cy - ry * 0.9]), R([cx + rx * 1.25, cy - ry * 1.6])], {color: PROP.chop, weight: 1.5, closed: false});
      inkLine(p, seed + 21, [R([cx - rx * 1.0, cy - ry * 0.5]), R([cx + rx * 1.3, cy - ry * 1.1])], {color: PROP.chop, weight: 1.5, closed: false});
    }
  }
  inkLine(p, seed + 5, rim, {color: mixColor(PROP.bowl, INK, 0.6), weight: 0.8});
};
/** Rim centre of the bowl held in the LEFT mitten (the mitten grips the bowl's +x side), as `paintBowlHeld`. */
export const heldBowlAt = (lHand: Pt, u: number): Pt => [lHand[0] - 0.085 * u, lHand[1] - 0.005 * u];

export type Steam = {
  /** Shot seconds; the wisps rise about 0.10 m per 1.1 s cycle and drift to screen right (away from the phone). */
  t: number;
  /** Run the cycle backward (the B02-SH01 rewind: steam sinks into the bowl). */
  reverse?: boolean;
  /** 0..1 sideways shiver (the B01-SH02 twinge), seeded per frame. */
  shiver?: number;
  frame?: number;
  /** 0..1 how much is left (fades the wisps' length). */
  amount?: number;
};
/** Three short broken wisps over the bowl's rim centre (cx, cy), never drawn left of the bowl's centre minus one radius (the phone side). */
export const paintSteam = (p: Painter, cx: number, cy: number, u: number, s: Steam) => {
  const amt = s.amount ?? 1;
  if (amt <= 0.02) return;
  for (let i = 0; i < 3; i++) {
    let ph = (s.t / 1.1 + i / 3) % 1; if (s.reverse) ph = 1 - ph;
    const len = (1 - ph * 0.6) * amt, sx = (s.shiver ?? 0) * jitter((s.frame ?? 0) * 3 + i, 51) * 0.008 * u;
    const x0 = cx + (i - 1) * 0.032 * u + ph * 0.035 * u + sx, y0 = cy - 0.03 * u - ph * 0.07 * u - (i === 1 ? 0.012 * u : 0);
    const n = 4, pts: Pt[] = Array.from({length: n}, (_, k): Pt => [x0 + k * 0.011 * u * len + Math.sin(k * 1.6 + i + s.t * 4) * 0.009 * u, y0 - k * 0.028 * u * len]);
    inkLine(p, 51720 + i, pts, {color: '#fffaf0', weight: 1.1, closed: false, curve: 0.5});
  }
};

// ---------------------------------------------------------------------------------------------------------------- the frame
export type SofaFrame = {
  face: ExpressionId; faceState?: Partial<FaceState>;
  arms: Arms;
  /** Extra kit pose fields: `lift` (seat hop, m), `nod` (head units), `kneesIn` (0..1), `headCock` (deg). Arm targets ride the hop. */
  fig?: Partial<FigPose>;
  /** The bowl in the LEFT mitten (`rot` wobble in radians), or absent. */
  bowl?: {rot?: number; steam?: Steam | false; full?: boolean};
  /** The phone in the RIGHT mitten (default true). */
  phone?: boolean;
  /** W5.2 G4: the held phone turned about the mitten, radians. */
  phoneTilt?: number;
  /** BOWL-FLOOR upright and empty on the rug; `y` lifts it (bounce), `rot` rocks it. */
  floorBowl?: {y?: number; rot?: number};
  /** Spill state on the figure (`paintSpillOn` parts). */
  spill?: SpillParts;
  /** W5.2 G2: whole seated card rolled about the hips, degrees (+ = toward screen right; B04-SH03 tip-over). Held props roll with it. */
  roll?: number;
  /** Painted after the figure in picture space, with its anchors (strands, splashes, flying props). */
  after?: (p: Painter, a: FigAnchors, u: number) => void;
  draft?: boolean;
  /** Round 3 D1: lap staging options (knee swing); the lap staging is always on in the shots. */
  lap?: Lap;
  /** Round 9 (user, 29 Nov 2026): Jay's kit 3D seated legs (default true). false = the Round 5 lap legs, kept by the shots the user passed
   *  as they were (B04-SH02, B04-SH03 waist-up opening). */
  legs3d?: boolean;
};
export const BOWL_SEED = 51700;

/** BOWL-FLOOR (and any bowl on the floor plane) at world `at` (centre of the base), sized and squashed by the view, rotated `rot`. */
export const paintFloorBowl = (p: Painter, c: YCam, at: V3, {rot = 0, seed = 51810, shadow = true}: {rot?: number; seed?: number; shadow?: boolean} = {}) => {
  if (shadow) contact(p, c, seed - 10, [at[0], 0.006, at[2]], 0.11 * Math.max(0.5, 1 - at[1] * 4), 110 * Math.max(0.3, 1 - at[1] * 5));
  const q = camPoint(c, [at[0], at[1] + 0.08, at[2]]), u = camUnit(c, at);
  if (!q) return;
  const sq = Math.max(0.25, Math.sin(Math.atan2(c.y - at[1] - 0.08, Math.hypot(c.x - at[0], c.z - at[2]))));
  paintBowlR(p, q[0], q[1], 0.09 * u, 0.09 * u * sq, 0.075 * u, seed, {rot});
};

/** One SET-SOFA frame: room, sofa, pillow, the floor bowl, Jay seated with his held props, `after`, the lamp glow. Returns Jay's anchors. */
export const paintSofaFrame = (p: Painter, c: YCam, o: SofaFrame): {a: FigAnchors | null; u: number} => {
  MEASURE.length = 0;
  const draft = o.draft ?? false;
  paintRoomBack(p, c, {draft});
  paintSofa(p, c, {draft});
  paintPillow(p, c, undefined, {draft});
  if (o.floorBowl) paintFloorBowl(p, c, [BOWL_FLOOR[0], o.floorBowl.y ?? 0, BOWL_FLOOR[2]], {rot: o.floorBowl.rot ?? 0});
  const held = (q: Painter, a: FigAnchors, u: number) => {
    if (o.spill) paintSpillOn(q, a, u, o.spill);
    if (o.bowl) {
      const [bx, by] = heldBowlAt(a.lHand, u);
      paintBowlR(q, bx, by, 0.09 * u, 0.032 * u, 0.075 * u, BOWL_SEED, {full: o.bowl.full ?? true, rot: o.bowl.rot ?? 0});
      if (o.bowl.steam) paintSteam(q, bx, by, u, o.bowl.steam);
    }
    if (o.phone !== false) paintPhoneHeld(q, a.rHand, u, o.phoneTilt);
    o.after?.(q, a, u);
  };
  const so = {hip: JAY_HIP, feetZ: FEET_Z, face: o.face, faceState: o.faceState, arms: o.arms, held, fig: o.fig, armsRide: true, roll: o.roll, lap: o.lap ?? {}, legs3d: o.legs3d ?? true};
  const {a, u} = paintSeated(p, c, so);
  if (a) MEASURE.push({who: 'JAY', a, u});
  lampGlow(p, c);
  return {a, u};
};

/** A noodle strand from the held bowl to Jay's mouth, `k` 0..1 of its length drawn from the bowl up (B02-SH01 slurp strand, B02-SH02 sucks it). */
export const paintStrand = (p: Painter, a: FigAnchors, u: number, k: number, seed = 51790) => {
  if (k <= 0.02) return;
  const [bx, by] = heldBowlAt(a.lHand, u), mouth: Pt = [a.head[0] - 0.005 * u, a.chin - 0.045 * (a.chin - a.headTop) / 0.42];
  const n = 8, pts: Pt[] = [];
  for (let i = 0; i <= Math.round(n * k); i++) { const s = i / n; pts.push([lerp(bx + 0.01 * u, mouth[0], s) + Math.sin(s * Math.PI) * 0.025 * u, lerp(by - 0.01 * u, mouth[1], s)]); }
  if (pts.length >= 2) inkLine(p, seed, pts, {color: PROP.noodle, weight: 1.8, closed: false, curve: 0.5});
};

/** Round 3 D5 (Film): the slurp that reads at 270 px: three thick dark-edged noodles from the bowl up into his mouth, drawn from the bowl
 *  (s0 = 0) or with their lower ends already sucked up (s0 > 0), and the chopsticks standing up out of the bowl with their tips at his lip
 *  (pushing the noodles in). `k` 0..1 grows the strands from the bowl. */
export const paintSlurp = (p: Painter, a: FigAnchors, u: number, {k = 1, s0 = 0, chop = true}: {k?: number; s0?: number; chop?: boolean} = {}) => {
  if (k <= 0.02 || s0 >= 0.97) return;
  const [bx, by] = heldBowlAt(a.lHand, u), mouth: Pt = [a.head[0] - 0.005 * u, a.chin - 0.045 * (a.chin - a.headTop) / 0.42];
  if (chop) for (const [i, dx] of [[0, -0.02], [1, 0.012]] as const) {
    const base: Pt = [bx + dx * u + 0.05 * u, by - 0.01 * u], tip: Pt = [mouth[0] + dx * 0.5 * u + 0.025 * u, mouth[1] + 0.03 * u];
    const t: Pt = [lerp(base[0], tip[0], Math.min(1, k * 1.2)), lerp(base[1], tip[1], Math.min(1, k * 1.2))];
    inkLine(p, 51795 + i * 2, [base, t], {color: mixColor(PROP.chop, INK, 0.5), weight: 3.6, closed: false});
    inkLine(p, 51796 + i * 2, [base, t], {color: PROP.chop, weight: 2.4, closed: false});
  }
  for (let j = 0; j < 3; j++) {
    const ox = (j - 1) * 0.014 * u, n = 8, pts: Pt[] = [];
    for (let i = 0; i <= Math.round(n * k); i++) { const s = lerp(s0, 1, i / n); pts.push([lerp(bx + 0.01 * u + ox, mouth[0] + ox * 0.3, s) + Math.sin(s * Math.PI) * 0.03 * u, lerp(by - 0.01 * u, mouth[1], s)]); }
    if (pts.length >= 2) { inkLine(p, 51890 + j * 2, pts, {color: mixColor(PROP.noodle, INK, 0.55), weight: 4.2, closed: false, curve: 0.5}); inkLine(p, 51891 + j * 2, pts, {color: PROP.noodle, weight: 2.8, closed: false, curve: 0.5}); }
  }
};

/** Spilled broth and noodles in flight (B02-SH03 local 3-13): a blob travelling from `from` to `to` (px), `e` 0..1, stretched along the path. */
export const paintSpillFlight = (p: Painter, from: Pt, to: Pt, e: number, u: number, seed = 51840) => {
  if (e <= 0 || e >= 1) return;
  const arcH = 0.10 * u * Math.sin(e * Math.PI), x = lerp(from[0], to[0], e), y = lerp(from[1], to[1], e) - arcH;
  washAt(p, seed, PROP.broth, 170, ell(x, y, 0.07 * u, 0.04 * u, 16, 0.3), 0.3, 0.2);
  for (let i = 0; i < 4; i++) {
    const ox = (i - 1.5) * 0.03 * u, pts: Pt[] = Array.from({length: 5}, (_, k): Pt => [x + ox + Math.sin(k * 1.7 + i) * 0.012 * u, y - 0.04 * u + k * 0.022 * u]);
    inkLine(p, seed + 1 + i, pts, {color: PROP.noodle, weight: 2.0, closed: false, curve: 0.6});
  }
};
/** A splosh on landing (drops flung out round `at`, px), `e` 0..1 over a few frames. */
export const paintSplosh = (p: Painter, at: Pt, e: number, u: number, seed = 51850) => {
  if (e <= 0 || e >= 1) return;
  for (let i = 0; i < 7; i++) {
    const ang = Math.PI * (1.05 + i * 0.13), r = (0.08 + 0.10 * e) * u, d = 0.012 * u * (1 - e * 0.6);
    hardFill(p, seed + i, PROP.broth, ell(at[0] + Math.cos(ang) * r * 1.6, at[1] + Math.sin(ang) * r * 0.8 - 0.03 * u * Math.sin(e * Math.PI), d, d, 8));
  }
};
/** A chopstick at picture point `c` (its middle), angle `ang`, length 0.22 m. */
export const paintChopstick = (p: Painter, cx: number, cy: number, ang: number, u: number, seed: number) => {
  const L = 0.11 * u, dx = Math.cos(ang) * L, dy = Math.sin(ang) * L;
  inkLine(p, seed, [[cx - dx, cy - dy], [cx + dx, cy + dy]], {color: PROP.chop, weight: 2.0, closed: false});
};

// ---------------------------------------------------------------------------------------------------------------- W5.2 G2 (Boss, 28 Nov 2026)
/** Code positions of the curl state (BOARD-R3 "Cast and continuity"; looks.ts `CURL_BASE` and the LS-JAY-CURL pillow and phone). */
export const CURL = {base: [0.0, 0.46, -0.30] as V3, pillow: [0.64, 0.62, -0.42] as V3, // Round 3 D2: under the fetal curl's head (was 0.80)
   phone: [-0.36, 0.462, -0.10] as V3, seatNoodle: [-0.14, 0.42, 0.02] as V3};

/** A drop of broth falling from `from` (px) by `fall` px over e 0..1 (B02-SH04 chin drip, B03-SH02 still dripping): a teardrop stretched by speed. */
export const paintDrip = (p: Painter, from: Pt, fall: number, e: number, u: number, seed = 51870) => {
  if (e < 0 || e > 1) return;
  const y = from[1] + fall * e * e, r = 0.007 * u, st = 1 + 1.6 * e;
  hardFill(p, seed, PROP.broth, [[from[0], y - r * 2.2 * st], [from[0] + r, y - r * 0.2], [from[0] + r * 0.7, y + r * 0.8], [from[0], y + r], [from[0] - r * 0.7, y + r * 0.8], [from[0] - r, y - r * 0.2]]);
};

/** The seat-edge noodle (BOARD-R3: over the seat's front edge, directly above BOWL-FLOOR, painted with the curl state). `drop` 0..1 lowers its
 *  free end toward the bowl's rim (B05-SH02). */
export const paintSeatEdgeNoodle = (p: Painter, c: YCam, {drop = 0}: {drop?: number} = {}) => {
  const [x, y, z] = CURL.seatNoodle, len = 0.12 + 0.18 * drop;
  const w: V3[] = [[x - 0.03, y + 0.02, z - 0.06], [x - 0.01, y + 0.025, z - 0.02], [x, y + 0.01, z], [x + 0.01, y - len * 0.5, z + 0.005], [x - 0.005, y - len, z + 0.01]];
  const pts = w.map((q) => camPoint(c, q));
  if (pts.some((q) => !q)) return;
  inkLine(p, 51880, pts as Pt[], {color: PROP.noodle, weight: 2.0, closed: false, curve: 0.6});
};

export type CurlFrame = {/** Round 3 D2: roll added to the fetal curl, deg (B05-SH01 shoulder shake). */ shake?: number; squash?: number; rise?: number; shiver?: boolean; phoneDown?: boolean; seatNoodle?: {drop?: number} | false; floorBowl?: {y?: number; rot?: number}; draft?: boolean;
  /** Painted after the curl (a falling chopstick or phone). */ after?: (p: Painter) => void};
/** One SET-SOFA frame in the curl state (`new: sofa-curl`): room, sofa, the pillow at its curl spot, BOWL-FLOOR, the seat-edge noodle, the phone
 *  face-down, Jay curled (`paintSofaCurl` with squash and breathing), `after`, the lamp glow. Same set calls as `paintSofaFrame`. */
export const paintSofaCurlFrame = (p: Painter, c: YCam, o: CurlFrame = {}) => {
  MEASURE.length = 0;
  const draft = o.draft ?? false;
  paintRoomBack(p, c, {draft});
  paintSofa(p, c, {draft});
  paintPillow(p, c, CURL.pillow, {draft});
  paintFloorBowl(p, c, [BOWL_FLOOR[0], o.floorBowl?.y ?? 0, BOWL_FLOOR[2]], {rot: o.floorBowl?.rot ?? 0});
  if (o.seatNoodle !== false) paintSeatEdgeNoodle(p, c, o.seatNoodle ?? {});
  if (o.phoneDown !== false) paintPhoneDown(p, c, CURL.phone);
  // Round 3 D2 (Film): the shots paint the profile fetal curl; `paintSofaCurl` stays for the LS-JAY-CURL look frame (looks.ts)
  const r = paintSofaFetal(p, c, {rise: o.rise ?? 0, squash: o.squash ?? 1, shake: o.shake ?? 0});
  void paintSofaCurl;
  if (r) MEASURE.push({who: 'JAY-CURL', a: {head: r.anchors.head} as unknown as FigAnchors, u: r.u});
  o.after?.(p);
  lampGlow(p, c);
  return r;
};

/** A seated arm solved from the shoulder for a hand target `to` (metres from the shoulder, picture plane): two bones, the upper 0.255 m and the
 *  forearm to `to` 0.23 m (the mitten anchor sits about 0.03 m past `to`), the elbow on the side away from the body (`side` 'l' = screen right).
 *  Keeps both bones at length through a reach (mixing two `via` points shortens the arm mid-move: AN04). A target out of reach is pulled in. */
export const solveArm = (to: Pt, side: 'r' | 'l', L1 = 0.255, L2 = 0.23): ArmM => {
  let [x, y] = to, d = Math.hypot(x, y);
  const max = L1 + L2 - 0.005;
  if (d > max) { x *= max / d; y *= max / d; d = max; }
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - a * a)), bx = x * a / d, by = y * a / d, px = -y / d, py = x / d;
  const e1: Pt = [bx + h * px, by + h * py], e2: Pt = [bx - h * px, by - h * py];
  const via = (side === 'l') === (e1[0] > e2[0]) ? e1 : e2;
  return {via, to: [x, y]};
};

/** A single loose noodle that has to read at 270 px against the cardigan or the wall (B02-SH04 drop and the pinched knee noodle): a thin dark
 *  edge under a thick noodle-yellow stroke. */
export const paintNoodle = (p: Painter, seed: number, pts: Pt[], weight = 3.4) => {
  inkLine(p, seed + 100, pts, {color: mixColor(PROP.noodle, INK, 0.55), weight: weight + 1.4, closed: false, curve: 0.6});
  inkLine(p, seed, pts, {color: PROP.noodle, weight, closed: false, curve: 0.6});
};
