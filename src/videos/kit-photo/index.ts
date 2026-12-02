import type {Timeline} from '../../scenes/types';
import type {EpisodeVideos} from '../types';
import {PHOTO_KIT_TEST_SHOTS} from '../../photo/kit/PhotoKitTest';

/**
 * Photo-animal kit pilot (Design/proposed, 2 Dec 2026; docs/photo-kit-spec.md), not an episode. PHOTO-KIT-TEST draws the
 * crab through the `kit-photo` overlay on the composition clock; the timeline is three empty scenes, one per test shot,
 * so render.mjs caches each shot apart. Stills: `node scripts/render.mjs PHOTO-KIT-TEST --stills --frames=30,75,120,200,230`.
 * Needs the cache `public/photo-kit/animals/crab-red/*.png` (store paths in scripts/photo-kit-pilot/codex-report.md).
 */
const timeline: Timeline = PHOTO_KIT_TEST_SHOTS.map(s => ({durationSec: s.frames / 30, bg: 'none', actors: [], subtitle: ''}));

const videos: EpisodeVideos = {
  episode: 'kit-photo',
  videos: [
    {id: 'PHOTO-KIT-TEST', format: 'short', timeline, ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, overlay: 'kit-photo', chrome: {channelLabel: false, progressBar: false}},
  ],
};

export default videos;
