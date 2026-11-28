import {mixColor, type Painter, type Pt} from '../kit/painter';
import {camPoint, type YCam} from '../kit/ycam';
import type {V3} from '../kit/space';
import {inkLine} from '../kit/draw';
import {add, ballKeys, clamp, cross, dot, keyAt, mul, newRig, nrm, paintBeast, sub, type BeastAnchors, type BeastPlace, type Build, type Key, type L3, type Part} from './beast';

// Panther chameleon on the creature kit (Film, EDU-EP50 W3.1 look stills, 28 Nov 2026; EDU-EP50-BRIEF-R1 SP50-1 build and SP50-2 colour field).
// Designed from the story first (brief "Story read" and "Cast"): a young male panther chameleon who acts with turret eyes, casque, throat, body and tail,
// whose own skin gives him away. Posed from real references filed under projects/edu/EDU-EP50/references/2026-11-28_panther-chameleon-*.jpg (AQ06).
// Creature-local metres (s forward toward the snout, y up from the PERCH TOP, l toward the left flank); every size is written for Khiao (total 0.30 m)
// and scaled by k = L / 0.30, so To (0.48 m) and the female (0.27 m) are the same build with other parameters (CHAM_VARIANTS).
// The perch (a round branch along s) is part of the build, so feet that wrap it and a tail that winds round it depth-sort against it quad by quad;
// the set paints the rest of the same branch with `perchBuild` through the same painter, so the two copies match (see `paintChameleon`).
// Colour is reflected, never emitted (brief, research finding 4): the colour field only sets each station's base colour before the kit shading; no glow.

const lerp3 = (a: L3, b: L3, t: number): L3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const hsh = (n: number) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
/** Kit shading darkens every quad toward '#1c1a14' by 0.18 x (1 - y / 0.6) (contact darkening meant for 1 m+ creatures); a 5 cm-high creature gets ~0.17
 * everywhere, so palette colours are pre-lifted by that share (an exact inverse of the mix). Kit finding for Boss: a creature-height scale for that term. */
const UNSHADE = 0.17;
const unshade = (c: string, k = UNSHADE) => {
  const d = [0x1c, 0x1a, 0x14], v = [1, 3, 5].map((i, j) => clamp((parseInt(c.slice(i, i + 2), 16) - k * d[j]) / (1 - k), 0, 255));
  return '#' + v.map((x) => Math.round(x).toString(16).padStart(2, '0')).join('');
};

/** One colour state. Hex values are the brief's key (EDU-EP50-BRIEF-R1 "Colour and value key"); `unshade` is applied at build time. */
export type ChamPalette = {base: string; back: string; belly: string; head: string; bar: string; stripe: string; lip: string; crest: string; turret: string; iris: string};
export type ChamVariant = {
  id: string; label: string;
  /** total length snout to tail tip (m, straight) */ L: number;
  /** extra casque height (unit m at L 0.30) */ casque: number;
  /** rostral ridge strength 0..1 (snout-top ridge) */ rostral: number;
  /** jowl fullness 0..1 (lower head depth) */ jowl: number;
  /** body half-width / Khiao's (rounder female > 1) */ girth: number;
  /** tail thickness factor */ tailK: number;
  /** vertical bars on the flank: count, half-width (unit m), irregularity 0..1 */ bars: {n: number; w: number; jitter: number};
  /** white lateral stripe lip to flank */ stripe: boolean;
  /** resting squint 0..1 (To's heavy lids) */ squint: number;
  palettes: Record<string, ChamPalette>;
};

const P_KHIAO: Record<string, ChamPalette> = {
  rest: {base: '#5aa23a', back: '#4f9634', belly: '#7fbf5a', head: '#62aa40', bar: '#3f7fb0', stripe: '#eef0dc', lip: '#f2f2e2', crest: '#6db04a', turret: '#5aa23a', iris: '#e0b23a'},
  // fix pass 1 (viewer check 28 Nov 2026, R-C): the brief's #f2a12a rendered yellow-gold under the soft light; full flush is a true orange (hue about 25 deg, never red)
  flush: {base: '#e8701a', back: '#dc6414', belly: '#f08c38', head: '#f08e28', bar: '#f6d8a6', stripe: '#f6bc48', lip: '#f8cc6a', crest: '#f29630', turret: '#e8701a', iris: '#f0c050'},
  drab: {base: '#7d7060', back: '#74675a', belly: '#8e8272', head: '#827564', bar: '#5f5446', stripe: '#9a8e7c', lip: '#a39684', crest: '#857868', turret: '#7d7060', iris: '#a08a5a'},
};
export const CHAM_VARIANTS: Record<'KHIAO' | 'TO' | 'FEMALE', ChamVariant> = {
  KHIAO: {id: 'AS-CHAM-KHIAO-R1', label: 'Khiao: young male panther chameleon, 0.30 m, slim, modest casque, short rostral ridge', L: 0.30, casque: 0.006, rostral: 0.5, jowl: 0.2, girth: 1, tailK: 1, bars: {n: 6, w: 0.0036, jitter: 0.2}, stripe: true, squint: 0, palettes: P_KHIAO},
  // TO and FEMALE: parameters and palettes from the brief, first painted on LS-TO-*, LS-FEMALE-*, LS-LINEUP (W3.1 round 2, 28 Nov 2026; not user-approved).
  TO: {id: 'AS-CHAM-TO-R0', label: 'To: big male panther chameleon, 0.48 m, heavy jowls, tall casque, prominent rostral ridge, thick tail', L: 0.48, casque: 0.009, rostral: 1, jowl: 0.8, girth: 1.12, tailK: 1.25, bars: {n: 4, w: 0.0085, jitter: 0.45}, stripe: true, squint: 0.4,
    palettes: {
      rest: {base: '#3f8a3a', back: '#367c33', belly: '#62a457', head: '#45903f', bar: '#2e5a8a', stripe: '#d9dcc4', lip: '#e2e2cc', crest: '#4c9644', turret: '#3f8a3a', iris: '#d0a030'},
      flush: {base: '#d8601a', back: '#cc5614', belly: '#e4823a', head: '#e27e28', bar: '#ecd2a8', stripe: '#e89c40', lip: '#f0b868', crest: '#e28430', turret: '#d8601a', iris: '#e8c050'},
    }},
  FEMALE: {id: 'AS-CHAM-FEMALE-R0', label: 'Female panther chameleon, 0.27 m, rounder body, low casque, no rostral ridge', L: 0.27, casque: 0.0015, rostral: 0, jowl: 0.1, girth: 1.18, tailK: 0.9, bars: {n: 5, w: 0.006, jitter: 0.2}, stripe: false, squint: 0.1,
    palettes: {
      // W5.2 (Boss, viewer note: blush not seen): the peach blush is carried by the flank bars (soft peach patches) and a stronger lip
      rest: {base: '#a9cf8a', back: '#9cc47c', belly: '#bfdca4', head: '#acd08e', bar: '#eba98c', stripe: '#e9b8a0', lip: '#eea888', crest: '#b2d494', turret: '#a9cf8a', iris: '#d8b060'},
      reject: {base: '#2e2420', back: '#281f1b', belly: '#3a2e28', head: '#30251f', bar: '#e8792a', stripe: '#3a2e28', lip: '#4a3a30', crest: '#30251f', turret: '#2e2420', iris: '#c08a40'},
    }},
};

