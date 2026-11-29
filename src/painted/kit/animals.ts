import {INK, ell, inkLine, solid, washAt} from './draw';
import {hash} from './hash';
import {mixColor, type Painter, type Pt} from './painter';

// Central animal library: dogs (small and big) and cats (several coats) for the painted kit, drawn with the same washes and
// rotring ink as the people rig, so a shot picks an id instead of designing a pet. Added 2 Nov 2026 (user request).
//
// How to use
// - `drawAnimal(p, seed, ANIMALS['dog-golden'], g, unit, {view: 'left', state: 'sit'}, t)`: `g` is the ground point under the
//   body centre in px, `unit` px per metre (the same `unit` drawFigure takes, so a dog stands at its true size beside a person).
// - Views `left`, `right` (profile) and `front`; states `stand`, `sit`, `lie`. Like the people rig each view is a flat card:
//   a turn is a cut or crossfade between views.
// - Walk: pass `walk` (seconds into the walk, profile `stand` only) and move `g` at `animalWalkSpeed(def)` m/s toward the facing
//   side; the planted paws then do not slide. `wag` 0..1 wags a dog's tail; cats sway the tail on their own clock.
// - `mouth: 'open'` pants (dog, tongue out) or meows (cat). Eyes blink on the animal's own clock (`animalBlink`).
// - Proportions are in shoulder heights (`height`, m), so one drawing serves a chihuahua and a retriever.
// - Motions: animal-motions.ts (`animalMotion`), reel KIT-ANIMAL-MOTIONS. Sheet: KIT-ANIMALS (animals-sheet.tsx). Seeds 900-990 are reserved for this library.

export type AnimalView = 'left' | 'right' | 'front';
export type AnimalState = 'stand' | 'sit' | 'lie';
/**
 * `state` the body state; with `from` and `blend` 0..1 the body moves from `from` to `state` (sit-down, lie-down, get-up).
 * `walk` seconds on the gait clock (stand only; `gait` 'walk' or 'run'), `stride` 0..1 scales the leg swing (a walk easing to a
 * stop). `sniff` 0..1 lowers the head to the ground. `wag` 0..1 wags a dog's tail. `mouth: 'open'` pants, barks or meows.
 */
export type AnimalPose = {
  /** Front sitting dogs: 0..1 lowers the body and folds the ears, tucks the tail and slides the gaze aside.
   * The strongest display lifts one forepaw and adds a lip lick. Zero keeps the plain pose. */
  guilt?: number;
  /** Opt in to a seated tail rooted in the haunch and a rounded retriever seat. Blends with the other rig states. */
  seatedFinish?: boolean;
  view: AnimalView; state?: AnimalState; from?: AnimalState; blend?: number;
  walk?: number; gait?: AnimalGait; stride?: number; sniff?: number; wag?: number; mouth?: 'closed' | 'open';
  /** Opt-in (EDU-EP03 `dog-front-sniff-low`): front view with `sniff` > 0 draws the head-low sniff (head down between splayed forelegs, rump raised behind, eyes high in a foreshortened head) instead of the head sliding down the chest. */
  headLow?: boolean;
  /**
   * Opt-in (EDU-EP03 B06-SH02): front view, `state` 'stand', 0..1 draws a dog charging at the lens: chest low and forward, rump raised behind,
   * forelegs reaching alternately on the `walk` clock (`gait`, `stride` scales the reach); `stride` -> 0 braces the forelegs wide and straight
   * (braking). 0 = the normal front pose. `yaw` 0..1 turns the charge pose three-quarter (head and chest toward +x, rump trailing to -x), the
   * bridge between a profile run and the straight-on charge.
   */
  charge?: number; yaw?: number;
  /**
   * Opt-in (EDU-EP03 B06-SH02): the front-three-quarter view of a stand/run dog (`view` 'left'/'right' = the side it heads to). `quarter` 0..1 is the body's turn from
   * the picture plane toward the lens (0 = profile layout, 1 = 80 deg, nearly head-on): near and far legs offset in depth, the head turned and foreshortened to match,
   * the tail attached to the rump. Uses `walk`/`gait`/`stride` for the run. `brake` 0..1 skids it: chest dip, forelegs braced wide and slid forward, hind legs trailing.
   */
  quarter?: number; brake?: number;
  /**
   * Cat controls (EDU-EP06 K1-K8; all opt-in, absent = the existing drawing byte for byte; dogs ignore them unless noted).
   * `lid` 0..1 per eye (one number, or [screen-left, screen-right]): authored lid closure, 0 open, 0.5-0.6 the half-close, 1 shut; while set it overrides `animalBlink` (K1).
   * Dogs read `lid` too (EDU-EP13 N13 `dog-eyes-shut`): `lid` >= 0.5 draws the sleeping closed-eye arc, below 0.5 the normal open eye (no auto blink); cats as above.
   * `ears` 0..1: up and forward -> flat sideways "airplane", profile and front (K2).
   * `headDown` 0..1: head lowered to bowl height while standing, held; not the stride `sniff` (K3, the EDU-EP09 consumer).
   * `lean` 0..1 + `leanTo` [forward m, up m] from the ground point: neck stretched so the nose (`leanAnchor: 'nose'`, default) or the skull top ('top') reaches the target, body planted; `tilt` degrees tips the head nose-down about the skull (K4, K5; profile views).
   * `curl` 0..1 (state 'lie', profile): curled lying state, head tucked, tail wrapped (K6). `tailTo` [forward m, up m]: the tail tip reaches that point in any profile state, with no sway (K6).
   * `contact` 0..1: soft contact shadow of the paws on the surface under `g` (fabric, cushion, arm top); `g` itself is the ground height, so a raised seat is just a raised `g` (K8).
   */
  lid?: number | [number, number]; ears?: number; headDown?: number;
  lean?: number; leanTo?: [number, number]; leanAnchor?: 'nose' | 'top'; tilt?: number;
  curl?: number; tailTo?: [number, number]; contact?: number;
  /**
   * `loaf` 0..1 (EDU-EP32 cat polish; cat, state 'lie', profile): the relaxed loaf instead of the sphinx crouch: a shorter, rounder body, the forelegs
   * folded under the chest with only the paws showing, the hind paw tucked under the belly, the head settled low on the chest and the tail laid along
   * the near side to the front paws. Absent or 0 = the lie drawing before.
   */
  loaf?: number;
  /** Cat, front view, sitting (EDU-EP33 B01-SH02 paw-lick): 0..1 raises the screen-left forepaw to the chin. Two-bone arm: the shoulder stays, the elbow folds out and down against the ribs, the forearm comes up to the paw, and the paw is drawn after the head so it sits in front of the muzzle. Absent or 0 = the plain pose. */
  pawUp?: number;
  /** With `pawUp`: the picture point (px) the raised paw reaches for instead of the chin, e.g. a push on a vase (EDU-EP33 B07-SH02). The elbow folds out and the arm stops at its full length if the point is out of reach. */
  pawTo?: [number, number];
  /**
   * Cat front-view head acting (EDU-EP32 B02-SH03; opt-in, absent = unchanged). `catLook` -1..1: the head turns toward screen left (-) or right (+)
   * with the dogs' `look` geometry (skull 0.07 head sizes, face 0.1 further, far eye narrowed); cats ignore `look` so existing cat frames stay as
   * they were. `yawn` 0..1: the jaw drops open below the nose (dark mouth, pink tongue, four small fangs); pair it with `lid` and `ears` for the
   * squeezed eyes and the flattened ears of a full yawn.
   */
  catLook?: number; yawn?: number;
  /**
   * Dog gear (EDU-EP19 comp card W2.4, brief N4; opt-in, absent = unchanged). `harness`: a Y-front tracking harness in `color` (girth strap behind the
   * forelegs, chest strap, back pad with a metal `ring` for the long line) in the profile and front stand/sit/lie views (not the three-quarter or charge
   * views). The ring point is returned in `anchors.ring`. `roll` (front view, degrees, + = crown toward screen right): the head tilt of a puzzled dog.
   */
  harness?: {color: string; ring?: string};
  roll?: number;
  /**
   * Dog head acting (EDU-EP19 W3 look frames, brief N5; opt-in, absent = unchanged). `look` -1..1 (front view): the head turns toward screen
   * left (-) or right (+): the skull slides 0.07 shoulder-heights that way and the muzzle, nose and eyes 0.1 further, the far eye narrows (look-left-right,
   * the nose sweep of sniff-track). `earLift` 0..1: flop ears lift at the base and swing up and out (the puzzled head tilt with `roll`).
   * `lick` 0..1 (profile and front): mouth open, the tongue reaches out and up from the mouth (a lick on a cheek).
   */
  look?: number; earLift?: number; lick?: number;
  /** Cat, profile (EDU-EP06 draft review): smooth centrelines for legs and tail (no visible joints), a thicker arched neck, and a targeted curled tail that stays low in front of the chin instead of crossing the head. Off by default so other episodes keep their painted look. */
  polish?: boolean;
  /**
   * Cat (EDU-EP32 paper card, user 21 Nov 2026: "the whiskers must read as separate lines, not a cream bar"; opt-in, absent = unchanged): the
   * whiskers are not painted; their strokes go to `anchors.whiskers` (always written for a cat) for the caller to paint later, e.g. over a paper
   * card whose cut margin would otherwise fill between them. The stroke counter still advances, so every other stroke keeps its seed.
   */
  whiskerOut?: boolean;
};
export type AnimalGait = 'walk' | 'run';
/** One whisker stroke as `drawAnimal` would ink it (picture px, open line), for `AnimalAnchors.whiskers`. */
export type WhiskerStroke = {pts: Pt[]; seed: number; color: string; weight: number; curve: number};

export type AnimalDef = {
  kind: 'dog' | 'cat';
  /** Shoulder height, m. */
  height: number;
  coat: string;
  /** Chest, belly and muzzle colour (`chest`, `tuxedo`), or the base colour of a `calico`. */
  light?: string;
  /** Stripes (`tabby`), points (`points`), saddle-free patches (`calico`, second colour). */
  dark?: string;
  /** Opt-in softer drawing (EDU-EP03 look frames, 5 Nov 2026): share of ink mixed into body and head outlines (default 0.55) and of dusk-violet mixed into far legs (default 0.28). */
  inkMix?: number;
  farMix?: number;
  /** Opt-in (EDU-EP03): while sniffing in profile, draw the neck as a wide arched tube blending shoulder into head, and a soft chest blaze instead of the straight light strip. */
  sniffNeck?: boolean;
  /** Opt-in (EDU-EP03): a moving profile dog (`walk` set) draws its legs as smooth tapered curves instead of 4-point polygons. Standing profile poses are unchanged. */
  smoothLimbs?: boolean;
  pattern: 'solid' | 'chest' | 'tabby' | 'points' | 'tuxedo' | 'calico';
  ears: 'prick' | 'big' | 'flop' | 'cat';
  tail: 'curl' | 'plume' | 'whip' | 'otter' | 'sickle' | 'cat';
  /** Muzzle length, 1 = a retriever. */
  muzzle: number;
  /** Head size relative to the body, 1 = a retriever (small breeds have big heads). */
  head: number;
  /** Body girth, 1 = normal. */
  build: number;
  fluffy?: boolean;
  /** Retriever coat, front view: a smooth feathered outline (tufts only on the chest and the back of the forelegs), a longer muzzle and tapered legs instead of the curly round fluff. Profile unchanged. */
  feathered?: boolean;
  /**
   * Opt-in soft dog (EDU-EP19 draft review, user 16 Nov 2026: "the black coat reads as boxes, too angular, the cut lines too sharp"). Every part's
   * corners are rounded (two Chaikin passes), legs follow smooth centrelines in every pose with a soft shoulder and thigh mass over their tops, the
   * profile neck is a curved column inked on its sides only, the profile muzzle is a rounded capsule, the outlines are a shade near the coat (the cut
   * lines between overlapping parts nearly vanish on a dark coat), far legs are a darker shade of the coat instead of dusk violet, the belly shade is
   * dropped and the tongue is a curved, tapered tongue with a centre groove. Absent = the drawing before, byte for byte.
   * On a cat (EDU-EP32 cat polish, user 21 Nov 2026: "smooth, fewer angular edges, polish the cat, it is the main character"): the fur ring is a
   * smooth curve of rounded locks instead of saw teeth (`fluffy`), part corners are rounded, the `polish` limbs, neck and tail centrelines apply in
   * every pose, the tail is one round-ended outline with soft tabby bands and a dark tip, body and chest stripes are soft curved bands, the front
   * forelegs are smooth columns with round paws, and the outlines are lighter. The dog `soft` details (muzzle capsule, near-coat ink) do not apply.
   */
  soft?: boolean;
  /** Iris colour. */
  eye: string;
  seed: number;
};

export const ANIMAL_IDS = [
  'dog-chihuahua', 'dog-pom', 'dog-thai', 'dog-golden', 'dog-black-lab',
  'cat-orange-tabby', 'cat-gray-tabby', 'cat-gray-tabby-longhair', 'cat-black', 'cat-white', 'cat-siamese', 'cat-calico', 'cat-tuxedo',
] as const;
export type AnimalId = (typeof ANIMAL_IDS)[number];

const dog = (d: Omit<AnimalDef, 'kind'>): AnimalDef => ({kind: 'dog', ...d});
const cat = (d: Omit<AnimalDef, 'kind' | 'ears' | 'tail' | 'muzzle' | 'head' | 'build'> & Partial<AnimalDef>): AnimalDef =>
  ({kind: 'cat', ears: 'cat', tail: 'cat', muzzle: 0.4, head: 1, build: 1, ...d});

