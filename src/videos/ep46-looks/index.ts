import {type AnimalSpec, ANIMAL_INFO, animalAnchors} from '../../kit/cards/kit/animal-cards';
import {cardOverTexture} from '../../kit/cards/kit/card';
import {HOLD_DZ, holdAt} from '../../kit/cards/kit/hold';
import {OUTFITS} from '../../kit/cards/kit/outfits';
import {SAILOR1, SAILOR2} from '../../kit/cards/kit/ship-cat-sheet';
import type {CardSpec} from '../../kit/cards/kit/spec';
import {SHIP_CARD, shipTexture} from '../../kit/cards/sets/ships';
import type {CrimeSet, StageSet, StageShape, V3} from '../../kit/cards/sets/types';
import type {CardsProp, CardsShot} from '../../kit/cards/shot';
import {onBlender} from '../../scenes/cardsVideo';
import type {Timeline} from '../../scenes/types';
import type {EpisodeVideos} from '../types';
import type {Edu45ChromeProps} from '../edu-ep45/chrome';

/**
 * EDU-EP46 W3.1 look frames L1-L7 (Film, EDU-EP46-BRIEF-R1.1 "Look frames"), not the episode. Each look is one shot of
 * LOOK_F frames on a shapes-only stand-in set (no `.blend`: SET-SEA, DECK, ENGINE, HANGAR and HOME are Boss tickets B46-01..05),
 * with the cast, ship cards and hold helper Boss built in passes 1-2. Captions and label come from the EDU-EP45 chrome
 * (`edu45` overlay, `label` prop). L7 maps the L1 still (copied to public/ep46-looks/l1.png) onto a flat newspaper plane.
 *   EEVEE: `node scripts/cards-blender.mjs EP46-LOOKS` (caption-free stills: `--stills=0 --shots=L1-SH01,...`)
 *   Stills with captions: `node scripts/render.mjs EP46-LOOKS --stills --frames=10,22,34,46,58,70,82`
 */
const LOOK_F = 12;
const INK = '#18161e';
const box = (name: string, pos: V3, size: V3, color: string, extra: Partial<StageShape> = {}): StageShape => ({name, kind: 'box', pos, size, color, castShadow: true, receiveShadow: true, ...extra});
const svg = (w: number, h: number, body: string) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`)}`;

