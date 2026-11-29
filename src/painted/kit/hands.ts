import {type Painter, type Pt} from './painter';
import {add3, scale3, sub3, type V3} from './space';
import {camPoint, type YCam} from './ycam';
import {hash} from './hash';

/** Ink colour of the outlines (same value as WORLD FOG FaceSheet INK; kept local so plates do not import the sheets). */
export const INK = '#2b211c';

// Hand skeleton and shared primitives. The p5 hand PAINTERS (paintHandMacro, paintPovHand, paintVisitorHand, paintEdgeGrip)
// moved to src/painted/legacy/hands-paint.ts on 30 Nov 2026: five-finger hands render with Hands3D (hand3d.tsx).
// INK, PALM, PALM_FRONT, THUMB_SPEC, dot3 and norm3 are exported for that legacy file only.
// History: shared painted hand module (S-P07), promoted from the WORLD FOG phone insert (src/painted/spike/WfogPhone.tsx,
// WFOG-PREVIEW-S02-SH02): solid seeded fills (no watercolour border), rotring ink, capsule fingers, two-bone thumb,
// short natural nails, one cel shade. WORLD FOG keeps its phone hand through the primitives and the thumb geometry
// here (decoded-pixel identical, checked in scripts/zombie-condo-paint/build-notes.md); ZCPAINT adds `paintPovHand`,
// a parametric back-of-hand view (left or right, flat to fist) for first-person shots.
// The module draws with a `Painter` (src/painted/painter.ts) in plate pixels; no state between frames.

export type {Pt};

/** Skin and sleeve colours of one hand. Episodes keep their own tones (WFOG_HAND in worldfog/hand.ts, ZC_HAND in zcpaint/hand.ts) and pass them in. */
export type HandTone = {skin: string; shade: string; deep: string; nail: string; crease: string; sleeve: string; sleeveShade: string};
/** Fallback tone when a hand gets none: medium skin, teal sleeve (the values ZCPAINT used as its default, so pixels are unchanged). */
export const DEFAULT_HAND_TONE: HandTone = {skin: '#e2b084', shade: '#c99468', deep: '#b98257', nail: '#f1d6c2', crease: '#9c6f52', sleeve: '#2f5a5c', sleeveShade: '#24484a'};

/** A closed polygon approximating an ellipse (small p5.brush circles render as squares). */
export const ring = (cx: number, cy: number, rx: number, ry = rx, n = 18): Pt[] => Array.from({length: n}, (_, i) => [cx + rx * Math.cos((i / n) * 6.283), cy + ry * Math.sin((i / n) * 6.283)]);

/** A rounded segment a-b, width w0 at a and w1 at b. */
export const capsule = (a: Pt, b: Pt, w0: number, w1: number): Pt[] => {
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const arc = (c: Pt, r: number, from: number): Pt[] =>
    Array.from({length: 9}, (_, i): Pt => [c[0] + r * Math.cos(from + (Math.PI * i) / 8), c[1] + r * Math.sin(from + (Math.PI * i) / 8)]);
  return [...arc(b, w1 / 2, ang - Math.PI / 2), ...arc(a, w0 / 2, ang + Math.PI / 2)];
};

/** Solid seeded fill (no watercolour border), `n` passes. Seeds are `seed * 16 + pass`, so give each part its own `seed`. */
export const solid = (p: Painter, seed: number, color: string, pts: Pt[], n = 6, texture = 0.06) => {
  const {brush} = p;
  for (let k = 0; k < n; k++) {
    brush.seed(seed * 16 + k);
    brush.noiseSeed(seed * 16 + k);
    brush.noStroke();
    brush.fill(color, 255);
    brush.fillBleed(0);
    brush.fillTexture(texture, 0.15);
    brush.polygon(pts);
    brush.noFill();
  }
};

/** Boiling ink spline through `pts` (closed by default). */
export const inkLine = (p: Painter, id: number, pts: Pt[], w = 1.1, curve = 0.2, closed = true, color = INK) => {
  p.ink(id, 'rotring', color, w);
  p.brush.spline(closed ? [...pts, pts[0]] : pts, curve);
};

