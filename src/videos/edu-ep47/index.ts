import {N47, plateId} from '../../painted/edu47/shot47';
import {assemblePaintedTimeline} from '../../scenes/assemble';
import type {EpisodeVideos, VideoDefinition} from '../types';

const fps = 30;
let at = 0;
const cuts = Object.entries(N47).map(([id, n]) => { const start = at; at += n; return {id, start, end: at}; });
if (cuts.length !== 18 || at !== 1641) throw new Error('EDU-EP47-BOARD-R5 requires 18 contiguous shots on [0, 1641)');
const common = {
  format: 'short', ending: 'A_fade', endFadeSec: 0, endHoldSec: 0,
  captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false},
} as const;

// One story scene per shot cut. Captions, the channel mark and the story label are drawn by overlay `edu47` (./chrome.tsx, ./captions.ts) on the composition clock.
const timeline = assemblePaintedTimeline({clockRate: fps, precision: 4, captions: cuts.map(({start}) => ({at: start, text: ''})), cuts,
  shots: cuts.map(({id, start}) => ({at: start, cue: {shot: plateId(id)}}))});
const singleShots: VideoDefinition[] = cuts.map(({id, start, end}) => ({
  ...common,
  id: plateId(id) + '-ONLY',
  timeline: assemblePaintedTimeline({clockRate: fps, precision: 4, captions: [{at: 0, text: ''}], cuts: [{id, start: 0, end: end - start}],
    shots: [{at: 0, cue: {shot: plateId(id)}}]}),
}));

export default {
  episode: 'edu-ep47',
  channel: 'edu',
  videos: [
    // W5.3 draft cut (Editor, 26 Nov 2026): BOARD-R5 18 plates (hard cuts), VOICE-R1 with the L12 ride and the baked sound stem of sound-cues.json
    // (both built by scripts/edu-series/ep47/short/sound-mix.py), captions + mark + label by overlay `edu47`.
    {...common, id: 'EDU-EP47-SHORT', timeline, overlay: 'edu47',
      narration: {src: 'audio/edu/EDU-EP47-SHORT-voice-mix-v2.wav', amplitude: [], fps},
      audio: [{src: 'audio/edu/EDU-EP47-SHORT-draft-stem-v4.wav', volume: 1}]},
    ...singleShots,
  ],
} satisfies EpisodeVideos;