/** Plank (brief D7): weathered board with the claw tally `marks-3` (three scratches) and the knot-hole at x +0.15. */
const plank = (): StageShape[] => [
  box('plank', [0, 0.05, 0], [1.6, 0.06, 0.32], '#8b7660'),
  {name: 'plank-knot', kind: 'cyl', pos: [0.15, 0.081, 0.06], size: [0.025, 0.004], color: '#4a3b2e'},
  ...[-0.5, -0.43, -0.36].map((x, i): StageShape => ({name: `plank-scratch-${i}`, kind: 'box', pos: [x, 0.081, 0.09], size: [0.012, 0.004, 0.13], rot: [0, 0.25, 0], color: '#e9dcc4'})),
];
/** Dusk swell highlights (stand-in for SET-SEA facets): flat lighter streaks on the sea, fixed seed. */
const SEA_STREAKS: StageShape[] = Array.from({length: 36}, (_, i) => {
  const r = (k: number) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const z = -6 - 70 * r(1) ** 1.6, w = 1.2 + 0.08 * -z * (0.5 + r(3));
  return {name: `sea-streak-${i}`, kind: 'plane', pos: [(r(2) - 0.5) * (0.9 * -z), 0.01, z], size: [w, 0.06 + 0.012 * -z], rot: [-Math.PI / 2, 0, 0], color: i % 3 ? '#6f97ad' : '#f0c39c'};
});
const FLAME = svg(100, 100, `<path d="M50 4 C64 30 86 40 82 70 C80 90 64 98 50 98 C34 98 18 90 18 70 C16 48 34 40 36 20 C42 34 46 30 50 4 Z" fill="#ff9a3c" stroke="${INK}" stroke-width="3"/><path d="M50 40 C60 56 70 62 66 80 C62 92 38 92 34 80 C30 66 44 60 50 40 Z" fill="#ffe08a"/>`);
const CLOCK = svg(100, 108, `<path d="M8 104 V40 Q50 -6 92 40 V104 Z" fill="#6b4a34" stroke="${INK}" stroke-width="4"/><circle cx="50" cy="56" r="28" fill="#f4ead2" stroke="${INK}" stroke-width="4"/><path d="M50 56 V36 M50 56 L64 62" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`);
const sea = (color: string): StageShape => ({name: 'sea', kind: 'plane', pos: [0, 0, -40], size: [400, 400], rot: [-Math.PI / 2, 0, 0], color, receiveShadow: true});
/** SEA stand-in (ticket B46-01): flat sea plane; `day` hook light, `dusk` warm low key. */
export const LOOK_SEA: CrimeSet = {
  id: 'EP46-LOOK-SEA', priority: 'P2', states: ['day', 'dusk', 'ship'], plan: {cat: [0, 0.08, 0]},
  cameras: {close: {eye: [0.21, 0.62, 1.62], look: [0.05, 0.36, 0], focus: [0, 0.4, 0], fov: 42, fstop: 16}}, still: {camera: 'close'},
  build: (state): StageSet => state === 'day' ? ({
    sky: '#8fd3f0', fog: {color: '#bfe6f5', near: 40, far: 140}, ambient: {sky: '#f2f8ff', ground: '#6aa7bd', intensity: 1.6},
    sun: {dir: [-0.4, 0.9, 0.5], color: '#fff4dc', intensity: 2.6, castShadow: true, extent: 6, at: [0, 0, 0]}, lights: [],
    shapes: [sea('#2e8fb3'), ...plank()],
  }) : ({
    sky: '#f2b98f', fog: {color: '#f0c6a2', near: 70, far: 260}, ambient: {sky: '#ffe2c8', ground: '#5d6f86', intensity: 1.5},
    sun: {dir: [0.5, 0.6, 0.4], color: '#ffd2a0', intensity: 2.2, castShadow: true, extent: 30, at: [0, 0, -50]}, lights: [],
    shapes: [sea('#3f6f8f'), ...(state === 'ship' ? [...SEA_STREAKS, {name: 'sun-disc', kind: 'sprite', pos: [24, 7, -150], size: [9, 9], color: '#ffe3b0', emissive: true, glow: 1.4} as StageShape, {name: 'ship', kind: 'plane', pos: [0, SHIP_CARD.bismarck.size[1] / 2 - (SHIP_CARD.bismarck.size[1] - SHIP_CARD.bismarck.waterline / 100), -50], size: SHIP_CARD.bismarck.size, color: '#ffffff', tex: shipTexture('bismarck')} as StageShape] : plank())],
  }),
};
/** DECK cossack stand-in (ticket B46-02): wet deck strip, rail at z -1.2, lifebuoy, dusk sea beyond. */
export const LOOK_DECK: CrimeSet = {
  id: 'EP46-LOOK-DECK', priority: 'P2', states: ['cossack'], plan: {sailor1: [0, 0, 0]},
  cameras: {carry: {eye: [0.35, 1.2, 3.0], look: [0.05, 1.08, 0], focus: [0, 1, 0], fov: 42, fstop: 16}}, still: {camera: 'carry'},
  build: (): StageSet => ({
    sky: '#f2b98f', fog: {color: '#f0c6a2', near: 60, far: 240}, ambient: {sky: '#ffe2c8', ground: '#5d6f86', intensity: 1.5},
    sun: {dir: [0.6, 0.7, 0.5], color: '#ffd2a0', intensity: 2.2, castShadow: true, extent: 6, at: [0, 0, 0]}, lights: [],
    shapes: [sea('#3f6f8f'), box('deck', [0, -0.05, -0.5], [10, 0.1, 4], '#5f6670'),
      ...[-2.4, -1.2, 0, 1.2, 2.4].map((x, i): StageShape => ({name: `rail-post-${i}`, kind: 'cyl', pos: [x, 0.5, -1.2], size: [0.025, 1.0], color: '#c9ccd0', castShadow: true})),
      {name: 'rail-top', kind: 'cyl', pos: [0, 1.0, -1.2], size: [0.03, 6], rot: [0, 0, Math.PI / 2], color: '#c9ccd0'},
      {name: 'rail-mid', kind: 'cyl', pos: [0, 0.55, -1.2], size: [0.02, 6], rot: [0, 0, Math.PI / 2], color: '#c9ccd0'},
      {name: 'lifebuoy', kind: 'torus', pos: [-1.5, 0.75, -1.15], size: [0.3, 0.07], color: '#f1ece2', castShadow: true},
      box('bollard', [1.6, 0.2, -0.6], [0.3, 0.4, 0.3], '#3c4148')],
  }),
};
/** ENGINE stand-in (ticket B46-03): back wall, lagged pipe Ø0.28 at y 0.9 along x with straps, valve wheel, gauges, boiler face, cage lamp. */
const PIPE_Y = 0.9, PIPE_R = 0.14;
export const LOOK_ENGINE: CrimeSet = {
  id: 'EP46-LOOK-ENGINE', priority: 'P2', states: ['warm'], plan: {cat: [0, PIPE_Y + PIPE_R, 0.16]},
  cameras: {pipe: {eye: [0.2, 1.15, 2.55], look: [0.1, 0.9, 0], focus: [0, 1, 0], fov: 40, fstop: 16}}, still: {camera: 'pipe'},
  build: (): StageSet => ({
    sky: '#2a1d18', fog: {color: '#3a2a20', near: 8, far: 30}, ambient: {sky: '#eae2d6', ground: '#5c5048', intensity: 1.1},
    lights: [{name: 'cage-key', kind: 'point', pos: [0.2, 2.6, 0.9], color: '#ffb468', intensity: 22, distance: 9, decay: 2, castShadow: true}],
    shapes: [box('floor', [0, -0.05, -1], [7, 0.1, 6], '#5a4a3e'), box('wall', [0, 1.5, -1.6], [7, 3, 0.1], '#6d5e50'),
      box('boiler', [-1.7, 1.0, -1.25], [1.4, 2.0, 0.6], '#6e4a36'), {name: 'boiler-door', kind: 'cyl', pos: [-1.3, 0.8, -0.94], size: [0.28, 0.04], rot: [Math.PI / 2, 0, 0], color: '#3b2a22'},
      {name: 'pipe', kind: 'cyl', pos: [0, PIPE_Y, 0], size: [PIPE_R, 6], rot: [0, 0, Math.PI / 2], color: '#efe2c6', castShadow: true, receiveShadow: true, segments: 20},
      ...[-0.8, 0.8].map((x, i): StageShape => ({name: `pipe-strap-${i}`, kind: 'cyl', pos: [x, PIPE_Y, 0], size: [PIPE_R + 0.01, 0.05], rot: [0, 0, Math.PI / 2], color: '#7a5a3a'})),
      ...[-0.9, 0.9].map((x, i): StageShape => ({name: `pipe-hanger-${i}`, kind: 'cyl', pos: [x, 1.9, 0], size: [0.015, 2.0], color: '#3b2a22'})),
      {name: 'pipe-high', kind: 'cyl', pos: [0, 2.2, -1.3], size: [0.1, 6], rot: [0, 0, Math.PI / 2], color: '#a7784e'},
      {name: 'valve-wheel', kind: 'torus', pos: [0.5, 1.45, -1.5], size: [0.16, 0.03], color: '#b8372e'}, ...[-0.75, 0.85].map((x, i): StageShape => ({name: `pipe-riser-${i}`, kind: 'cyl', pos: [x, 1.5, -1.45], size: [0.07, 3], color: '#8f6a48'})),
      ...[[-0.4, 1.55], [-0.05, 1.7]].map(([x, y], i): StageShape => ({name: `gauge-${i}`, kind: 'cyl', pos: [x, y, -1.53], size: [0.09, 0.03], rot: [Math.PI / 2, 0, 0], color: '#f3ead6'})),
      {name: 'cage-lamp', kind: 'sphere', pos: [0.2, 2.65, 0.9], size: [0.08], color: '#ffd28a', emissive: true, glow: 2}],
  }),
};
/** L5: the pat has no over layer, so the cat card stands HOLD_DZ.animal BEHIND the sailor and the R mitten draws on its crown (Film fix, look round 4). */
/** HANGAR stand-in (ticket B46-04): deep floor and far wall, blanket crate, SAILOR2's tool chest seat (0.27 m), biplane block-out behind, golden lamps. */
export const LOOK_HANGAR: CrimeSet = {
  id: 'EP46-LOOK-HANGAR', priority: 'P2', states: ['warm'], plan: {},
  cameras: {pat: {eye: [0.0, 0.95, 3.3], look: [-0.02, 0.86, 0], focus: [0, 0.9, 0], fov: 40, fstop: 16}}, still: {camera: 'pat'},
  build: (): StageSet => ({
    sky: '#3a3128', fog: {color: '#6a5640', near: 10, far: 45}, ambient: {sky: '#ffe2a8', ground: '#7a6448', intensity: 1.0},
    lights: [{name: 'hangar-lamp-key', kind: 'point', pos: [-0.2, 3.0, 0.8], color: '#ffd08a', intensity: 90, distance: 12, decay: 2, castShadow: true}],
    shapes: [box('floor', [0, -0.05, -10], [30, 0.1, 30], '#6f6a5e'), box('wall', [0, 3, -18], [30, 6, 0.2], '#8a7f6c'),
      ...[-4, -1, 2, 5].map((x, i): StageShape => ({name: `hangar-lamp-${i}`, kind: 'sphere', pos: [x, 3.6, -6], size: [0.18], color: '#ffd88f', emissive: true, glow: 2})),
      box('biplane-fuselage', [1.8, 1.3, -6], [5.5, 0.9, 0.9], '#a9b49a'), box('biplane-wing-low', [2.4, 0.9, -6], [1.3, 0.12, 8], '#9aa68c'), ...[0.6, 4.2].map((x, i) => box(`biplane-strut-${i}`, [x, 1.6, -5.4], [0.05, 1.4, 0.05], '#3a3128')),
      box('biplane-wing-up', [2.4, 2.3, -6], [1.4, 0.12, 8], '#9aa68c'), ...[-4, -8, -12].map((z, i) => box(`truss-${i}`, [0, 4.6, z], [30, 0.25, 0.25], '#4a3f33')), box('biplane-tail', [-0.8, 1.9, -6], [0.6, 1.2, 0.12], '#9aa68c'),
      {name: 'biplane-prop', kind: 'cyl', pos: [4.6, 1.3, -6], size: [0.06, 1.4], color: '#3a3128'}],
  }),
};
/** HOME stand-in (ticket B46-05): firelit room, fireplace behind screen left (re-planned in BRIEF-R1.1), round cushion Ø1.1 on a rug, mantel clock, green window, armchair edge. */
export const LOOK_HOME: CrimeSet = {
  id: 'EP46-LOOK-HOME', priority: 'P2', states: ['evening'], plan: {cat: [0, 0.25, 0]},
  cameras: {home: {eye: [0.25, 0.75, 2.6], look: [-0.05, 0.3, 0], focus: [0, 0.3, 0], fov: 40, fstop: 16}}, still: {camera: 'home'},
  build: (): StageSet => ({
    sky: '#2b1e18', fog: {color: '#3b2a20', near: 8, far: 30}, ambient: {sky: '#ffc890', ground: '#5a3c2c', intensity: 0.9},
    lights: [{name: 'fire-key', kind: 'point', pos: [-0.55, 1.6, -0.6], color: '#ffa860', intensity: 35, distance: 8, decay: 2, castShadow: true}],
    shapes: [box('floor', [0, -0.05, -0.5], [6, 0.1, 5], '#6a4a36'), box('wall', [0, 1.5, -1.8], [6, 3, 0.1], '#b98e6a'),
      {name: 'rug', kind: 'cyl', pos: [0, 0.01, 0], size: [1.2, 0.02], color: '#7a5a48', receiveShadow: true, segments: 32},
      {name: 'cushion', kind: 'cyl', pos: [0, 0.135, 0], size: [0.5, 0.25], color: '#c79a5a', castShadow: true, receiveShadow: true, segments: 32},
      box('fireplace', [-0.7, 0.6, -1.55], [1.3, 1.2, 0.4], '#9b8f84'), box('fireplace-mouth', [-0.7, 0.35, -1.34], [0.75, 0.55, 0.05], '#2a1a14'),
      {name: 'fire', kind: 'plane', pos: [-0.7, 0.34, -1.3], size: [0.5, 0.5], color: '#ffffff', tex: FLAME, emissive: true, glow: 1.6},
      box('mantel', [-0.7, 1.24, -1.5], [1.5, 0.08, 0.5], '#6b4a34'), {name: 'mantel-clock', kind: 'plane', pos: [-0.45, 1.42, -1.38], size: [0.26, 0.28], color: '#ffffff', tex: CLOCK},
      {name: 'window', kind: 'plane', pos: [0.95, 1.5, -1.74], size: [0.8, 0.9], color: '#8fc27a', emissive: true, glow: 0.8}, box('window-frame', [0.95, 1.5, -1.745], [0.9, 1.0, 0.01], '#f1e6cf'),
      box('armchair-edge', [1.05, 0.45, 0.6], [0.5, 0.9, 0.6], '#5b6b4a')],
  }),
};
/** L7 flat stand-in: a newspaper page (scribble columns, no masthead, no readable text) around the SH17 illustration. */
const NEWS = svg(400, 710, `<rect width="400" height="710" fill="#ece4d2"/>
${[60, 74].map((y) => `<rect x="222" y="${y}" width="158" height="7" fill="#5c564c"/>`).join('')}

${Array.from({length: 10}, (_, i) => `<rect x="20" y="${400 + i * 14}" width="${i % 4 === 3 ? 200 : 360}" height="4" fill="#b3ab9c"/>`).join('')}
<rect x="62" y="106" width="276" height="276" fill="none" stroke="${INK}" stroke-width="3"/>`);
export const LOOK_NEWS: CrimeSet = {
  id: 'EP46-LOOK-NEWS', priority: 'P2', states: ['flat'], plan: {},
  cameras: {flat: {eye: [0, 0, 1.0], look: [0, 0, 0], focus: [0, 0, 0], fov: 40, fstop: 16}}, still: {camera: 'flat'},
  build: (): StageSet => ({sky: '#ece4d2', fog: {color: '#ece4d2', near: 50, far: 100}, ambient: {sky: '#ffffff', ground: '#ffffff', intensity: 1.0}, lights: [], shapes: []}),
};