/** Eye aim: `yaw` from straight out of the side (0) toward the snout (+) / tail (-), `pitch` up (+), radians; or `at`, a creature-local target (use `toLocal`). */
export type EyeAim = {yaw?: number; pitch?: number; at?: L3};
export type ChamPose = {
  /** colour state: palette `from`, optional `to` and the wash 0..1 (`front` travels snout -> tail with a soft edge; `even` mixes everywhere) */
  skin?: {from: string; to?: string; t?: number; mode?: 'front' | 'even'};
  eyeR?: EyeAim; eyeL?: EyeAim;
  /** 0..1 display: body taller and thinner side-on, throat (gular) puffed, casque up */ display?: number;
  /** 0..1 belly and chin down on the perch, legs splayed */ flatten?: number;
  /** 0..1 slump: body lower, head down */ slump?: number;
  /** tail: `wrap` round the perch (rest grip), `coil` a hanging spiral beside it (`coil` 0 loose .. 1 tight), `lie` along the perch top */
  tail?: 'wrap' | 'coil' | 'lie'; coil?: number; tailSide?: 1 | -1;
  /** 0..1 jaw open (35 deg at 1), squint 0..1 (lid closes over the turret opening), head pitch (rad, + up) */
  jaw?: number; squint?: number; headPitch?: number;
  /** W5.2 (EDU-EP50 hard batch): throat puff 0..1 (defaults to `display`; a deflate keeps the body tall) */ throat?: number;
  /** W5.2: chest up 0..1: the front of the body and the head rise (court pose); the front legs straighten by IK, the feet stay on the perch */ chest?: number;
  /** W5.2: legs straighten 0..1: the whole body rises 5 mm (x k) off the perch, feet stay wrapped (display stance; the board asks 0.01 m, but the legs are at full reach at 5 mm with display 1: AQ03 keeps the bone lengths) */ stand?: number;
  /** W5.2 walk and climb: per-leg wrist position along the perch (creature-local s, m) and lift 0..1 (0 = wrapped on the perch; 1 = up 14 mm x k,
   * toes open). Unset legs keep the rest grip. A posed wrist also swings its shoulder or hip 0.4 x its offset from rest along the body (girdle swing,
   * EDU-EP50 fix pass 2 M4: the reach comes from the shoulder, AQ03, so a step does not straighten the leg). */ feet?: Partial<Record<LegId, {s?: number; lift?: number}>>;
  /** EDU-EP50 fix pass 2 (M4): walking crouch 0..1: the body rides 6 mm (x k) lower so elbows and knees stay bent through a step */ crouch?: number;
};
export type LegId = 'FR' | 'FL' | 'HR' | 'HL';
/** Rest wrist s of each leg (creature-local metres at Khiao size; multiply by L / 0.30). */
export const CHAM_FOOT_S: Record<LegId, number> = {FR: 0.036, FL: 0.036, HR: -0.062, HL: -0.062};
/** The perch the creature stands on, in world terms, so the bark pattern and slope match the set's copy: axis y at world x is `slope * x - r`. */
export type ChamPerch = {r: number; slope: number; atX: number; dir: 1 | -1; span?: [number, number]};
export type ChamBuild = Build & {variant: ChamVariant};

/** Bark colour as a function of WORLD x along the branch and the quad's normal y (top lit, underside cool), shared by both perch copies. */
export const barkCol = (x: number, side: number): string => {
  // fix pass 1 (P-C): value noise interpolated smoothly along x instead of 18 mm cells, so the bark has no block strips; fissures and lichen are painted by the set
  const vn = (q: number, o: number) => { const i = Math.floor(q), f = q - i, e = f * f * (3 - 2 * f); return hsh(i + o) * (1 - e) + hsh(i + 1 + o) * e; };
  const r = vn(x / 0.03, 0), r2 = vn(x / 0.05, 913), fis = Math.sin(side * 9 + vn(x / 0.02, 57) * 6.283);
  let c = mixColor('#5e4c3e', '#8c7660', clamp(0.5 + 0.55 * side));
  c = mixColor(c, '#4a3a2e', 0.3 * sm(0.6, 0.95, fis));   // long soft fissure shade along the branch
  c = mixColor(c, '#a39a7c', 0.22 * sm(0.6, 0.9, r) * sm(-0.2, 0.2, side));   // lichen bloom on the lit half
  c = mixColor(c, '#b8b490', 0.18 * sm(0.75, 0.95, r2) * sm(0.2, 0.5, side));
  return unshade(c, 0.12);
};
/** One branch loft from world x0 to x1 (set copy), local frame = world (paint with at [0,0], heading 0, ground 0). */
export const perchKeys = (x0: number, x1: number, r: number, slope: number, step = 0.01): Key[] => {
  const n = Math.max(2, Math.ceil((x1 - x0) / step));
  return Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return {p: [x, slope * x - r, 0] as L3, a: r, b: r}; });
};
/** The set's copy of the branch as a Build (same LOOK and colour as the creature's perch). */
export const perchBuild = (x0: number, x1: number, r: number, slope: number): Build => {
  const R = newRig(); R.bone('perch', null);
  const keys = perchKeys(x0, x1, r, slope);
  R.loft('perch', {m: 16, keys, col: (u, side) => barkCol(keyAt(keys, u).p[0], side)});
  R.B.look = CHAM_LOOK;
  return R.B;
};