/**
 * Two-bone chain from base `B` to tip `T` with bone lengths `bones`; the middle joint bulges to the left of B->T
 * (`bend` +1; the WORLD FOG thumb knuckle bulges right and down), clamped when the tip is out of reach.
 */
export const twoBone = (B: Pt, T: Pt, bones: readonly [number, number], bend: 1 | -1 = 1) => {
  const dx = T[0] - B[0], dy = T[1] - B[1], d = Math.min(Math.hypot(dx, dy), bones[0] + bones[1] - 1);
  const a = Math.atan2(dy, dx) + bend * Math.acos((bones[0] ** 2 + d * d - bones[1] ** 2) / (2 * bones[0] * d));
  const K: Pt = [B[0] + bones[0] * Math.cos(a), B[1] + bones[0] * Math.sin(a)];
  return {B, K, T};
};

/** The thumb outline (proximal + distal segments with a round tip), shared by the paint and any screen mask. */
export const thumbShape = (B: Pt, T: Pt, bones: readonly [number, number], widths: readonly [number, number, number, number], tipR: number) => {
  const {K} = twoBone(B, T, bones);
  return {prox: capsule(B, K, widths[0], widths[1]), dist: capsule(K, T, widths[2], widths[3]), tip: ring(T[0], T[1], tipR), K, T};
};

// ---------------------------------------------------------------------------------------------------------------- hand macro
// `new: hand-macro` (EDU-EP09 N1, VD05; Boss W3, 2026-11-08). UT14 exception at macro scale only (user Q-F1): a true 3D skeletal hand
// with five separate fingers, for shots whose action is the fingers; body-scale rig hands stay mittens. The skeleton is posed by
// joint angles in the shot's own units (set-cm for HAND-CLOSE, metres for a dining shot through `unit`), projected joint by joint
// through the shot's `YCam` and painted with the kit's crisp fills: one capsule per phalanx, one ink line round each finger, one cel
// shade, short nails, two crease strokes per knuckle. Fingers are depth-sorted as groups (a finger folded under the palm is drawn
// before the palm), `order` overrides the sort (crossed fingers), fingertip and palm shadows fall on a named plane, a deterministic
// tremble moves one finger, `skinAlpha` makes the skin see-through. Pure function of its arguments and the painter clock.
//
// Hand frame (fingers along -z, up +y at yaw/pitch/roll 0), all lengths in cm x `size` x `unit`: the left hand has its thumb toward +x, the
// right hand toward -x (`side` -1 / +1 as `PovHand`). `yaw` turns the fingers toward +x, `pitch` raises them (negative lowers), `roll`
// raises the +x side. Joint angles are RELATIVE per joint, degrees, + flexes toward the palm (down for a palm-down hand), - extends (lift).

export type FingerId = 'thumb' | 'index' | 'middle' | 'ring' | 'little';
export type LongFingerId = Exclude<FingerId, 'thumb'>;
export const FINGER_IDS: readonly FingerId[] = ['thumb', 'index', 'middle', 'ring', 'little'];
/** mcp/pip/dip flexion in degrees; `abd` adds to the finger's natural splay (+ spreads away from the middle finger). */
export type FingerPose = {mcp: number; pip: number; dip: number; abd?: number};
/** cmc flexes the metacarpal down, cmcAbd swings it away from the palm (in the palm plane), mcp and ip flex the two phalanges. */
export type ThumbPose = {cmc: number; cmcAbd: number; mcp: number; ip: number};
export type MacroTone = HandTone & {spots?: string};
/** Hand tones from the EP09 brief colour table (the pianist uses `DEFAULT_HAND_TONE`). */
export const MACRO_TONES: Record<'boy' | 'elder' | 'generic' | 'girl', MacroTone> = {
  boy: {skin: '#f0c29a', shade: '#d9a073', deep: '#c48c62', nail: '#f6dcc8', crease: '#a8724f', sleeve: '#f4f4f0', sleeveShade: '#d8d8d2'},
  elder: {skin: '#d9a77c', shade: '#b98257', deep: '#a67048', nail: '#ead2bd', crease: '#8f5f40', sleeve: '#7a5638', sleeveShade: '#5f432b', spots: '#b07a55'},
  generic: {...DEFAULT_HAND_TONE, sleeve: '#2f3542', sleeveShade: '#242a35'},
  // EDU-EP14 N14 (Boss W5.2): the school girl's hand, lighter and warmer than boy; white short sleeve (the uniform blouse)
  girl: {skin: '#f2c8a2', shade: '#dea87d', deep: '#cb9468', nail: '#f8e0d0', crease: '#b07a58', sleeve: '#f6f6f2', sleeveShade: '#dcdcd6'},
};

