/**
 * Photo-shot camera (NAT-EP01 scene sheets, Boss build list 1 and 2): one shot-level 2D similarity transform applied to every
 * world layer, with keyed scale, pan, rotate, tilt and punches, a parallax factor per layer, and the whip transform. Pure
 * functions of the shot-local frame (no timers, no random), so a seek and a render give the same picture.
 * Spaces (brief "Projection contract"): S = stage px (1080x1920, origin top left), P = a PNG's own pixels, C = this camera.
 */

export type EaseName = 'linear' | 'easeInOutSine' | 'easeOutCubic' | 'easeInOutCubic' | 'easeInQuad' | 'easeOutQuad' | 'easeOutBack' | 'easeInOutQuad';

const clamp01 = (u: number) => Math.min(1, Math.max(0, u));
export const EASE: Record<EaseName, (u: number) => number> = {
  linear: u => u,
  easeInOutSine: u => -(Math.cos(Math.PI * u) - 1) / 2,
  easeOutCubic: u => 1 - (1 - u) ** 3,
  easeInOutCubic: u => (u < 0.5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2),
  easeInQuad: u => u * u,
  easeOutQuad: u => 1 - (1 - u) * (1 - u),
  easeInOutQuad: u => (u < 0.5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2),
  easeOutBack: u => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * (u - 1) ** 3 + c1 * (u - 1) ** 2; },
};

/** A value moving `from` → `to` over shot-local frames [f0, f1), eased; held before f0 and after f1. */
export type Track = {from: number; to: number; f0?: number; f1?: number; ease?: EaseName};
export const sample = (t: Track | readonly Track[] | number | undefined, frame: number, fallback = 0): number => {
  if (t === undefined) return fallback;
  if (typeof t === 'number') return t;
  // A list of segments in order: the last one that has started (the first holds its `from` before it starts).
  if (Array.isArray(t)) { const list = t as readonly Track[]; return sample(list.filter(k => (k.f0 ?? 0) <= frame).at(-1) ?? list[0], frame); }
  t = t as Track;
  const f0 = t.f0 ?? 0, f1 = t.f1 ?? f0 + 1;
  return t.from + (t.to - t.from) * EASE[t.ease ?? 'linear'](clamp01((frame - f0) / Math.max(1, f1 - f0)));
};

/** Punch: camera scale x(1 + p) over `frames` (default 4), easeOutCubic, held to the shot end, about `about` (NE02). */
export type Punch = {at: number; p?: number; about: readonly [number, number]; frames?: number};

export type CamSpec = {
  /** Scale target in S (default the stage centre). */
  about?: readonly [number, number];
  scale?: Track | readonly Track[] | number;
  /** Camera pan in S px (camera moves +x: the subject moves -x on screen); layers move by -pan x factor. */
  panX?: Track | number;
  panY?: Track | number;
  /** Camera roll in degrees about `about`. */
  rot?: Track | number;
  /** Tilt: shifts every layer equally (no parallax), S px, + = the world moves up on screen. */
  tilt?: Track | readonly Track[] | number;
  punches?: readonly Punch[];
};

