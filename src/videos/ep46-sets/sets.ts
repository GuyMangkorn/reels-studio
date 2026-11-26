import {SHIP_CARD, shipTexture, smokeTexture, type ShipId} from '../../kit/cards/sets/ships';
import type {StageSet, StageShape, V3} from '../../kit/cards/sets/types';
import type {BlendSet} from '../../scenes/cardsVideo';

/**
 * EDU-EP46 real sets (Boss tickets B46-01..05, 26 Nov 2026): SET-SEA, SET-DECK, SET-ENGINE, SET-HANGAR, SET-HOME as `BlendSet`s. The static parts are
 * `assets/blender/ep46-<set>/source.blend` (build.py + manifest.md); lights, sky, fog and everything that moves are `build()` data, frame-pure.
 * The camera keys are the brief's (BRIEF-R1.2: K-SEA-CLOSE, K-SHIP-WIDE, K-SAILOR-CARRY, K-PAT, K-HOME) plus a few for the check stills.
 *
 * Shot directives in `CardsShot.hide` (a name that matches no shape hides nothing, so these ride along):
 *   plank marks   `scratch-3@18` hides scratch-3 until frame 18 (hard swap on the contact frame); `+scratch-b`, `+qmark` switch the opt-in marks on
 *                 (`+scratch-b@F` from frame F). Default marks: scratch-1, -2, -3 (marks-3). marks-2 = hide scratch-3; marks-1 (second plank, SH11) = hide scratch-1, scratch-3;
 *                 marks-2b (SH11) = marks-1 plus `scratch-3@F`; marks-3q = `+qmark-small` (`+qmark-big` SH20, each `@F` from frame F). D46-W5-01 R2: x 0.35 / 0.27 / 0.19, z 0.04.
 *   hull-edge     `+hull-edge` adds the dark destroyer hull band behind the plank (SH07): a plain plane, bottom edge y 1.0 m, z -1.0 (D46-W5-25).
 *   alarm         `alarm@F` swaps the light to the set's `alarm` state from shot frame F (sea, engine, hangar): the hard red swap of SH06, SH09, SH16.
 *   cushion       `squash@F` starts the squash 0.25 -> 0.12 m over 12 frames at frame F (SH24); without it the cushion stays 0.25 m.
 *   ship          `ship:<bismarck|cossack|ark-royal>[:z]` stands that ship card at z (default -50); `sink@F+D` sinks it from frame F over D frames.
 *   plain names   `plank`, `ripple`, `crate`, `blanket`, `chest`, `newsfold`, `sea`, ... hide the shape or the .blend object (name, `name-*`, `name_*`).
 */
/** SH18: EC02 box opacity of the newspaper caption card (cream paper, band mean 0.83 without it). Lives here so node-side tools need not load the chrome font. */
export const NEWS_BOX_ALPHA = 0.62;
const TAU = Math.PI * 2;
/** The light state at `frame`: `alarm@F` in the shot's `hide` swaps to `alarm` from frame F (hard). */
const stateAt = (state: string, frame: number, opts?: {hide?: string[]}): string => {
  const e = (opts?.hide ?? []).find((x) => x.startsWith('alarm@'));
  return e !== undefined && frame >= Number(e.slice(6)) ? 'alarm' : state;
};
const INK = '#18161e';
export const svg = (w: number, h: number, body: string) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`)}`;
const box = (name: string, pos: V3, size: V3, color: string, extra: Partial<StageShape> = {}): StageShape => ({name, kind: 'box', pos, size, color, castShadow: true, receiveShadow: true, ...extra});
/** The frame from which `name` shows: hide entry `name@F` (hidden before F), `+name@F` / `+name` (opt-in). Returns undefined when hidden, 0 when always shown. */
const shownFrom = (opts: {hide?: string[]} | undefined, name: string, optIn: boolean): number | undefined => {
  const h = opts?.hide ?? [];
  if (h.includes(name)) return undefined;
  const at = h.find((x) => x.startsWith(`${name}@`)), on = h.find((x) => x === `+${name}` || x.startsWith(`+${name}@`));
  if (on !== undefined) return on.includes('@') ? Number(on.split('@')[1]) : 0;
  if (optIn) return undefined;
  return at !== undefined ? Number(at.split('@')[1]) : 0;
};

