import {boundsOf} from '../../kit/cards/sets/props/bounds';
import type {PropDef} from '../../kit/cards/sets/props/define';
import {PROPS} from '../../kit/cards/sets/props/index';
import {prop} from '../../kit/cards/sets/props/prop';
import type {CrimeSet, StageSet, StageShape} from '../../kit/cards/sets/types';
import type {CardsShot} from '../../kit/cards/shot';
import type {Scene, Timeline} from '../../scenes/types';
import type {EpisodeVideos} from '../types';

/**
 * KIT-PROPS: catalog of the prop library (`src/kit/cards/sets/props/MAP.md`), not an episode. One second per leaf category, its
 * props left to right in MAP order (a new prop shows up by itself); the last two seconds are staged scenes that reuse them.
 * Stills: `node scripts/render.mjs KIT-PROPS --stills --frames=0,30,60,...`; EEVEE: `node scripts/cards-blender.mjs KIT-PROPS --all --stills=0`.
 */
const defs = Object.values(PROPS) as unknown as PropDef[];
const cats = [...new Set(defs.map((d) => d.id.slice(0, d.id.lastIndexOf('/'))))];
const light: Omit<StageSet, 'shapes'> = {
  sky: '#dfe8ea', fog: {color: '#dfe8ea', near: 14, far: 40}, ground: {color: '#cfc7b6'}, ambient: {sky: '#f4f7ff', ground: '#b9ad98', intensity: 1.5},
  sun: {dir: [-0.5, 0.9, 0.6], color: '#fff0d4', intensity: 2.4, castShadow: true, extent: 8}, lights: [],
};
const row = (cat: string) => {
  const list = defs.filter((d) => d.id.startsWith(`${cat}/`)), w = list.map((d) => boundsOf(d)), gap = 0.25 * Math.max(...w.map((b) => b.max.x - b.min.x));
  let x = 0;
  const shapes = list.flatMap((d, i): StageShape[] => {
    const at = x - w[i].min.x;
    x += w[i].max.x - w[i].min.x + gap;
    return prop(d as unknown as PropDef<{r: number}>, {name: d.id, at: [at, d.mount === 'hang' ? 0.15 - w[i].min.y : 0, 0]});
  });
  const width = x - gap, h = Math.max(...w.map((b, i) => (list[i].mount === 'hang' ? 0.15 + b.max.y - b.min.y : b.max.y)));
  return {shapes: shapes.map((s) => ({...s, pos: [s.pos[0] - width / 2, s.pos[1], s.pos[2]] as StageShape['pos']})), reach: Math.max(width / 1.5, h * 1.1), h};
};
const sheet: CrimeSet = {
  id: 'KIT-PROPS-SHEET', priority: 'P2', states: cats, plan: {}, cameras: {}, still: {camera: ''},
  build: (cat) => ({...light, shapes: row(cat).shapes}),
};
const TABLE = 0.62;
const stageSet: CrimeSet = {
  id: 'KIT-PROPS-STAGE', priority: 'P2', states: ['day'], plan: {SEAT: [-0.62, 0, -0.5]}, cameras: {}, still: {camera: ''},
  build: () => ({...light, shapes: [
    ...prop(PROPS['furniture/tables/table-rect'], {name: 'table', at: [0, 0, 0], w: 1.5, d: 0.6, h: TABLE, panel: true}),
    ...prop(PROPS['furniture/chairs/chair-slat'], {name: 'chair-l', at: [-0.4, 0, -0.62]}),
    ...prop(PROPS['furniture/chairs/chair-panel'], {name: 'chair-r', at: [1.15, 0, 0.1], yaw: -1.2, color: '#4f8a6a'}),
    ...prop(PROPS['furniture/stools/stool-round'], {name: 'stool', at: [-1.1, 0, 0.45]}),
    ...prop(PROPS['furniture/tables/table-round'], {name: 'round', at: [1.1, 0, -1.2]}),
    ...prop(PROPS['fruits/oranges/orange-heap'], {name: 'heap', at: [0.42, TABLE, 0.02], base: 4}),
    ...prop(PROPS['fruits/oranges/orange-a'], {name: 'one', at: [0, TABLE, 0.14]}),
    ...prop(PROPS['fruits/oranges/orange-b'], {name: 'half', at: [-0.14, TABLE, 0.2], yaw: 0.4}),
    ...prop(PROPS['fruits/oranges/orange-a'], {name: 'lime', at: [-1.1, 0.27, 0.45], color: '#8fae3c', r: 0.04}),
  ]}),
};
const marketSet: CrimeSet = {
  id: 'KIT-PROPS-MARKET', priority: 'P2', states: ['dusk'], plan: {VENDOR: [-1.3, 0, -0.9]}, cameras: {}, still: {camera: ''},
  build: () => ({...light, sky: '#f3cfa8', fog: {color: '#eecfae', near: 12, far: 34}, ground: {color: '#b9a48c'}, ambient: {sky: '#ffe9cf', ground: '#a88d78', intensity: 1.5}, sun: {dir: [-0.8, 0.6, 0.5], color: '#ffd09a', intensity: 2.6, castShadow: true, extent: 8}, shapes: [
    ...prop(PROPS['buildings/shopfronts/shopfront-row'], {name: 'shops-l', at: [-4, 0, -4]}), ...prop(PROPS['buildings/shopfronts/shopfront-row'], {name: 'shops-r', at: [4, 0, -4], seed: 8}),
    ...prop(PROPS['market/stalls/stall-produce'], {name: 'stall-a', at: [-1.3, 0, -0.9], a: '#b5483c', b: '#e9d3b0', c0: '#c8402f', c1: '#e8841e', c2: '#f2cf5a', c3: '#8fae3c'}),
    ...prop(PROPS['market/stalls/stall-cloth'], {name: 'stall-b', at: [1.35, 0, -0.9], w: 1.8, a: '#3f6f74', b: '#7fa7a8'}),
    ...prop(PROPS['signs/hanging/sign-string'], {name: 'sign', at: [-2.0, 2.3, 0.1]}),
    ...prop(PROPS['street/lamps/lamp-globe'], {name: 'lamp', at: [2.75, 0, 0.3], h: 2.2}),
    ...prop(PROPS['containers/baskets/basket-woven'], {name: 'stack', at: [-2.85, 0, 0.1], stack: 2}),
    ...prop(PROPS['containers/baskets/basket-heaped'], {name: 'basket', at: [-2.3, 0, 0.6], color: '#f09a2c'}),
    ...prop(PROPS['furniture/tables/table-round'], {name: 'cafe', at: [1.1, 0, 1.1], h: 0.6, r: 0.36}),
    ...prop(PROPS['food/noodles/noodle-bowl'], {name: 'bowl', at: [1.1, 0.6, 1.1]}),
    ...prop(PROPS['furniture/stools/stool-drum'], {name: 'seat', at: [1.75, 0, 1.0], color: '#c8402f', base: '#8f2f24'}),
  ]}),
};
const scene = (cards3d: CardsShot): Scene => ({durationSec: 1, bg: 'none', actors: [], subtitle: '', cards3d});
const timeline: Timeline = [
  ...cats.map((cat) => {
    const {reach: r, h} = row(cat);
    return scene({id: `KP-${cat.replaceAll('/', '-')}`, set: sheet.id, state: cat, cast: [], camera: [{f: 0, eye: [r * 0.35, r * 1.1, r * 2.5], look: [0, h * 0.45, 0], fov: 30, fstop: 22}]});
  }),
  scene({id: 'KP-stage', set: stageSet.id, state: 'day', cast: [{key: 'a', line: 'office-man, sit, happy', path: [{f: 0, pos: [-0.4, 0, -0.6]}]}],
    camera: [{f: 0, eye: [0.45, 1.45, 3.0], look: [0.05, 0.72, -0.2], fov: 38, fstop: 22}]}),
  scene({id: 'KP-market', set: marketSet.id, state: 'dusk', cast: [{key: 'v', line: 'market-vendor, stand, happy', path: [{f: 0, pos: [-1.3, 0, -1.4]}]}],
    camera: [{f: 0, eye: [0.6, 1.9, 6.2], look: [0, 1.1, -0.6], fov: 38, fstop: 22}]}),
];

export default {
  episode: 'kit-props', sets: [sheet, stageSet, marketSet],
  videos: [{id: 'KIT-PROPS', format: 'long', timeline, ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false}}],
} satisfies EpisodeVideos;
