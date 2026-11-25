import {BASE_PAGE_COUNT, BASE_PAGE_F} from '../../kit/cards/kit/baseline-sheet';
import {SHEET_COUNT} from '../../kit/cards/kit/catalog';
import type {Timeline} from '../../scenes/types';
import type {EpisodeVideos} from '../types';
import {KIT_YARD, KIT_YARD_SHOT} from './yard';

/**
 * KIT-CARDS: catalog of the cards kit (`src/kit/cards/kit/`, LOOK-CARDS3D genre), not an episode. One sheet per second
 * (frame 30 n = sheet n, `SHEET_COUNT` sheets; 360-480 are the crime kit, 510 the MGF-EP04 additions, 540 head views, 570 EP04 hand props, 600 the MGF-EP05 additions, 630 the MGF-EP05 cast line-up, 660 the baseline additions) drawn by the `kit-cards` overlay (`src/kit/cards/kit/catalog.tsx`).
 * Stills: `node scripts/render.mjs KIT-CARDS --stills --frames=0,30,60,90,120,150,180,210,240,270,300,330,360,390,420,450,480,510,540,570,600,630,660`.
 */
const timeline: Timeline = [{durationSec: SHEET_COUNT, bg: 'none', actors: [], subtitle: ''}];

/**
 * KIT-CARDS-BASE: the baseline to cast from (16 poses, 4 motions, 6 animals, 8 comp cards; `src/kit/cards/kit/baseline.ts`), one page
 * per 90 frames drawn by the `kit-cards-base` overlay. Stills: `--frames=0,90,180,270,360,450,540,630,720,810,900,990,1080,1170`.
 */
const baseline: Timeline = [{durationSec: (BASE_PAGE_COUNT * BASE_PAGE_F) / 30, bg: 'none', actors: [], subtitle: ''}];

/** KIT-CARDS-BASE-STAGE: the baseline animals and two people through `Stage` in the plain `KIT-YARD`, 6 s (motion, shadows, scale). */
const stage: Timeline = [{durationSec: 6, bg: 'none', actors: [], subtitle: '', cards3d: KIT_YARD_SHOT}];

const videos: EpisodeVideos = {
  episode: 'kit-cards', sets: [KIT_YARD],
  videos: [
    {id: 'KIT-CARDS', format: 'long', timeline, ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, overlay: 'kit-cards', chrome: {channelLabel: false, progressBar: false}},
    {id: 'KIT-CARDS-BASE', format: 'long', timeline: baseline, ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, overlay: 'kit-cards-base', chrome: {channelLabel: false, progressBar: false}},
    {id: 'KIT-CARDS-BASE-STAGE', format: 'short', timeline: stage, ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, chrome: {channelLabel: false, progressBar: false}},
  ],
};
export default videos;
