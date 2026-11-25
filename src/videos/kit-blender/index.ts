import orangeHeap from '../../kit/cards/sets/props/fruits/oranges/orange-heap';
import stoolRound from '../../kit/cards/sets/props/furniture/stools/stool-round';
import {prop} from '../../kit/cards/sets/props/prop';
import type {StageSet} from '../../kit/cards/sets/types';
import type {Timeline} from '../../scenes/types';
import {onBlender, type BlendSet} from '../../scenes/cardsVideo';
import type {EpisodeVideos} from '../types';

/**
 * KIT-BLENDER: reference for cards in 3D on the Blender (EEVEE) renderer, not an episode. The set is modelled in Blender
 * (assets/blender/market-stall/manifest.md); the card, camera, grade, sky and light are ordinary cards-kit data.
 * Render: `node scripts/cards-blender.mjs KIT-BLENDER`, then render the composition as usual.
 */
export const STALL_SET: BlendSet = {
  id: 'KIT-BLENDER-STALL', priority: 'P2', states: ['day'], blend: 'assets/blender/market-stall/source.blend',
  plan: {VENDOR: [-5.0, 0, -2.95]},
  cameras: {front: {eye: [-3.2, 1.9, 2.9], look: [-4.95, 1.25, -2.3], focus: [-5.0, 1.0, -2.3], fov: 46, fstop: 16}},
  still: {camera: 'front'},
  build: (): StageSet => ({
    sky: '#bfe0f0', fog: {color: '#d6e8ee', near: 22, far: 70}, ambient: {sky: '#f2f6ff', ground: '#b9b3a2', intensity: 1.75},
    sun: {dir: [-0.35, 0.95, 0.45], color: '#fff2d8', intensity: 2.7, castShadow: true, extent: 14, at: [-4, 0, 0]}, lights: [],
    // Library props in a set modelled in Blender: the EEVEE render draws them with the .blend objects.
    shapes: [...prop(stoolRound, {name: 'stool', at: [-3.9, 0, -1.1]}), ...prop(orangeHeap, {name: 'heap', at: [-3.9, 0.27, -1.1], base: 3, layers: 3})],
  }),
};
const timeline: Timeline = onBlender([{durationSec: 2, bg: 'none', actors: [], subtitle: '', cards3d: {
  id: 'KB-SH01', set: STALL_SET.id, grade: [{f: 0, gain: [0.985, 0.985, 0.985], lift: [0.01, 0.01, 0.012], sat: 1.06, vignette: 0.06}],
  cast: [{key: 'v', line: 'market-vendor, stand, neutral', path: [{f: 0, pos: [-5.0, 0, -2.95]}], changes: [{f: 30, line: 'market-vendor, stop, shock'}]}],
  camera: [{f: 0, eye: [-3.2, 1.9, 2.9], look: [-4.95, 1.25, -2.3], fov: 46, fstop: 16}, {f: 59, eye: [-3.5, 1.8, 2.1], look: [-4.95, 1.2, -2.3], ease: 'inOut'}],
}}], 'kit-blender');

export default {
  episode: 'kit-blender', sets: [STALL_SET],
  videos: [{id: 'KIT-BLENDER', format: 'short', timeline, ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false}}],
} satisfies EpisodeVideos;