/** Soft kit look (EDU-EP18 hippo fix round 1): rounder loft (EDU-EP50 fix pass 1: sub 6, ring 5 against close-range faceting), continuous light, warm-cool rim, thin edge lines. */
export const CHAM_LOOK: NonNullable<Build['look']> = {sub: 6, ring: 5, rim: '#fff2cc', rimK: 0.28, edge: 0.45, far: 0.18};

/** Body stations at rest (unit m, Khiao): s, centre y, half-width a, half-height b. Deep, laterally compressed, arched back. */
const BODY: [number, number, number, number][] = [[-0.075, 0.030, 0.0075, 0.0085], [-0.064, 0.034, 0.0105, 0.0135], [-0.044, 0.040, 0.0125, 0.0195], [-0.018, 0.044, 0.013, 0.0225], [0.008, 0.044, 0.013, 0.022], [0.028, 0.0425, 0.012, 0.019], [0.046, 0.0440, 0.0085, 0.0115]];
/** Head stations (unit m): s, centre y, a, b; top raised by the casque at the back two stations. */
const HEAD: [number, number, number, number][] = [[0.034, 0.0450, 0.0085, 0.0120], [0.040, 0.0475, 0.0098, 0.0165], [0.050, 0.0495, 0.0112, 0.0172], [0.059, 0.0485, 0.0114, 0.0145], [0.067, 0.0468, 0.0099, 0.0116], [0.075, 0.0450, 0.0080, 0.0088], [0.082, 0.0436, 0.0056, 0.0062], [0.0865, 0.0430, 0.0026, 0.0030]];

/** Creature-local point of a world point for a placement (no pitch/bank): use it for an eye `at` target such as the camera. */
export const toLocal = (o: Pick<BeastPlace, 'at' | 'heading' | 'ground'>, [x, y, z]: V3): L3 => {
  const h = o.heading, dx = x - o.at[0], dz = z - o.at[1];
  return [dx * Math.cos(h) + dz * Math.sin(h), y - (o.ground ?? 0), dx * Math.sin(h) - dz * Math.cos(h)];
};