const catAt = (rest: AnimalSpec['pose'], view: 'right' | 'front', anchor: [number, number], scale = 1, extra: Partial<AnimalSpec> = {}): [number, number] => {
  // base centre (metres) so that the drawing point `anchor` (card units 900 x 700, base at y 700) lands at the origin
  const unit = (scale * ANIMAL_INFO.cat.size[0]) / 900;
  void rest; void view; void extra;
  return [-(anchor[0] - 450) * unit, -(700 - anchor[1]) * unit];
};
const meltRest = animalAnchors({kind: 'cat', pose: 'melt', view: 'right', look: 'A'} as AnimalSpec).rest!;
const meltBase = catAt('melt', 'right', meltRest);

const shot = (cards3d: CardsShot): Timeline[number] => ({durationSec: LOOK_F / 30, bg: 'none', actors: [], subtitle: '', cards3d});
const s1 = {...SAILOR1, pose: 'cradle-cat' as const, colors: OUTFITS['rn-jumper'].colors, hairColor: '#1d1b22', glasses: 'none' as const} satisfies CardSpec;
const s2 = {...SAILOR2, pose: 'pat' as const, expression: 'smug' as const, colors: OUTFITS['rn-jumper'].colors, hairColor: '#5a3a22', glasses: 'none' as const} satisfies CardSpec;
const CARRY_K = 0.8, PAT_K = 0.8;
const [cu, cny] = holdAt(s1, {kind: 'cat', pose: 'cradle', view: 'front', look: 'A', state: 'soaked'} as AnimalSpec, CARRY_K);
const PAT_X = 0.22, SEAT = 0.27;
const [pu, pny] = holdAt(s2, {kind: 'cat', pose: 'loaf', view: 'front', look: 'A', face: 'content'} as AnimalSpec, PAT_K);
const over = (key: string, spec: CardSpec, cast: string): CardsProp[] => { const t = cardOverTexture(spec); return t ? [{key, tex: t, size: [1, 2], follow: {cast, rel: [{f: 0, pos: [0, 0, HOLD_DZ.over]}]}}] : []; };
/** Crate top for the pat (Boss pass 2: front 0.49 m) = the cat's base height; the seated card's seat line is 0.27 m above its base (SEAT). */
export const PAT_CRATE_TOP = pny;