export type HandMacro = {
  side: 1 | -1;
  /** Seed/ink id base; the hand uses ids base .. base + 230 (give each hand its own range of 240). */
  base: number;
  /** Hand scale: 1 = BOY (middle finger 7.2 cm), 1.25 = ELDER, 1.2 = pianist. */
  size?: number;
  /** World units per cm (default 1: set-cm; use 0.01 for a metre set). Wrist, `plane`, `elbow` and lifts are in world units. */
  unit?: number;
  tone?: MacroTone;
  /** Skin opacity 0..1 (0.28 = see-through for the diagram). Outline and nails keep the same opacity multiplier x 1 (ink fades by mixing). */
  skinAlpha?: number;
  /** Crisp opaque fills (default true); false = the kit's seeded textured fill. */
  crisp?: boolean;
  /** R3e: 'classic' (default, the bfa78a5 macro palm/forearm/phalanges) or 'pianist' (R3 domed hand, banded forearm, fuller phalanges; the dining set's hands). */
  look?: 'classic' | 'pianist';
  /** Wrist centre, degrees of orientation (see above). */
  wrist: V3; yaw: number; pitch: number; roll: number;
  fingers: Record<LongFingerId, FingerPose>; thumb: ThumbPose;
  /** Explicit back-to-front order of the finger groups (C25 crossing); fingers not listed keep their depth order, in front of the listed ones. */
  order?: FingerId[];
  /** Contact plane height (world y) and the light's travel direction, for the fingertip and palm shadows (omit `plane` = no shadows). */
  plane?: number; shadowDir?: V3; shadowColor?: string; shadowAlpha?: number;
  /** One finger trembles: `amp` is the tip lift amplitude (world units), `hz` the rate; hash-seeded on the painter clock, so a seek repeats it. */
  tremble?: {finger: LongFingerId; amp: number; hz: number};
  /** 0..1 per finger: skin tightening over the knuckles (the two crease strokes straighten). */
  strain?: Partial<Record<FingerId, number>>;
  /** Forearm end (world units): draws a forearm from the wrist; `sleeve` covers it from the cuff (fraction of wrist -> elbow, default 0.5) out to `to`. */
  elbow?: V3;
  sleeve?: {to: V3; color: string; shade?: string; cuff?: number};
};

const D2R = Math.PI / 180;
const LONG: readonly LongFingerId[] = ['index', 'middle', 'ring', 'little'];
// cm at size 1: MCP lateral `v` (toward the thumb) and forward `f` from the wrist centre, length MCP -> tip, width, natural splay (deg), splay side.
const FSPEC: Record<LongFingerId, {v: number; f: number; len: number; w: number; abd: number; sgn: 1 | -1}> = {
  index: {v: 1.45, f: 6.4, len: 6.48, w: 1.55, abd: 4, sgn: 1},
  middle: {v: -0.3, f: 6.5, len: 7.2, w: 1.7, abd: 0, sgn: 1},
  ring: {v: -2.0, f: 6.25, len: 6.72, w: 1.6, abd: 4, sgn: -1},
  little: {v: -3.6, f: 5.7, len: 4.7, w: 1.4, abd: 9, sgn: -1},
};
// Proportions (plan-view pass, 8 Nov 2026): wrist -> middle MCP 6.5 cm for a 6.0 cm middle finger (0.92), palm about 6.5 cm wide, wrist 4.5 cm, finger widths 1.4-1.7 cm with a slight splay so gaps show, little tip near the ring's DIP crease, ring >= index.
// Phalanx share of the finger length per finger (proximal/middle/distal). User pick L3 then L4 (+20 %), 9 Nov 2026 ("longer still, every redraw looks the same length"): index, middle and ring 0.28/0.45/0.27 on a length +20 % (5.4/6.0/5.6 -> 6.48/7.2/6.72 cm, palm unchanged) so the middle phalanx reads long; the little finger keeps the measured 0.32/0.35/0.34 on 4.7 cm.
const SPLIT: Record<LongFingerId, readonly [number, number, number]> = {
  index: [0.28, 0.45, 0.27], middle: [0.28, 0.45, 0.27], ring: [0.28, 0.45, 0.27], little: [0.32, 0.35, 0.34],
};
const TAPER = [1, 0.97, 0.94, 0.9] as const;
export const THUMB_SPEC = {cmc: [1.2, 1.4, -0.16] as const, len: [2.6, 2.0, 1.8] as const, w: [2.4, 2.0, 1.8, 1.65] as const, twist: 50, nailW: 0.9, nailL: 0.8};
// Thumb pass (8 Nov 2026, Boat thumb-compare): base width 1.85 -> 2.4 (thenar), MCP 2.0, IP 1.8, tip 1.65 (old 1.65/1.5/1.4 was 0.76 of the index); nail 0.9 x 0.8 cm turned 50 deg out of the fingers' nail plane.
// Back of the hand outline (v toward the thumb, f forward; cm at size 1), wrist edge first.
export const PALM: readonly (readonly [number, number])[] = [[2.2, 0], [2.95, 1.5], [3.45, 3.0], [3.1, 4.2], [2.55, 5.0], [2.2, 5.6], [2.1, 6.1], [1.45, 6.4], [-0.3, 6.5], [-2.0, 6.25], [-3.6, 5.7], [-4.2, 5.0], [-4.1, 2.6], [-2.6, 0]];