/** Affine [a, b, c, d, e, f]: (x, y) → (a x + c y + e, b x + d y + f) (CSS `matrix`). */
export type Mat = readonly [number, number, number, number, number, number];
export const IDENTITY: Mat = [1, 0, 0, 1, 0, 0];
/** Apply `m2` after `m1`. */
export const compose = (m2: Mat, m1: Mat): Mat => [
  m2[0] * m1[0] + m2[2] * m1[1], m2[1] * m1[0] + m2[3] * m1[1],
  m2[0] * m1[2] + m2[2] * m1[3], m2[1] * m1[2] + m2[3] * m1[3],
  m2[0] * m1[4] + m2[2] * m1[5] + m2[4], m2[1] * m1[4] + m2[3] * m1[5] + m2[5],
];
export const translate = (dx: number, dy: number): Mat => [1, 0, 0, 1, dx, dy];
export const scaleAbout = (s: number, cx: number, cy: number): Mat => [s, 0, 0, s, cx - s * cx, cy - s * cy];
export const rotateAbout = (deg: number, cx: number, cy: number): Mat => {
  const r = (deg * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
  return [c, s, -s, c, cx - c * cx + s * cy, cy - s * cx - c * cy];
};
export const apply = (m: Mat, x: number, y: number): {x: number; y: number} => ({x: m[0] * x + m[2] * y + m[4], y: m[1] * x + m[3] * y + m[5]});
export const cssMatrix = (m: Mat) => `matrix(${m.map(v => +v.toFixed(5)).join(',')})`;

export const STAGE = {w: 1080, h: 1920} as const;

/**
 * Whip (VD15): 8 frames centred on the cut. Outgoing last 4 frames rotate 0 → +8°, scale 1.00 → 1.25, blur 0 → 24 px;
 * incoming first 4 frames rotate -8° → 0, scale 1.25 → 1.00, blur 24 → 0. `frame` is shot-local, `total` the shot length.
 */
export type WhipSpec = {in?: boolean; out?: boolean; frames?: number};
export type WhipState = {rot: number; scale: number; blur: number};
export const whipState = (spec: WhipSpec | undefined, frame: number, total: number): WhipState => {
  const n = spec?.frames ?? 4, none = {rot: 0, scale: 1, blur: 0};
  if (!spec) return none;
  if (spec.in && frame < n) { const u = frame / n; return {rot: -8 * (1 - u), scale: 1 + 0.25 * (1 - u), blur: 24 * (1 - u)}; }
  if (spec.out && frame >= total - n) { const u = (frame - (total - n) + 1) / n; return {rot: 8 * u, scale: 1 + 0.25 * u, blur: 24 * u}; }
  return none;
};
/** The whip as a matrix about the stage centre. */
export const whipMatrix = (w: WhipState): Mat =>
  compose(rotateAbout(w.rot, STAGE.w / 2, STAGE.h / 2), scaleAbout(w.scale, STAGE.w / 2, STAGE.h / 2));

/**
 * Matrix of a layer at shot-local `frame`: scale about the target, then pan scaled by the layer's parallax factor
 * (plate 0.4, subject 1.0, cameo 1.15), tilt (equal for all layers), roll, then the punches in order.
 */
export const cameraMatrix = (spec: CamSpec, frame: number, factor = 1): Mat => {
  const [cx, cy] = spec.about ?? [STAGE.w / 2, STAGE.h / 2];
  let m = scaleAbout(sample(spec.scale, frame, 1), cx, cy);
  const rot = sample(spec.rot, frame);
  if (rot) m = compose(rotateAbout(rot, cx, cy), m);
  m = compose(translate(-sample(spec.panX, frame) * factor, -sample(spec.panY, frame) * factor - sample(spec.tilt, frame)), m);
  for (const k of spec.punches ?? []) {
    const u = clamp01((frame - k.at) / (k.frames ?? 4));
    const s = 1 + (k.p ?? 0.12) * EASE.easeOutCubic(u);
    if (s !== 1) m = compose(scaleAbout(s, k.about[0], k.about[1]), m);
  }
  return m;
};

/** Full layer transform: camera then whip. */
export const layerMatrix = (spec: CamSpec, frame: number, total: number, factor = 1, whip?: WhipSpec): Mat =>
  compose(whipMatrix(whipState(whip, frame, total)), cameraMatrix(spec, frame, factor));

/** Googly pop (sheet conventions): scale 0 → 1.15k over 4 frames → k over 2 frames, from `at`; before `at` it is 0. */
export const googlyPop = (frame: number, at: number, k: number): number => {
  const t = frame - at;
  if (t < 0) return 0;
  if (t < 4) return k * 1.15 * EASE.easeOutCubic(t / 4);
  if (t < 6) return k * (1.15 - 0.15 * EASE.easeInOutQuad((t - 4) / 2));
  return k;
};
/** Googly grow: k → 1.2 k over 4 frames from `at`, held. */
export const googlyGrow = (frame: number, at: number, k: number): number => k * (1 + 0.2 * EASE.easeOutCubic(clamp01((frame - at) / 4)));

/** Caption/sticker pop: 0.85 → 1.08 over 3 frames → 1.00 over 3 frames from `at` (6 frames in all). */
export const popScale = (frame: number, at: number): number => {
  const t = frame - at;
  if (t < 0) return 0.85;
  if (t >= 6) return 1;
  return t < 3 ? 0.85 + 0.23 * EASE.easeOutQuad(t / 3) : 1.08 - 0.08 * EASE.easeInOutQuad((t - 3) / 3);
};
/** Sticker land: scale 0 → 1.15 → 1.00 over 6 frames, rotation -14° → `rot`. */
export const stickerLand = (frame: number, at: number, rot: number): {scale: number; rot: number} => {
  const t = frame - at;
  if (t < 0) return {scale: 0, rot: -14};
  if (t >= 6) return {scale: 1, rot};
  const u = t / 6;
  return {scale: u < 0.6 ? 1.15 * EASE.easeOutCubic(u / 0.6) : 1.15 - 0.15 * EASE.easeInOutQuad((u - 0.6) / 0.4), rot: -14 + (rot + 14) * EASE.easeOutCubic(u)};
};

/** The shown integer of a counter: rolls `from` → `to` over [rollFrom, rollUntil) (easeOutCubic), whole numbers only. */
export const counterValue = (frame: number, from: number, to: number, rollFrom: number, rollUntil: number): number =>
  Math.round(sample({from, to, f0: rollFrom, f1: rollUntil, ease: 'easeOutCubic'} as Track, frame));

/**
 * Placement helpers (PhotoAnimal takes x = stage x of the PNG centre, floorY = stage y of ground_y, width = whole PNG width).
 * `byAnchor`: put the PNG point p at stage (sx, sy) at display scale s. `byBox`: put the alpha bbox top-left at stage
 * (left, top) (bbox measured by scripts/photo-measure.py).
 */
export const byAnchor = (v: {w: number; ground_y: number}, s: number, p: {x: number; y: number}, sx: number, sy: number) =>
  ({x: sx - p.x * s + (v.w / 2) * s, floorY: sy + (v.ground_y - p.y) * s, width: v.w * s});
export const byBox = byAnchor;
