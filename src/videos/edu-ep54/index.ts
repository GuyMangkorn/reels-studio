import {SHOTS54} from '../../painted/edu54/shots54';
import type {Timeline} from '../../scenes/types';
import type {EpisodeVideos} from '../types';

// EDU-EP54-SHORT assembly (Editor, 29 Nov 2026): EDU-EP54-BOARD-R4, 22 shots on [0, 1792), one story scene per shot, hard cuts and
// two paper wipes. The picture, chrome, wipes and captions are overlay `edu54` (./chrome.tsx) on the composition clock; the scenes are
// empty. Voice: the locked EDU-EP54-VOICE-R4 track at unity; sound: the baked stem of scripts/edu-series/ep54/sound-cues.json
// (scripts/edu-series/ep54/short/sound-mix.py). Ending: hold on the picture (no fade, not a loop).
const fps = 30;
if (SHOTS54.length !== 22 || SHOTS54.some(([, a], i) => a !== (i ? SHOTS54[i - 1][2] : 0)) || SHOTS54[21][2] !== 1792) throw new Error('EDU-EP54-BOARD-R4 requires 22 contiguous shots on [0, 1792)');
const timeline: Timeline = SHOTS54.map(([, start, end]) => ({durationSec: (end - start) / fps, bg: 'none' as const, actors: [], subtitle: ''}));

export default {
  episode: 'edu-ep54',
  channel: 'edu',
  videos: [
    {format: 'short', ending: 'A_fade', endFadeSec: 0, endHoldSec: 0, captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false},
      id: 'EDU-EP54-SHORT', timeline, overlay: 'edu54',
      narration: {src: 'narration/EDU-EP54-SHORT-narration-v4.wav', amplitude: [], fps},
      audio: [{src: 'audio/edu/EDU-EP54-SHORT-draft-stem-v1.wav', volume: 1}]},
  ],
} satisfies EpisodeVideos;