export const PALM_FRONT = PALM.findIndex(([v, f]) => v === 1.45 && f === 6.4); // the index-knuckle vertex: the thumb-side edge (thenar and web) runs before it

const rotateHand = ([x0, y0, z0]: V3, yaw: number, pitch: number, roll: number): V3 => {
  const cr = Math.cos(roll), sr = Math.sin(roll), cp = Math.cos(pitch), sp = Math.sin(pitch), cy = Math.cos(yaw), sy = Math.sin(yaw);
  const x1 = x0 * cr - y0 * sr, y1 = x0 * sr + y0 * cr;
  const y2 = y1 * cp - z0 * sp, z2 = y1 * sp + z0 * cp;
  return [x1 * cy - z2 * sy, y2, x1 * sy + z2 * cy];
};
export const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const norm3 = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

export type Anchor = {w: V3; p: Pt | null};
/** One finger chain: `mcp`, `pip`, `dip`, `tip` joint centres (the thumb: cmc, mcp, ip, tip), the pad (the underside of the tip), the dorsal (nail-side) direction at the tip, tip radius and the gap between the tip's lowest point and `plane`. */
export type FingerAnchors = {mcp: Anchor; pip: Anchor; dip: Anchor; tip: Anchor; pad: Anchor; dorsal: V3; tipRadius: number; gap: number | null};
export type HandAnchors = {
  wrist: Anchor;
  /** Back of the hand: centre and the unit normal (out of the back of the hand). */
  palm: Anchor & {normal: V3};
  fingers: Record<FingerId, FingerAnchors>;
  elbow: Anchor | null;
  /** Forward and lateral (toward the thumb) unit vectors of the hand frame, world. */
  forward: V3; toThumb: V3;
};

