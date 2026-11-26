import {SAILOR1, SHIP_CAT_PAGES} from '../../kit/cards/kit/ship-cat-sheet';
import {cardOverTexture} from '../../kit/cards/kit/card';
import {HOLD_DZ, holdAt} from '../../kit/cards/kit/hold';
import {OUTFITS} from '../../kit/cards/kit/outfits';
import {SHIP_CARD, shipTexture, smokeTexture} from '../../kit/cards/sets/ships';

import type {CrimeSet, StageSet, StageShape} from '../../kit/cards/sets/types';
import type {CardsShot} from '../../kit/cards/shot';
import {onBlender} from '../../scenes/cardsVideo';
import type {Timeline} from '../../scenes/types';
import type {EpisodeVideos} from '../types';

/**
 * EDU-EP46 W5.2 cast sheets and spikes (Boss), not the episode.
 * KIT-SHIP-CAT: the ship cat pages (`kit-ship-cat` overlay, one page per 30 frames).
 *   Stills: `node scripts/render.mjs KIT-SHIP-CAT --stills --frames=0,30,60,90,120`.
 * EP46-SPIKES: SP1 (tuxedo cat against a bright sky at K-SEA-CLOSE, soaked cling and deadpan sit) and SP3 (Bismarck card
 * sinking in the sea: start, mid-tilt, under) on a placeholder sea plane, rendered by Blender EEVEE.
 *   Stills: `node scripts/cards-blender.mjs EP46-SPIKES --stills=0 --shots=SP1-CLING,SP1-SIT` and `--stills=0,30,59 --shots=SP3-SINK`.
 */
const sheet: Timeline = [{durationSec: SHIP_CAT_PAGES, bg: 'none', actors: [], subtitle: ''}];

const SKY = '#8fd3f0';
const sea = (): StageShape => ({name: 'sea', kind: 'plane', pos: [0, 0, -40], size: [400, 400], rot: [-Math.PI / 2, 0, 0], color: '#2e8fb3', receiveShadow: true});
/** SP3: the ship card sinks over 60 frames: tilts up to 12 deg in its own plane and drops 0.6 x its height (brief). */
const shipAt = (frame: number): StageShape[] => {
  const u = Math.min(1, Math.max(0, frame / 59)), [w, h] = SHIP_CARD.bismarck.size, wl = SHIP_CARD.bismarck.waterline / 100;
  const y = h / 2 - (h - wl) - 0.6 * h * u, tilt = (12 * Math.PI / 180) * u;
  return [
    {name: 'ship', kind: 'plane', pos: [0, y, -70], size: [w, h], rot: [0, 0, tilt], color: '#ffffff', tex: shipTexture('bismarck')},
    {name: 'smoke', kind: 'plane', pos: [1.5, 3 + 3 * u, -71], size: [4, 6], color: '#ffffff', tex: smokeTexture(), opacity: 0.95},
  ];
};
export const EP46_SPIKE_SEA: CrimeSet = {
  id: 'EP46-SPIKE-SEA', priority: 'P2', states: ['day', 'ship', 'deck'], plan: {cat: [0, 0.08, 0]},
  cameras: {close: {eye: [0.25, 0.75, 1.9], look: [0, 0.45, 0], focus: [0, 0.4, 0], fov: 42, fstop: 16}}, still: {camera: 'close'},
  build: (state, frame): StageSet => ({
    sky: SKY, fog: {color: '#bfe6f5', near: state === 'ship' ? 90 : 40, far: state === 'ship' ? 220 : 140}, ambient: {sky: '#f2f8ff', ground: '#6aa7bd', intensity: 1.6},
    sun: {dir: [-0.4, 0.9, 0.5], color: '#fff4dc', intensity: 2.6, castShadow: true, extent: 6, at: [0, 0, 0]}, lights: [],
    shapes: [sea(), ...(state === 'deck' ? [{name: 'deck', kind: 'box', pos: [0, -0.05, -2], size: [12, 0.1, 10], color: '#9c8a70', receiveShadow: true} as StageShape] : state === 'day' ? [{name: 'plank', kind: 'box', pos: [0, 0.05, 0], size: [1.6, 0.06, 0.32], color: '#8b7660', castShadow: true, receiveShadow: true} as StageShape] : shipAt(frame))],
  }),
};
const cat = (id: string, rest: 'cling' | 'sit', view: 'right' | 'front', state?: 'soaked'): Timeline[number] => ({durationSec: 1, bg: 'none', actors: [], subtitle: '', cards3d: {
  id, set: EP46_SPIKE_SEA.id, state: "day",
  camera: [{f: 0, eye: [0.25, 0.75, 1.9], look: [0, 0.45, 0], fov: 42, fstop: 16}],
  animals: [{key: 'cat', kind: 'cat', from: [0, 0.08, 0], stop: 0, rest, restView: view, look: 'A', ...(state ? {state} : {})}],
} satisfies CardsShot});
/** SP4 (D6): SAILOR1 `cradle-cat` with the cat `cradle` at `k` held by `./hold` (cat card HOLD_DZ.animal and the over layer HOLD_DZ.over toward the lens) at K-SAILOR-CARRY. */
const carry = (id: string, k: number): Timeline[number] => {
  const sailor = {...SAILOR1, pose: 'cradle-cat' as const, colors: OUTFITS['rn-jumper'].colors, hairColor: '#1d1b22', glasses: 'none' as const}, catSpec = {kind: 'cat' as const, pose: 'cradle' as const, view: 'front' as const, look: 'A' as const, state: 'soaked' as const};
  const [u, ny] = holdAt(sailor, catSpec, k);
  return {durationSec: 1, bg: 'none', actors: [], subtitle: '', cards3d: {
    id, set: EP46_SPIKE_SEA.id, state: 'deck',
    camera: [{f: 0, eye: [0.35, 1.2, 3.0], look: [0.05, 1.02, 0], fov: 42, fstop: 16}],
    cast: [{key: 'sailor1', line: 'office-man', spec: sailor, path: [{f: 0, pos: [0, 0, 0]}]}],
    animals: [{key: 'cat', kind: 'cat', from: [u, ny, HOLD_DZ.animal], stop: 0, rest: 'cradle', restView: 'front', look: 'A', state: 'soaked', scale: k}],
    props: [{key: 'sailor1-over', tex: cardOverTexture(sailor)!, size: [1, 2], follow: {cast: 'sailor1', rel: [{f: 0, pos: [0, 0, HOLD_DZ.over]}]}}],
  } satisfies CardsShot};
};
const spikes: Timeline = onBlender([
  cat('SP1-CLING', 'cling', 'right', 'soaked'),
  cat('SP1-SIT', 'sit', 'front'),
  carry('SP4-CARRY', 0.6),
  carry('SP4-CARRY-K08', 0.8),
  {durationSec: 2, bg: 'none', actors: [], subtitle: '', cards3d: {id: 'SP3-SINK', set: EP46_SPIKE_SEA.id, state: 'ship', camera: [{f: 0, eye: [0, 1.2, 0], look: [0, 1.6, -70], fov: 50, fstop: 16}]}},
], 'ep46-spikes');

const videos: EpisodeVideos = {
  episode: 'ep46-cast', sets: [EP46_SPIKE_SEA],
  videos: [
    {id: 'KIT-SHIP-CAT', format: 'long', timeline: sheet, ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, overlay: 'kit-ship-cat', chrome: {channelLabel: false, progressBar: false}},
    {id: 'EP46-SPIKES', format: 'short', timeline: spikes, ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false}},
  ],
};
export default videos;