export const buildChameleon = (v: ChamVariant, o: ChamPose, perch: ChamPerch): ChamBuild => {
  const k = v.L / 0.30, S = (p: L3): L3 => mul(p, k), Rp = perch.r;
  // EDU-EP50 fix pass 2 (M5): slump 1 drops the body 0.010 m (x k; the board's value, was 0.004) so the belly sinks toward the bark and the IK bends elbows
  // and knees further with the feet unmoved
  const disp = clamp(o.display ?? 0), flat = clamp(o.flatten ?? 0), slump = clamp(o.slump ?? 0), chest = clamp(o.chest ?? 0), stand = clamp(o.stand ?? 0), crouch = clamp(o.crouch ?? 0), thr = clamp(o.throat ?? disp);
  const R = newRig(), B = R.B as ChamBuild;
  B.variant = v; B.look = CHAM_LOOK;

  // ---- colour field (SP50-2): palette mix with a soft front travelling snout -> tail; `d` is 0 at the snout, 1 at the tail tip
  const skin = o.skin ?? {from: 'rest'}, A = v.palettes[skin.from], Bp = skin.to ? v.palettes[skin.to] : A, tw = clamp(skin.t ?? 0), W = 0.25;
  const mixAt = (d: number) => (skin.mode === 'even' ? tw : 1 - sm(tw * (1 + W) - W, tw * (1 + W), d));
  const sSnout = 0.0865 * k;
  const dOf = (s: number) => clamp((sSnout - s) / (0.15 * k)) * 0.5;   // body/head: 0..0.5 over the SVL; the tail adds 0.5..1
  const barMask = (s: number) => {
    let m = 0; const s0 = -0.062 * k, s1 = 0.030 * k;
    for (let i = 0; i < v.bars.n; i++) { const c = s0 + ((s1 - s0) * (i + 0.5)) / v.bars.n + (hsh(i + v.L * 100) - 0.5) * v.bars.jitter * 0.012 * k, w = v.bars.w * k * (1 + (hsh(i + 7) - 0.5) * v.bars.jitter); m = Math.max(m, 1 - sm(w * 0.55, w, Math.abs(s - c))); }
    return m;
  };
  type Region = 'body' | 'head' | 'tail' | 'leg' | 'crest';
  const pal = (P: ChamPalette, rg: Region, s: number, side: number, tu = 0): string => {
    if (rg === 'crest') return P.crest;
    if (rg === 'head') { let c = side > 0.55 ? mixColor(P.head, P.crest, sm(0.55, 0.9, side)) : P.head; if (side < -0.25) c = mixColor(c, P.lip, sm(-0.25, -0.5, side)); return c; }
    if (rg === 'leg') return mixColor(P.base, P.bar, 0.25);
    if (rg === 'tail') { const c = mixColor(P.base, P.back, 0.3), bm = Math.max(0, Math.cos(tu * 26) - 0.55) / 0.45; return mixColor(c, P.bar, 0.55 * bm * (1 - tu)); }
    let c = side > 0.55 ? mixColor(P.base, P.back, sm(0.55, 0.85, side)) : side < -0.55 ? mixColor(P.base, P.belly, sm(-0.55, -0.8, side)) : P.base;
    if (Math.abs(side) < 0.78) c = mixColor(c, P.bar, 0.62 * barMask(s) * (1 - 0.35 * sm(0.3, 0.78, Math.abs(side))));
    if (v.stripe && side < -0.12 && side > -0.5) c = mixColor(c, P.stripe, 0.9 * sm(-0.12, -0.2, side) * (1 - sm(-0.4, -0.5, side)) * (s < 0.02 * k && s > -0.06 * k ? 1 : 0.5));
    return c;
  };
  const colAt = (rg: Region, s: number, side: number, d = dOf(s), tu = 0) => unshade(mixColor(pal(A, rg, s, side, tu), pal(Bp, rg, s, side, tu), mixAt(d)));
  const colOf = (rg: Region, keys: Key[], dFix?: number): Part['col'] => (u, side) => { const s = keyAt(keys, u).p[0]; return colAt(rg, s, side, dFix ?? dOf(s)); };

  // ---- body (root): display = taller and thinner side-on, flatten = belly on the perch top, slump = lower
  const bodyKeys: Key[] = BODY.map(([s, y, a, b]) => {
    const mid = 1 - Math.min(1, Math.abs(s + 0.015) / 0.07), b1 = b * (1 + 0.3 * disp * (0.3 + 0.7 * mid)) * (1 - 0.18 * flat), a1 = a * v.girth * (1 - 0.18 * disp) * (1 + 0.25 * flat);
    let y1 = y + 0.004 * disp - 0.010 * slump + 0.005 * stand - 0.006 * crouch + 0.007 * chest * clamp((s + 0.06) / 0.106); y1 = y1 + ((b1 / k + 0.0006) - y1) * flat;   // flattened: underside just touches y 0
    return {p: S([s, y1, 0]), a: a1 * k, b: b1 * k};
  });
  const body = R.bone('body', null);
  R.loft(body, {m: 12, keys: bodyKeys, col: colOf("body", bodyKeys)});   // no caps: the front cap faced the lens in front views and was painted over the head (depth bias); head and tail close both ends
  // dorsal crest: small cones along the spine (two-sided facets)
  for (let i = 0; i < 9; i++) {
    const u = 0.12 + i * 0.085, kk = keyAt(bodyKeys, u), top: L3 = [kk.p[0], kk.p[1] + kk.b * 0.96, 0], h = (0.0022 + 0.001 * Math.sin(i * 1.7)) * k * (1 + 0.4 * disp);
    R.flat(body, {pts: [add(top, [-0.0022 * k, 0, 0]), add(top, [0.0006 * k, h, 0]), add(top, [0.0022 * k, 0, 0])], col: colAt('crest', kk.p[0], 1), two: true});
  }

  // ---- head (bone on the neck joint): casque top raised, jowl deepens the lower half, display lifts the casque a little; headPitch about the neck
  const hp = (o.headPitch ?? 0) - 0.12 * slump - 0.05 * flat, neck: L3 = bodyKeys[bodyKeys.length - 1].p;
  const rotH = (p: L3): L3 => { const x = p[0] - neck[0], y = p[1] - neck[1], c = Math.cos(hp), s = Math.sin(hp); return [neck[0] + x * c - y * s, neck[1] + x * s + y * c, p[2]]; };
  const headDy = (bodyKeys[bodyKeys.length - 1].p[1] / k) - 0.0440;   // follow the body's neck height
  const headKeys: Key[] = HEAD.map(([s, y, a, b], i) => {
    const cq = (i >= 1 && i < 3 ? v.casque * (1 + 0.25 * disp) : i === 3 ? v.casque * 0.4 : 0), jw = i < 5 ? v.jowl * 0.002 * (1 - i / 5) : 0;
    return {p: rotH(S([s, y + headDy + cq / 2 - jw / 2, 0])), a: a * k, b: (b + cq / 2 + jw / 2) * k};
  });
  const head = R.bone('head', body, 'neck', neck);
  R.loft(head, {m: 12, keys: headKeys, col: colOf('head', headKeys), cap: true});
  // casque fin (W3.1 round 2, coordinator note 2): the helmet silhouette, a thin midline fin rising from the snout ridge to a peak over the back of the head;
  // height v.casque x 1.4 (+25 % in display). Reads in side and three-quarter views; in a front view it is a narrow crest.
  { const ch = v.casque * 1.4 * (1 + 0.25 * disp) * k, fk: Key[] = [[0.0, 0.92], [0.1, 1.0], [0.25, 0.7], [0.42, 0.35], [0.58, 0.08]].map(([u, h]) => { const q = keyAt(headKeys, u), top = q.p[1] + q.b * 0.9; return {p: [q.p[0], top + (ch * h) / 2, 0] as L3, a: (0.0028 - 0.0016 * u) * k, b: (ch * h) / 2 + 0.0012 * k}; });
    R.loft(head, {m: 8, keys: fk, col: (u, side) => colAt('crest', fk[1].p[0], Math.max(side, 0.6)), cap: true}); }
  // rostral ridge and the brow (canthal) ridge over the eye
  if (v.rostral > 0) { const rk: Key[] = [0.62, 0.78, 0.93].map((u, i) => { const q = keyAt(headKeys, u); return {p: [q.p[0], q.p[1] + q.b * 0.92, 0] as L3, a: 0.0011 * k, b: (0.0010 + 0.0012 * v.rostral * (i === 2 ? 0.5 : 1)) * k}; }); R.loft(head, {m: 6, keys: rk, col: () => colAt('crest', rk[1].p[0], 1)}); }
  const eyeU = 0.5, eq = keyAt(headKeys, eyeU);
  for (const sd of [1, -1] as const) {
    const bk: Key[] = [0.38, 0.5, 0.64].map((u) => { const q = keyAt(headKeys, u); return {p: [q.p[0], q.p[1] + q.b * 0.62, sd * q.a * 0.78] as L3, a: 0.0016 * k, b: 0.0013 * k}; });
    R.loft(head, {m: 6, keys: bk, side: sd, col: () => colAt('head', bk[1].p[0], 0.8)});
  }
  // ---- lower jaw: hinged at the mouth corner, 35 deg at jaw 1; mouth lining shows when open
  const gape = clamp(o.jaw ?? 0) * (35 * Math.PI) / 180, hinge = rotH(S([0.048, 0.0405 + headDy, 0]));
  const rotJ = (p: L3): L3 => { const x = p[0] - hinge[0], y = p[1] - hinge[1], c = Math.cos(-gape), s = Math.sin(-gape); return [hinge[0] + x * c - y * s, hinge[1] + x * s + y * c, p[2]]; };
  const jawKeys: Key[] = [[0.046, 0.0398, 0.0085, 0.006], [0.058, 0.0392, 0.0092, 0.0056], [0.070, 0.0398, 0.0078, 0.0045], [0.080, 0.0408, 0.0052, 0.0032], [0.0855, 0.0414, 0.0022, 0.0018]].map(([s, y, a, b]) => ({p: rotJ(rotH(S([s, y + headDy - v.jowl * 0.0012, 0]))), a: a * k * (1 + 0.15 * v.jowl), b: b * k * (1 + 0.6 * v.jowl)}));
  const jaw = R.bone('jaw', head, 'jaw.hinge', hinge);
  if (gape > 0.02) R.loft(jaw, {m: 10, keys: jawKeys, col: colOf('head', jawKeys), cap: true});   // fix pass 1 (A-C face): closed, the jaw poked through the head as tooth notches
  if (gape > 0.02) { const top = headKeys.slice(1, 6).map((q) => [q.p[0], q.p[1] - q.b * 0.7, 0] as L3), bot = jawKeys.slice(0, 5).map((q) => [q.p[0], q.p[1] + q.b * 0.8, 0] as L3); R.flat(jaw, {pts: [...top, ...bot.reverse()], col: '#f0c9a0', two: true}); }
  // ---- gular (throat) puff: grows with display; the throat skin carries the lip stripe colour
  // W5.2 (viewer note: the puff barely read): a fuller, lower gular bulge at display, 1.45 x the round-2 size at thr 1
  // EDU-EP50 fix pass 2 (S3: the puff read as a ball hung under the chin): the middle key sits higher (drop 0.0055 -> 0.0040) and both end keys are wider
  // (0.004 -> 0.006, 0.005 -> 0.007), so the outline runs on from chin to chest
  const gp = 0.25 + 1.2 * thr, th0 = keyAt(jawKeys, 0.15).p, gk: Key[] = [{p: add(th0, [0.004 * k, -0.002 * k, 0]), a: 0.006 * k, b: 0.002 * k}, {p: add(th0, [-0.002 * k, -0.0040 * k * gp, 0]), a: 0.0068 * k * gp, b: 0.0062 * k * gp}, {p: add(th0, [-0.010 * k, -0.0025 * k * gp, 0]), a: 0.007 * k * Math.max(1, gp * 0.8), b: 0.0035 * k * Math.max(1, gp * 0.8)}, {p: add(th0, [-0.016 * k, -0.0008 * k, 0]), a: 0.0062 * k, b: 0.0026 * k}];   // + a tail key run into the chest (S3: no gap at the back)
  const throat = R.bone('throat', jaw, 'throat.base', th0);
  R.loft(throat, {m: 10, keys: gk, col: (u, side) => colAt('head', gk[1].p[0], Math.min(side, -0.3))});
  B.anchors.snout = headKeys[headKeys.length - 1].p; B.anchors.casque = [headKeys[2].p[0], headKeys[2].p[1] + headKeys[2].b, 0]; B.anchors.vent = bodyKeys[0].p; B.anchors.neck = bodyKeys[bodyKeys.length - 1].p; B.anchors['belly.gap'] = [0, Math.max(0, bodyKeys[3].p[1] - bodyKeys[3].b), 0];

  // ---- turret eyes: a cone on each side of the head, aimed independently. Stylised for the 270 px read (W3.1 round 2, coordinator note 1): the turret is
  // about 1.3 x the v6 size, set higher on the head, banded in the bar colour with a dark ink outline, and ends in a pale lid ring round a black pupil DOME
  // (a ball, so the pupil reads as a dark dot even when the eye points away from the lens) with a small catchlight.
  const sq = clamp(o.squint ?? v.squint);
  for (const sd of [1, -1] as const) {
    const nm = sd === 1 ? 'L' : 'R', aim = (sd === 1 ? o.eyeL : o.eyeR) ?? {yaw: 0.45, pitch: 0.05};
    const piv: L3 = [eq.p[0], eq.p[1] + eq.b * 0.34, sd * eq.a * 0.6];
    let d: L3;
    if (aim.at) d = nrm(sub(aim.at, piv));
    else { const yw = clamp(aim.yaw ?? 0.45, -1.6, 1.6), pt = clamp(aim.pitch ?? 0, -0.8, 0.8); d = [Math.sin(yw) * Math.cos(pt), Math.sin(pt), sd * Math.cos(yw) * Math.cos(pt)]; }
    if (d[2] * sd < 0.05) d = nrm([d[0], d[1], sd * 0.05]);   // a turret cannot point into its own head
    const eb = R.bone(`eye.${nm}`, head, `eye.${nm}.pivot`, piv), r0 = 0.0108 * k, barNow = A.bar === Bp.bar ? A.bar : mixColor(A.bar, Bp.bar, mixAt(dOf(piv[0])));
    const ek: Key[] = [[-0.003, 0.6], [0.0006, 1], [0.0050, 0.94], [0.0086, 0.7], [0.0108, 0.5 - 0.14 * sq]].map(([t, r]) => ({p: add(piv, mul(d, t * k)), a: r0 * r, b: r0 * r}));
    R.loft(eb, {m: 14, keys: ek, side: sd, col: (u) => { const c = colAt('head', piv[0], 0.2); return u > 0.86 ? mixColor(c, '#2a2418', 0.35) : u > 0.3 && u < 0.5 ? mixColor(c, barNow, 0.5) : u > 0.6 && u < 0.75 ? mixColor(c, barNow, 0.3) : c; }, ink: '#221c12'});   // no caps: the inner cap was lens-biased through the head
    // tip: pale lid ring (flat disc perpendicular to the aim), black pupil dome, catchlight
    const tip = add(piv, mul(d, 0.0110 * k)), up0: L3 = Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], ex = nrm(cross(d, up0)), ey = cross(ex, d);
    // fix pass 1: wound so the facet normal is +d (out of the eye); the old winding faced into the head, so a ring showed only when the eye pointed away (the far eye)
    const disc = (r: number, off: number, n = 14, c0 = tip) => Array.from({length: n}, (_, i) => add(add(c0, mul(d, off)), add(mul(ex, r * Math.cos((i / n) * 6.283)), mul(ey, r * Math.sin((i / n) * 6.283))))).reverse();
    R.flat(eb, {pts: disc(r0 * (0.5 - 0.14 * sq), 0), col: unshade(mixColor('#f3ead0', A.iris === Bp.iris ? A.iris : mixColor(A.iris, Bp.iris, mixAt(0.05)), 0.3)), ink: '#1a140c'});
    // fix pass 1 (A-C eyes): one clear pupil centred in the ring: a flat black disc just in front of the ring (it painted under the ring before and showed as a
    // stray dot), the dome in front of it for oblique views, the catchlight in front of both
    const pr = r0 * (0.3 - 0.08 * sq);
    R.flat(eb, {pts: disc(pr, 0.0004 * k), col: '#0b0a08'});
    // EDU-EP50 fix pass 2 (S4: side-on the dome stuck out of the turret as a black block): radius 0.9 -> 0.75 and the centre sunk behind the ring
    // (pr x 0.55 -> -0.4; the fixlist's 0.15 still left a block side-on), so it bulges only pr x 0.35; the catchlight sits just in front (pr x 1.6 -> 0.42)
    R.loft(eb, {m: 10, keys: ballKeys(add(tip, mul(d, -pr * 0.4)), pr * 0.75, d), col: () => '#0b0a08'});
    R.flat(eb, {pts: disc(pr * 0.3, pr * 0.42, 8, add(add(tip, mul(ey, pr * 0.4)), mul(ex, pr * 0.3))), col: '#fbf6e6'});
    // EDU-EP50 fix pass 2 (M6: squint barely changed the turret): an upper lid in the turret colour over ring, pupil and catchlight, covering 0.65 x squint
    // of the ring height from the top, its lower edge inked (the arc lies on the ring's own inked rim)
    if (sq > 0.02) {
      const rl = r0 * (0.5 - 0.14 * sq) * 1.01, c0 = rl - 2 * rl * 0.65 * sq, a0 = Math.asin(clamp(c0 / rl, -1, 1)), cen = add(tip, mul(d, pr * 0.48));
      const lid = Array.from({length: 13}, (_, i) => { const a = a0 + ((Math.PI - 2 * a0) * i) / 12; return add(cen, add(mul(ex, rl * Math.cos(a)), mul(ey, rl * Math.sin(a)))); }).reverse();
      R.flat(eb, {pts: lid, col: mixColor(colAt('head', piv[0], 0.2), '#2a2418', 0.12), ink: '#1a140c', bias: 0.006 * k});   // bias: paints over ring, dome and catchlight
    }
    B.anchors[`eye.${nm}`] = tip;
  }
  // mouth line anchors (both flanks) for the ink stroke `paintChameleon` draws on the camera side
  for (const sd of [1, -1] as const) for (let i = 0; i < 5; i++) { const u = 0.08 + i * 0.22, q = keyAt(jawKeys, Math.min(0.98, u)); B.anchors[`mouth.${sd === 1 ? 'L' : 'R'}.${i}`] = gape > 0.02 ? [q.p[0], q.p[1] + q.b * 0.75, sd * q.a * 0.82] : (() => { const hq = keyAt(headKeys, 0.42 + i * 0.13); return [hq.p[0], hq.p[1] - hq.b * 0.55, sd * hq.a * 0.86] as L3; })(); }

  // ---- perch (part of the build; see header)
  const span = perch.span ?? [-0.20 * k, 0.13 * k], pk: Key[] = [];
  for (let s = span[0]; s <= span[1] + 1e-9; s += 0.004) { const x = perch.atX + s * perch.dir, y = perch.slope * x - Rp - perch.slope * perch.atX; pk.push({p: [s, y, 0], a: Rp, b: Rp}); }
  const pb = R.bone('perch', body, 'perch.j', [0, -Rp, 0]);
  // AQ05 contact shade (W3.1 round 2): the bark darkens under each grip (top and upper flanks) and in a soft band under the belly, deeper the closer the
  // belly is to the bark (flatten). A base-colour change of the perch copy (texture-0 rule), so it sits under the feet in paint order.
  const footS = [0.036, 0.036, -0.062, -0.062].map((s) => s * k), bellyGap = Math.max(0, (bodyKeys[3].p[1] - bodyKeys[3].b) / k);
  const contact = (s: number, side: number) => {
    if (side < -0.35) return 0;
    const top = sm(-0.35, 0.3, side), feet = Math.max(...footS.map((f) => 1 - sm(0.005 * k, 0.024 * k, Math.abs(s - f))));
    const belly = (1 - sm(0, 0.06, bellyGap)) * sm(bodyKeys[0].p[0] - 0.01 * k, bodyKeys[0].p[0] + 0.012 * k, s) * (1 - sm(bodyKeys[bodyKeys.length - 1].p[0] - 0.012 * k, bodyKeys[bodyKeys.length - 1].p[0] + 0.01 * k, s));
    return top * Math.min(0.75, 0.7 * feet + 0.6 * belly);
  };
  R.loft(pb, {m: 8, keys: pk, col: (u, side) => { const s = keyAt(pk, u).p[0]; return mixColor(barkCol(perch.atX + s * perch.dir, side), '#1c160f', contact(s, side)); }});

  // ---- legs: elbows point back, knees forward, each foot two mittens wrapped round the perch (zygodactyl grip)
  const legDef = [{id: 'FR', sd: -1, hipS: 0.027, footS: 0.036, bend: [-1, 0.15, -1.1], l: [0.021, 0.022]}, {id: 'FL', sd: 1, hipS: 0.027, footS: 0.036, bend: [-1, 0.15, 1.1], l: [0.021, 0.022]}, {id: 'HR', sd: -1, hipS: -0.057, footS: -0.062, bend: [1, 0.2, -1.1], l: [0.021, 0.022]}, {id: 'HL', sd: 1, hipS: -0.057, footS: -0.062, bend: [1, 0.2, 1.1], l: [0.021, 0.022]}] as const;
  for (const lg of legDef) {
    const fo0 = o.feet?.[lg.id], hipS = lg.hipS * k + (fo0?.s !== undefined ? 0.4 * (fo0.s - lg.footS * k) : 0);   // girdle swing (see ChamPose.feet)
    const bu = (hipS - bodyKeys[0].p[0]) / (bodyKeys[bodyKeys.length - 1].p[0] - bodyKeys[0].p[0]), bq = keyAt(bodyKeys, clamp(bu));
    const hip: L3 = [hipS, bq.p[1] - bq.b * 0.45, lg.sd * bq.a * 0.8];
    // wrist on the perch top (rest), on its flank when flattened (the body is down on the top)
    const fo = o.feet?.[lg.id], lift = clamp(fo?.lift ?? 0), liftY = 0.014 * k * lift * (1 - 0.5 * flat);
    const fa = flat * 1.0, foot: L3 = [(fo?.s ?? lg.footS * k) + 0.004 * k * flat * (lg.id[0] === 'F' ? 1 : -1), 0.0014 * k * (1 - fa) - Rp * (1 - Math.cos(fa * 0.9)) + liftY, lg.sd * (0.0035 * k * (1 - fa) + Rp * Math.sin(fa * 0.9) * 1.05)];
    const bend: L3 = flat > 0.3 ? [lg.bend[0], 0.9, lg.bend[2]] : (lg.bend as unknown as L3);
    const knee = (() => { /* constant bone lengths in every pose (AQ03; v6 lengthened them 10 % in display, reach is ample without) */ const l1 = lg.l[0] * k, l2 = lg.l[1] * k; let vv = sub(foot, hip), dd = Math.hypot(...vv); const dm = (l1 + l2) * 0.999; if (dd > dm) { vv = mul(vv, dm / dd); dd = dm; } const uu = nrm(vv), aa = (dd * dd + l1 * l1 - l2 * l2) / (2 * dd), hh = Math.sqrt(Math.max(0, l1 * l1 - aa * aa)); let pbv = sub(bend, mul(uu, dot(bend, uu))); pbv = nrm(pbv); return add(add(hip, mul(uu, aa)), mul(pbv, hh)); })();
    // fix pass 1 (A-C P-C legs, viewer check 28 Nov 2026): one smooth tapered loft per leg (upper arm/thigh fuller, forearm/shin slimmer, the elbow/knee a
    // soft bend, no stepped ball joints or fold rings), no end caps (the kit biases caps 2 cm toward the lens, so mitten tips painted over the bark).
    const th = R.bone(`${lg.id}.thigh`, body, `${lg.id}.hip`, hip), sh = R.bone(`${lg.id}.shin`, th, `${lg.id}.knee`, knee), ft = R.bone(`${lg.id}.foot`, sh, `${lg.id}.ankle`, foot);
    const lk: Key[] = [{p: sub(hip, [0, 0, lg.sd * 0.002 * k]), a: 0.0058 * k, b: 0.0064 * k}, {p: hip, a: 0.0054 * k, b: 0.0058 * k}, {p: add(mul(hip, 0.5), mul(knee, 0.5)), a: 0.0045 * k, b: 0.0048 * k}, {p: knee, a: 0.0037 * k, b: 0.0038 * k}, {p: add(mul(knee, 0.5), mul(foot, 0.5)), a: 0.0032 * k, b: 0.0032 * k}, {p: foot, a: 0.0029 * k, b: 0.0026 * k}];
    R.loft(th, {m: 10, keys: lk, side: lg.sd, col: (u, sdn) => mixColor(colAt('leg', lg.hipS * k, sdn, dOf(lg.hipS * k)), colAt('body', lg.hipS * k, sdn, dOf(lg.hipS * k)), 0.5 * (1 - u))});
    if (lift < 0.3) { B.feet.push(foot); B.anchors[`foot.${lg.id}`] = foot; }
    // two mittens clasping the perch from the wrist: each a flat bundle pressed to the bark (radial thickness about 1.2 mm, 4-5 mm wide), wrapping down
    // the flank to about 65 deg from the top and tapering to a dark claw tip, splayed apart along the branch (the pincer V seen from the side)
    const wristAng = Math.atan2(foot[2], foot[1] - liftY + Rp);
    for (const ms of [1, -1] as const) {
      // W5.2: a lifted foot opens its toes (the wrap shrinks to a short curl) and rides up with the wrist; the two bundles start 1.5 mm apart along
      // the branch and splay wider (viewer note: the pads overlapped as two blunt blobs)
      const ang0 = wristAng, ang1 = wristAng + (ms * (0.95 + 0.12 * (ms === lg.sd ? 1 : 0)) - wristAng) * (1 - 0.7 * lift), mk: Key[] = [], fs = (ms === lg.sd ? 1 : -1) * (lg.id[0] === 'F' ? 1 : -1);
      for (let i = 0; i <= 7; i++) { const t = i / 7, ang = ang0 + (ang1 - ang0) * t, bt = (0.0013 - 0.0006 * t) * k, rr = Rp + bt * 0.8; mk.push({p: [foot[0] + k * fs * (0.0016 + 0.0062 * Math.sin(t * 1.3)), -Rp + rr * Math.cos(ang) + liftY, rr * Math.sin(ang)], a: bt, b: (0.0052 - 0.0022 * t * t) * k}); }   // ring X is radial here, Y along the branch: a = thickness, b = width
      const mb = R.bone(`${lg.id}.mit${ms === 1 ? 'L' : 'R'}`, ft, `${lg.id}.grip${ms === 1 ? 'L' : 'R'}`, foot);
      R.loft(mb, {m: 8, keys: mk, side: ms, col: (u, sdn) => mixColor(colAt('leg', lg.hipS * k, sdn, dOf(lg.hipS * k)), '#2e2618', 0.1 + 0.45 * sm(0.7, 1, u)), ink: '#2a2214'});
    }
  }

  // ---- tail (bone on the vent): wrap round the perch (fifth grip), coil (hanging spiral beside it) or lie along the top
  const mode = o.tail ?? 'wrap', tside = o.tailSide ?? -1, vent = bodyKeys[0].p, tr0 = 0.0072 * k * v.tailK * (1 + 0.2 * flat), NT = 18, tl = 0.15 * k;
  const trAt = (t: number) => tr0 * (1 - 0.82 * t) * (1 - 0.1 * t * t);
  const tp: L3[] = [];
  if (mode === 'coil') {
    const c = clamp(o.coil ?? 0.8); let pos: L3 = [vent[0] - 0.004 * k, vent[1], 0]; const ds = tl / NT;
    for (let i = 0; i <= NT; i++) { const t = i / NT, ang = Math.PI * 1.08 + c * 2.5 * Math.PI * Math.pow(t, 1.7) + (1 - c) * 0.6 * t; tp.push([pos[0], pos[1], tside * (Rp + trAt(t) + 0.004 * k) * sm(0, 0.3, t)]); pos = [pos[0] + Math.cos(ang) * ds, pos[1] + Math.sin(ang) * ds, 0]; }
  } else {
    const turns = mode === 'wrap' ? 0.85 : 0.28, t0 = mode === 'wrap' ? 0.22 : 0.62, sTouch = vent[0] - 0.03 * k;
    for (let i = 0; i <= NT; i++) {
      const t = i / NT;
      if (t <= t0) { const f = t / t0, sA = vent[0] - (vent[0] - sTouch) * f, yA = vent[1] + (trAt(t) - vent[1]) * sm(0, 1, f); tp.push([sA - (mode === 'lie' ? 0.04 * k * f : 0), yA, 0]); continue; }
      const f = (t - t0) / (1 - t0), ps = f * turns * 2 * Math.PI, rr = Rp + trAt(t) * 0.95, sA = sTouch - (mode === 'lie' ? 0.04 * k : 0) - f * (mode === 'wrap' ? 0.05 : 0.03) * k;
      tp.push([sA, -Rp + rr * Math.cos(ps), tside * rr * Math.sin(ps)]);
    }
  }
  // fix pass 1 (A-C tail, viewer check 28 Nov 2026): the tail root starts inside the body on the body's own section (two keys) and never exceeds the body's
  // end section (To's 1.25 x tail was fatter than his body end, a ring); no caps (the kit's lens-biased root cap painted a disc over the join: the notch);
  // the tip tapers to a point instead of a cap
  const e0 = bodyKeys[0], e1 = bodyKeys[1], fitA = Math.min(1, (e0.a * 0.98) / tr0), fitB = Math.min(1, (e0.b * 0.98) / (tr0 * 1.12));
  const tk: Key[] = [{p: e1.p, a: e1.a * 0.92, b: e1.b * 0.9}, {p: lerp3(e1.p, e0.p, 0.5), a: (e1.a + e0.a) * 0.47, b: (e1.b + e0.b) * 0.46}, ...tp.map((p, i) => { const t = i / NT, f = 1 - (1 - Math.min(fitA, fitB)) * (1 - sm(0, 0.35, t)); return {p, a: trAt(t) * f * (i === NT ? 0.3 : 1), b: trAt(t) * 1.12 * f * (i === NT ? 0.3 : 1)}; })];
  const tail = R.bone('tail', body, 'tail.base', vent);
  R.loft(tail, {m: 10, keys: tk, col: (u, side) => colAt('tail', tk[2].p[0], side, 0.5 + 0.5 * Math.max(0, (u * (tk.length - 1) - 2) / (tk.length - 3)), Math.max(0, (u * (tk.length - 1) - 2) / (tk.length - 3)))});
  B.anchors.tailTip = tp[tp.length - 1];
  return B;
};