/** The posed skeleton, world units: joints [base, 1, 2, tip] per finger, their radii, dorsal normals per segment, palm outline and axes. No painter, no camera. */
export const macroSkeleton = (h: HandMacro, t = 0) => {
  const S = (h.size ?? 1) * (h.unit ?? 1), tdir = -h.side;
  const yaw = h.yaw * D2R, pitch = h.pitch * D2R, roll = h.roll * D2R;
  const R = (v: V3): V3 => rotateHand(v, yaw, pitch, roll);
  const at = (v: number, y: number, f: number): V3 => add3(h.wrist, scale3(R([tdir * v, y, -f]), S));
  const forward = R([0, 0, -1]), up = R([0, 1, 0]), toThumb = R([tdir, 0, 0]);
  const chain = (origin: V3, heading: V3, lens: readonly number[], rads: readonly number[], flex: number[], twist = 0) => {
    const joints: V3[] = [origin], dorsal: V3[] = [];
    let cum = 0;
    for (let k = 0; k < 3; k++) {
      cum += flex[k] * D2R;
      const dl: V3 = [heading[0] * Math.cos(cum), -Math.sin(cum) + heading[1] * Math.cos(cum), heading[2] * Math.cos(cum)];
      let nl: V3 = [heading[0] * Math.sin(cum), Math.cos(cum) + heading[1] * Math.sin(cum), heading[2] * Math.sin(cum)];
      if (twist) nl = norm3([nl[0] * Math.cos(twist) + tdir * Math.sin(twist), nl[1] * Math.cos(twist), nl[2] * Math.cos(twist)]);
      joints.push(add3(joints[k], scale3(R(dl), lens[k] * S)));
      dorsal.push(R(nl));
    }
    return {joints, dorsal, radii: rads.map((r) => r * S)};
  };
  const out = {} as Record<FingerId, {joints: V3[]; dorsal: V3[]; radii: number[]}>;
  for (const id of LONG) {
    const sp = FSPEC[id], fp = h.fingers[id];
    let mcp = fp.mcp;
    if (h.tremble?.finger === id) {
      const ph = t * h.tremble.hz, i = Math.floor(ph), fr = ph - i, e = fr * fr * (3 - 2 * fr);
      const n = 2 * ((1 - e) * hash(i * 7 + 3) + e * hash((i + 1) * 7 + 3)) - 1;
      mcp -= ((h.tremble.amp * n) / (sp.len * S)) / D2R;
    }
    const abd = (sp.abd + (fp.abd ?? 0)) * D2R;
    const heading: V3 = [tdir * sp.sgn * Math.sin(abd), 0, -Math.cos(abd)];
    out[id] = chain(at(sp.v, 0, sp.f), heading, SPLIT[id].map((s) => s * sp.len), TAPER.map((k) => (k * sp.w) / 2), [mcp, fp.pip, fp.dip]);
  }
  const tp = h.thumb, ab = tp.cmcAbd * D2R;
  out.thumb = chain(at(THUMB_SPEC.cmc[0], THUMB_SPEC.cmc[2], THUMB_SPEC.cmc[1]), [tdir * Math.sin(ab), 0, -Math.cos(ab)], THUMB_SPEC.len, THUMB_SPEC.w.map((w) => w / 2), [tp.cmc, tp.mcp, tp.ip], THUMB_SPEC.twist * D2R);
  const palm = PALM.map(([v, f]) => at(v, 0, f));
  const wrist = h.wrist;
  const palmCentre = at(-0.8, 0, 3.3);
  return {fingers: out, palm, palmCentre, wrist, normal: up, forward, toThumb, S, tdir, at, R};
};

type Sk = ReturnType<typeof macroSkeleton>;

const anchorOf = (cam: YCam, w: V3): Anchor => ({w, p: camPoint(cam, w)});

/** Anchors of a posed hand through a camera (no painting): the same numbers `paintHandMacro` returns. */
export const macroAnchors = (cam: YCam, h: HandMacro, t = 0, sk: Sk = macroSkeleton(h, t)): HandAnchors => {
  const fingers = {} as Record<FingerId, FingerAnchors>;
  for (const id of FINGER_IDS) {
    const c = sk.fingers[id], tip = c.joints[3], r = c.radii[3];
    const dorsal = c.dorsal[2];
    fingers[id] = {
      mcp: anchorOf(cam, c.joints[0]), pip: anchorOf(cam, c.joints[1]), dip: anchorOf(cam, c.joints[2]), tip: anchorOf(cam, tip),
      pad: anchorOf(cam, sub3(tip, scale3(dorsal, r))), dorsal, tipRadius: r,
      gap: h.plane === undefined ? null : Math.min(tip[1] - r, c.joints[2][1] - c.radii[2]) - h.plane,
    };
  }
  return {wrist: anchorOf(cam, h.wrist), palm: {...anchorOf(cam, sk.palmCentre), normal: sk.normal}, fingers, elbow: h.elbow ? anchorOf(cam, h.elbow) : null, forward: sk.forward, toThumb: sk.toThumb};
};

