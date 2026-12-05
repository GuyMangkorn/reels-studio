import {SHOTS63, TOTAL63} from '../../painted/edu63/shots63';
import type {Timeline} from '../../scenes/types';
import type {EpisodeVideos} from '../types';

// EDU-EP63-SHORT assembly (Editor, W5.3, 5 Dec 2026): EDU-EP63-BOARD-R4, 17 shots on [0, 1636), one story scene per shot, hard cuts only.
// The picture, chrome and captions are overlay `edu63` (./chrome.tsx) on the composition clock; the scenes are empty. Voice: narration v1
// (the user-locked EDU-EP63-VOICE-R1 track, 54.52 s) at unity; sound: the baked stem of scripts/edu-series/ep63/sound-cues.json
// (scripts/edu-series/ep63/short/sound-mix.py). Ending: the script cuts on the last word (no hold), the video ends at 1636.
const fps = 30;
if (SHOTS63.length !== 17 || SHOTS63.some(([, a], i) => a !== (i ? SHOTS63[i - 1][2] : 0)) || SHOTS63[16][2] !== TOTAL63 || TOTAL63 !== 1636) throw new Error('EDU-EP63-BOARD-R4 requires 17 contiguous shots on [0, 1636)');
const timeline: Timeline = SHOTS63.map(([, start, end]) => ({durationSec: (end - start) / fps, bg: 'none' as const, actors: [], subtitle: ''}));

export default {
  episode: 'edu-ep63',
  channel: 'edu',
  videos: [
    {format: 'short', ending: 'A_fade', endFadeSec: 0, endHoldSec: 0, captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false},
      id: 'EDU-EP63-SHORT', timeline, overlay: 'edu63',
      narration: {src: 'narration/EDU-EP63-SHORT-narration-v1.wav', amplitude: [], fps},
      audio: [{src: 'audio/edu/EDU-EP63-SHORT-draft-stem-v1.wav', volume: 1}]},
  ],
} satisfies EpisodeVideos;
