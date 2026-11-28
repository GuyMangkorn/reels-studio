import {N41, plateId} from '../../painted/edu41/shot41';
import {assemblePaintedTimeline} from '../../scenes/assemble';
import type {EpisodeVideos, VideoDefinition} from '../types';

const fps = 30;
let at = 0;
const cuts = Object.entries(N41).map(([id, n]) => { const start = at; at += n; return {id, start, end: at}; });
if (cuts.length !== 23 || at !== 1887) throw new Error('EDU-EP41-BOARD-R2.1 requires 23 contiguous shots on [0, 1887)');
const common = {
  format: 'short', ending: 'A_fade', endFadeSec: 0, endHoldSec: 0,
  captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false},
} as const;

// One story scene per shot cut. Captions, the channel mark and the story label are drawn by overlay `edu41` (./chrome.tsx, ./captions.ts) on the composition clock.
const timeline = assemblePaintedTimeline({clockRate: fps, precision: 4, captions: cuts.map(({start}) => ({at: start, text: ''})), cuts,
  shots: cuts.map(({id, start}) => ({at: start, cue: {shot: plateId(id)}}))});
const singleShots: VideoDefinition[] = cuts.map(({id, start, end}) => ({
  ...common,
  id: plateId(id) + '-ONLY',
  timeline: assemblePaintedTimeline({clockRate: fps, precision: 4, captions: [{at: 0, text: ''}], cuts: [{id, start: 0, end: end - start}],
    shots: [{at: 0, cue: {shot: plateId(id)}}]}),
}));

export default {
  episode: 'edu-ep41',
  channel: 'edu',
  videos: [
    // W5.3 draft cut (Editor, 28 Nov 2026): BOARD-R2.1 23 plates (hard cuts), VOICE-R1 as dual-mono and the baked sound stem of sound-cues.json
    // (both built by scripts/edu-series/ep41/short/sound-mix.py), captions + mark + label by overlay `edu41`.
    {...common, id: 'EDU-EP41-SHORT', timeline, overlay: 'edu41',
      narration: {src: 'audio/edu/EDU-EP41-SHORT-voice-mix-v1.wav', amplitude: [], fps},
      audio: [{src: 'audio/edu/EDU-EP41-SHORT-draft-stem-v1.wav', volume: 1}]},
    ...singleShots,
  ],
} satisfies EpisodeVideos;
