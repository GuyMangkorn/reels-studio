import type {Timeline} from '../../scenes/types';
import type {EpisodeVideos} from '../types';

/**
 * KIT-CRIME: catalog of the crime kit's sets, set props and atmosphere (`src/kit/cards/sets/crime/`, cards in 3D), not an
 * episode. One sheet per second (frame 30 n = sheet n) drawn by the `kit-crime` overlay (`src/kit/cards/sets/crime/sheet.tsx`):
 * the set-state plates first, then the props and atmosphere sheets. `SHEET_COUNT` must equal `CRIME_SHEETS.length`
 * (tests/crime-sets.test.ts). Stills: `node scripts/render.mjs KIT-CRIME --stills --frames=0,30,60,...`.
 */
export const SHEET_COUNT = 11;
const timeline: Timeline = [{durationSec: SHEET_COUNT, bg: 'none', actors: [], subtitle: ''}];

const videos: EpisodeVideos = {
  episode: 'kit-crime',
  videos: [{id: 'KIT-CRIME', format: 'short', timeline, ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, overlay: 'kit-crime', chrome: {channelLabel: false, progressBar: false}}],
};
export default videos;