// ---- SET-SEA ---------------------------------------------------------------------------------------------------------------
export const PLANK = {size: [1.6, 0.06, 0.32] as V3, y: 0.05};
const QMARK = svg(100, 140, `<path d="M26 44 C26 14 74 14 74 44 C74 66 50 66 50 88" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><circle cx="50" cy="118" r="10" fill="${INK}"/>`);
/** Thought bubble (L02, SH04): paper cloud with a trail of two small bubbles and a glowing basket bed inside; no text. Plane 0.26 x 0.223 m (the sheet's box x 129-551). */
export const THOUGHT_BUBBLE = svg(280, 240, `<circle cx="40" cy="214" r="9" fill="#fffaf0" stroke="${INK}" stroke-width="5"/><circle cx="64" cy="186" r="15" fill="#fffaf0" stroke="${INK}" stroke-width="5"/>
<path d="M60 150 C20 140 22 96 58 92 C52 50 112 30 140 56 C170 20 232 40 226 84 C268 92 262 150 220 156 C200 190 100 190 60 150 Z" fill="#fffaf0" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
<path d="M90 96 Q140 130 190 96 L184 132 Q140 152 96 132 Z" fill="#e9b872" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M96 96 Q140 66 184 96" fill="#f6c97f" stroke="${INK}" stroke-width="5"/><path d="M104 100 Q140 82 176 100 Q140 122 104 100 Z" fill="#ffd9a0"/>`);
export const BUBBLE = {tex: THOUGHT_BUBBLE, size: [0.26, 0.223] as [number, number]};
/** Frame-pure plank: rock on the swell (`f`), claw tally by directives, ripple rings at both ends. The cat card is staged at the origin by the shot. */
export const plankShapes = (f: number, opts?: {hide?: string[]}): StageShape[] => {
  const rz = 0.022 * Math.sin(f * 0.07) + 0.008 * Math.sin(f * 0.19 + 1), rx = 0.012 * Math.cos(f * 0.05), y0 = PLANK.y + 0.004 * Math.sin(f * 0.07 + 0.6);
  const world = (x: number, y: number, z: number): V3 => [x * Math.cos(rz) - y * Math.sin(rz), y0 + x * Math.sin(rz) + y * Math.cos(rz), z];
  const out: StageShape[] = [
    box('plank', [0, y0, 0], PLANK.size, '#8b7660', {rot: [rx, 0, rz]}),
    ...[-0.08, 0.1].map((z, i) => box(`plank-grain-${i}`, world(0.05 - i * 0.2, 0.0315, z), [1.2 - i * 0.3, 0.003, 0.012], '#6f5d4a', {rot: [rx, 0, rz], castShadow: false})),
    box('plank-end', world(-0.797, 0, 0), [0.006, 0.062, 0.322], '#6f5d4a', {rot: [rx, 0, rz], castShadow: false}),
  ];
  // D46-W5-01 R2: the tally grows toward the cat at x 0.35 (oldest), 0.27, 0.19 (newest, under the swipe paw), z 0.04; each mark is three claw gouges
  const marks: [string, number, boolean][] = [['scratch-1', 0.35, false], ['scratch-2', 0.27, false], ['scratch-3', 0.19, false], ['scratch-b', 0.2, true]];
  for (const [name, x, opt] of marks) {
    const from = shownFrom(opts, name, opt);
    if (from === undefined || f < from) continue;
    for (const dx of [-0.011, 0, 0.011]) out.push(box(`${name}-${dx}`, world(x + dx, 0.0335, 0.04), [0.009, 0.004, 0.11], '#d9d4c8', {rot: [rx, 0.1, rz], castShadow: false}));
  }
  // "?" sprites: `+qmark` over the first gouge (0.28, 0.34, 0.12, 0.24 m), `+qmark-big` for SH20 (0.30 m at (0.10, 0.50, 0)), `+qmark-small` for SH21 (0.10 m over the first gouge)
  const Q: [string, V3, [number, number]][] = [['qmark', [0.35, 0.34, 0.04], [0.17, 0.24]], ['qmark-big', [0.1, 0.5, 0], [0.214, 0.3]], ['qmark-small', [0.35, 0.25, 0.04], [0.0714, 0.1]]];
  for (const [name, pos, size] of Q) {
    const q = shownFrom(opts, name, true);
    if (q !== undefined && f >= q) out.push({name, kind: 'plane', pos, size, color: '#ffffff', tex: QMARK, emissive: true, glow: 1});
  }
  if (shownFrom(opts, 'hull-edge', true) !== undefined && f >= (shownFrom(opts, 'hull-edge', true) ?? 0)) out.push({name: 'hull-edge', kind: 'plane', pos: [0, 1.75, -1.0], size: [8, 1.5], color: '#23272e', castShadow: false, receiveShadow: false});
  if (!(opts?.hide ?? []).includes('ripple')) for (const sx of [-1, 1]) for (const k of [0, 0.5]) {
    const u = ((f / 44 + k) % 1), r = 0.1 + 0.32 * u, a = 0.3 * (1 - u) ** 1.5;
    out.push({name: `ripple-${sx}-${k}`, kind: 'torus', pos: [sx * 0.86, 0.004, 0.02], size: [r, 0.008], rot: [Math.PI / 2, 0, 0], color: '#eef9fc', opacity: a, castShadow: false, receiveShadow: false});
  }
  return out;
};
/** A ship card (SHIP_CARD, one per shot) standing on the sea at distance `z`; `u` 0..1 is the sinking (tilt to 12 deg in its own plane, drop 0.6 x its height). */
export const shipShape = (id: ShipId, z = -50, u = 0, x = 0): StageShape => {
  const [w, h] = SHIP_CARD[id].size, wl = SHIP_CARD[id].waterline / 100;
  return {name: 'ship', kind: 'plane', pos: [x, h / 2 - (h - wl) - 0.6 * h * u, z], size: [w, h], rot: [0, 0, (12 * Math.PI / 180) * u], color: '#ffffff', tex: shipTexture(id)};
};
/** Funnel smoke of a sinking ship (SH06, SH10): a soft grey card from the first sink frame, rising 2 m over 30 frames, fading out after. */
export const smokeShape = (id: ShipId, z: number, k: number): StageShape => {
  const [, h] = SHIP_CARD[id].size, u = Math.min(1, k / 30);
  return {name: 'smoke', kind: 'plane', pos: [id === 'cossack' ? 1.2 : 1.5, h * 0.55 + 2 * u, z + 0.5], size: [3, 4.5], color: '#ffffff', tex: smokeTexture(), opacity: 0.9};
};
const SEA_LIGHT: Record<string, StageSet> = {
  day: {sky: '#8fd3f0', fog: {color: '#bfe6f5', near: 40, far: 140}, ambient: {sky: '#f2f8ff', ground: '#6aa7bd', intensity: 1.6},
    sun: {dir: [-0.4, 0.9, 0.5], color: '#fff4dc', intensity: 2.6, castShadow: true, extent: 6, at: [0, 0, 0]}, lights: [], shapes: []},
  dusk: {sky: '#f2b98f', fog: {color: '#f0c6a2', near: 70, far: 260}, ambient: {sky: '#ffe2c8', ground: '#5d6f86', intensity: 1.5},
    sun: {dir: [0.5, 0.6, 0.4], color: '#ffd2a0', intensity: 2.2, castShadow: true, extent: 6, at: [0, 0, 0]}, lights: [],
    shapes: [{name: 'sun-disc', kind: 'sprite', pos: [24, 7, -150], size: [9, 9], color: '#ffe3b0', emissive: true, glow: 1.4}]},
  alarm: {sky: '#e9a284', fog: {color: '#e8a88c', near: 70, far: 260}, ambient: {sky: '#f6c4b0', ground: '#5d6f86', intensity: 1.5},
    sun: {dir: [0.5, 0.6, 0.4], color: '#ff4a30', intensity: 2.4, castShadow: true, extent: 6, at: [0, 0, 0]}, lights: [],
    shapes: [{name: 'sun-disc', kind: 'sprite', pos: [24, 7, -150], size: [9, 9], color: '#ff9a70', emissive: true, glow: 1.4}]},
  // legend (L15): pale grey-blue by light colour and sea palette, not by grade
  legend: {sky: '#cdd6dd', fog: {color: '#cdd6dd', near: 30, far: 120}, ambient: {sky: '#e8eef2', ground: '#9aa8b2', intensity: 1.7},
    sun: {dir: [-0.3, 0.9, 0.4], color: '#e8eef2', intensity: 1.7, castShadow: true, extent: 6, at: [0, 0, 0]}, lights: [], shapes: []},
};
export const EP46_SEA: BlendSet = {
  id: 'EP46-SEA', priority: 'P2', states: ['day', 'dusk', 'alarm', 'legend'], blend: 'assets/blender/ep46-sea/source.blend', plan: {cat: [0, 0.08, 0]},
  cameras: {
    close: {eye: [0.21, 0.62, 1.62], look: [0.05, 0.36, 0], focus: [0, 0.4, 0], fov: 42, fstop: 16},
    ship: {eye: [0, 1.4, 0], look: [0, -2.27, -50], focus: [0, 0, -50], fov: 42, fstop: 16},
    aerial: {eye: [0, 12, 6], look: [0, 0, 0], focus: [0, 0, 0], fov: 50, fstop: 16},
  }, still: {camera: 'close'},
  build: (state, frame, opts): StageSet => {
    const l = SEA_LIGHT[stateAt(state, frame, opts)] ?? SEA_LIGHT.day, hide = opts?.hide ?? [];
    const ship = hide.find((x) => x.startsWith('ship:')), sink = hide.find((x) => x.startsWith('sink@'));
    const [f0, len] = sink === undefined ? [0, 1] : sink.slice(5).split('+').map(Number), u = sink === undefined ? 0 : Math.min(1, Math.max(0, (frame - f0) / len));
    const [, id, z] = ship?.split(':') ?? [];
    return {...l, shapes: [...l.shapes, ...(shownFrom(opts, 'plank', false) === undefined ? [] : plankShapes(frame, opts)), ...(id ? [shipShape(id as ShipId, z ? Number(z) : -50, u), ...(sink === undefined || frame < f0 ? [] : [smokeShape(id as ShipId, z ? Number(z) : -50, frame - f0)])] : [])]};
  },
};

