import {assemblePaintedTimeline} from '../../scenes/assemble';
import type {EpisodeVideos, VideoDefinition} from '../types';
import {EDU42_TIMING} from './timing';

const fps = 30;
const cuts = EDU42_TIMING.map(([id, start, end]) => ({id, start, end}));
if (cuts.length !== 21 || cuts.at(-1)?.end !== 1731 || cuts.some(({start}, i) => start !== (i === 0 ? 0 : cuts[i - 1].end))) {
  throw new Error('EDU-EP42-SCENE-R1 requires 21 contiguous shots on [0, 1731)');
}
const plateId = (id: string) => `EDU42-${id}`;
const common = {
  format: 'short', ending: 'A_fade', endFadeSec: 0, endHoldSec: 0,
  captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false},
} as const;

// One timeline scene per shot (cuts); captions, the channel mark and `เรื่องสมมุติ` are drawn by overlay `edu42` (./chrome.tsx, ./captions.ts) on the composition clock.
const timeline = assemblePaintedTimeline({clockRate: fps, precision: 4, captions: cuts.map(({start}) => ({at: start, text: ''})), cuts,
  shots: cuts.map(({id, start}) => ({at: start, cue: {shot: plateId(id)}}))});
const singleShots: VideoDefinition[] = cuts.map(({id, start, end}) => ({
  ...common,
  id: plateId(id) + '-ONLY',
  timeline: assemblePaintedTimeline({clockRate: fps, precision: 4, captions: [{at: 0, text: ''}], cuts: [{id, start: 0, end: end - start}],
    shots: [{at: 0, cue: {shot: plateId(id)}}]}),
}));

export default {
  episode: 'edu-ep42',
  channel: 'edu',
  videos: [
    // W5.3 draft cut (Editor, 23 Nov 2026): SCENE-R1 21 shots, voice lock track-x1.00 padded to 1731 f, the baked sound stem from sound-cues.json
    // (scripts/edu-series/ep42/short/sound-mix.py), captions at the EP26 size (stroke only) with the pop-in. Every cut is a hard cut; the 2.0 s hold carries the A6 chord.
    {...common, id: 'EDU-EP42-SHORT', timeline, overlay: 'edu42',
      narration: {src: 'narration/EDU-EP42-SHORT-narration-v1.wav', amplitude: [], fps},
      audio: [{src: 'audio/edu/EDU-EP42-SHORT-draft-stem-v1.wav', volume: 1}]},
    // Measurement twin (captions off, the mark stays): bare-plate luma in the caption band for the phone-size check (scripts/caption-zone.py).
    {...common, id: 'EDU42-W53-NOCAP', timeline, overlay: 'edu42', overlayProps: {text: false}},
    ...singleShots,
  ],
} satisfies EpisodeVideos;