/** Paint a chameleon build (perch included) and its mouth line on the camera-side flank. */
export const paintChameleon = (p: Painter | null, c: YCam, B: ChamBuild, o: BeastPlace): BeastAnchors => {
  // fix pass 1 (A-C eyes, viewer check 28 Nov 2026): one eye per visible side. When the lens is within about 37 deg of one flank's normal (side views;
  // three-quarter views such as SP50-1 keep both turrets), the far turret is not painted: its pupil and rim were depth-sorted through the head as extra black marks beside the near eye.
  const camLoc = toLocal(o, [c.x, c.y, c.z]), eyeP = B.anchors['eye.L'] ?? [0.06, 0.05, 0], rel = sub(camLoc, [eyeP[0], eyeP[1], 0]), camL = camLoc[2], sd = camL > 0 ? 'L' : 'R';
  const sideOn = Math.abs(rel[2]) / (Math.hypot(rel[0], rel[2]) || 1) > 0.8, farEye = `eye.${camL > 0 ? 'R' : 'L'}`;
  const an = paintBeast(p, c, B, sideOn ? {...o, only: (b: string) => b !== farEye && (!o.only || o.only(b))} : o);
  if (p) {
    const pts = [0, 1, 2, 3, 4].map((i) => an.pt(`mouth.${sd}.${i}`)).filter(Boolean) as Pt[];
    // the mouth line: a soft warm-brown lip seam following the head's lower curve (fix pass 1: the black hairline read as a whisker across the snout)
    if (pts.length >= 3) inkLine(p, (o.seed ?? 70000) + 880000, pts, {closed: false, weight: 0.8, color: '#6a5634', curve: 0.5, still: true});
  }
  return an;
};

/** Screen position of a named build anchor (eye tips 'eye.L' / 'eye.R', 'snout', 'casque', 'vent', 'tailTip'). */
export const chamPt = (c: YCam, an: BeastAnchors, name: string): Pt | null => an.pt(name) ?? (camPoint(c, an.world(name)) as Pt | null);
