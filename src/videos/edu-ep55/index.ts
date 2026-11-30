import {SHOTS55, TOTAL55} from '../../painted/edu55/shots55';
import type {Timeline} from '../../scenes/types';
import type {EpisodeVideos} from '../types';

// EDU-EP55-SHORT assembly (Editor, 30 Nov 2026): EDU-EP55-BOARD-R4, 23 shots on [0, 1802), one story scene per shot, hard cuts only.
// The picture, chrome and captions are overlay `edu55` (./chrome.tsx) on the composition clock; the scenes are empty. Voice: narration
// v2 (the locked EDU-EP55-VOICE-R1 track with MUM's L17 filtered behind the door) at unity; sound: the baked stem of
// scripts/edu-series/ep55/sound-cues.json (scripts/edu-series/ep55/short/sound-mix.py). Ending: hold, the shower hard cut at 1802.
const fps = 30;
if (SHOTS55.length !== 23 || SHOTS55.some(([, a], i) => a !== (i ? SHOTS55[i - 1][2] : 0)) || SHOTS55[22][2] !== TOTAL55 || TOTAL55 !== 1802) throw new Error('EDU-EP55-BOARD-R4 requires 23 contiguous shots on [0, 1802)');
const timeline: Timeline = SHOTS55.map(([, start, end]) => ({durationSec: (end - start) / fps, bg: 'none' as const, actors: [], subtitle: ''}));

export default {
  episode: 'edu-ep55',
  channel: 'edu',
  videos: [
    {format: 'short', ending: 'A_fade', endFadeSec: 0, endHoldSec: 0, captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false},
      id: 'EDU-EP55-SHORT', timeline, overlay: 'edu55',
      narration: {src: 'narration/EDU-EP55-SHORT-narration-v2.wav', amplitude: [], fps},
      audio: [{src: 'audio/edu/EDU-EP55-SHORT-draft-stem-v1.wav', volume: 1}]},
  ],
} satisfies EpisodeVideos;
