import type {CardsAnimal, CardsShot} from '../../kit/cards/shot';
import type {V3} from '../../kit/cards/sets/types';
import {onBlender, type BlendSet} from '../../scenes/cardsVideo';
import type {Timeline} from '../../scenes/types';
import {EP46_SEA, shipShape, svg} from '../ep46-sets/sets';
import type {EpisodeVideos} from '../types';

/**
 * EDU-EP46-CV1 cover still (Boss, 26 Nov 2026) from Film's one-shot sheet `scripts/edu-series/ep46/short/cover-ep46-cv1-sheet.md`
 * (EDU-EP46-CV1-R2): the soaked cat on its plank, right of centre, dreaming of a bed while Bismarck, level on the horizon 31 m off,
 * points its forward guns at it under the SET-SEA `alarm` key. Text-free; Cover adds pick-2 text over the stored PNG
 * (`scripts/cover-text-still.mjs`). Not imported by the episode, and it never edits `ep46-sets`, so the pinned EDU-EP46-SHORT scenes
 * keep their hashes. R1 stills (ship at 6.4 m, basket bubble) stay in the store as evidence.
 *   Stills: `node scripts/cards-blender.mjs EDU-EP46-CV1 --stills=0` (one PNG per face: CV1-R2-content, CV1-R2-deadpan).
 */
/** Section 6 tangent rule: the R2 first render put the tail tip 2 px inside the right edge, so eye and look truck +0.03 m (tail clears the edge);
 * the ship moves x -0.25 m (A10 fallback lever, about 15 px) so the turret A barrel gap stays inside 30-90 px. Sheet values: camera x -0.17, ship x -7.6. */
const CAM_X = -0.14, SHIP_X = -7.85;
const CV1_SEA: BlendSet = {
  // The .blend has no alarm collection (the episode swaps light by `alarm@F` on the dusk sea), so the shot state is `dusk` and build() lights `alarm`.
  // T1: the set's `ship:` directive carries no x, so the cover wraps the set (same .blend) and adds the ship card itself; R2-D6 drops the sun disc.
  ...EP46_SEA, id: 'EP46-SEA-CV1', states: ['dusk'],
  build: (_state, f, o) => {
    const b = EP46_SEA.build('alarm', f, o);
    return {...b, shapes: [...b.shapes.filter((s) => s.name !== 'sun-disc'), shipShape('bismarck', -31, 0, SHIP_X)]};
  },
};

/** Sheet 3a (R2-D4): R1's cloud mirrored (trail dots bottom right) around a side-view bed: headboard, footboard, pillow, orange blanket, warm glow. */
export const BED_BUBBLE = svg(280, 240, `<circle cx="240" cy="214" r="9" fill="#fffaf0" stroke="#18161e" stroke-width="5"/>
<circle cx="216" cy="186" r="15" fill="#fffaf0" stroke="#18161e" stroke-width="5"/>
<path d="M220 150 C260 140 258 96 222 92 C228 50 168 30 140 56 C110 20 48 40 54 84 C12 92 18 150 60 156 C80 190 180 190 220 150 Z" fill="#fffaf0" stroke="#18161e" stroke-width="7" stroke-linejoin="round"/>
<ellipse cx="139" cy="108" rx="80" ry="44" fill="#ffe9b0"/>
<path d="M66 150 L66 72 Q66 60 80 60 Q94 60 94 72 L94 150 Z" fill="#b0693a" stroke="#18161e" stroke-width="5" stroke-linejoin="round"/>
<path d="M188 150 L188 98 Q188 88 199 88 Q210 88 210 98 L210 150 Z" fill="#b0693a" stroke="#18161e" stroke-width="5" stroke-linejoin="round"/>
<rect x="90" y="134" width="102" height="10" fill="#8a4e24" stroke="#18161e" stroke-width="4"/>
<rect x="90" y="108" width="102" height="28" fill="#f5e6cc" stroke="#18161e" stroke-width="5"/>
<rect x="96" y="84" width="42" height="28" rx="13" fill="#ffffff" stroke="#18161e" stroke-width="5"/>
<path d="M130 108 Q160 94 194 102 L196 140 Q162 148 132 140 Z" fill="#e2683a" stroke="#18161e" stroke-width="5" stroke-linejoin="round"/>
<path d="M122 106 Q128 100 136 102 L138 140 L124 140 Z" fill="#fff3dd" stroke="#18161e" stroke-width="4" stroke-linejoin="round"/>`);

/** T3: plane 0.39 x 0.334 m, visual centre (-0.30, 0.82, 0.05); a card's pos is its base centre, so y = 0.82 - h/2. */
const BUBBLE_SIZE: [number, number] = [0.39, 0.334];
const BUBBLE_POS: V3 = [-0.3, 0.82 - BUBBLE_SIZE[1] / 2, 0.05];
const CAMERA: CardsShot['camera'] = [{f: 0, eye: [CAM_X, 0.32, 1.92], look: [CAM_X, 0.85, -1.08], fov: 50, fstop: 16}];

const cat = (face: CardsAnimal['face']): CardsAnimal =>
  ({key: 'cat', kind: 'cat', from: [0, 0.08, 0.05], stop: 0, rest: 'sit', restView: 'front', state: 'soaked', face, look: 'A'});
const shot = (id: string, face: CardsAnimal['face']): Timeline[number] => ({durationSec: 15 / 30, bg: 'none', actors: [], subtitle: '', cards3d: {
  id, set: CV1_SEA.id, state: 'dusk', hide: [], camera: CAMERA, animals: [cat(face)],
  props: [{key: 'bubble', tex: BED_BUBBLE, size: BUBBLE_SIZE, unlit: true, path: [{f: 0, pos: BUBBLE_POS}]}],
}});

/** R2-D7: `content` (eyes shut, Film's pick) and `deadpan` on the same frame. */
export const CV1_SHOTS: Timeline = onBlender([shot('CV1-R2-content', 'content'), shot('CV1-R2-deadpan', 'deadpan')], 'ep46-cover');

const videos: EpisodeVideos = {
  episode: 'ep46-cover', sets: [CV1_SEA],
  videos: [{format: 'short', ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false},
    id: 'EDU-EP46-CV1', timeline: CV1_SHOTS}],
};
export default videos;
