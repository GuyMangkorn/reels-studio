import {EDU44_TIMING} from '../../painted/edu44/plate';
import {assemblePaintedTimeline} from '../../scenes/assemble';
import type {EpisodeVideos, VideoDefinition} from '../types';

const fps = 30;
const cuts = EDU44_TIMING.map(([id, start, end]) => ({id, start, end}));
if (cuts.length !== 21 || cuts.at(-1)?.end !== 1752 || cuts.some(({start}, i) => start !== (i === 0 ? 0 : cuts[i - 1].end))) {
  throw new Error('EDU-EP44-SCENE-R1 requires 21 contiguous shots on [0, 1752)');
}
const plateId = (id: string) => `EDU44-${id}`;
const common = {
  format: 'short', ending: 'A_fade', endFadeSec: 0, endHoldSec: 0,
  captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false},
} as const;

// One story scene = the whole Short. Captions, the channel mark and the story label are drawn by overlay `edu44` (./chrome.tsx, ./captions.ts) on the composition clock.
const timeline = assemblePaintedTimeline({clockRate: fps, precision: 4, captions: cuts.map(({start}) => ({at: start, text: ''})), cuts,
  shots: cuts.map(({id, start}) => ({at: start, cue: {shot: plateId(id)}}))});
const singleShots: VideoDefinition[] = cuts.map(({id, start, end}) => ({
  ...common,
  id: plateId(id) + '-ONLY',
  timeline: assemblePaintedTimeline({clockRate: fps, precision: 4, captions: [{at: 0, text: ''}], cuts: [{id, start: 0, end: end - start}],
    shots: [{at: 0, cue: {shot: plateId(id)}}]}),
}));

export default {
  episode: 'edu-ep44',
  channel: 'edu',
  videos: [
    // W5.3 draft cut (Editor, 24 Nov 2026): SCENE-R1 21 plates as one timeline (hard cuts), the voice-lock track x0.95 with the PA treatment on MC L00 and L13,
    // the baked sound stem from sound-cues.json (scripts/edu-series/ep44/short/sound-mix.py), captions + EC02 box + mark + label by overlay `edu44`.
    {...common, id: 'EDU-EP44-SHORT', timeline, overlay: 'edu44',
      narration: {src: 'narration/EDU-EP44-SHORT-narration-v1.wav', amplitude: [], fps},
      audio: [{src: 'audio/edu/EDU-EP44-SHORT-draft-stem-v1.wav', volume: 1}]},
    {...common, id: 'EDU44-W53-PLATES', timeline},
    ...singleShots,
  ],
} satisfies EpisodeVideos;
