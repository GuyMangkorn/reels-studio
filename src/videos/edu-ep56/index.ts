import {FPS56, SHOTS56, TOTAL56} from '../../painted/edu56/shots56';
import type {Timeline} from '../../scenes/types';
import type {EpisodeVideos} from '../types';

// EDU-EP56-LONG assembly base (Boss A0, W5.2, 30 Nov 2026): EDU-EP56-BOARD-R4, 133 shots on [0, 18817) at 30 fps, one timeline scene per shot
// (render.mjs caches and pins per shot), hard cuts. The picture is overlay `edu56` (./chrome.tsx) on the composition clock; the scenes are
// empty. Editor assembly (W5.3, 30 Nov 2026): captions, A7 overlays (`Hud56`) in ./chrome.tsx; voice: the locked EDU-EP56-VOICE-R2 track at
// unity; sound: the baked stem of scripts/edu-series/ep56/sound-cues.json (scripts/edu-series/ep56/long/sound-mix.py). Ending: the 3.0 s
// hold is inside C06-S06-SH08, so the ending adds no freeze or fade here.
if (SHOTS56.length !== 133 || SHOTS56.some(([, a], i) => a !== (i ? SHOTS56[i - 1][2] : 0)) || SHOTS56[132][2] !== TOTAL56 || TOTAL56 !== 18817) throw new Error('EDU-EP56-BOARD-R4 requires 133 contiguous shots on [0, 18817)');
const timeline: Timeline = SHOTS56.map(([, start, end]) => ({durationSec: (end - start) / FPS56, bg: 'none' as const, actors: [], subtitle: ''}));

export default {
  episode: 'edu-ep56',
  channel: 'edu',
  videos: [
    {format: 'long', ending: 'A_fade', endFadeSec: 0, endHoldSec: 0, captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false},
      id: 'EDU-EP56-LONG', timeline, overlay: 'edu56',
      narration: {src: 'narration/EDU-EP56-LONG-narration-v2.wav', amplitude: [], fps: FPS56},
      audio: [{src: 'audio/edu/EDU-EP56-LONG-draft-stem-v2.wav', volume: 1}]},
  ],
} satisfies EpisodeVideos;