// ---- SET-DECK ---------------------------------------------------------------------------------------------------------------
export const EP46_DECK: BlendSet = {
  id: 'EP46-DECK', priority: 'P2', states: ['bismarck', 'cossack'], blend: 'assets/blender/ep46-deck/source.blend', plan: {tarp: [0, 0.79, 0.02], sailor1: [0, 0, 0]},
  cameras: {
    tarp: {eye: [0.3, 1.05, 2.3], look: [0, 0.66, 0], focus: [0, 0.7, 0], fov: 40, fstop: 16},
    carry: {eye: [0.35, 1.2, 3.0], look: [0.05, 1.08, 0], focus: [0, 1, 0], fov: 42, fstop: 16},
  }, still: {camera: 'carry'},
  build: (state): StageSet => state === 'bismarck' ? ({
    sky: '#a7b3c0', fog: {color: '#a7b3c0', near: 14, far: 90}, ambient: {sky: '#d3dde8', ground: '#667383', intensity: 1.7},
    sun: {dir: [-0.1, 1, 0.25], color: '#dfe8f2', intensity: 1.5, castShadow: true, extent: 5, at: [0, 0, 0]}, lights: [], shapes: [],
  }) : ({
    sky: '#f2b98f', fog: {color: '#f0c6a2', near: 60, far: 240}, ambient: {sky: '#ffe2c8', ground: '#5d6f86', intensity: 1.5},
    sun: {dir: [0.6, 0.7, 0.5], color: '#ffd2a0', intensity: 2.2, castShadow: true, extent: 6, at: [0, 0, 0]}, lights: [],
    shapes: [{name: 'sun-disc', kind: 'sprite', pos: [24, 3, -150], size: [9, 9], color: '#ffe3b0', emissive: true, glow: 1.4}],
  }),
};