export const LOOK_SHOTS: Timeline = onBlender([
  shot({id: 'L1-SH01', set: LOOK_SEA.id, state: 'day', camera: [{f: 0, eye: [0.21, 0.62, 1.62], look: [0.05, 0.36, 0], fov: 42, fstop: 16}],
    animals: [{key: 'cat', kind: 'cat', from: [0, 0.08, 0], stop: 0, rest: 'cling', restView: 'right', look: 'A', state: 'soaked', face: 'deadpan'}]}),
  shot({id: 'L2-SH06', set: LOOK_SEA.id, state: 'ship', camera: [{f: 0, eye: [0, 1.4, 0], look: [0, -2.27, -50], fov: 42, fstop: 16}]}),
  shot({id: 'L3-SH09', set: LOOK_ENGINE.id, state: 'warm', camera: [{f: 0, eye: [0.2, 1.15, 2.55], look: [0.1, 0.9, 0], fov: 40, fstop: 16}],
    animals: [{key: 'cat', kind: 'cat', from: [meltBase[0], PIPE_Y + PIPE_R + meltBase[1], 0.16], stop: 0, rest: 'melt', restView: 'right', look: 'A', face: 'content'}]}),
  shot({id: 'L4-SH08', set: LOOK_DECK.id, state: 'cossack', camera: [{f: 0, eye: [0.35, 1.2, 3.0], look: [0.05, 1.08, 0], fov: 42, fstop: 16}],
    cast: [{key: 'sailor1', line: 'office-man', spec: s1, path: [{f: 0, pos: [0, 0, 0]}]}],
    animals: [{key: 'cat', kind: 'cat', from: [cu, cny, HOLD_DZ.animal], stop: 0, rest: 'cradle', restView: 'front', look: 'A', state: 'soaked', scale: CARRY_K}],
    props: over('sailor1-over', s1, 'sailor1')}),
  shot({id: 'L5-SH14', set: LOOK_HANGAR.id, state: 'warm', camera: [{f: 0, eye: [0.0, 0.95, 3.3], look: [-0.02, 0.86, 0], fov: 40, fstop: 16}],
    cast: [{key: 'sailor2', line: 'office-man', spec: s2, path: [{f: 0, pos: [PAT_X, 0, 0]}]}],
    animals: [{key: 'cat', kind: 'cat', from: [PAT_X + pu, pny, -HOLD_DZ.animal], stop: 0, rest: 'loaf', restView: 'front', look: 'A', face: 'content', scale: PAT_K}],
    props: [...over('sailor2-over', s2, 'sailor2'),
      {key: 'seat', tex: svg(10, 10, '<rect width="10" height="10" fill="#4f5a3e"/>'), size: [0.55, SEAT], path: [{f: 0, pos: [PAT_X, 0, -0.06]}]},
      {key: 'crate', tex: svg(100, 100, `<rect width="100" height="100" fill="#9a7a52"/><rect x="0" y="0" width="100" height="22" fill="#c8b8a0"/><path d="M0 22 H100 M0 61 H100" stroke="${INK}" stroke-width="3"/>`), size: [0.7, pny], path: [{f: 0, pos: [PAT_X + pu, 0, -0.03]}]}]}),
  shot({id: 'L6-SH22', set: LOOK_HOME.id, state: 'evening', camera: [{f: 0, eye: [0.25, 0.75, 2.6], look: [-0.05, 0.3, 0], fov: 40, fstop: 16}],
    animals: [{key: 'cat', kind: 'cat', from: [0, 0.24, 0.05], stop: 0, rest: 'curl', restView: 'right', look: 'A', state: 'old', face: 'content'}]}),
  shot({id: 'L7-SH18', set: LOOK_NEWS.id, state: 'flat', camera: [{f: 0, eye: [0, 0, 1.0], look: [0, 0, 0], fov: 40, fstop: 16}],
    props: [{key: 'news', tex: NEWS, size: [0.42, 0.7455], path: [{f: 0, pos: [0, -0.3727, 0]}], unlit: true},
      {key: 'news-pic', tex: 'ep46-looks/l1.png', size: [0.2898, 0.2898], path: [{f: 0, pos: [0, -0.0284, 0.002]}], unlit: true}]}),
], 'ep46-looks');

