import {SHEET_COUNT} from '../../kit/cards/kit/catalog';
import type {Timeline} from '../../scenes/types';
import type {EpisodeVideos} from '../types';

/**
 * KIT-CARDS: catalog of the cards kit (`src/kit/cards/kit/`, LOOK-CARDS3D genre), not an episode. One sheet per second
 * (frame 30 n = sheet n, `SHEET_COUNT` sheets; 360-480 are the crime kit, 510 the MGF-EP04 additions, 540 head views, 570 EP04 hand props, 600 the MGF-EP05 additions, 630 the MGF-EP05 cast line-up) drawn by the `kit-cards` overlay (`src/kit/cards/kit/catalog.tsx`).
 * Stills: `node scripts/render.mjs KIT-CARDS --stills --frames=0,30,60,90,120,150,180,210,240,270,300,330,360,390,420,450,480,510,540,570,600,630`.
 */
const timeline: Timeline = [{durationSec: SHEET_COUNT, bg: 'none', actors: [], subtitle: ''}];

const videos: EpisodeVideos = {
  episode: 'kit-cards',
  videos: [{id: 'KIT-CARDS', format: 'long', timeline, ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, overlay: 'kit-cards', chrome: {channelLabel: false, progressBar: false}}],
};
export default videos;