// ---- SET-ENGINE -------------------------------------------------------------------------------------------------------------
export const PIPE = {y: 0.9, r: 0.14};
export const EP46_ENGINE: BlendSet = {
  id: 'EP46-ENGINE', priority: 'P2', states: ['warm', 'alarm'], blend: 'assets/blender/ep46-engine/source.blend', plan: {cat: [0, PIPE.y + PIPE.r, 0.16]},
  cameras: {pipe: {eye: [0.2, 1.15, 2.55], look: [0.1, 0.9, 0], focus: [0, 1, 0], fov: 40, fstop: 16}}, still: {camera: 'pipe'},
  build: (st0, frame, opts): StageSet => { const state = stateAt(st0, frame, opts); return {
    sky: '#2a1d18', fog: {color: state === 'alarm' ? '#3a1c18' : '#3a2a20', near: 8, far: 30},
    ambient: state === 'alarm' ? {sky: '#e8a8a0', ground: '#5c2a28', intensity: 0.8} : {sky: '#eae2d6', ground: '#5c5048', intensity: 1.1},
    lights: [{name: 'cage-key', kind: 'point', pos: [0.2, 2.6, 0.9], color: state === 'alarm' ? '#ff2a18' : '#ffb468', intensity: state === 'alarm' ? 34 : 22, distance: 9, decay: 2, castShadow: true}],
    shapes: [],
  }; },
};