export const ANIMALS: Record<AnimalId, AnimalDef> = {
  'dog-chihuahua': dog({height: 0.2, coat: '#c99a62', light: '#ecd2a8', pattern: 'chest', ears: 'big', tail: 'whip', muzzle: 0.55, head: 1.45, build: 0.85, eye: '#2a1a12', seed: 901}),
  'dog-pom': dog({height: 0.22, coat: '#d98a3c', light: '#f1c48a', pattern: 'chest', ears: 'prick', tail: 'curl', muzzle: 0.45, head: 1.3, build: 1.2, fluffy: true, eye: '#2a1a12', seed: 902}),
  'dog-thai': dog({height: 0.5, coat: '#b8834f', light: '#e2c49a', pattern: 'chest', ears: 'prick', tail: 'sickle', muzzle: 0.95, head: 1, build: 0.85, eye: '#3a2414', seed: 903}),
  'dog-golden': dog({height: 0.58, coat: '#d9a957', light: '#efd29a', pattern: 'chest', ears: 'flop', tail: 'plume', muzzle: 1, head: 1, build: 1.05, fluffy: true, feathered: true, eye: '#3a2414', seed: 904}),
  'dog-black-lab': dog({height: 0.58, coat: '#2e2a2a', pattern: 'solid', ears: 'flop', tail: 'otter', muzzle: 1, head: 1, build: 1.1, eye: '#5a3a1a', seed: 905}),
  'cat-orange-tabby': cat({height: 0.25, coat: '#e09a4c', dark: '#b8632a', light: '#f4d6aa', pattern: 'tabby', eye: '#c9a43a', seed: 911}),
  'cat-gray-tabby': cat({height: 0.25, coat: '#9a9690', dark: '#4e4a48', light: '#d8d4cc', pattern: 'tabby', eye: '#8fae4a', seed: 912}),
  'cat-gray-tabby-longhair': cat({height: 0.25, coat: '#9a9690', dark: '#4e4a48', light: '#d8d4cc', pattern: 'tabby', eye: '#8fae4a', soft: true, fluffy: true, seed: 918}),
  'cat-black': cat({height: 0.25, coat: '#26232a', pattern: 'solid', eye: '#d9b23a', seed: 913}),
  'cat-white': cat({height: 0.24, coat: '#f2eee6', pattern: 'solid', eye: '#6aa7d6', fluffy: true, seed: 914}),
  'cat-siamese': cat({height: 0.25, coat: '#eadcc4', dark: '#4a3428', pattern: 'points', eye: '#4f8fd0', build: 0.9, seed: 915}),
  'cat-calico': cat({height: 0.24, coat: '#d98a3c', dark: '#2e2a2a', light: '#f4efe6', pattern: 'calico', eye: '#c9a43a', seed: 916}),
  'cat-tuxedo': cat({height: 0.25, coat: '#26232a', light: '#f4efe6', pattern: 'tuxedo', eye: '#8fae4a', seed: 917}),
};

export type AnimalInfo = {description: string; use: string};

export const ANIMAL_INFO: Record<AnimalId, AnimalInfo> = {
  'dog-chihuahua': {description: 'Tiny tan chihuahua, big upright ears, short muzzle, thin tail (0.20 m).', use: 'Small house dog, a lap dog, comic nervous pet.'},
  'dog-pom': {description: 'Fluffy orange pomeranian, small ears, tail curled over the back (0.22 m).', use: 'Cute small pet, a condo dog, a gift puppy.'},
  'dog-thai': {description: 'Thai street dog (หมาไทย): lean tan body, upright ears, sickle tail (0.50 m).', use: 'Soi dog, temple dog, village guard dog.'},
  'dog-golden': {description: 'Golden retriever: big, feathered gold coat, floppy ears, plume tail (0.58 m).', use: 'Family dog, friendly big dog, rescue or guide dog.'},
  'dog-black-lab': {description: 'Black labrador: big, short black coat, floppy ears, thick otter tail (0.58 m).', use: 'Big dog in a night or mystery scene, a police or guard dog.'},
  'cat-orange-tabby': {description: 'Orange tabby cat with darker stripes and a pale chin, amber eyes.', use: 'Ordinary house cat, the default cat.'},
  'cat-gray-tabby': {description: 'Gray tabby cat with dark stripes, green eyes.', use: 'Street cat, a neighbour\'s cat.'},
  'cat-gray-tabby-longhair': {description: 'Long-haired gray tabby with green eyes, rounded locks and a pale ruff (0.25 m).', use: 'House cat in close views or profile loaf poses.'},
  'cat-black': {description: 'All-black cat with yellow eyes.', use: 'Mystery, omen or ghost-story cat; night scenes.'},
  'cat-white': {description: 'Fluffy white cat with blue eyes.', use: 'Rich-house pet, a calm or elegant cat; a pale shape in the dark.'},
  'cat-siamese': {description: 'Siamese (วิเชียรมาศ): cream body, dark brown ears, face, legs and tail, blue eyes.', use: 'Thai heritage cat, a lucky cat, an older person\'s pet.'},
  'cat-calico': {description: 'Calico (three-colour) cat: white with orange and black patches.', use: 'Lucky shop cat, a colourful stray.'},
  'cat-tuxedo': {description: 'Tuxedo cat: black with a white chest, paws and muzzle.', use: 'Smart or cheeky cat, a café cat.'},
};

/**
 * Gaits in shoulder heights: `period` s per cycle (small animals step faster), `stride` paw travel, `stance` planted share of the
 * cycle, `lift` paw lift, `phases` per leg (far back, far front, near back, near front). The walk is a lateral-sequence walk;
 * the run a rotary gallop (hind pair, then fore pair) with the spine gathering and stretching.
 */
const GAITS: Record<AnimalGait, {period: (h: number) => number; stride: number; stance: number; lift: number; phases: [number, number, number, number]}> = {
  walk: {period: (h) => 0.45 + 0.7 * h, stride: 0.55, stance: 0.6, lift: 0.12, phases: [0, 0.25, 0.5, 0.75]},
  run: {period: (h) => 0.3 + 0.45 * h, stride: 1.0, stance: 0.35, lift: 0.2, phases: [0.08, 0.58, 0, 0.5]},
};
/** Seconds per gait cycle. */
export const animalGaitPeriod = (def: AnimalDef, gait: AnimalGait = 'walk') => GAITS[gait].period(def.height);
/** Metres the body travels per gait cycle. */
export const animalCycleLength = (def: AnimalDef, gait: AnimalGait = 'walk') => (GAITS[gait].stride * def.height) / GAITS[gait].stance;
/** Ground speed, m/s, of a gait (move `g` this fast so the planted paws hold still). */
export const animalWalkSpeed = (def: AnimalDef, gait: AnimalGait = 'walk') => animalCycleLength(def, gait) / animalGaitPeriod(def, gait);
/** True while the eyes are shut (about 0.12 s every 2.5-3.5 s). */
export const animalBlink = (t: number, seed: number) => (t / (2.5 + hash(seed) * 1.0) + hash(seed + 3)) % 1 < 0.04;