/** Raise (`rise` > 0) or lower one finger's tip by `rise` world units by solving its first joint (the thumb: cmc); the other joints keep their angles. Returns a new hand. */
export const liftFinger = (h: HandMacro, finger: FingerId, rise: number): HandMacro => {
  if (!rise) return h;
  const tipY = (hh: HandMacro) => macroSkeleton(hh).fingers[finger].joints[3][1];
  const set = (a: number): HandMacro => finger === 'thumb' ? {...h, thumb: {...h.thumb, cmc: a}} : {...h, fingers: {...h.fingers, [finger]: {...h.fingers[finger as LongFingerId], mcp: a}}};
  const a0 = finger === 'thumb' ? h.thumb.cmc : h.fingers[finger as LongFingerId].mcp, y0 = tipY(h);
  // The tip height falls with flexion over the usable range: bisect on [a0 - 90, a0 + 45].
  let lo = a0 - 90, hi = a0 + 45;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (tipY(set(mid)) > y0 + rise) lo = mid; else hi = mid;
  }
  return set((lo + hi) / 2);
};

/** Blend two hands' joint angles, wrist and orientation (numeric, eased by the caller: a track, never a string switch mid-rise). */
export const blendHand = (a: HandMacro, b: HandMacro, u: number): HandMacro => {
  const m = (x: number, y: number) => x + (y - x) * u;
  const fingers = {} as Record<LongFingerId, FingerPose>;
  for (const id of LONG) fingers[id] = {mcp: m(a.fingers[id].mcp, b.fingers[id].mcp), pip: m(a.fingers[id].pip, b.fingers[id].pip), dip: m(a.fingers[id].dip, b.fingers[id].dip), abd: m(a.fingers[id].abd ?? 0, b.fingers[id].abd ?? 0)};
  return {
    ...a, fingers, thumb: {cmc: m(a.thumb.cmc, b.thumb.cmc), cmcAbd: m(a.thumb.cmcAbd, b.thumb.cmcAbd), mcp: m(a.thumb.mcp, b.thumb.mcp), ip: m(a.thumb.ip, b.thumb.ip)},
    wrist: [m(a.wrist[0], b.wrist[0]), m(a.wrist[1], b.wrist[1]), m(a.wrist[2], b.wrist[2])], yaw: m(a.yaw, b.yaw), pitch: m(a.pitch, b.pitch), roll: m(a.roll, b.roll),
  };
};