// ---- SET-HANGAR -------------------------------------------------------------------------------------------------------------
/** K-PAT numbers from `holdAt` (cat loaf 0.8 on SAILOR2 pat): cat base x -0.258 from the sailor at 0.22, top 0.481 m. */
export const HANGAR_CRATE = {x: -0.258, top: 0.481, chestX: 0.22, chestTop: 0.27};
export const EP46_HANGAR: BlendSet = {
  id: 'EP46-HANGAR', priority: 'P2', states: ['warm', 'alarm'], blend: 'assets/blender/ep46-hangar/source.blend', plan: {sailor2: [0.22, 0, 0], cat: [HANGAR_CRATE.x, HANGAR_CRATE.top, -0.05]},
  cameras: {
    pat: {eye: [0, 0.95, 3.3], look: [-0.02, 0.86, 0], focus: [0, 0.9, 0], fov: 40, fstop: 16},
    wide: {eye: [0, 1.1, 3.3], look: [1.5, 1.6, -14], focus: [0, 1, -8], fov: 50, fstop: 16},
  }, still: {camera: 'pat'},
  build: (st0, frame, opts): StageSet => { const state = stateAt(st0, frame, opts); return {
    sky: '#3a3128', fog: {color: state === 'alarm' ? '#4a2c24' : '#6a5640', near: 10, far: 45},
    ambient: state === 'alarm' ? {sky: '#f0c0a8', ground: '#7a4a40', intensity: 0.95} : {sky: '#ffe2a8', ground: '#7a6448', intensity: 1.0},
    lights: [{name: 'hangar-lamp-key', kind: 'point', pos: [-0.2, 3.0, 0.8], color: state === 'alarm' ? '#ff3a2a' : '#ffd08a', intensity: state === 'alarm' ? 100 : 90, distance: 12, decay: 2, castShadow: true}],
    shapes: [],
  }; },
};

// ---- SET-HOME ---------------------------------------------------------------------------------------------------------------
const ease = (t: number) => t * t * (3 - 2 * t);
/** Cushion height at `frame`: 0.25 m, then ease to 0.12 m over 12 frames from the `squash@F` directive. */
export const cushionHeight = (frame: number, opts?: {hide?: string[]}): number => {
  const e = (opts?.hide ?? []).find((x) => x.startsWith('squash@'));
  return e === undefined ? 0.25 : 0.25 - 0.13 * ease(Math.min(1, Math.max(0, (frame - Number(e.split('@')[1])) / 12)));
};
export const EP46_HOME: BlendSet = {
  id: 'EP46-HOME', priority: 'P2', states: ['evening'], blend: 'assets/blender/ep46-home/source.blend', plan: {cat: [0, 0.25, 0.05]},
  cameras: {
    home: {eye: [0.25, 0.75, 2.6], look: [-0.05, 0.3, 0], focus: [0, 0.3, 0], fov: 40, fstop: 16},
    news: {eye: [0.7, 0.55, 1.5], look: [0.3, 0.15, 0.2], focus: [0.3, 0.1, 0.3], fov: 40, fstop: 16},
  }, still: {camera: 'home'},
  build: (_state, frame, opts): StageSet => {
    const h = cushionHeight(frame, opts), r = 0.5 * Math.sqrt(0.25 / h), flick = 1 + 0.08 * Math.sin(frame * 0.9) + 0.05 * Math.sin(frame * 1.7 + 1);
    return {
      sky: '#2b1e18', fog: {color: '#3b2a20', near: 8, far: 30}, ambient: {sky: '#ffc890', ground: '#5a3c2c', intensity: 0.9},
      lights: [{name: 'fire-key', kind: 'point', pos: [-0.55, 1.6, -0.6], color: '#ffa860', intensity: 35 * flick, distance: 8, decay: 2, castShadow: true}],
      shapes: [
        {name: 'cushion', kind: 'cyl', pos: [0, 0.02 + h / 2, 0], size: [r, h], color: '#c79a5a', castShadow: true, receiveShadow: true, segments: 32},
        {name: 'cushion-piping', kind: 'torus', pos: [0, 0.02 + h * 0.98, 0], size: [r, 0.02], rot: [Math.PI / 2, 0, 0], color: '#a97a3f', castShadow: false, receiveShadow: true},
        {name: 'cushion-piping-low', kind: 'torus', pos: [0, 0.02 + h * 0.04, 0], size: [r, 0.02], rot: [Math.PI / 2, 0, 0], color: '#a97a3f', castShadow: false, receiveShadow: true},
      ],
    };
  },
};
export const EP46_SETS: BlendSet[] = [EP46_SEA, EP46_DECK, EP46_ENGINE, EP46_HANGAR, EP46_HOME];
