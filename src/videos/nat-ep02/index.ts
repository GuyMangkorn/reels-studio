import type {Timeline} from '../../scenes/types';
import type {EpisodeVideos} from '../types';
import {EPISODE_FRAMES} from './hard-schedule';
import {LOOKS} from './looks';
import {ALL_SHOTS} from './shots-all';

/**
 * NAT-EP02 (nature channel, wombat). NAT-EP02-LOOKS: the W3 look frames (Film W3.1, 4 Dec 2026), one empty scene per look,
 * the picture drawn by overlay `nat02-looks` (./looks.tsx) on the composition clock. Needs the photo-kit cache `public/photo-kit/`
 * (store paths in scripts/nature-series/ep02/codex-report.md). Not the episode cut.
 */
const timeline: Timeline = LOOKS.map(s => ({durationSec: s.frames / 30, bg: 'none', actors: [], subtitle: ''}));

/** NAT-EP02-SHOTS (Boss W5.2): all 23 shots on the composition clock, one empty scene per shot (so render.mjs caches each apart), overlay `nat02-shots`; a build review, not the episode cut. */
const shotsTimeline: Timeline = ALL_SHOTS.map(s => ({durationSec: s.frames / 30, bg: 'none', actors: [], subtitle: ''}));
if (ALL_SHOTS.reduce((a, s) => a + s.frames, 0) !== EPISODE_FRAMES) throw new Error('nat-ep02: shot map does not add up to 2182 f');

/** NAT-EP02-SHORT (Editor W5.3 draft): the real cut. Scenes = one empty scene per shot (ALL_SHOTS, 2182 f = 72.73 s), picture and captions drawn by overlay `nat02-short` (./short.tsx) on the composition clock;
 * narration full_r1.2_kore-leda (store projects/nature/NAT-EP02-SHORT/narration/ = public/narration/NAT-EP02-SHORT-narration-v1.wav, offset 0, speech 0.05-71.84 s, file 71.89 s);
 * sound = the stem baked from scripts/nature-series/ep02/sound-cues.json (50 cues, NAT-EP02-SOUND-R1) by short/sound-mix.py, played beside the narration. Captions are drawn by the overlay (pop entrance), so captionStyle is 'none'. */
const STEM = 'audio/nat-ep02/NAT-EP02-SHORT-draft-stem-v1.wav';

/** NAT-EP02-PIC-COVERS (Cover W6c.1): five text-free cover pictures, 30 f each, overlay `nat02-cover-pics` (./cover-pics.tsx); stills only, not the episode cut. */
const picTimeline: Timeline = Array.from({length: 5}, () => ({durationSec: 1, bg: 'none', actors: [], subtitle: ''}));

/** NAT-EP02-COVER-DEMOS (cover style demos D1-D3, 4 Dec 2026): three 1 s scenes, overlay `nat02-cover-demos` (./cover-demos.tsx); stills only. */
const demoTimeline: Timeline = Array.from({length: 4}, () => ({durationSec: 1, bg: 'none', actors: [], subtitle: ''}));

const videos: EpisodeVideos = {
  episode: 'nat-ep02',
  videos: [
    {id: 'NAT-EP02-PIC-COVERS', format: 'short', timeline: picTimeline, ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, overlay: 'nat02-cover-pics', chrome: {channelLabel: false, progressBar: false}},
    {id: 'NAT-EP02-COVERS', format: 'short', timeline: picTimeline, ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, overlay: 'nat02-covers', chrome: {channelLabel: false, progressBar: false}},
    {id: 'NAT-EP02-COVER-DEMOS', format: 'short', timeline: demoTimeline, ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, overlay: 'nat02-cover-demos', chrome: {channelLabel: false, progressBar: false}},
    {id: 'NAT-EP02-LOOKS', format: 'short', timeline, ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, overlay: 'nat02-looks', chrome: {channelLabel: false, progressBar: false}},
    {id: 'NAT-EP02-SHOTS', format: 'short', timeline: shotsTimeline, ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, overlay: 'nat02-shots', chrome: {channelLabel: false, progressBar: false}},
    {id: 'NAT-EP02-SHORT', format: 'short', timeline: shotsTimeline, ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, overlay: 'nat02-short',
      narration: {src: 'narration/NAT-EP02-SHORT-narration-v1.wav', amplitude: [], fps: 30}, audio: [{src: STEM, volume: 1}],
      captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false}},
  ],
};

export default videos;