// ---- poses
export type HandPose = Pick<HandMacro, 'fingers' | 'thumb' | 'pitch' | 'roll'> & {
  /** Wrist centre height above the plane in cm at size 1 (multiply by size x unit). */
  wristRise: number;
  /** Per-finger strain 0..1 this pose implies. */
  strain?: Partial<Record<FingerId, number>>;
  /** What the pose is, and the brief it comes from. */
  note: string;
};
const straight = (mcp = 0, pip = 0, dip = 0, abd = 0): FingerPose => ({mcp, pip, dip, abd});
const FLAT_FINGERS: Record<LongFingerId, FingerPose> = {index: straight(1.47), middle: straight(0.61), ring: straight(1.2), little: straight(3.6)}; // MCP re-solved for the L4 lengths so every flat tip rests on the plane
const FLAT: HandPose = {
  pitch: -1.5, roll: 0, wristRise: 1.2, fingers: FLAT_FINGERS, thumb: {cmc: 0, cmcAbd: 32, mcp: 0, ip: 0},
  note: 'flat on the table, fingers together (HAND-CLOSE flat)',
};
// FX01-03/06 (user, 9 Nov 2026): the old arch (pitch 16.5, PIP 28) stood the middle phalanx at 68 deg, so POV foreshortened it to 0.26 of the proximal one.
// Now (user pick N, 9 Nov 2026): pitch 4, PIP/DIP 8/6 on index, ring and little, MCP solved per finger (5.06/4.48/8.28 at the L4 lengths) so each tip rests on the plane (the TP test holds every tip within 0.5 mm).
// The folded middle (MCP 95, PIP 110, DIP 20) drops steeply at its knuckle and doubles back under the palm: only its knuckle shows at the palm's front edge, the rest is drawn before the palm; its tip sits on the table (gap 0).
const TP_FINGERS: Record<LongFingerId, FingerPose> = {
  index: straight(5.06, 8, 6), middle: straight(95, 110, 20), ring: straight(4.48, 8, 6), little: straight(8.28, 8, 6),
};
const TP: HandPose = {
  pitch: 4, roll: 0, wristRise: 1.2, fingers: TP_FINGERS, thumb: {cmc: 3.34, cmcAbd: 30, mcp: 4, ip: 2}, // cmc 7.7 -> 3.34: the flatter pitch 4 would sink the thumb tip 4.8 mm
  note: 'test pose TP: middle folded under, index, ring and little arched on their tips, thumb along the table',
};
// N11 `hand-lifted-dangle` (EDU-EP09 SH07, Boss W5.2): palm down, level, raised off the table (the caller sets the wrist height), fingers hanging relaxed.
const DANGLE: HandPose = {
  pitch: 0, roll: 0, wristRise: 1.2, fingers: {index: straight(15, 25, 10), middle: straight(15, 25, 10), ring: straight(15, 25, 10), little: straight(15, 25, 10)},
  thumb: {cmc: 6, cmcAbd: 30, mcp: 10, ip: 8},
  note: 'hand-lifted-dangle: palm down, fingers hanging (MCP 15, PIP 25, DIP 10), no tip touches the table; raise the wrist above `plane`',
};
// EDU-EP14 N14 `palm-up-open` (Boss W5.2): palm up (roll 180), level, fingers together and slightly cupped (MCP 8, PIP 14, DIP 6), thumb relaxed out; raise the wrist above `plane`.
const PALM_UP: HandPose = {
  pitch: 0, roll: 180, wristRise: 1.2, fingers: {index: straight(8, 14, 6), middle: straight(8, 14, 6), ring: straight(9, 14, 6), little: straight(10, 14, 6)},
  thumb: {cmc: 6, cmcAbd: 38, mcp: 8, ip: 6},
  note: 'palm-up-open: palm up, fingers together and slightly cupped, thumb relaxed out (catching rain)',
};
export type HandPoseId = 'flat' | 'test-fold-middle' | 'ring-strain' | 'hand-lifted-dangle' | 'palm-up-open';
export const HAND_POSES: Record<HandPoseId, HandPose> = {
  flat: FLAT,
  'test-fold-middle': TP,
  'hand-lifted-dangle': DANGLE,
  'palm-up-open': PALM_UP,
  'ring-strain': {...TP, strain: {ring: 1}, note: 'TP with the ring pressed down: knuckle skin tight; add `tremble` {finger: ring} from the shot'},
};
/** Tip rise (cm at size 1, above the pose's resting tip) of the lifts from TP the brief lists; the ring hair-lift is 0.4, the diagram lift 0.3. */
export const TP_LIFTS = {thumb: 2.5, index: 4.0, little: 3.0, 'ring-hair': 0.4, 'ring-diagram': 0.3} as const;

/** A full `HandMacro` from a named pose: `at` is the wrist on the plane [x, z]; lifts raise tips from the pose (cm x size x unit, so a 4 cm index lift stays 4 cm on a bigger hand's ground). */
export const macroHand = (id: HandPoseId, o: Omit<HandMacro, 'wrist' | 'yaw' | 'pitch' | 'roll' | 'fingers' | 'thumb'> & {at: [number, number]; plane?: number; yaw?: number; lift?: Partial<Record<FingerId, number>>}): HandMacro => {
  const pose = HAND_POSES[id], size = o.size ?? 1, unit = o.unit ?? 1, plane = o.plane ?? 0;
  const {at, lift, yaw, ...rest} = o;
  let hand: HandMacro = {...rest, plane: o.plane, yaw: yaw ?? 0, pitch: pose.pitch, roll: pose.roll, wrist: [at[0], plane + pose.wristRise * size * unit, at[1]], fingers: pose.fingers, thumb: pose.thumb, strain: {...pose.strain, ...o.strain}};
  for (const [f, r] of Object.entries(lift ?? {}) as [FingerId, number][]) hand = liftFinger(hand, f, r * unit);
  return hand;
};

/** Picture point for a rig hand target (`Arm.to`) so the rig's mitten sits under the macro hand: the palm centre. Null when behind the lens. */
export const macroHandTarget = (cam: YCam, h: HandMacro): Pt | null => camPoint(cam, macroSkeleton(h).palmCentre);
