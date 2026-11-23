import {assemblePaintedTimeline} from '../../scenes/assemble';
import type {EpisodeVideos, VideoDefinition} from '../types';
import {EDU38_TIMING} from './timing';

const fps = 30;
const cuts = EDU38_TIMING.map(([id, start, end]) => ({id, start, end}));
if (cuts.length !== 17 || cuts.at(-1)?.end !== 1956 || cuts.some(({start}, i) => start !== (i === 0 ? 0 : cuts[i - 1].end))) {
  throw new Error('EDU-EP38-SCENE-R1 requires 17 contiguous shots on [0, 1956)');
}
const plateId = (id: string) => `EDU38-${id}`;
const common = {
  format: 'short', ending: 'A_fade', endFadeSec: 0, endHoldSec: 0,
  captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false},
} as const;

// One story scene = the whole Short. Captions and the channel mark are drawn by overlay `edu38` (./chrome.tsx, ./captions.ts) on the composition clock.
const timeline = assemblePaintedTimeline({clockRate: fps, precision: 4, captions: cuts.map(({start}) => ({at: start, text: ''})), cuts,
  shots: cuts.map(({id, start}) => ({at: start, cue: {shot: plateId(id)}}))});
const singleShots: VideoDefinition[] = cuts.map(({id, start, end}) => ({
  ...common,
  id: plateId(id) + '-ONLY',
  timeline: assemblePaintedTimeline({clockRate: fps, precision: 4, captions: [{at: 0, text: ''}], cuts: [{id, start: 0, end: end - start}],
    shots: [{at: 0, cue: {shot: plateId(id)}}]}),
}));

export default {
  episode: 'edu-ep38',
  channel: 'edu',
  videos: [
    // W5.3 draft cut (Editor, 23 Nov 2026): SCENE-R1 17 shots as one timeline, voice lock track-A-lively-x1.05, the baked sound stem from
    // sound-cues.json (scripts/edu-series/ep38/short/sound-mix.py), captions at the EP26 size and the channel mark plus the label from frame 0 to 1955.
    // Every cut is a hard cut; UT15 ending is the last coin in the hold, then silence.
    {...common, id: 'EDU-EP38-SHORT', timeline, overlay: 'edu38',
      narration: {src: 'narration/EDU-EP38-SHORT-narration-v1.wav', amplitude: [], fps},
      audio: [{src: 'audio/edu/EDU-EP38-SHORT-draft-stem-v1.wav', volume: 1}]},
    {...common, id: 'EDU38-W53-PLATES', timeline},
    ...singleShots,
  ],
} satisfies EpisodeVideos;
