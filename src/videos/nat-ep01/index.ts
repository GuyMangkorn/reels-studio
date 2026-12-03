import type {Timeline} from '../../scenes/types';
import type {EpisodeVideos} from '../types';
import {LOOK_FRAMES, LOOK_IDS} from './looks';
import {ALL_SHOTS} from './shots';
import {SPIKE_SHOTS} from './spike';
import {DEMO_FRAMES} from './mouth-demo';

/**
 * NAT-EP01 (nature channel). NAT-EP01-LOOKS: the W3 look frames (Film W3.1, 3 Dec 2026), one empty scene per look family,
 * the picture drawn by overlay `nat01-looks` (./looks.tsx) on the composition clock. Needs the photo-kit cache
 * `public/photo-kit/` (store paths in scripts/nature-series/ep01/codex-report.md). Not the episode cut.
 */
const timeline: Timeline = LOOK_IDS.map(() => ({durationSec: LOOK_FRAMES / 30, bg: 'none', actors: [], subtitle: ''}));

/** NAT-EP01-SPIKE (Boss W5.2): five shots of the photo-shot kit, overlay `nat01-spike`; one empty scene per shot so render.mjs caches each apart. */
const spikeTimeline: Timeline = SPIKE_SHOTS.map(s => ({durationSec: s.frames / 30, bg: 'none', actors: [], subtitle: ''}));

/** NAT-EP01-SHOTS (Boss W5.2 batch 2): all 27 shots on the composition clock, one empty scene per shot, overlay `nat01-shots`; a build review, not the episode cut. */
const shotsTimeline: Timeline = ALL_SHOTS.map(s => ({durationSec: s.frames / 30, bg: 'none', actors: [], subtitle: ''}));

/** NAT-EP01-SHORT (Editor W5.3 draft): the real cut. Scenes = one empty scene per shot (ALL_SHOTS on SCHEDULE, 2155 f = 71.83 s), picture and captions drawn by overlay `nat01-short`
 * (./short.tsx) on the composition clock; narration kore_full_r1.1 (store projects/nature/NAT-EP01-SHORT/narration/ = public/narration/NAT-EP01-SHORT-narration-v1.wav, offset 0, speech 0.05-70.63 s);
 * sound = the stem baked from scripts/nature-series/ep01/sound-cues.json (47 cues, NAT-EP01-SOUND-R1) by short/sound-mix.py, played beside the narration. Captions are drawn by the overlay (pop entrance), so captionStyle is 'none'. */
const STEM = 'audio/nat-ep01/NAT-EP01-SHORT-draft-stem-v1.wav';

const videos: EpisodeVideos = {
  episode: 'nat-ep01',
  videos: [
    {id: 'NAT-EP01-LOOKS', format: 'short', timeline, ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, overlay: 'nat01-looks', chrome: {channelLabel: false, progressBar: false}},
    {id: 'NAT-EP01-SPIKE', format: 'short', timeline: spikeTimeline, ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, overlay: 'nat01-spike', chrome: {channelLabel: false, progressBar: false}},
    {id: 'NAT-EP01-SHOTS', format: 'short', timeline: shotsTimeline, ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, overlay: 'nat01-shots', chrome: {channelLabel: false, progressBar: false}},
    {id: 'NAT-EP01-MOUTH-DEMO', format: 'short', timeline: [{durationSec: DEMO_FRAMES / 30, bg: 'none', actors: [], subtitle: ''}], ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, overlay: 'nat01-mouth-demo',
      narration: {src: 'narration/NAT-EP01-MOUTH-DEMO-narration.wav', amplitude: [], fps: 30}, captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false}},
    {id: 'NAT-EP01-MOUTH-SHEET', format: 'short', timeline: [{durationSec: 1, bg: 'none', actors: [], subtitle: ''}], ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, overlay: 'nat01-mouth-sheet', chrome: {channelLabel: false, progressBar: false}},
    {id: 'NAT-EP01-SHORT', format: 'short', timeline: shotsTimeline, ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, overlay: 'nat01-short',
      narration: {src: 'narration/NAT-EP01-SHORT-narration-v1.wav', amplitude: [], fps: 30}, audio: [{src: STEM, volume: 1}],
      captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false}},
  ],
};

export default videos;
