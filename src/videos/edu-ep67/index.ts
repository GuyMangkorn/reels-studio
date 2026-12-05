import {EDU67_TIMING} from '../../painted/edu67/plate';
import {assemblePaintedTimeline} from '../../scenes/assemble';
import type {EpisodeVideos, VideoDefinition} from '../types';

const fps = 30;
const cuts = EDU67_TIMING.map(([id, start, end]) => ({id, start, end}));
if (cuts.length !== 23 || cuts.at(-1)?.end !== 1530 || cuts.some(({start}, i) => start !== (i === 0 ? 0 : cuts[i - 1].end))) {
  throw new Error('EDU-EP67-BOARD-R3 requires 23 contiguous shots on [0, 1530)');
}
const plateId = (id: string) => `EDU67-${id}`;
const common = {
  format: 'short', ending: 'A_fade', endFadeSec: 0, endHoldSec: 0,
  captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false},
} as const;

// One story scene = the whole Short (23 plates, hard cuts). Captions, the channel mark and the story label are drawn by overlay `edu67` (./chrome.tsx, ./captions.ts) on the composition clock.
const timeline = assemblePaintedTimeline({clockRate: fps, precision: 4, captions: cuts.map(({start}) => ({at: start, text: ''})), cuts,
  shots: cuts.map(({id, start}) => ({at: start, cue: {shot: plateId(id)}}))});
const singleShots: VideoDefinition[] = cuts.map(({id, start, end}) => ({
  ...common,
  id: plateId(id) + '-ONLY',
  timeline: assemblePaintedTimeline({clockRate: fps, precision: 4, captions: [{at: 0, text: ''}], cuts: [{id, start: 0, end: end - start}],
    shots: [{at: 0, cue: {shot: plateId(id)}}]}),
}));

export default {
  episode: 'edu-ep67',
  channel: 'edu',
  videos: [
    // W5.3a draft cut (Editor, 5 Dec 2026): BOARD-R3, 23 plates as one timeline (hard cuts, 1530 f = 48.99 s track + the 2 s ER03 hold), the locked VOICE-R3 track x1.00 at unity,
    // the baked sound stem from scripts/edu-series/ep67/sound-cues.json (scripts/edu-series/ep67/short/sound-mix.py), captions + mark + label by overlay `edu67`.
    {...common, id: 'EDU-EP67-SHORT', timeline, overlay: 'edu67',
      narration: {src: 'narration/EDU-EP67-SHORT-narration-v3.wav', amplitude: [], fps},
      audio: [{src: 'audio/edu/EDU-EP67-SHORT-draft-stem-v1.wav', volume: 1}]},
    {...common, id: 'EDU67-W53-PLATES', timeline, overlay: 'edu67'},
    ...singleShots.map((v) => ({...v, overlay: 'edu67'})),
  ],
} satisfies EpisodeVideos;