type UV = [number, number];
const add = (a: UV, b: UV): UV => [a[0] + b[0], a[1] + b[1]];
const sub2 = (a: UV, b: UV): UV => [a[0] - b[0], a[1] - b[1]];
/** Paw offset (du, dv) of one leg at gait phase `ph` (cycles): planted and sliding back for the stance, then a lifted swing. */
const pawStep = (ph: number, gait: AnimalGait): UV => {
  const {stride: S, stance, lift} = GAITS[gait];
  const f = ((ph % 1) + 1) % 1;
  if (f < stance) return [S / 2 - S * (f / stance), 0];
  const s = (f - stance) / (1 - stance), e = s * s * (3 - 2 * s);
  return [-S / 2 + S * e, lift * Math.sin(Math.PI * s)];
};
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const ease01 = (x: number) => { const c = clamp(x); return c * c * (3 - 2 * c); };
const lerpUV = (a: UV, b: UV, u: number): UV => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
/** Linear blend of two rigs of the same shape (numbers, points, point lists). */
const lerpRig = <T,>(a: T, b: T, u: number): T => {
  if (typeof a === 'number') return (a + ((b as number) - a) * u) as T;
  if (Array.isArray(a)) return a.map((x, i) => lerpRig(x, (b as unknown[])[i], u)) as T;
  const o: Record<string, unknown> = {};
  for (const k of Object.keys(a as object)) o[k] = lerpRig((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k], u);
  return o as T;
};
/** `n` points evenly spaced by arc length along a polyline (tails of different states blend point by point). */
const resample = (pts: UV[], n: number): UV[] => {
  const d = [0];
  for (let i = 1; i < pts.length; i++) d.push(d[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const L = d[d.length - 1] || 1;
  return Array.from({length: n}, (_, j): UV => {
    const x = (L * j) / (n - 1);
    let i = 1;
    while (i < pts.length - 1 && d[i] < x) i++;
    const w = (x - d[i - 1]) / ((d[i] - d[i - 1]) || 1);
    return lerpUV(pts[i - 1], pts[i], Math.max(0, Math.min(1, w)));
  });
};
/** Catmull-Rom curve through `pts`, `per` samples per span (smooth limbs). */
const smoothLine = (pts: UV[], per: number): UV[] => {
  const out: UV[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let k = 0; k < per; k++) {
      const t = k / per, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map((c) => 0.5 * (2 * p1[c] + (-p0[c] + p2[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 + (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * t3)) as UV);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
};
type ProfRig = {hip: UV; sh: UV; H: UV; tail: UV[]; fb: UV[]; ff: UV[]; nb: UV[]; nf: UV[]; haunch: number};
type FrontRig = {chest: UV; chestR: UV; H: UV; tail: UV[]; fl: UV[]; fr: UV[]; back: number; haunch: number};
/** A polygon around a centreline with a width per point (tapered legs and tails). */
const tube = (pts: UV[], widths: number[]): UV[] => {
  const n = pts.length, L: UV[] = [], R: UV[] = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1, w = widths[Math.min(i, widths.length - 1)] / 2;
    L.push([pts[i][0] - (dy / len) * w, pts[i][1] + (dx / len) * w]);
    R.push([pts[i][0] + (dy / len) * w, pts[i][1] - (dx / len) * w]);
  }
  return [...L, ...R.reverse()];
};
const taper = (n: number, w0: number, w1: number) => Array.from({length: n}, (_, i) => w0 + (w1 - w0) * (i / Math.max(1, n - 1)));
const ellUV = (c: UV, rx: number, ry: number, a = 0, n = 18): UV[] => ell(c[0], c[1], rx, ry, n, a) as UV[];
/** Fur outline: every edge gets a tuft pushed out from the centroid. */
const fluff = (pts: UV[], amp: number, id: number): UV[] => {
  const cx = pts.reduce((s, q) => s + q[0], 0) / pts.length, cy = pts.reduce((s, q) => s + q[1], 0) / pts.length;
  return pts.flatMap((q, i): UV[] => {
    const r = pts[(i + 1) % pts.length], m: UV = [(q[0] + r[0]) / 2, (q[1] + r[1]) / 2];
    const dx = m[0] - cx, dy = m[1] - cy, d = Math.hypot(dx, dy) || 1, k = amp * (0.6 + 0.8 * hash(id + i));
    return [q, [m[0] + (dx / d) * k, m[1] + (dy / d) * k]];
  });
};
/** Convex hull (monotone chain) of a point cloud: one silhouette for two overlapping body ellipses. */
const hull = (pts: UV[]): UV[] => {
  const q = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: UV, a: UV, b: UV) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (arr: UV[]) => { const h: UV[] = []; for (const x of arr) { while (h.length >= 2 && cross(h[h.length - 2], h[h.length - 1], x) <= 0) h.pop(); h.push(x); } h.pop(); return h; };
  return [...half(q), ...half([...q].reverse())];
};
/** One Chaikin corner-cutting pass on a closed polygon (soft dog parts). */
const chaikin = (pts: UV[]): UV[] => pts.flatMap((q, i): UV[] => {
  const r = pts[(i + 1) % pts.length];
  return [[0.75 * q[0] + 0.25 * r[0], 0.75 * q[1] + 0.25 * r[1]], [0.25 * q[0] + 0.75 * r[0], 0.25 * q[1] + 0.75 * r[1]]];
});
/** Closed Catmull-Rom curve through `pts`, `per` samples per span (soft cat silhouettes). */
const smoothClosed = (pts: UV[], per: number): UV[] => {
  const n = pts.length, out: UV[] = [];
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    for (let k = 0; k < per; k++) {
      const t = k / per, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map((c) => 0.5 * (2 * p1[c] + (-p0[c] + p2[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 + (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * t3)) as UV);
    }
  }
  return out;
};
/** Soft fur outline (soft cat): every vertex is pushed out from the centroid by a varied amount and the ring is drawn as one smooth curve, so the
 *  coat reads as rounded locks instead of the saw teeth of `fluff`. */
const softFluff = (pts: UV[], amp: number, id: number): UV[] => {
  const cx = pts.reduce((s, q) => s + q[0], 0) / pts.length, cy = pts.reduce((s, q) => s + q[1], 0) / pts.length;
  return smoothClosed(pts.map((q, i): UV => {
    const dx = q[0] - cx, dy = q[1] - cy, d = Math.hypot(dx, dy) || 1, k = amp * (i % 2 ? 0.1 + 0.2 * hash(id + i) : 0.75 + 0.35 * hash(id + i));
    // locks hang a little: the outward push leans downward (v is up)
    return [q[0] + (dx / d) * k, q[1] + (dy / d) * k - (i % 2 ? 0 : 0.35 * k)];
  }), 4);
};
/** A tube with round ends: the left side, a half circle round the tip, the right side back and a half circle round the root (soft cat tail). */
const roundTube = (pts: UV[], widths: number[]): UV[] => {
  const n = pts.length, sm = tube(pts, widths), L = sm.slice(0, n), R = sm.slice(n);
  const cap = (c: UV, from: UV, r: number): UV[] => {
    const a0 = Math.atan2(from[1] - c[1], from[0] - c[0]);
    return Array.from({length: 7}, (_, k): UV => { const a = a0 - (Math.PI * (k + 1)) / 8; return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]; });
  };
  return [...L, ...cap(pts[n - 1], L[n - 1], widths[Math.min(n - 1, widths.length - 1)] / 2), ...R, ...cap(pts[0], R[n - 1], widths[0] / 2)];
};
const rotAbout = (o: UV, a: number) => ([u, v]: UV): UV => [o[0] + (u - o[0]) * Math.cos(a) - (v - o[1]) * Math.sin(a), o[1] + (u - o[0]) * Math.sin(a) + (v - o[1]) * Math.cos(a)];

/** Tail centrelines in shoulder heights from the tail root, for stand / sit / lie. */
const TAILS: Record<AnimalDef['tail'], {stand: UV[]; sit: UV[]; lie: UV[]; w: [number, number]}> = {
  curl: {stand: [[0, 0], [-0.1, 0.14], [-0.04, 0.3], [0.12, 0.33], [0.2, 0.24]], sit: [[0, 0], [-0.1, 0.12], [-0.04, 0.26], [0.1, 0.28]], lie: [[0, 0], [-0.1, 0.12], [-0.02, 0.24], [0.12, 0.22]], w: [0.12, 0.08]},
  plume: {stand: [[0, 0], [-0.16, -0.04], [-0.32, -0.08], [-0.46, -0.06], [-0.56, 0.02]], sit: [[0, 0], [-0.12, -0.1], [-0.26, -0.18], [-0.42, -0.2]], lie: [[0, 0], [-0.18, -0.06], [-0.36, -0.1], [-0.54, -0.1]], w: [0.11, 0.08]},
  whip: {stand: [[0, 0], [-0.14, 0.08], [-0.26, 0.16], [-0.34, 0.24]], sit: [[0, 0], [-0.1, -0.08], [-0.2, -0.14], [-0.32, -0.16]], lie: [[0, 0], [-0.14, -0.04], [-0.28, -0.06], [-0.4, -0.04]], w: [0.07, 0.02]},
  otter: {stand: [[0, 0], [-0.16, 0.02], [-0.32, 0.02], [-0.46, 0.06]], sit: [[0, 0], [-0.12, -0.1], [-0.26, -0.16], [-0.4, -0.18]], lie: [[0, 0], [-0.18, -0.04], [-0.36, -0.06], [-0.5, -0.04]], w: [0.13, 0.04]},
  sickle: {stand: [[0, 0], [-0.1, 0.14], [-0.12, 0.3], [-0.02, 0.42]], sit: [[0, 0], [-0.12, -0.08], [-0.26, -0.12], [-0.4, -0.1]], lie: [[0, 0], [-0.16, -0.04], [-0.32, -0.06], [-0.46, -0.02]], w: [0.09, 0.03]},
  cat: {stand: [[0, 0], [-0.16, 0], [-0.3, 0.08], [-0.38, 0.26], [-0.36, 0.46], [-0.28, 0.54]], sit: [[0, 0], [0, -0.16], [0.14, -0.26], [0.34, -0.28], [0.5, -0.24]], lie: [[0, 0], [-0.18, -0.06], [-0.36, -0.08], [-0.5, -0.02], [-0.56, 0.08]], w: [0.09, 0.06]},
};

/** Optional out-parameter of `drawAnimal`: picture points (px) of the posed animal, written while it paints. `mouth` = where a carried ball sits (bottom-front of the muzzle; profile and front views), a pure function of the pose and clock (head bob, sniff, sit blend). */
export type AnimalAnchors = {mouth?: Pt; /** Top of the skull (between the ears), for a hand that pats the head. */ top?: Pt; /** Tip of the tail (profile views). */ tailTip?: Pt; /** The visible eye centre (profile) or the screen-left eye (front). */ eye?: Pt; /** The harness back ring (`pose.harness`), where a long line attaches. */ ring?: Pt; /** Top of the back over the hips (profile). */ croup?: Pt; /** Top of the back over the shoulders (profile) or the top of the chest under the chin (front), for a collar or a thread laid over the coat. */ withers?: Pt; /** Cat: the whisker strokes of the last call (see `AnimalPose.whiskerOut`). */ whiskers?: WhiskerStroke[]};

/**
 * Paints one animal. `g` ground point (px) under the body centre, `unit` px per metre, `pose` view/state/walk/wag/mouth,
 * `t` the plate clock (breathing, blink, cat tail sway). Pure function of its arguments.
 */
export const drawAnimal = (p: Painter, seed: number, def: AnimalDef, g: Pt, unit: number, pose: AnimalPose, t: number, anchors?: AnimalAnchors) => {
  const s = def.height * unit, isCat = def.kind === 'cat';
  const state = pose.state ?? 'stand';
  const dir = pose.view === 'left' ? -1 : 1;
  const front = pose.view === 'front';
  const guilt = front && state === 'sit' && !isCat ? clamp(pose.guilt ?? 0) : 0;
  /** Head tilt (K4/K5): while `a` is non-zero, every point drawn is rotated about `c` (the skull centre) by `a` radians. */
  const headRot: {c: UV; a: number} = {c: [0, 0], a: 0};
  const Q = (pts: UV[]): Pt[] => pts.map(([u0, v0]): Pt => {
    let u = u0, v = v0;
    if (headRot.a) { const du = u0 - headRot.c[0], dv = v0 - headRot.c[1], c = Math.cos(headRot.a), sn = Math.sin(headRot.a); u = headRot.c[0] + du * c - dv * sn; v = headRot.c[1] + du * sn + dv * c; }
    return [g[0] + (front ? u : dir * u) * s, g[1] - v * s];
  });

  let n = 0;
  /** `def.soft` (EDU-EP19): rounded parts, near-coat outlines, smooth limbs (see AnimalDef.soft). */
  const smooth = !!def.soft && !isCat;
  /** `def.soft` on a cat (EDU-EP32): soft fur ring, rounded parts, the `polish` limbs/tail/neck, round-ended tail, soft stripes (see AnimalDef.soft). */
  const catSoft = !!def.soft && isCat, polish = !!pose.polish || catSoft;
  const outline = (c: string) => mixColor(c, INK, smooth ? 0.14 : catSoft ? 0.42 : def.inkMix ?? 0.55);
  /** Legs and paws: a darker shade of the fur instead of the ink line (user, 2 Nov 2026). */
  const furLine = (c: string) => mixColor(c, INK, smooth ? 0.1 : 0.28);
  /** Soft polygons: two Chaikin corner-cutting passes on any part with corners (ellipses with many points are left as they are). */
  let sharp = false; // soft cat ears keep their pointed tips
  const round = (pts: UV[]): UV[] => ((smooth || (catSoft && !sharp)) && pts.length >= 3 && pts.length < 40 ? chaikin(chaikin(pts)) : pts);
  const fill = (c: string, pts: UV[], passes = 4) => solid(p, seed * 1000 + ++n, c, Q(round(pts)), passes, 0.07, 0.2);
  const ink = (pts: UV[], c: string, weight = 1.0, closed = true, curve = 0.15, soft = false) =>
    inkLine(p, seed * 1000 + 500 + ++n, Q(closed ? round(pts) : pts), {color: soft ? furLine(c) : outline(c), weight: weight * (smooth ? 0.75 : catSoft ? 0.85 : 1) * Math.min(1.4, Math.max(0.6, s / 120)), closed, curve});
  if (isCat && anchors) anchors.whiskers = [];
  /** A cat whisker (open ink line): recorded in `anchors.whiskers`; inked here unless `pose.whiskerOut` (then only the counter advances). */
  const whisker = (pts: UV[], c: string, weight: number, curve: number) => {
    const st: WhiskerStroke = {pts: Q(pts), seed: seed * 1000 + 500 + n + 1, color: outline(c), weight: weight * (catSoft ? 0.85 : 1) * Math.min(1.4, Math.max(0.6, s / 120)), curve};
    anchors?.whiskers?.push(st);
    if (pose.whiskerOut) ++n;
    else ink(pts, c, weight, false, curve);
  };
  /** Fur outline: saw-tooth tufts, or the smooth locks of a soft cat. */
  const furRing = (pts: UV[], amp: number, id: number): UV[] => (catSoft ? softFluff(pts, amp * 1.15, id) : fluff(pts, amp, id));
  const part = (c: string, pts: UV[], fur = false, soft = false) => {
    const q = fur && def.fluffy && !(catSoft && soft) ? furRing(pts, 0.035, seed + n) : pts; // soft cat legs: a smooth edge
    fill(c, q);
    ink(q, c, 1.0, true, 0.15, soft);
  };
  const leg = (c: string, pts: UV[], fur = false) => part(c, pts, fur, true);
  /** Soft cat ear: a triangle with gently bowed sides and a slightly rounded base, the tip kept pointed (no corner rounding). */
  const catEar = (pts: UV[]): UV[] => {
    if (!catSoft || pts.length !== 3) return pts;
    sharp = true;
    const [a, tp, b] = pts, m: UV = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const bow = (p0: UV, p1: UV, k: number): UV[] => Array.from({length: 6}, (_, i): UV => {
      const t = i / 6, c: UV = [(p0[0] + p1[0]) / 2 + (((p0[0] + p1[0]) / 2) - m[0]) * k, (p0[1] + p1[1]) / 2 + (((p0[1] + p1[1]) / 2) - m[1]) * k];
      return [(1 - t) ** 2 * p0[0] + 2 * t * (1 - t) * c[0] + t * t * p1[0], (1 - t) ** 2 * p0[1] + 2 * t * (1 - t) * c[1] + t * t * p1[1]];
    });
    return [...bow(a, tp, 0.35), ...bow(tp, b, 0.35), ...bow(b, a, -0.25)];
  };
  /** Soft dog tongue (EDU-EP19 B01-SH07 "polish the tongue"): a curved centreline, fuller toward the rounded tip, a darker rim, a centre groove
   *  and a small wet highlight, instead of a straight pink bar with flat ends. `w` the widest width (shoulder heights). */
  const softTongue = (line: UV[], w: number) => {
    const sm = smoothLine(line.length > 2 ? line : [line[0], lerpUV(line[0], line[1], 0.5), line[1]], 5), k = sm.length - 1;
    const widths = sm.map((_, i) => w * (0.72 + 0.28 * Math.sin((Math.PI / 2) * Math.min(1, (i / k) * 1.4))));
    const body = tube(sm, widths);
    fill('#e0707a', body, 4);
    ink(body, '#b04456', 0.8);
    ink(sm.slice(1, Math.ceil(k * 0.72)), '#b8485a', 0.55, false, 0.3);
    const hl = sm[Math.round(k * 0.78)], d = sub2(sm[Math.min(k, Math.round(k * 0.78) + 1)], sm[Math.round(k * 0.78) - 1]), dl = Math.hypot(d[0], d[1]) || 1;
    fill('#f4b0b4', ellUV(add(hl, [(-d[1] / dl) * w * 0.22, (d[0] / dl) * w * 0.22]), w * 0.1, w * 0.16, Math.atan2(d[1], d[0]), 10), 3);
  };

  const coat = def.pattern === 'calico' ? def.light ?? '#f4efe6' : def.coat;
  const far = smooth ? mixColor(coat, '#141018', 0.35) : mixColor(coat, '#3a2a40', def.farMix ?? 0.28);
  const light = def.light ?? coat;
  const dark = def.dark ?? mixColor(def.coat, INK, 0.4);
  const points = def.pattern === 'points';
  const limbC = points ? dark : coat;
  const breathe = 1 + (pose.mouth === 'open' && !isCat ? 0.03 * Math.sin(t * 2 * Math.PI * 3) : 0.015 * Math.sin((t * 2 * Math.PI) / 2.6));
  const blink = animalBlink(t, seed) && pose.lid === undefined; // K1: an authored `lid` replaces the auto blink
  const lidAt = (i: number): number | undefined => (pose.lid === undefined ? undefined : clamp(Array.isArray(pose.lid) ? pose.lid[i] : pose.lid));
  /** Cat eye under an authored lid: the almond is cut flat at the lid line (0 open, 0.5 half, 1 a closed curve). */
  const lidEye = (E: UV, rx: number, ry: number, lid: number, pup: UV, prx: number, pry: number) => {
    if (lid >= 0.95) { ink([[E[0] - rx, E[1]], [E[0], E[1] - ry * 0.3], [E[0] + rx, E[1]]], INK, 1.2, false, 0.4); return; }
    const cut = E[1] + ry * (1 - 2 * lid), cl = (pts: UV[]): UV[] => pts.map(([u, v]): UV => [u, Math.min(v, cut)]);
    const eye = cl(ellUV(E, rx, ry, 0, 12));
    fill(def.eye, eye, 4);
    fill(INK, cl(ellUV(pup, prx, pry, 0, 8)), 4);
    ink(eye, INK, 1.0);
    if (lid > 0.02) ink([[E[0] - rx * 1.06, cut], [E[0], cut - ry * 0.06], [E[0] + rx * 1.06, cut]], INK, 1.5, false, 0.3);
  };
  const wagA = isCat ? 0.12 * Math.sin((t * 2 * Math.PI) / 2.2 + hash(seed) * 6) : (pose.wag ?? 0) * 0.45 * Math.sin(t * 2 * Math.PI * 3.2);
  const hs = def.head * (isCat ? 1.05 : 1);
  if (pose.contact) {
    // K8: a small soft shadow of the paws on whatever the animal stands on (g is the surface height).
    const k = clamp(pose.contact), lieW = state === 'lie' ? 0.9 : state === 'sit' ? 0.62 : 0.7, cu = front ? 0 : 0.0;
    washAt(p, seed * 1000 + 990, '#1e1612', 110 * k, Q(ellUV([cu - (front ? 0 : 0.04), 0.012], lieW * (front ? 0.55 : 1), 0.1, 0, 22)), 0.5, 0.2);
    washAt(p, seed * 1000 + 991, '#1e1612', 70 * k, Q(ellUV([cu - (front ? 0 : 0.04), 0.01], lieW * (front ? 0.4 : 0.65), 0.06, 0, 18)), 0.4, 0.2);
  }

  // ------------------------------------------------------------------------------------------ head (both views share it)
  const headSide = (H: UV) => {
    const r: [number, number] = [0.2 * hs, 0.18 * hs];
    const ear = (farEar: boolean) => {
      const o: UV = farEar ? [0.05 * hs, 0] : [0, 0];
      const c = farEar ? mixColor(points ? dark : coat, '#3a2a40', 0.25) : points ? dark : coat;
      if (def.ears === 'flop') {
        if (!farEar) part(mixColor(coat, INK, 0.08), [add(H, [-0.06 * hs, 0.14 * hs]), add(H, [0.04 * hs, 0.12 * hs]), add(H, [0.0, -0.06 * hs]), add(H, [-0.08 * hs, -0.16 * hs]), add(H, [-0.14 * hs, -0.06 * hs])], true);
        return;
      }
      const k = def.ears === 'big' ? 1.7 : isCat ? 0.95 : 1, e = isCat ? clamp(pose.ears ?? 0) : 0; // K2: tip swings back and down to the flat "airplane"
      const tip = lerpUV([-0.08, 0.12 + 0.22 * k], [-0.3, 0.17], e), tipIn = lerpUV([-0.08, 0.12 + 0.17 * k], [-0.24, 0.16], e);
      part(c, catEar([add(H, add(o, [-0.13 * hs, 0.1 * hs])), add(H, add(o, [tip[0] * hs, tip[1] * hs])), add(H, add(o, [0.04 * hs, 0.14 * hs]))]));
      if (!farEar) fill(mixColor(c, '#e8a0a0', 0.45), catEar([add(H, [-0.1 * hs, 0.13 * hs]), add(H, [tipIn[0] * hs, tipIn[1] * hs]), add(H, [0.0, 0.15 * hs])]), 3);
      sharp = false;
    };
    ear(true);
    const mz = def.muzzle;
    const skull = ellUV(H, r[0], r[1]);
    const muzzle: UV[] = isCat
      ? ellUV(add(H, [0.15 * hs, -0.07 * hs]), 0.09 * hs, 0.07 * hs)
      : smooth ? hull([...ellUV(add(H, [0.07 * hs, -0.06 * hs]), 0.09 * hs, 0.075 * hs, 0, 16), ...ellUV(add(H, [(0.06 + 0.22 * mz) * hs, -0.075 * hs]), 0.065 * hs, 0.06 * hs, 0, 16)])
      : tube([add(H, [0.04 * hs, -0.04 * hs]), add(H, [(0.08 + 0.22 * mz) * hs, -0.07 * hs])], [0.2 * hs, 0.13 * hs]);
    part(points ? light : coat, skull, true);
    const mzC = points ? dark : def.pattern === 'chest' || def.pattern === 'tuxedo' || def.pattern === 'tabby' ? light : coat;
    if (smooth) fill(mzC, muzzle); // soft: no outline, so no seam runs from the eye to the nose across the head
    else part(mzC, muzzle);
    if (points) fill(dark, ellUV(add(H, [0.08 * hs, -0.03 * hs]), 0.12 * hs, 0.11 * hs), 3);
    if (def.pattern === 'tabby') for (const k of [0, 1, 2]) ink([add(H, [(-0.06 + 0.05 * k) * hs, 0.17 * hs]), add(H, [(-0.05 + 0.05 * k) * hs, 0.09 * hs])], dark, 1.2, false, 0);
    if (def.pattern === 'calico') fill(def.dark ?? INK, ellUV(add(H, [-0.06 * hs, 0.06 * hs]), 0.1 * hs, 0.09 * hs), 3);
    if (def.pattern === 'calico') fill(def.coat, ellUV(add(H, [0.06 * hs, 0.1 * hs]), 0.07 * hs, 0.06 * hs), 3);
    ear(false);
    // Nose, mouth, eye.
    const tip: UV = isCat ? add(H, [0.23 * hs, -0.04 * hs]) : add(H, [(0.12 + 0.22 * mz) * hs, -0.04 * hs]);
    fill(isCat ? '#d98a8a' : '#2a2224', ellUV(tip, (isCat ? 0.025 : 0.04) * hs, (isCat ? 0.02 : 0.035) * hs, 0, 10), 4);
    const mouthY = isCat ? -0.11 : -0.1;
    if (anchors) { anchors.mouth = Q([add(tip, [-0.06 * hs, -0.06 * hs])])[0]; anchors.top = Q([add(H, [0, 0.18 * hs])])[0]; }
    const lickP = !isCat ? clamp(pose.lick ?? 0) : 0;
    if (lickP > 0) {
      // N5 lick (profile): mouth open, the tongue sweeps out past the nose and up.
      const m0 = add(tip, [-0.02 * hs, (mouthY + 0.04) * hs]);
      fill('#5a2a2a', [m0, add(m0, [-0.12 * hs, -0.02 * hs]), add(m0, [-0.04 * hs, -0.08 * hs])], 4);
      const lk: UV[] = [add(m0, [-0.06 * hs, -0.03 * hs]), add(m0, [(0.02 + 0.06 * lickP) * hs, (-0.06 + 0.05 * lickP) * hs]), add(m0, [(0.05 + 0.1 * lickP) * hs, (-0.02 + 0.12 * lickP) * hs])];
      if (smooth) softTongue(lk, 0.068 * hs);
      else part('#e0707a', tube(lk, [0.065 * hs, 0.06 * hs, 0.05 * hs]));
    } else if (pose.mouth === 'open') {
      const m0 = add(tip, [-0.02 * hs, (mouthY + 0.04) * hs]);
      fill('#5a2a2a', [m0, add(m0, [-0.12 * hs, -0.02 * hs]), add(m0, [-0.04 * hs, -0.08 * hs])], 4);
      if (smooth) { const b = 0.008 * Math.sin(t * 2 * Math.PI * 3); softTongue([add(m0, [-0.065 * hs, -0.03 * hs]), add(m0, [-0.05 * hs, -0.09 * hs]), add(m0, [-0.025 * hs, (-0.145 + b) * hs])], 0.075 * hs); }
      else if (!isCat) part('#e0707a', tube([add(m0, [-0.05 * hs, -0.04 * hs]), add(m0, [-0.03 * hs, -0.14 * hs])], [0.07 * hs, 0.06 * hs]));
    } else ink([add(tip, [-0.01 * hs, -0.04 * hs]), add(tip, [-0.05 * hs, (mouthY + 0.02) * hs]), add(tip, [-0.12 * hs, (mouthY + 0.03) * hs])], INK, 1.0, false, 0.4);
    if (isCat) for (const dy of [-0.01, -0.04]) whisker([add(tip, [-0.04 * hs, (dy - 0.02) * hs]), add(tip, [0.14 * hs, (dy + 0.01) * hs])], '#f4efe6', 0.7, 0.3);
    const E = add(H, [(isCat ? 0.08 : 0.06) * hs, 0.04 * hs]);
    if (anchors) anchors.eye = Q([E])[0];
    const lidP = lidAt(dir < 0 ? 0 : 1), dogShut = !isCat && lidP !== undefined && lidP >= 0.5;
    if (isCat && lidP !== undefined) lidEye(E, 0.045 * hs, 0.035 * hs, lidP, add(E, [0.01 * hs, 0]), 0.01 * hs, 0.03 * hs);
    else if (dogShut) ink([[E[0] - 0.04 * hs, E[1] + 0.008 * hs], [E[0], E[1] - 0.014 * hs], [E[0] + 0.04 * hs, E[1] + 0.006 * hs]], INK, 1.6, false, 0.4);
    else if (blink) ink([add(E, [-0.04 * hs, 0]), add(E, [0.04 * hs, -0.005 * hs])], INK, 1.2, false, 0);
    else if (isCat) {
      const eye = ellUV(E, 0.045 * hs, 0.035 * hs, 0, 12);
      fill(def.eye, eye, 4);
      fill(INK, ellUV(add(E, [0.01 * hs, 0]), 0.01 * hs, 0.03 * hs, 0, 8), 4);
      ink(eye, INK, 1.0);
    } else {
      fill(INK, ellUV(E, 0.032 * hs, 0.03 * hs, 0, 10), 5);
      fill('#fbf7ee', ellUV(add(E, [0.01 * hs, 0.01 * hs]), 0.009 * hs, 0.009 * hs, 0, 6), 3);
    }
  };

  const headFront = (H0: UV, down = 0) => {
    const r: [number, number] = [0.21 * hs, 0.19 * hs];
    const earC = points ? dark : coat;
    // N5 (EDU-EP19): `look` slides the skull 0.07 hs and the face 0.17 hs toward the turn; `earLift` raises the flop ears.
    const lk = Math.max(-1, Math.min(1, (isCat ? pose.catLook : pose.look) ?? 0)), el = isCat ? 0 : clamp(pose.earLift ?? 0);
    const H: UV = [H0[0] + lk * 0.07 * hs, H0[1]], fx = lk * 0.1 * hs;
    for (const sd of [-1, 1]) {
      if (def.ears === 'flop') {
        const e = el * (1 - 0.35 * Math.max(0, sd * lk)), ex = -lk * 0.03 * hs;
        const E = (u: number, v: number, u1: number, v1: number): UV => {
          const x = u + (u1 - u) * e, y = v + (v1 - v) * e;
          return [H[0] + ex + sd * (guilt ? x + 0.38 * Math.max(0, -y) * guilt : x) * hs,
            H[1] + (guilt ? y * (1 - 0.49 * guilt) - 0.085 * guilt : y) * hs];
        };
        part(mixColor(coat, INK, 0.08), [E(0.12, 0.15, 0.12, 0.17), E(0.25, 0.08, 0.29, 0.17), E(0.27, -0.12, 0.36, 0.05), E(0.2, -0.16, 0.3, -0.02), E(0.15, -0.02, 0.17, 0.07)], true);
        continue;
      }
      const k = def.ears === 'big' ? 1.6 : isCat ? 0.9 : 1, spread = def.ears === 'big' ? 0.12 : 0.04;
      const e = isCat ? clamp(pose.ears ?? 0) : guilt, tipU = lerpUV([(0.18 + spread), 0.14 + 0.22 * k], [0.42, 0.1], e), tipI = lerpUV([(0.17 + spread), 0.13 + 0.16 * k], [0.34, 0.105], e); // K2
      const ear: UV[] = [[H[0] + sd * 0.04 * hs, H[1] + 0.15 * hs], [H[0] + sd * tipU[0] * hs, H[1] + tipU[1] * hs], [H[0] + sd * 0.21 * hs, H[1] + 0.06 * hs]];
      part(earC, catEar(ear));
      if (e < 0.9) fill(mixColor(earC, '#e8a0a0', 0.45 * (1 - 0.6 * e)), catEar([[H[0] + sd * 0.08 * hs, H[1] + 0.14 * hs], [H[0] + sd * tipI[0] * hs, H[1] + tipI[1] * hs], [H[0] + sd * 0.18 * hs, H[1] + 0.09 * hs]]), 3);
      sharp = false;
    }
    if (def.feathered) part(coat, ellUV([H[0], H[1] - 0.01 * hs], r[0] * 0.97, r[1] * 1.04, 0, 24));
    else part(points ? light : coat, ellUV(H, r[0], r[1]), true);
    if (def.pattern === 'tabby') for (const dx of [-0.05, 0, 0.05]) ink([[H[0] + dx * hs, H[1] + 0.17 * hs], [H[0] + dx * 0.8 * hs, H[1] + 0.09 * hs]], dark, 1.2, false, 0);
    if (def.pattern === 'calico') fill(def.dark ?? INK, ellUV([H[0] - 0.09 * hs, H[1] + 0.08 * hs], 0.1 * hs, 0.09 * hs), 3);
    if (def.pattern === 'calico') fill(def.coat, ellUV([H[0] + 0.1 * hs, H[1] + 0.1 * hs], 0.08 * hs, 0.07 * hs), 3);
    const M: UV = [H[0] + fx, H[1] - ((isCat ? 0.07 : def.feathered ? 0.125 : 0.08) + 0.03 * down) * hs];
    const mzC = points ? dark : def.pattern === 'solid' || def.pattern === 'calico' ? coat : light;
    const mzW = isCat ? 0.09 : 0.08 + 0.05 * Math.min(1, def.muzzle);
    if (points) fill(dark, ellUV([H[0], H[1] - 0.02 * hs], 0.14 * hs, 0.13 * hs), 3);
    if (mzC !== coat || !isCat) part(mzC, ellUV(M, (def.feathered ? 0.9 : 1) * mzW * hs, (isCat ? 0.06 : def.feathered ? 0.115 : 0.08) * hs));
    const nose: UV = [M[0], M[1] + (def.feathered ? 0.072 : 0.03) * hs];
    if (anchors) { anchors.mouth = Q([[M[0], M[1] - 0.02 * hs]])[0]; anchors.top = Q([[H[0], H[1] + 0.19 * hs]])[0]; }
    fill(isCat ? '#d98a8a' : '#2a2224', isCat ? [[nose[0] - 0.025 * hs, nose[1] + 0.01 * hs], [nose[0] + 0.025 * hs, nose[1] + 0.01 * hs], [nose[0], nose[1] - 0.015 * hs]] : ellUV(nose, 0.045 * hs, 0.03 * hs, 0, 10), 4);
    const lickF = !isCat ? clamp(pose.lick ?? 0) : 0;
    if (lickF > 0) {
      // N5 lick (front): the tongue curls up past the nose toward the side the head turns to.
      const sx = lk >= 0 ? 1 : -1;
      fill('#5a2a2a', ellUV([M[0], M[1] - 0.05 * hs], 0.05 * hs, 0.035 * hs, 0, 10), 4);
      const lkF: UV[] = [[M[0], M[1] - 0.06 * hs], [M[0] + sx * 0.06 * lickF * hs, M[1] - (0.1 - 0.06 * lickF) * hs], [M[0] + sx * 0.11 * lickF * hs, M[1] + 0.02 * lickF * hs]];
      if (smooth) softTongue(lkF, 0.072 * hs);
      else part('#e0707a', tube(lkF, [0.07 * hs, 0.06 * hs, 0.05 * hs]));
    } else if (isCat && (pose.yawn ?? 0) > 0.02) {
      // EDU-EP32 yawn (front): the chin drops in the muzzle colour, the open mouth hangs under the nose with the tongue in its floor and four fangs.
      const yw = clamp(pose.yawn ?? 0), rx = (0.042 + 0.03 * yw) * hs, ry = (0.015 + 0.072 * yw) * hs, cy = M[1] - 0.012 * hs - ry;
      part(mzC, ellUV([M[0], cy - 0.012 * hs], rx + 0.035 * hs, ry + 0.04 * hs, 0, 18));
      fill('#4a1e22', ellUV([M[0], cy], rx, ry, 0, 16), 4);
      fill('#d97f86', ellUV([M[0], cy - 0.55 * ry], 0.75 * rx, 0.4 * ry, 0, 12), 4);
      for (const sd of [-1, 1]) for (const up of [1, -1]) {
        const fx0 = M[0] + sd * 0.62 * rx, fy0 = cy + up * 0.93 * ry, fl = 0.028 * yw * hs;
        fill('#f6f1e6', [[fx0 - 0.012 * hs, fy0], [fx0 + 0.012 * hs, fy0], [fx0, fy0 - up * fl]], 3);
      }
    } else if (guilt) {
      const mouth: UV = add(M, [0.006 * hs, -0.052 * hs]);
      for (const sd of [-1, 1]) {
        const plainStart = add(nose, [0, -0.02 * hs]);
        const plainMid = add(nose, [sd * 0.01 * hs, -0.05 * hs]);
        const plainEnd = add(nose, [sd * 0.05 * hs, -0.05 * hs]);
        ink([lerpUV(plainStart, mouth, guilt),
          lerpUV(plainMid, add(mouth, [sd * 0.024 * hs, 0.006 * hs]), guilt),
          lerpUV(plainEnd, add(mouth, [sd * 0.068 * hs, -0.018 * guilt * hs]), guilt)],
        mixColor(INK, coat, 0.20 * guilt), 1 + 0.35 * guilt, false, 0.4);
      }
      const lick = Math.max(0, (guilt - 0.75) / 0.25);
      if (lick) {
        const tip = add(mouth, [0.051 * hs, -0.014 * hs]);
        fill('#b76b69', ellUV(tip, 0.027 * hs * lick, 0.013 * hs * lick, 0.42, 16), 4);
        fill('#dc9590', ellUV(add(tip, [0.006 * hs * lick, 0.002 * hs * lick]), 0.017 * hs * lick, 0.006 * hs * lick, 0.42, 12), 4);
      }
    } else if (pose.mouth === 'open') {
      fill('#5a2a2a', ellUV([M[0], M[1] - 0.05 * hs], 0.05 * hs, 0.035 * hs, 0, 10), 4);
      if (smooth) { const b = 0.008 * Math.sin(t * 2 * Math.PI * 3); softTongue([[M[0], M[1] - 0.045 * hs], [M[0] + 0.006 * hs, M[1] - 0.1 * hs], [M[0], M[1] - (0.155 - b) * hs]], 0.08 * hs); }
      else if (!isCat) part('#e0707a', tube([[M[0], M[1] - 0.05 * hs], [M[0], M[1] - 0.15 * hs]], [0.07 * hs, 0.06 * hs]));
    } else for (const sd of [-1, 1]) ink([[nose[0], nose[1] - 0.02 * hs], [nose[0] + sd * 0.01 * hs, nose[1] - 0.05 * hs], [nose[0] + sd * 0.05 * hs, nose[1] - 0.05 * hs]], INK, 1.0, false, 0.4);
    if (isCat) for (const sd of [-1, 1]) for (const dy of [0, -0.03]) whisker([[M[0] + sd * 0.06 * hs, M[1] + dy * hs], [M[0] + sd * 0.24 * hs, M[1] + (dy + 0.02 + dy) * hs]], '#f4efe6', 0.7, 0.3);
    for (const sd of [-1, 1]) {
      const E: UV = [H[0] + fx * 0.8 + sd * 0.085 * hs * (1 - 0.22 * Math.max(0, -sd * lk)), H[1] + (0.04 + 0.05 * down) * hs];
      if (anchors && sd < 0) anchors.eye = Q([E])[0];
      const lidF = lidAt(sd < 0 ? 0 : 1);
      if (isCat && lidF !== undefined) lidEye(E, 0.045 * hs, 0.038 * hs, lidF, E, 0.012 * hs, 0.032 * hs);
      else if (!isCat && lidF !== undefined && lidF >= 0.5) ink([[E[0] - 0.035 * hs, E[1] + 0.008 * hs], [E[0], E[1] - 0.014 * hs], [E[0] + 0.035 * hs, E[1] + 0.008 * hs]], INK, 1.6, false, 0.4);
      else if (blink) ink([[E[0] - 0.035 * hs, E[1]], [E[0] + 0.035 * hs, E[1]]], INK, 1.2, false, 0);
      else if (isCat) {
        const eye = ellUV(E, 0.045 * hs, 0.038 * hs, 0, 12);
        fill(def.eye, eye, 4);
        fill(INK, ellUV(E, 0.012 * hs, 0.032 * hs, 0, 8), 4);
        ink(eye, INK, 1.0);
      } else if (guilt) {
        const eyeX = (0.032 + 0.016 * guilt) * hs;
        const eyeY = (0.032 - 0.004 * guilt) * hs;
        const irisX = (0.032 - 0.003 * guilt) * hs;
        const pupil: UV = add(E, [eyeX - irisX, 0]);
        fill(mixColor(INK, '#fff0db', guilt), ellUV(E, eyeX, eyeY, 0, 18), 5);
        fill(INK, ellUV(pupil, irisX, eyeY, 0, 16), 5);
        fill('#fbf7ee', ellUV(add(pupil, [0.008 * hs, 0.01 * hs]), 0.008 * hs, 0.008 * hs, 0, 8), 3);
        const brow = (x: number, y: number): UV => add(E, [sd * x * hs, y * hs]);
        fill(mixColor(coat, INK, 0.71 * guilt), [
          brow(-0.041, 0.061 + 0.047 * guilt), brow(-0.018, 0.063 + 0.053 * guilt),
          brow(0.012, 0.06 + 0.036 * guilt), brow(0.046, 0.051),
          brow(0.009, 0.054 + 0.021 * guilt), brow(-0.02, 0.059 + 0.035 * guilt),
        ], 4);
      } else {
        fill(INK, ellUV(E, 0.032 * hs, 0.032 * hs, 0, 10), 5);
        fill('#fbf7ee', ellUV([E[0] + 0.01 * hs, E[1] + 0.01 * hs], 0.009 * hs, 0.009 * hs, 0, 6), 3);
      }
    }
  };

  const tailLine = (root: UV, st: AnimalState): UV[] => {
    const k = isCat ? 1 : def.tail === 'curl' ? 0.8 : 1;
    return resample(TAILS[def.tail][st].map(([u, v]): UV => [root[0] + u * k, root[1] + v * k]), 7);
  };
  const seatedTail = (legacyRoot: UV, root: UV, frontView: boolean): UV[] => {
    const legacy = tailLine(legacyRoot, 'sit');
    if (!pose.seatedFinish) return legacy;
    if (isCat && frontView) {
      // Ease out of the rump and settle on the surface in one curved sweep.
      return resample([root, [0.37, 0.12], [0.51, 0.063], [0.65, 0.052], [0.78, 0.056]], legacy.length);
    }
    return legacy.map(([x, y], i): UV => {
      const atRoot = (1 - i / (legacy.length - 1)) ** 2;
      return [frontView ? root[0] + legacyRoot[0] - x : x + (root[0] - legacyRoot[0]) * atRoot,
        y + (root[1] - legacyRoot[1]) * atRoot];
    });
  };
  const gait = pose.gait ?? 'walk', amp = clamp(pose.stride ?? 1), moving = pose.walk !== undefined;
  const ph = moving ? (pose.walk as number) / animalGaitPeriod(def, gait) : 0;
  const profRig = (st: AnimalState): ProfRig => {
    if (st === 'stand') {
      let hip: UV = [-0.42, isCat ? 0.8 : 0.78], sh: UV = [0.36, isCat ? 0.74 : 0.82];
      if (moving && gait === 'walk') {
        const bob = 0.02 * amp * Math.cos(ph * 4 * Math.PI);
        hip = add(hip, [0, bob]);
        sh = add(sh, [0, bob]);
      } else if (moving) {
        const a = 2 * Math.PI * ph;
        hip = add(hip, [-0.05 * amp * Math.cos(a), 0.06 * amp * Math.sin(a)]);
        sh = add(sh, [0.05 * amp * Math.cos(a), -0.06 * amp * Math.sin(a)]);
      }
      const step = (i: number): UV => { const [du, dv] = moving ? pawStep(ph + GAITS[gait].phases[i], gait) : [0, 0]; return [du * amp, dv * amp]; };
      const fore = ([du, dv]: UV): UV[] => [add(sh, [0.02, -0.12]), [sh[0] + 0.04 + du * 0.3, 0.42 + dv * 0.5], [sh[0] + 0.06 + du * 0.85, 0.1 + dv], [sh[0] + 0.06 + du, dv]];
      const hind = ([du, dv]: UV): UV[] => [add(hip, [0.04, -0.1]), [hip[0] + 0.14 + du * 0.3, 0.44 + dv * 0.4], [hip[0] - 0.06 + du * 0.8, 0.2 + dv], [hip[0] + du, dv]];
      return {hip, sh, H: add(sh, [0.34, isCat ? 0.34 : 0.4]), tail: tailLine(add(hip, [-0.2, 0.08]), 'stand'), fb: hind(step(0)), ff: fore(step(1)), nb: hind(step(2)), nf: fore(step(3)), haunch: 0};
    }
    if (st === 'sit') {
      const hip: UV = [-0.26, 0.32], sh: UV = [0.12, isCat ? 0.88 : 0.92];
      // Cat: elbow tucked back, wrist a touch forward, so the sitting foreleg reads as a bent, tapering limb (EDU-EP06 LF01, user 7 Nov 2026).
      const fore: UV[] = isCat ? [add(sh, [0.02, -0.12]), [sh[0] - 0.02, 0.5], [sh[0] + 0.05, 0.2], [sh[0] + 0.1, 0]] : [add(sh, [0.04, -0.12]), [sh[0] + 0.06, 0.4], [sh[0] + 0.07, 0.1], [sh[0] + 0.07, 0]];
      const hind: UV[] = [hip, [hip[0] + 0.2, 0.2], [hip[0] - 0.08, 0.05], [hip[0] + 0.2, 0]];
      return {hip, sh, H: add(sh, [0.2, isCat ? 0.34 : 0.4]), tail: seatedTail(add(hip, [-0.2, -0.22]), hip, false), fb: hind, ff: fore, nb: hind, nf: fore, haunch: 1};
    }
    const lf = isCat ? clamp(pose.loaf ?? 0) : 0;
    if (lf > 0) {
      const hip: UV = lerpUV([-0.42, 0.26], [-0.34, 0.3], lf), sh: UV = lerpUV([0.3, 0.3], [0.18, 0.31], lf);
      const fore: UV[] = lerpRig([add(sh, [-0.02, -0.12]), [sh[0] + 0.14, 0.07], [sh[0] + 0.3, 0.05], [sh[0] + 0.38, 0]], [add(sh, [-0.02, -0.12]), [sh[0] + 0.02, 0.07], [sh[0] + 0.08, 0.03], [sh[0] + 0.1, 0]], lf);
      const hind: UV[] = lerpRig([hip, [hip[0] + 0.22, 0.16], [hip[0] - 0.06, 0.05], [hip[0] + 0.2, 0]], [hip, [hip[0] + 0.2, 0.15], [hip[0] + 0.1, 0.04], [hip[0] + 0.3, 0]], lf);
      const H = lerpUV(add(sh, [0.26, 0.28]), add(sh, [0.2, 0.17]), lf);
      const tl = tailLine(add(hip, [-0.24, -0.04]), 'lie');
      const along: UV[] = [add(hip, [-0.2, -0.06]), add(hip, [-0.3, -0.14]), [hip[0] - 0.22, 0.06], [hip[0] + 0.02, 0.05], [sh[0] - 0.1, 0.05], [sh[0] - 0.02, 0.06]];
      return {hip, sh, H, tail: lerpRig(tl, resample(along, tl.length), lf), fb: hind, ff: fore, nb: hind, nf: fore, haunch: 1};
    }
    const cu = isCat ? clamp(pose.curl ?? 0) : 0; // K6: curled lying state (cat, profile): a round mound, head tucked in, tail wrapped round the front
    const hip: UV = lerpUV([-0.42, 0.26], [-0.28, 0.27], cu), sh: UV = lerpUV([0.3, 0.3], [0.1, 0.3], cu);
    const fore: UV[] = [add(sh, [-0.02, -0.12]), [sh[0] + 0.14, 0.07], [sh[0] + 0.3 - 0.16 * cu, 0.05], [sh[0] + 0.38 - 0.2 * cu, 0]];
    const hind: UV[] = [hip, [hip[0] + 0.22, 0.16], [hip[0] - 0.06, 0.05], [hip[0] + 0.2, 0]];
    const Hl = lerpUV(add(sh, [0.26, isCat ? 0.28 : 0.32]), add(sh, [0.17, 0.0]), cu);
    const tl = tailLine(add(hip, [-0.24, -0.04]), 'lie');
    const wrap: UV[] = [add(hip, [-0.2, -0.04]), add(hip, [-0.28, 0.0]), [hip[0] - 0.18, 0.02], [hip[0] + 0.1, 0.02], [sh[0] + 0.1, 0.03], [sh[0] + 0.26, 0.06], [sh[0] + 0.3, 0.1]];
    return {hip, sh, H: Hl, tail: cu > 0 ? lerpRig(tl, resample(wrap, tl.length), cu) : tl, fb: hind, ff: fore, nb: hind, nf: fore, haunch: 1};
  };
  const frontRig = (st: AnimalState): FrontRig => {
    const lift = (sd: number) => (moving && st === 'stand' ? amp * Math.max(0, 0.08 * Math.sin(2 * Math.PI * ph + (sd > 0 ? Math.PI : 0))) : 0);
    const legs = (top: number, mid: number, x0: number, x1: number) => [-1, 1].map((sd): UV[] => [[sd * x0, top], [sd * (x0 + x1) / 2, mid + lift(sd)], [sd * x1, lift(sd)]]);
    if (st === 'stand') {
      const [fl, fr] = legs(0.67, 0.3, 0.12, 0.12);
      return {chest: [0, 0.72], chestR: [0.28 * def.build, 0.27], H: [0, 1.18], tail: tailLine([0.14, 0.8], 'stand'), fl, fr, back: 1, haunch: 0};
    }
    if (st === 'sit') {
      const [fl, fr] = legs(0.55, 0.3, 0.12, 0.12);
      return {chest: [0, 0.6], chestR: [0.3 * def.build, 0.34], H: [0, isCat ? 1.06 : 1.12], tail: seatedTail([0.28, 0.05], [0.26, 0.2], true), fl, fr, back: 0, haunch: 1};
    }
    const [fl, fr] = legs(0.14, 0.09, 0.13, 0.14);
    return {chest: [0, 0.26], chestR: [0.42 * def.build, 0.26], H: [0, 0.6], tail: tailLine([0.3, 0.06], 'lie'), fl, fr, back: 0, haunch: 0};
  };
  const from = pose.from ?? state, u = pose.from ? ease01(pose.blend ?? 1) : 1;
  const seatedFinish = !!pose.seatedFinish && ((from === 'sit' && u < 1) || (state === 'sit' && u > 0));
  const tail = (line0: UV[], sway = true) => {
    const T = TAILS[def.tail];
    const rotated = line0.map(rotAbout(line0[0], sway ? (guilt ? -wagA * (1 - guilt) : -wagA) : 0));
    const line = rotated.map(([u, v]): UV => [u, Math.max(0.04, v)]); // a tail never dips under the ground
    const easedFloor = (v: number) => v < 0.02 ? 0.04 : v > 0.06 ? v : 0.04 + (v - 0.02) ** 2 / 0.08;
    const sline = seatedFinish
      ? smoothLine(rotated, 8).map(([u, v]): UV => [u, easedFloor(v)])
      : polish && isCat ? smoothLine(smoothLine(line, 3), 3) : line;
    const w = def.fluffy ? [T.w[0] * 1.5, T.w[1] * 1.6] : T.w;
    if (catSoft) {
      // Soft cat tail: one round-ended outline, fuller just past the root and tapering to a rounded tip; tabby rings are soft curved bands of the
      // stripe colour with no ink, the tip darker, so the tail reads as one furry curve instead of a jointed tube.
      const k = sline.length - 1, tc = points ? dark : def.pattern === 'tuxedo' || def.pattern === 'solid' || def.pattern === 'calico' ? def.coat : coat;
      const wd = sline.map((_, i) => { const x = i / k; return w[0] * (0.92 + 0.22 * Math.sin(Math.PI * Math.min(1, x * 1.6))) * (1 - x) + w[1] * 0.95 * x; });
      const body = roundTube(sline, wd);
      fill(tc, body, 4);
      if (def.pattern === 'tabby') {
        const sc = mixColor(coat, dark, 0.7);
        for (const f of [0.34, 0.5, 0.64, 0.77]) {
          const i = Math.round(f * k), a = sline[i], b = sline[Math.min(k, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d, r = wd[i] * 0.44;
          const tx = (b[0] - a[0]) / d, ty = (b[1] - a[1]) / d, bend = 0.25 * r;
          const band = smoothLine([[a[0] - nx * r - tx * bend, a[1] - ny * r - ty * bend], [a[0], a[1]], [a[0] + nx * r - tx * bend, a[1] + ny * r - ty * bend]], 4);
          fill(sc, roundTube(band, band.map((_, j) => wd[i] * 0.2 * (0.55 + 0.45 * Math.sin((Math.PI * j) / (band.length - 1))))), 3);
        }
        const i0 = Math.round(0.9 * k);
        fill(mixColor(coat, dark, 0.55), roundTube(sline.slice(i0), wd.slice(i0)), 3);
      }
      ink(body, tc, 1.0);
      return;
    }
    const widths = taper(sline.length, w[0], w[1]);
    const poly = seatedFinish ? roundTube(sline, widths) : tube(sline, widths);
    part(points ? dark : def.pattern === 'tuxedo' || def.pattern === 'solid' ? def.coat : def.pattern === 'calico' ? def.coat : coat, poly, !seatedFinish);
    if (sline !== line && !seatedFinish) { // rounded root and tip instead of the tube's flat cut ends
      const cp = (pt: UV, r: number) => part(points ? dark : def.pattern === 'tuxedo' || def.pattern === 'solid' || def.pattern === 'calico' ? def.coat : coat, ellUV(pt, r, r, 0, 12), true);
      cp(sline[0], w[0] * 0.55); cp(sline[sline.length - 1], w[1] * 0.55);
    }
    const tabStep = sline === line ? 2 : 8;
    if (def.pattern === 'tabby') for (let i = sline === line ? 1 : 6; i < sline.length - 1; i += tabStep) {
      const a = sline[i], b = sline[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, wv = w[0] * 0.45;
      ink([[a[0] - ((b[1] - a[1]) / d) * wv, a[1] + ((b[0] - a[0]) / d) * wv], [a[0] + ((b[1] - a[1]) / d) * wv, a[1] - ((b[0] - a[0]) / d) * wv]], dark, 1.4, false, 0);
    }
  };
  const sniff = clamp(pose.sniff ?? 0);
  const paw = (c: string, at: UV, isFar: boolean) => leg(isFar ? far : def.pattern === 'tuxedo' ? light : c, ellUV(add(at, [0.04, 0.03]), 0.075, 0.04, 0, 12));


  // ------------------------------------------------------------------------------------- front three-quarter (stand / run / brake)
  if (!front && pose.quarter !== undefined && state === 'stand' && !pose.from && !isCat) {
    // Plan (forward u, lateral l, height v) -> picture: the body turns by `th` from the picture plane toward the lens; nearer points sit lower (K).
    const th = (clamp(pose.quarter) * 80 * Math.PI) / 180, cT = Math.cos(th), sT = Math.sin(th), K = 0.2;
    const P = (u: number, l: number, v: number): UV => [u * cT - l * sT, v - K * (u * sT + l * cT)];
    const b = ease01(pose.brake ?? 0), R3 = profRig('stand');
    const hip: UV = [R3.hip[0], R3.hip[1] - 0.06 * b], sh: UV = [R3.sh[0] + 0.04 * b, R3.sh[1] - 0.24 * b];
    const cH = P(hip[0], 0, hip[1]), cS = P(sh[0], 0, sh[1]);
    const body = fluff(hull([...ellUV(cH, (0.2 * cT + 0.27 * sT) * def.build, 0.26 * def.build, 0, 20), ...ellUV(cS, (0.2 * cT + 0.29 * sT) * def.build, 0.28 * def.build, 0, 20)]), def.fluffy ? 0.03 : 0, seed + 7);
    // Legs: the profile run/stand control points, braced variants blended by `brake`, spread to either side of the body axis.
    const foreBrace = (sd: number): UV[] => [add(sh, [0.02, -0.12]), [sh[0] + 0.3, 0.34], [sh[0] + 0.5, 0.1], [sh[0] + 0.58 + 0.02 * sd, 0]];
    const hindBrace: UV[] = [add(hip, [0.04, -0.1]), [hip[0] + 0.16, 0.42], [hip[0] - 0.02, 0.18], [hip[0] - 0.08, 0]];
    const legPts = (gal: UV[], isFront: boolean, sd: number): UV[] => gal.map((g0, i): UV => {
      const t = i / 3, bp = isFront ? foreBrace(sd)[i] : hindBrace[i];
      const m = lerpUV(g0, bp, b), l = sd * ((isFront ? 0.13 + 0.24 * b * t : 0.15 + 0.04 * b * t));
      return P(m[0], l, m[1]);
    });
    const drawLeg = (pts: UV[], isFront: boolean, isFar: boolean) => {
      const sm = smoothLine(pts, 4), w0 = isFront ? [0.17, 0.12, 0.09, 0.085] : [0.24, 0.14, 0.09, 0.085];
      leg(isFar ? far : limbC, tube(sm, sm.map((_, i) => { const x = (i / (sm.length - 1)) * 3, a = Math.min(2, Math.floor(x)); return w0[a] + (w0[a + 1] - w0[a]) * (x - a); })));
      leg(isFar ? far : limbC, ellUV(add(pts[3], [0.03, 0.03]), 0.08, 0.045, 0, 14));
    };
    const farHind = legPts(R3.fb, false, -1), farFore = legPts(R3.ff, true, -1), nearHind = legPts(R3.nb, false, 1), nearFore = legPts(R3.nf, true, 1);
    drawLeg(farHind, false, true);
    drawLeg(farFore, true, true);
    const rawTail = tailLine([hip[0] - 0.2, hip[1] + 0.08], 'stand');
    tail(rawTail.map(([u, v]): UV => P(u, 0, v)));
    part(coat, body);
    if (def.pattern === 'chest' || def.pattern === 'tuxedo') fill(light, ellUV(add(cS, [0.1 * cT, -0.02]), (0.1 + 0.07 * sT) * def.build, 0.2 * def.build, 0, 16), 4);
    part(coat, ellUV(P(hip[0] + 0.02, 0.1, hip[1] - 0.02), 0.2 * def.build, 0.22 * def.build, 0, 16), true);
    drawLeg(nearHind, false, false);
    // Neck and head: the head follows the body's heading, so its turn from the lens is 90 deg minus the body's.
    const headPlan: UV = [sh[0] + 0.34 - 0.04 * b, sh[1] + 0.4 + 0.02 * b];
    const Hq = P(headPlan[0], 0, headPlan[1]);
    if (anchors) anchors.top = Q([[Hq[0], Hq[1] + 0.185 * hs]])[0];
    part(coat, tube([P(sh[0] + 0.06, 0, sh[1] + 0.1), add(Hq, [-0.03 * hs * cT, -0.08 * hs])], [0.3 * def.build, 0.26 * hs]));
    drawLeg(nearFore, true, false);
    const psi = Math.PI / 2 - th, c = Math.cos(psi), sn = Math.sin(psi), w = psi / (Math.PI / 2);
    const earLine = (farEar: boolean): UV[] => {
      const F: [UV, UV] = farEar ? [[0.15, 0.12], [0.23, -0.12]] : [[-0.15, 0.12], [-0.23, -0.12]], S: [UV, UV] = farEar ? [[0.04, 0.12], [0.05, -0.1]] : [[-0.04, 0.12], [-0.11, -0.14]];
      return F.map((f, i): UV => [Hq[0] + (f[0] * (1 - w) + S[i][0] * w) * hs * (farEar ? c : 1), Hq[1] + (f[1] * (1 - w) + S[i][1] * w) * hs]);
    };
    const ear = (farEar: boolean): UV[] => { const [a, b2] = earLine(farEar); return tube(resample([a, lerpUV(a, b2, 0.5), b2], 6), [0.1 * hs, 0.15 * hs, 0.17 * hs, 0.17 * hs, 0.15 * hs, 0.1 * hs]); };
    if (c > 0.3) part(mixColor(coat, '#3a2a40', 0.22), ear(true), false, true);
    part(coat, ellUV([Hq[0] + 0.01 * hs * sn, Hq[1]], 0.205 * hs, 0.185 * hs, 0, 24));
    const A: UV = [Hq[0] + 0.03 * hs * sn, Hq[1] - (0.03 + 0.03 * c) * hs], T: UV = [Hq[0] + (0.08 + 0.22 * def.muzzle) * 1.1 * hs * sn, Hq[1] - (0.05 + 0.05 * c) * hs];
    const mzC = def.pattern === 'solid' ? coat : light;
    part(mzC, ellUV([(A[0] + T[0]) / 2, (A[1] + T[1]) / 2], Math.hypot(T[0] - A[0], T[1] - A[1]) / 2 + 0.1 * hs, (0.098 + 0.02 * c) * hs, Math.atan2(T[1] - A[1], T[0] - A[0]), 22));
    const nose: UV = [T[0], T[1] + 0.03 * hs * c];
    if (pose.mouth === 'open') {
      fill('#5a2a2a', ellUV([nose[0] - 0.01 * hs * sn, nose[1] - (0.07 + 0.01 * c) * hs], 0.05 * hs, 0.032 * hs, 0, 10), 4);
      if (smooth) softTongue([[nose[0] - 0.01 * hs * sn, nose[1] - 0.065 * hs], [nose[0] - 0.012 * hs * sn, nose[1] - 0.12 * hs], [nose[0] - 0.025 * hs * sn, nose[1] - 0.17 * hs]], 0.078 * hs);
      else part('#e0707a', tube([[nose[0] - 0.01 * hs * sn, nose[1] - 0.07 * hs], [nose[0] - 0.02 * hs * sn, nose[1] - 0.17 * hs]], [0.07 * hs, 0.06 * hs]));
    }
    fill('#2a2224', ellUV(nose, (0.036 + 0.01 * c) * hs, 0.03 * hs, 0, 10), 4);
    if (pose.mouth !== 'open') ink([add(nose, [0, -0.025 * hs]), add(nose, [-0.03 * hs, -0.07 * hs]), add(nose, [-0.1 * hs * sn - 0.03 * hs, -0.07 * hs])], INK, 1.0, false, 0.4);
    for (const sd of [-1, 1]) {
      if (sd > 0 && c < 0.2) continue;
      const E: UV = [Hq[0] + hs * (sd * 0.085 * c + 0.06 * sn), Hq[1] + (0.04 + 0.01 * c) * hs], k = sd > 0 ? 0.5 + 0.5 * c : 1;
      if (blink) ink([[E[0] - 0.035 * hs * k, E[1]], [E[0] + 0.035 * hs * k, E[1]]], INK, 1.2, false, 0);
      else {
        fill(INK, ellUV(E, 0.032 * hs * k, 0.03 * hs, 0, 10), 5);
        fill('#fbf7ee', ellUV([E[0] + 0.01 * hs * k, E[1] + 0.01 * hs], 0.009 * hs, 0.009 * hs, 0, 6), 3);
      }
    }
    part(coat, ear(false), true);
    return;
  }

  // ------------------------------------------------------------------------------------------------------------- profile
  if (!front) {
    const loafK = isCat && state === 'lie' ? 1 + 0.14 * clamp(pose.loaf ?? 0) : 1; // the loaf body is a little rounder
    const wR = (isCat ? 0.4 : 0.44) * def.build * breathe * loafK, wC = (isCat ? 0.38 : 0.5) * def.build * breathe * loafK;
    const R = lerpRig(profRig(from), profRig(state), u);
    const reachK = isCat && state === 'stand' && pose.pawTo ? ease01(clamp(pose.pawUp ?? 0)) : 0;
    if (reachK > 0.01 && pose.pawTo) {
      // Cat profile (EDU-EP33 B07-SH01 scratch): the near foreleg reaches for `pawTo` (picture px), paw tip on it. Two bones to the wrist, elbow folded back
      // (the smaller u); the foot keeps its length and hangs from the wrist.
      const [top, elbow0, wrist0, foot0] = R.nf, len = (a: UV, b: UV) => Math.hypot(b[0] - a[0], b[1] - a[1]);
      const l1 = len(top, elbow0), l2 = len(elbow0, wrist0), l3 = len(wrist0, foot0);
      const goal: UV = [(dir * (pose.pawTo[0] - g[0])) / s, (g[1] - pose.pawTo[1]) / s], wg: UV = [goal[0] - 0.02, goal[1] + l3];
      const dx = wg[0] - top[0], dy = wg[1] - top[1], dl = Math.hypot(dx, dy) || 1, d = Math.min(dl, l1 + l2 - 0.01);
      const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a)), ux = dx / dl, uy = dy / dl;
      const c1: UV = [top[0] + a * ux - h * uy, top[1] + a * uy + h * ux], c2: UV = [top[0] + a * ux + h * uy, top[1] + a * uy - h * ux];
      const elbow = c1[0] < c2[0] ? c1 : c2, wrist: UV = [top[0] + ux * d, top[1] + uy * d];
      R.nf = [top, lerpUV(elbow0, elbow, reachK), lerpUV(wrist0, wrist, reachK), lerpUV(foot0, [wrist[0] + 0.02, wrist[1] - l3], reachK)];
    }
    if (sniff) R.H = lerpUV(R.H, [R.sh[0] + 0.42, 0.2], sniff * 0.9);
    if (pose.headDown) R.H = lerpUV(R.H, [R.sh[0] + 0.3, 0.38], ease01(pose.headDown)); // K3: held at bowl height, no sniff dips
    const tiltA = (-(pose.tilt ?? 0) * Math.PI) / 180, leanK = ease01(pose.lean ?? 0);
    if (leanK > 0) {
      // K4/K5: the head goes where the anchor (nose tip or skull top) meets the target; the neck stretches to it, the body stays planted.
      const to = pose.leanTo ?? [0.3, 0.5], a: UV = pose.leanAnchor === 'top' ? [0, 0.18 * hs] : [0.23 * hs, -0.04 * hs];
      const ra: UV = [a[0] * Math.cos(tiltA) - a[1] * Math.sin(tiltA), a[0] * Math.sin(tiltA) + a[1] * Math.cos(tiltA)];
      R.H = lerpUV(R.H, [to[0] / def.height - ra[0], to[1] / def.height - ra[1]], leanK);
    }
    if (pose.tailTo) {
      // K6: the tail tip goes to the target (m, forward and up from `g`), an arc rising over the chord; no sway.
      const r0 = R.tail[0], tg: UV = [pose.tailTo[0] / def.height, pose.tailTo[1] / def.height], ch = Math.hypot(tg[0] - r0[0], tg[1] - r0[1]);
      if ((pose.curl ?? 0) > 0.5 && isCat) {
        // Curled cat (EDU-EP06 BOSS-2): keep the wrapped tail round the body and move only its end; the offset grows with the square of the distance
        // along the tail, so the tip lands exactly on the target without a straight stick across the back.
        const tip = R.tail[R.tail.length - 1], n = R.tail.length - 1;
        const dist = Math.hypot(tg[0] - tip[0], tg[1] - tip[1]);
        if (polish) {
          // Low, then up: the end runs forward under the chin and rises only near the target, so the tail never crosses behind the head.
          R.tail = R.tail.map(([u, v], i): UV => { const s = i / n; return [u + (tg[0] - tip[0]) * (1 - (1 - s) ** 2) * s, v + (tg[1] - tip[1]) * s ** 3]; });
        } else
        R.tail = R.tail.map(([u, v], i): UV => [u + (tg[0] - tip[0]) * (i / n) ** 2, v + (tg[1] - tip[1]) * (i / n) ** 2 + 0.3 * dist * Math.sin(Math.PI * (i / n) ** 1.5)]);
      } else
      R.tail = Array.from({length: 7}, (_, i): UV => { const f = i / 6; return [r0[0] + (tg[0] - r0[0]) * f, r0[1] + (tg[1] - r0[1]) * f + 0.12 * ch * Math.sin(Math.PI * f) * (1 - 0.5 * f)]; });
      if (anchors) anchors.tailTip = Q([tg])[0];
    } else if (anchors && R.tail.length) anchors.tailTip = Q([R.tail[R.tail.length - 1]])[0]; // the rest tip (before the sway), so a scene can ease `tailTo` from it
    const {hip, sh, H} = R;

    // Far legs, tail, body, near back leg, haunch, near front leg, neck, head.
    const limb = (pts: UV[], isFront: boolean, isFar: boolean) => {
      const q = pts.map((x) => add(x, [isFar ? 0.05 : 0, 0]));
      const w0 = isFront ? [0.24, 0.13, 0.09, 0.09] : [0.32, 0.17, 0.09, 0.09];
      if (isCat && isFront && state === 'sit' && from === 'sit') {
        // Sitting cat foreleg: smooth centreline, shoulder-to-wrist taper, rounded paw; far leg only a little darker than the coat.
        const sm = smoothLine(q, 4), wf = [0.2, 0.17, 0.125, 0.092, 0.074, 0.068, 0.078];
        const c = isFar ? mixColor(coat, '#3a2a40', 0.14) : limbC;
        leg(c, tube(sm, sm.map((_, i) => { const x = (i / (sm.length - 1)) * (wf.length - 1), a = Math.floor(x), b = Math.min(wf.length - 1, a + 1); return wf[a] + (wf[b] - wf[a]) * (x - a); })), true);
        leg(c, ellUV(add(q[3], [0.05, 0.035]), 0.1, 0.05, 0, 14));
        if (!isFar) fill(coat, ellUV(add(sh, [0.0, -0.14]), 0.15, 0.2, 0.2, 16), 3); // shoulder: a soft rounded top instead of a cut-off column
        return;
      }
      if (isCat && state === 'lie' && (pose.loaf ?? 0) > 0.5) {
        // Loaf: the legs are folded under the body; only the round paws peek out (forepaws at the chest, the hind paw in front of the thigh).
        leg(isFar ? far : limbC, ellUV(add(q[3], [0.03, 0.035]), 0.085, 0.045, 0, 18));
        return;
      }
      if (polish && isCat && !isFront) {
        // Polished hind leg: a round thigh over a slimmer, smoothed shank, not a kite-shaped tube (EDU-EP06 draft R3 "the cat looks angular").
        const sm = smoothLine(q, 6), wh = [0.17, 0.15, 0.1, 0.085, 0.085];
        const c = isFar ? far : limbC;
        leg(c, tube(sm, sm.map((_, i) => { const x = (i / (sm.length - 1)) * (wh.length - 1), a0 = Math.floor(x), b0 = Math.min(wh.length - 1, a0 + 1); return wh[a0] + (wh[b0] - wh[a0]) * (x - a0); })), true);
        leg(c, ellUV(lerpUV(q[0], q[1], 0.4), 0.17, 0.21, 0.3, 20), true);
        paw(limbC, q[3], isFar);
        return;
      }
      if ((def.smoothLimbs && moving) || (polish && isCat) || smooth) {
        const sm = smoothLine(q, 4);
        leg(isFar ? far : limbC, tube(sm, sm.map((_, i) => { const x = (i / (sm.length - 1)) * (w0.length - 1), a = Math.floor(x), b = Math.min(w0.length - 1, a + 1); return w0[a] + (w0[b] - w0[a]) * (x - a); })), true);
      } else leg(isFar ? far : limbC, tube(q, w0), true);
      paw(limbC, q[3], isFar);
      // Soft dog: a shoulder / thigh mass over the leg top with no outline, so the leg grows out of the body instead of a cut-on column.
      if (smooth && !isFar && state === 'stand' && from === 'stand') fill(coat, isFront ? ellUV(lerpUV(q[0], q[1], 0.3), 0.15, 0.2, 0.15, 18) : ellUV(lerpUV(q[0], q[1], 0.35), 0.19, 0.22, 0.3, 18), 4);
    };
    limb(R.fb, false, true);
    limb(R.ff, true, true);
    const tailOver = (!!pose.tailTo && isCat && (pose.curl ?? 0) > 0.5) || (isCat && state === 'lie' && (pose.loaf ?? 0) > 0.5); // loaf: tail along the near side // a curled cat's targeted tail lies over its body (EDU-EP06 B05-SH02), drawn just before the head
    if (!tailOver) tail(R.tail, !pose.tailTo);

    const ang = Math.atan2(sh[1] - hip[1], sh[0] - hip[0]);
    const mid: UV = [(hip[0] + sh[0]) / 2, (hip[1] + sh[1]) / 2];
    const bodyLen = Math.hypot(sh[0] - hip[0], sh[1] - hip[1]);
    const body = furRing(ellUV(mid, bodyLen / 2 + Math.max(wR, wC) / 2, Math.max(wR, wC) / 2, ang, 22), def.fluffy ? 0.035 : 0, seed + 7);
    fill(coat, body, 4);
    // Under-side shade and pattern marks stay inside the body ellipse.
    const inBody = (k: number, du: number, dv: number): UV => add(mid, [Math.cos(ang) * du * k - Math.sin(ang) * dv, Math.sin(ang) * du * k + Math.cos(ang) * dv]);
    if (!smooth && !(catSoft && loafK > 1)) fill(mixColor(coat, '#3a2a40', catSoft ? 0.08 : 0.14), ellUV(inBody(1, 0, -0.12 * def.build), bodyLen / 2, 0.08 * def.build, ang, catSoft ? 28 : 16), 3);
    if (def.pattern === 'chest' || def.pattern === 'tuxedo') fill(light, ellUV(add(sh, [0.08, -0.06]), 0.14, 0.17 * def.build, ang, 14), 4);
    if (def.pattern === 'tabby' && catSoft) for (let i = -2; i <= 2; i++) {
      // Soft stripes: curved tapering bands from the spine down the flank, the stripe colour mixed into the coat, no ink.
      const x = i * bodyLen * 0.19, line = smoothLine([inBody(1, x + 0.01, 0.17 * def.build), inBody(1, x - 0.025, 0.08 * def.build), inBody(1, x - 0.02, -0.03 * def.build)], 4);
      fill(mixColor(coat, dark, 0.62), roundTube(line, line.map((_, j) => 0.05 * (1 - 0.75 * (j / (line.length - 1))))), 3);
    }
    else if (def.pattern === 'tabby') for (let i = -2; i <= 2; i++) {
      const a = inBody(1, i * bodyLen * 0.2, 0.16 * def.build), b = inBody(1, i * bodyLen * 0.2 - 0.03, -0.02);
      part(dark, tube([a, b], [0.06, 0.02]));
    }
    if (def.pattern === 'points') fill(mixColor(coat, dark, 0.25), ellUV(inBody(1, -0.05, 0.05), bodyLen / 2, 0.12, ang, 16), 3);
    if (def.pattern === 'calico') {
      fill(def.coat, ellUV(inBody(1, -bodyLen * 0.25, 0.06), 0.18, 0.12, ang, 14), 4);
      fill(def.dark ?? INK, ellUV(inBody(1, bodyLen * 0.12, 0.1), 0.14, 0.09, ang, 14), 4);
      fill(def.coat, ellUV(inBody(1, bodyLen * 0.35, 0.02), 0.08, 0.07, ang, 12), 4);
    }
    ink(body, coat, 1.0);
    if (anchors) { anchors.withers = Q([inBody(1, bodyLen * 0.32, Math.max(wR, wC) / 2)])[0]; anchors.croup = Q([inBody(1, -bodyLen * 0.3, Math.max(wR, wC) / 2)])[0]; }

    limb(R.nb, false, false);
    if (R.haunch > 0.05 && catSoft) {
      // Soft cat haunch: the thigh mass grows out of the body; only its back and top are inked, so it is not a separate ball.
      const hc = add(hip, [0.06, -0.02]), ring = def.fluffy ? furRing(ellUV(hc, 0.24 * R.haunch, 0.23 * R.haunch, 0, 18), 0.035, seed + 9) : ellUV(hc, 0.24 * R.haunch, 0.23 * R.haunch, 0, 40);
      fill(coat, ring, 4);
      if (def.pattern === 'tabby') for (const k of [0.45, 0.8]) {
        // tabby thigh: two soft bands following the curve of the haunch
        const arc = Array.from({length: 7}, (_, i): UV => { const a = 1.5 + 1.4 * (i / 6); return [hc[0] + Math.cos(a) * 0.24 * R.haunch * k, hc[1] + Math.sin(a) * 0.23 * R.haunch * k]; });
        fill(mixColor(coat, dark, 0.55), roundTube(arc, arc.map((_, i) => 0.035 * Math.sin((Math.PI * (i + 0.5)) / 7))), 3);
      }
      const ang0 = (q: UV) => { const a = Math.atan2(q[1] - hc[1], q[0] - hc[0]); return a < 0 ? a + 2 * Math.PI : a; };
      ink(ring.filter((q) => { const a = ang0(q); return a > 1.2 && a < 3.6; }), coat, 1.0, false, 0.15);
    } else if (R.haunch > 0.05) part(coat, ellUV(add(hip, [0.06, -0.02]), 0.24 * R.haunch, 0.23 * R.haunch, 0, 18), true);
    limb(R.nf, true, false);

    const arch = def.sniffNeck && sniff > 0.3;
    const neck = arch
      ? tube([add(sh, [-0.06, 0.02]), add(sh, [0.12, 0.0]), lerpUV(add(sh, [0.12, 0.0]), add(H, [-0.1, 0.02]), 0.55), add(H, [-0.06, 0.0])], [0.5 * def.build, 0.42 * def.build, 0.34 * hs, 0.3 * hs])
      : tube([add(sh, [0.06, 0.1]), add(H, [-0.04, -0.06])], [isCat ? 0.28 : 0.3 * def.build, 0.24 * hs]);
    if (((polish && isCat) || smooth) && !arch) {
      // Soft cat neck (draft review 2026-11-07, "neck like a rod"): a curved column that starts deep in the chest and flows into the skull, filled without an
      // outline at either end, so only its two sides are inked and it reads as one body with the shoulder and the head.
      const a0 = add(sh, [-0.02, -0.04]), b0 = add(H, [-0.05, -0.07]), m0 = lerpUV(a0, b0, 0.5), sm = smoothLine([a0, add(m0, [-0.015, 0.035]), b0], 6);
      const wd = (i: number) => (smooth ? 0.4 * def.build : 0.4) - (smooth ? 0.16 : 0.12) * Math.sin((Math.PI / 2) * (i / (sm.length - 1))), L: UV[] = [], Rr: UV[] = [];
      sm.forEach((q, i) => {
        const pa = sm[Math.max(0, i - 1)], pb = sm[Math.min(sm.length - 1, i + 1)], dx = pb[0] - pa[0], dy = pb[1] - pa[1], ln = Math.hypot(dx, dy) || 1, w = wd(i) / 2;
        L.push([q[0] - (dy / ln) * w, q[1] + (dx / ln) * w]); Rr.push([q[0] + (dy / ln) * w, q[1] - (dx / ln) * w]);
      });
      fill(coat, [...L, ...Rr.slice().reverse()], 4);
      ink(L.slice(3, smooth ? -2 : undefined), coat, 1.0, false, 0.15, true); ink(Rr.slice(3, smooth ? -2 : undefined), coat, 1.0, false, 0.15, true);
    } else part(coat, neck, true);
    if (arch) { if (def.pattern === 'chest' || def.pattern === 'tuxedo') fill(mixColor(coat, light, 0.55), ellUV(add(sh, [0.16, -0.12]), 0.07, 0.15, -0.3, 14), 4); }
    else if (def.pattern === 'chest' || def.pattern === 'tuxedo') fill(light, tube([add(sh, [0.14, 0.02]), add(H, [0.04, -0.12])], [0.14, 0.1]), 3);
    if (pose.harness && !isCat) {
      // N4 harness, profile: girth band just behind the forelegs, chest strap from the back pad round the front of the chest, back pad and ring.
      const hc = pose.harness.color, B = Math.max(wR, wC) / 2, A = bodyLen / 2 + B, gU = bodyLen * 0.2;
      const edgeV = (du: number) => B * Math.sqrt(Math.max(0, 1 - (du / A) ** 2));
      const sw = 0.06; // shoulder heights: about 3.5 cm on a 0.58 m dog
      const e0 = edgeV(gU - sw / 2), e1 = edgeV(gU + sw / 2);
      part(hc, [inBody(1, gU - sw / 2, e0 * 1.04), inBody(1, gU + sw / 2, e1 * 1.04), inBody(1, gU + sw / 2, -e1 * 1.02), inBody(1, gU - sw / 2, -e0 * 1.02)]);
      part(hc, tube([inBody(1, gU + sw * 0.6, edgeV(gU) * 1.02), inBody(1, A * 0.72, B * 0.62), inBody(1, A * 0.98, -B * 0.12)], [sw, sw * 0.95, sw * 0.9]));
      part(mixColor(hc, INK, 0.18), ellUV(inBody(1, gU + sw * 0.4, edgeV(gU) * 1.03), sw * 1.5, sw * 0.55, ang, 12));
      const rc = inBody(1, gU + sw * 0.4, edgeV(gU) * 1.03 + sw * 0.75);
      ink(ellUV(rc, sw * 0.42, sw * 0.42, 0, 12), pose.harness.ring ?? '#c3c6ca', 1.3);
      if (anchors) anchors.ring = Q([rc])[0];
    }
    if (tailOver) tail(R.tail, false);
    if (pose.tilt) { headRot.c = H; headRot.a = tiltA; }
    headSide(H);
    headRot.a = 0;
    return;
  }

  // --------------------------------------------------------------------------------------------------------------- front
  const R = lerpRig(frontRig(from), frontRig(state), u);
  if (pose.charge && state === 'stand' && !pose.from && !isCat) {
    // Charging / braking at the lens: low chest, rump high behind, forelegs reach alternately (or brace wide when `stride` is low).
    const c = ease01(pose.charge), yaw = clamp(pose.yaw ?? 0), brace = 1 - amp, a = 2 * Math.PI * ph;
    const bob = moving ? 0.025 * amp * Math.sin(2 * a) : 0;
    const chest: UV = lerpUV(R.chest, [yaw * 0.16, 0.6 - 0.05 * brace + bob], c);
    const chestR: UV = lerpUV(R.chestR, [(0.3 + 0.03 * brace) * def.build, 0.28], c);
    const Hc: UV = lerpUV(R.H, [yaw * 0.4, 0.98 - 0.12 * brace + bob], c);
    const rumpC: UV = [-yaw * 0.4 - 0.02, 0.9 + 0.04 * brace + bob * 0.5];
    const hindPh = (sd: number) => (moving ? amp * Math.max(0, Math.sin(a + (sd > 0 ? 0.35 : 0.35 + Math.PI))) : 0);
    // Hind legs behind the rump (paws at its bottom corners, lifting on the clock), then the rump itself.
    for (const sd of [-1, 1]) {
      const x = rumpC[0] + sd * 0.2, h = hindPh(sd) * 0.12;
      leg(far, tube(resample([[x, rumpC[1] - 0.1], [x + sd * 0.03, 0.36 + h * 0.5], [x + sd * 0.02, 0.05 + h]], 5), [0.2, 0.15, 0.11, 0.1, 0.1]));
      paw(limbC, [x + sd * 0.02 - 0.04, h], true);
    }
    part(coat, ellUV(rumpC, 0.3 * def.build, 0.26, 0, 22), true);
    const tl = tailLine([rumpC[0] + 0.1, rumpC[1] + 0.1], 'stand');
    tail(tl);
    part(coat, tube([[chest[0] * 0.6, chest[1] + chestR[1] * 0.4], [Hc[0] * 0.95, Hc[1] - 0.1 * hs]], [0.32 * def.build, 0.27 * hs]), !def.feathered);
    for (const sd of [-1, 1]) {
      const reach = moving ? Math.sin(a + (sd > 0 ? 0.9 : 0.9 + Math.PI)) : 0;
      const lift = amp * Math.max(0, reach) * 0.16;
      const splay = 0.17 + 0.03 * amp * reach + 0.17 * brace * c;
      const top: UV = [chest[0] + sd * 0.14, chest[1] + 0.02];
      const paw0: UV = [chest[0] + sd * splay, lift];
      const knee: UV = [(top[0] + paw0[0]) / 2 + sd * 0.02, (top[1] + paw0[1]) / 2 + 0.02];
      leg(limbC, tube(resample([top, knee, paw0], 6), [0.16, 0.12, 0.098, 0.085, 0.08, 0.088]));
      leg(limbC, ellUV(add(paw0, [sd * 0.008, 0.032]), 0.085 + 0.012 * (1 - brace) * Math.max(0, reach), 0.05, 0, 14));
    }
    part(coat, ellUV(chest, chestR[0], chestR[1], 0, 28));
    if (def.pattern === 'chest' || def.pattern === 'tuxedo') fill(light, ellUV([chest[0], chest[1] + 0.02], chestR[0] * 0.5, chestR[1] * 0.75, 0, 16), 4);
    headFront(Hc, 0.5 * c);
    return;
  }
  const lowFront = !!pose.headLow && sniff > 0;
  if (lowFront) {
    // Head-low sniff: shoulders dip, forelegs splay and bend forward, head drops between them, rump stays high.
    const k = ease01(sniff);
    R.H = lerpUV(R.H, [0, 0.36], k);
    R.chest = lerpUV(R.chest, [0, 0.56], k);
    R.chestR = lerpUV(R.chestR, [R.chestR[0] * 1.08, R.chestR[1] * 0.95], k);
    R.fl = R.fl.map(([x, y], i): UV => lerpUV([x, y], [x * (i === 0 ? 1.25 : 1.9), y * (i === 0 ? 0.8 : 0.9)], k));
    R.fr = R.fr.map(([x, y], i): UV => lerpUV([x, y], [x * (i === 0 ? 1.25 : 1.9), y * (i === 0 ? 0.8 : 0.9)], k));
  } else if (sniff) R.H = lerpUV(R.H, [0, 0.5], sniff * 0.85);
  if (pose.headDown) R.H = lerpUV(R.H, [0, 0.64], ease01(pose.headDown)); // K3 (front)
  if (guilt) {
    R.H = add(R.H, [-0.025 * guilt, -0.16 * guilt]);
    R.chest = add(R.chest, [-0.025 * guilt, -0.07 * guilt]);
    const pawLift = Math.max(0, (guilt - 0.65) / 0.35) * 0.2;
    R.fl = R.fl.map(([x, y], i): UV => [x, y - (i < 2 ? 0.04 * guilt : 0)]);
    R.fr = R.fr.map(([x, y], i): UV => [x - (i === 2 ? 0.22 * pawLift : 0),
      y + (i === 2 ? pawLift : i === 1 ? pawLift * 0.5 - 0.035 * guilt : -0.04 * guilt)]);
    const tuckRoot: UV = seatedFinish ? [0.26, 0.2] : [0.29, 0.09];
    const tucked = resample([tuckRoot, [0.19, 0.065], [0.06, 0.048], [-0.04, 0.045]], R.tail.length);
    R.tail = R.tail.map((pt, i) => lerpUV(pt, tucked[i], guilt));
  }
  const {chest, H} = R;
  if (lowFront) {
    const k = ease01(sniff);
    const rump = ellUV([0, 0.7 + 0.16 * k], 0.3 * def.build, 0.24, 0, 22);
    part(coat, rump, true);
  }
  const [crx, cry] = R.chestR;
  if (seatedFinish) tail(R.tail);
  for (const sd of [-1, 1]) {
    if (R.back > 0.05 && def.feathered) {
      leg(far, ellUV([sd * 0.235, 0.4], 0.105, 0.19, sd * 0.12, 18));
      leg(far, tube(resample([[sd * 0.215, 0.36], [sd * 0.215, 0.2], [sd * 0.2, 0.05]], 6), [0.13, 0.1, 0.09, 0.085, 0.085, 0.09]));
    }
    else if (R.back > 0.05) leg(far, tube([[sd * 0.18, 0.05 + 0.5 * R.back], [sd * 0.2, 0.05]], [0.12, 0.09]), true);
    if (R.haunch > 0.05 && catSoft) {
      // Soft cat haunch (front): a smooth rounded hip, inked on its outer side only so it joins the chest.
      const hc: UV = [sd * 0.26, 0.2], ring = furRing(ellUV(hc, 0.18 * R.haunch, 0.2 * R.haunch, 0, 16), def.fluffy ? 0.022 : 0, seed + 13 + sd);
      fill(coat, ring, 4);
      ink(ring.filter((q) => sd * (q[0] - hc[0]) > -0.02 && q[1] > 0.06), coat, 1.0, false, 0.15);
      if (R.haunch > 0.4) leg(def.pattern === 'tuxedo' ? light : limbC, ellUV([sd * 0.32, 0.04], 0.08, 0.04, 0, 18));
    } else if (R.haunch > 0.05) {
      if (seatedFinish && def.feathered) {
        const hip: UV = [sd * 0.26, 0.2];
        const thigh = ellUV(hip, 0.17 * R.haunch, 0.2 * R.haunch, 0, 40);
        fill(coat, thigh);
        ink(thigh.filter(([x]) => sd * (x - hip[0]) >= 0), coat, 0.9, false);
      } else part(coat, ellUV([sd * 0.26, 0.2], 0.18 * R.haunch, 0.2 * R.haunch, 0, 16), true);
      if (R.haunch > 0.4) leg(def.pattern === 'tuxedo' ? light : limbC, ellUV([sd * 0.32, 0.04], 0.08, 0.04, 0, 12));
    }
  }
  if (!seatedFinish) tail(R.tail);
  const pawUp = isCat && state === 'sit' ? clamp(pose.pawUp ?? 0) : 0;
  if (pawUp > 0.01) {
    const [top, mid0, foot0] = R.fl, e = ease01(pawUp);
    const l1 = Math.hypot(mid0[0] - top[0], mid0[1] - top[1]), l2 = Math.hypot(foot0[0] - mid0[0], foot0[1] - mid0[1]);
    const goal: UV = pose.pawTo ? [(pose.pawTo[0] - g[0]) / s, (g[1] - pose.pawTo[1]) / s] : [-0.075, R.H[1] - 0.17];
    const dx = goal[0] - top[0], dy = goal[1] - top[1], d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.01);
    const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
    const ux = dx / Math.hypot(dx, dy), uy = dy / Math.hypot(dx, dy);
    // The elbow bends out and away from the body centre (the smaller x of the two circle crossings).
    const c1: UV = [top[0] + a * ux - h * uy, top[1] + a * uy + h * ux], c2: UV = [top[0] + a * ux + h * uy, top[1] + a * uy - h * ux];
    const elbow = c1[0] < c2[0] ? c1 : c2;
    R.fl = [top, lerpUV(mid0, elbow, e), lerpUV(foot0, [top[0] + ux * d, top[1] + uy * d], e)];
  }
  const frontLegs = (only?: number) => {
  for (const [k, pts] of [R.fl, R.fr].entries()) {
    if (only !== undefined ? k !== only : pawUp > 0.01 && k === 0) continue;
    if (def.feathered) {
      // Close-shot legs: a heavier elbow tapering to a slim pastern, a small bend at the wrist, a feathered fringe down the back (outer side) and a round paw.
      const sd = k === 0 ? -1 : 1, line = resample(pts, 6);
      const widths = [0.15, 0.12, 0.098, 0.082, 0.078, 0.088];
      const contour = seatedFinish ? chaikin(chaikin(tube(line, widths))) : tube(line, widths);
      leg(limbC, contour);
      leg(def.pattern === 'tuxedo' ? light : limbC, ellUV(add(pts[2], [sd * 0.008, 0.032]), 0.082, 0.05, 0, 14));
    } else if (catSoft) {
      // Soft cat foreleg: a smooth column, fuller at the elbow, a round paw with two toe creases.
      const line = smoothLine(pts, 4), lw = line.map((_, i) => 0.14 - 0.05 * Math.sin((Math.PI / 2) * Math.min(1, (i / (line.length - 1)) * 1.3)));
      const col = tube(line, lw), m = line.length;
      // A paw reaching out toward something (`pawTo`) is nearer the lens: lighter, so it reads against the body under an IR camera.
      fill(only !== undefined && pose.pawTo ? mixColor(limbC, '#ffffff', 0.22) : limbC, col, 4);
      ink(col.slice(2, m), limbC, 1.0, false, 0.15, true); ink(col.slice(m, 2 * m - 2), limbC, 1.0, false, 0.15, true); // sides only: the leg grows out of the chest
      const pc = add(pts[2], [0, 0.032]);
      leg(def.pattern === 'tuxedo' ? light : limbC, ellUV(pc, 0.078, 0.046, 0, 18));
      for (const dx of [-0.022, 0.022]) ink([[pc[0] + dx, pc[1] - 0.04], [pc[0] + dx * 1.1, pc[1] - 0.015]], limbC, 0.6, false, 0.2, true);
    } else {
      leg(limbC, tube(pts, [0.13, 0.1, 0.09]), true);
      leg(def.pattern === 'tuxedo' ? light : limbC, ellUV(add(pts[2], [0, 0.03]), 0.075, 0.045, 0, 12));
    }
  }
  };
  const neckBlock = () => {
    if (catSoft) {
      // Soft cat: the neck is filled without ink (no seam under the chin), and a long-haired cat gets a pale ruff bib of soft locks under the chin.
      fill(coat, tube([[0, chest[1] + cry * 0.5], [0, H[1] - 0.1 * hs]], [0.3, 0.28 * hs]), 4);
      if (def.fluffy && def.light) {
        const bib = softFluff(ellUV([0, chest[1] + cry * 0.62], 0.16 * def.build, 0.17, 0, 14), 0.03, seed + 17).map(([x, y]): UV => [x, y > chest[1] + cry * 0.62 ? y : y - 0.02]);
        fill(mixColor(coat, def.light, 0.6), bib, 4);
        for (const sd of [-1, 0, 1]) ink([[sd * 0.06, chest[1] + cry * 0.78], [sd * 0.07, chest[1] + cry * 0.55], [sd * 0.05, chest[1] + cry * 0.42]], mixColor(coat, def.light, 0.2), 0.55, false, 0.4, true);
      }
      return;
    }
    part(coat, tube([[0, chest[1] + cry * 0.5], [0, H[1] - 0.1 * hs]], [isCat ? 0.26 : 0.3 * def.build, 0.26 * hs]), !def.feathered);
  };
  // Retrievers: the chest overlaps the leg tops and the neck foot, so no flat joins show.
  if (def.feathered) { neckBlock(); frontLegs(); }
  if (def.feathered) {
    // Smooth teardrop chest with a few feathered tufts along the lower edge (instead of tufts all round).
    const ch = ellUV(chest, crx, cry, 0, 28).map(([x, y], i): UV => y < chest[1] - cry * 0.3 ? [x, y - 0.03 * (0.4 + 0.8 * hash(seed + 11 + i)) * (i % 2 ? 1 : 0.5)] : [x, y]);
    part(coat, ch);
  } else part(coat, furRing(ellUV(chest, crx, cry, 0, 20), def.fluffy ? 0.04 : 0, seed + 11));
  if (def.pattern === 'chest' || def.pattern === 'tuxedo') fill(light, ellUV([chest[0], chest[1] + 0.02], crx * 0.5, cry * 0.75, 0, 16), 4);
  if (def.pattern === 'tabby') for (const dy of catSoft && def.fluffy ? [-0.12] : [0.12, 0, -0.12]) ink([[-0.14, chest[1] + dy], [0, chest[1] + dy - 0.04], [0.14, chest[1] + dy]], catSoft ? mixColor(coat, dark, 0.6) : dark, catSoft ? 1.0 : 1.3, false, 0.4);
  if (def.pattern === 'calico') {
    fill(def.coat, ellUV([chest[0] - 0.12, chest[1] + 0.06], 0.12, 0.1, 0, 14), 4);
    fill(def.dark ?? INK, ellUV([chest[0] + 0.13, chest[1] - 0.05], 0.1, 0.09, 0, 14), 4);
  }
  if (!def.feathered) { frontLegs(); neckBlock(); }
  if (anchors) anchors.withers = Q([[0, chest[1] + cry * 0.9]])[0];
  if (pose.harness && !isCat) {
    // N4 harness, front: Y straps from the shoulders to the breastbone plate, one strap down between the forelegs, the girth at the chest sides.
    const hc = pose.harness.color, sw = 0.06, jc: UV = [0, chest[1] + cry * 0.02];
    if (lowFront && ease01(sniff) > 0.5) {
      // Head-low sniff: the chest is behind the lowered head; only the strap over the shoulders shows above it (past half way down, so a shallow
      // dip keeps the Y straps instead of popping to the strap at the first frame of the dip).
      part(hc, tube([[-crx * 0.8, chest[1] + cry * 0.7], [0, chest[1] + cry * 0.9], [crx * 0.8, chest[1] + cry * 0.7]], [sw, sw, sw]));
    } else {
      for (const sd of [-1, 1]) {
        part(hc, tube([[sd * crx * 0.66, chest[1] + cry * 0.86], [sd * crx * 0.3, chest[1] + cry * 0.42], jc], [sw, sw, sw]));
        part(hc, [[sd * crx * 0.84, chest[1] - cry * 0.5], [sd * crx * 0.96, chest[1] - cry * 0.42], [sd * crx * 0.96, chest[1] + cry * 0.16], [sd * crx * 0.86, chest[1] + cry * 0.2]]);
      }
      part(hc, tube([jc, [0, chest[1] - cry * 0.88]], [sw, sw * 0.9]));
      part(mixColor(hc, INK, 0.18), ellUV(jc, sw * 0.9, sw * 0.7, 0, 12));
    }
    if (anchors) anchors.ring = Q([[0, chest[1] + cry * 1.02]])[0];
  }
  if (pose.roll) { headRot.c = H; headRot.a = -(pose.roll * Math.PI) / 180; }
  headFront(H, lowFront ? ease01(sniff) : 0);
  headRot.a = 0;
  if (pawUp > 0.01) frontLegs(0); // the raised paw in front of the muzzle
};
