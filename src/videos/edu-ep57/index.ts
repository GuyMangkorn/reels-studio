import {EDU57_TIMING} from '../../painted/edu57/plate';
import {assemblePaintedTimeline} from '../../scenes/assemble';
import type {EpisodeVideos, VideoDefinition} from '../types';

const fps = 30;
const cuts = EDU57_TIMING.map(([id, start, end]) => ({id, start, end}));
if (cuts.length !== 22 || cuts.at(-1)?.end !== 1980 || cuts.some(({start}, i) => start !== (i === 0 ? 0 : cuts[i - 1].end))) {
  throw new Error('EDU-EP57-BOARD-R2 requires 22 contiguous shots on [0, 1980)');
}
const plateId = (id: string) => `EDU57-${id}`;
const common = {
  format: 'short', ending: 'A_fade', endFadeSec: 0, endHoldSec: 0,
  captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false},
} as const;

// One story scene = the whole Short (22 plates, hard cuts). Captions, the channel mark and the story label are drawn by overlay `edu57` (./chrome.tsx, ./captions.ts) on the composition clock.
const timeline = assemblePaintedTimeline({clockRate: fps, precision: 4, captions: cuts.map(({start}) => ({at: start, text: ''})), cuts,
  shots: cuts.map(({id, start}) => ({at: start, cue: {shot: plateId(id)}}))});
const singleShots: VideoDefinition[] = cuts.map(({id, start, end}) => ({
  ...common,
  id: plateId(id) + '-ONLY',
  timeline: assemblePaintedTimeline({clockRate: fps, precision: 4, captions: [{at: 0, text: ''}], cuts: [{id, start: 0, end: end - start}],
    shots: [{at: 0, cue: {shot: plateId(id)}}]}),
}));

export default {
  episode: 'edu-ep57',
  channel: 'edu',
  videos: [
    // W5.3 draft cut (Editor, 3 Dec 2026): BOARD-R2, 22 plates as one timeline (hard cuts, 1980 f), the locked VOICE-R1 track x1.00 at unity, the baked sound stem from
    // scripts/edu-series/ep57/sound-cues.json (scripts/edu-series/ep57/short/sound-mix.py), captions + mark + label by overlay `edu57`. Ending: cut on the last word, no hold.
    {...common, id: 'EDU-EP57-SHORT', timeline, overlay: 'edu57',
      narration: {src: 'narration/EDU-EP57-SHORT-narration-v1.wav', amplitude: [], fps},
      audio: [{src: 'audio/edu/EDU-EP57-SHORT-draft-stem-v1.wav', volume: 1}]},
    {...common, id: 'EDU57-W53-PLATES', timeline, overlay: 'edu57'},
    ...singleShots.map((v) => ({...v, overlay: 'edu57'})),
  ],
} satisfies EpisodeVideos;