const CAPS: string[] = ['แมวเกาะไม้กลางทะเล…', 'บิสมาร์กของเยอรมัน…', 'ห้าเดือนต่อมา', 'โถ… เปียกหมด', 'จมมาสองลำแล้วเหรอ…', 'เขาเล่าว่าตอนแก่', 'ลงหนังสือพิมพ์'];
const chrome = (text: boolean): Edu45ChromeProps => ({label: 'เรื่องเล่า · ภาพประกอบ', text, box: false,
  cards: CAPS.map((c, i) => [i * LOOK_F, i === CAPS.length - 1 ? i * LOOK_F + 60 : (i + 1) * LOOK_F, c, 0] as const)});
const base = {format: 'short', ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false}} as const;

const videos: EpisodeVideos = {
  episode: 'ep46-looks', sets: [LOOK_SEA, LOOK_DECK, LOOK_ENGINE, LOOK_HANGAR, LOOK_HOME, LOOK_NEWS],
  videos: [
    {...base, id: 'EP46-LOOKS', timeline: LOOK_SHOTS, overlay: 'edu45', overlayProps: chrome(true)},
    {...base, id: 'EP46-LOOKS-NOCAP', timeline: LOOK_SHOTS, overlay: 'edu45', overlayProps: chrome(false)},
  ],
};
export default videos;
