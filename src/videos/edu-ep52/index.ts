import {SHOTS52} from '../../painted/edu52/shots52';
import type {Timeline} from '../../scenes/types';
import type {EpisodeVideos} from '../types';

// EDU-EP52-SHORT W5.3 assembly (Editor, 29 Nov 2026): EDU-EP52-BOARD-R6, 24 shots on [0, 1869), one story scene per shot, hard cuts.
// The picture, chrome and captions are overlay `edu52` (./chrome.tsx) on the composition clock; the scenes are empty. Voice: the locked
// EDU-EP52-VOICE-R2 track at unity; sound: the baked stem of scripts/edu-series/ep52/sound-cues.json (scripts/edu-series/ep52/short/
// sound-mix.py). Ending: hold on the picture (no fade, not a loop).
const fps = 30;
if (SHOTS52.length !== 24 || SHOTS52.some(([, a], i) => a !== (i ? SHOTS52[i - 1][2] : 0)) || SHOTS52[23][2] !== 1869) throw new Error('EDU-EP52-BOARD-R6 requires 24 contiguous shots on [0, 1869)');
const timeline: Timeline = SHOTS52.map(([, start, end]) => ({durationSec: (end - start) / fps, bg: 'none' as const, actors: [], subtitle: ''}));

export default {
  episode: 'edu-ep52',
  channel: 'edu',
  videos: [
    {format: 'short', ending: 'A_fade', endFadeSec: 0, endHoldSec: 0, captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false},
      id: 'EDU-EP52-SHORT', timeline, overlay: 'edu52',
      narration: {src: 'narration/EDU-EP52-SHORT-narration-v2.wav', amplitude: [], fps},
      audio: [{src: 'audio/edu/EDU-EP52-SHORT-draft-stem-v1.wav', volume: 1}]},
  ],
} satisfies EpisodeVideos;
