import {SHOTS53} from '../../painted/edu53/shots53';
import type {Timeline} from '../../scenes/types';
import type {EpisodeVideos} from '../types';

// EDU-EP53-SHORT W5.3 assembly (Editor, 29 Nov 2026): EDU-EP53-BOARD-R2, 21 shots on [0, 1908) (+36 f at 1616 for the sip, fixlist R5, 29 Nov 2026), one story scene per shot, hard cuts.
// The picture, chrome and captions are overlay `edu53` (./chrome.tsx) on the composition clock; the scenes are empty. Voice: the locked
// EDU-EP53-VOICE-R3 track with the phone-mic colour on L05, L16, L17, L18 (narration-v5, scripts/edu-series/ep53/short/sound-mix.py) at
// unity; sound: the baked stem of scripts/edu-series/ep53/sound-cues.json. Ending: hold on the picture (no fade, not a loop).
const fps = 30;
if (SHOTS53.length !== 21 || SHOTS53.some(([, a], i) => a !== (i ? SHOTS53[i - 1][2] : 0)) || SHOTS53[20][2] !== 1908) throw new Error('EDU-EP53-BOARD-R2 (R5 retime) requires 21 contiguous shots on [0, 1908)');
const timeline: Timeline = SHOTS53.map(([, start, end]) => ({durationSec: (end - start) / fps, bg: 'none' as const, actors: [], subtitle: ''}));

export default {
  episode: 'edu-ep53',
  channel: 'edu',
  videos: [
    {format: 'short', ending: 'A_fade', endFadeSec: 0, endHoldSec: 0, captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false},
      id: 'EDU-EP53-SHORT', timeline, overlay: 'edu53',
      narration: {src: 'narration/EDU-EP53-SHORT-narration-v5.wav', amplitude: [], fps},
      audio: [{src: 'audio/edu/EDU-EP53-SHORT-draft-stem-v3.wav', volume: 1}]},
  ],
} satisfies EpisodeVideos;
