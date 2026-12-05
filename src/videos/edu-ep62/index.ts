import {SHOTS62, TOTAL62} from '../../painted/edu62/shots62';
import type {Timeline} from '../../scenes/types';
import type {EpisodeVideos} from '../types';

// EDU-EP62-SHORT assembly (Editor, W5.3, 5 Dec 2026): EDU-EP62-BOARD-R4, 23 shots on [0, 1602), one story scene per shot, hard cuts only.
// The picture, chrome and captions are overlay `edu62` (./chrome.tsx) on the composition clock; the scenes are empty. Voice: narration v2
// (the user-locked EDU-EP62-VOICE-R2 track, 53.41 s) at unity; sound: the baked stem of scripts/edu-series/ep62/sound-cues.json
// (scripts/edu-series/ep62/short/sound-mix.py). Ending: the script cuts on the last word (no hold), the video ends at 1602.
const fps = 30;
if (SHOTS62.length !== 23 || SHOTS62.some(([, a], i) => a !== (i ? SHOTS62[i - 1][2] : 0)) || SHOTS62[22][2] !== TOTAL62 || TOTAL62 !== 1602) throw new Error('EDU-EP62-BOARD-R4 requires 23 contiguous shots on [0, 1602)');
const timeline: Timeline = SHOTS62.map(([, start, end]) => ({durationSec: (end - start) / fps, bg: 'none' as const, actors: [], subtitle: ''}));

export default {
  episode: 'edu-ep62',
  channel: 'edu',
  videos: [
    {format: 'short', ending: 'A_fade', endFadeSec: 0, endHoldSec: 0, captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false},
      id: 'EDU-EP62-SHORT', timeline, overlay: 'edu62',
      narration: {src: 'narration/EDU-EP62-SHORT-narration-v2.wav', amplitude: [], fps},
      audio: [{src: 'audio/edu/EDU-EP62-SHORT-draft-stem-v1.wav', volume: 1}]},
  ],
} satisfies EpisodeVideos;
