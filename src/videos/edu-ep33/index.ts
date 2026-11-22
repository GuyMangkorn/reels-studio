import {EDU33_TIMING} from '../../painted/edu33/timing';
import {assemblePaintedTimeline} from '../../scenes/assemble';
import type {EpisodeVideos, VideoDefinition} from '../types';

const fps = 30;
const cuts = EDU33_TIMING.map(([id, start, end]) => ({id, start, end}));
if (cuts.length !== 25 || cuts.at(-1)?.end !== 2380 ||
    cuts.some(({start}, i) => start !== (i === 0 ? 0 : cuts[i - 1].end))) {
  throw new Error('EDU-EP33-SS-R1 requires 25 contiguous shots on [0, 2380)');
}
const plateId = (id: string) => `EDU33-${id}`;
const common = {
  format: 'short', ending: 'A_fade', endFadeSec: 0, endHoldSec: 0,
  captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false},
} as const;

// W5.2 picture review. Editor owns the delivery composition, audio, and final caption edit.
const timeline = assemblePaintedTimeline({clockRate: fps, precision: 4, captions: cuts.map(({start}) => ({at: start, text: ''})), cuts,
  shots: cuts.map(({id, start}) => ({at: start, cue: {shot: plateId(id)}}))});
const singleShots: VideoDefinition[] = cuts.map(({id, start, end}) => ({
  ...common,
  id: plateId(id),
  timeline: assemblePaintedTimeline({clockRate: fps, precision: 4, captions: [{at: 0, text: ''}], cuts: [{id, start: 0, end: end - start}],
    shots: [{at: 0, cue: {shot: plateId(id)}}]}),
}));

export default {
  episode: 'edu-ep33',
  channel: 'edu',
  videos: [
    // W5.3 draft cut (Editor, 22 Nov 2026): SS-R1 shots as one timeline, narration r3, the baked sound stem from sound-cues.json
    // (scripts/edu-series/ep33/short/sound-mix.py, 76 cues), stroke-only captions and the label slot drawn by overlay `edu33`
    // (./chrome.tsx, ./captions.ts), channel mark @TamMaiLa on the whole clip. Every cut is a hard cut; no picture fade (UT15: the S41 tag plays G2316-G2381).
    {...common, id: 'EDU-EP33-SHORT', timeline, overlay: 'edu33',
      narration: {src: 'narration/EDU-EP33-SHORT-narration-v1.wav', amplitude: [], fps},
      audio: [{src: 'audio/edu/EDU-EP33-SHORT-draft-stem-v1.wav', volume: 1}]},
    {...common, id: 'EDU33-W52-PLATES', timeline},
    {...common, id: 'EDU33-W52-CAPTION-QA', timeline, overlay: 'edu33'},
    ...singleShots,
  ],
} satisfies EpisodeVideos;
