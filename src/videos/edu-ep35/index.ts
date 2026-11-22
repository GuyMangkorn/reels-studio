import {EDU35_TIMING} from '../../painted/edu35/timing';
import {edu35Shots} from '../../painted/shots/edu35';
import {assemblePaintedTimeline} from '../../scenes/assemble';
import type {EpisodeVideos, VideoDefinition} from '../types';

const fps = 30;
const cuts = EDU35_TIMING.map(([id, start, end]) => ({id, start, end}));
if (cuts.length !== 20 || cuts.at(-1)?.end !== 1693 ||
    cuts.some(({start}, i) => start !== (i === 0 ? 0 : cuts[i - 1].end))) {
  throw new Error('EDU-EP35-SCENES-R1.7 requires 20 contiguous shots on [0, 1693)');
}
const common = {
  format: 'short', ending: 'A_fade', endFadeSec: 0, endHoldSec: 0,
  captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false},
} as const;

// W5.2 picture review (Boss hard batches 1 and 2, 2026-11-22): one composition per built shot plate, `EDU35-<shot id>`, shot-local frames. The episode
// timeline and the delivery composition are added when every plate exists (the W5.2 easy batch); Editor owns them, audio and captions.
const built = new Set(edu35Shots.flatMap((s) => s.serves));
const singleShots: VideoDefinition[] = cuts.filter(({id}) => built.has(id)).map(({id, start, end}) => ({
  ...common,
  id: `EDU35-${id}`,
  timeline: assemblePaintedTimeline({clockRate: fps, precision: 4, captions: [{at: 0, text: ''}], cuts: [{id, start: 0, end: end - start}],
    shots: [{at: 0, cue: {shot: `EDU35-${id}`}}]}),
}));

// W6 draft cuts 1-2 (Editor, 22 Nov 2026): the 20 plates as one timeline (hard cuts everywhere, no picture fade), VOICE-R3.1 narration from frame 0, the baked sound stem
// (scripts/edu-series/ep35/short/sound-mix.py, 63 cues of sound-cues.json), captions and label by overlay `edu35` (./chrome.tsx, ./captions.ts).
const assemblePlates = (ranges: {id: (typeof cuts)[number]["id"]; start: number; end: number}[]) => assemblePaintedTimeline({
  clockRate: fps, precision: 4, captions: ranges.map(({start}) => ({at: start, text: ''})), cuts: ranges,
  shots: ranges.map(({id, start}) => ({at: start, cue: {shot: `EDU35-${id}`}})),
});

// Draft cut 2 (SCENES-R1.7, VOICE-R3.1): the integrated timeline runs on the R1.7 ranges, 20 plates tiling [0, 1693).
const timeline = assemblePlates(cuts);
const plates = assemblePlates(cuts);

export default {
  episode: 'edu-ep35',
  channel: 'edu',
  videos: [
    {...common, id: 'EDU-EP35-SHORT', timeline, overlay: 'edu35',
      narration: {src: 'narration/EDU-EP35-SHORT-narration-v1.wav', amplitude: [], fps},
      audio: [{src: 'audio/edu/EDU-EP35-SHORT-draft-stem-v2.wav', volume: 1}]},
    {...common, id: 'EDU35-PLATES', timeline: plates},
    {...common, id: 'EDU35-CAPTION-QA', timeline, overlay: 'edu35', overlayProps: {mark: true}},
    {...common, id: 'EDU35-CAPTION-SHADE-ONLY', timeline, overlay: 'edu35', overlayProps: {text: false}},
    ...singleShots,
  ],
} satisfies EpisodeVideos;
