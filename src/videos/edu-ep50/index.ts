import {SHOTS50, plateId} from '../../painted/edu50/poses';
import {assemblePaintedTimeline} from '../../scenes/assemble';
import type {EpisodeVideos, VideoDefinition} from '../types';

const fps = 30;
const cuts = SHOTS50.map(([id, start, end]) => ({id: id as string, start: start as number, end: end as number}));
if (cuts.length !== 20 || cuts.some((c, i) => c.start !== (i ? cuts[i - 1].end : 0)) || cuts[19].end !== 1864) throw new Error('EDU-EP50-BOARD-R2 requires 20 contiguous shots on [0, 1864)');
const common = {
  format: 'short', ending: 'A_fade', endFadeSec: 0, endHoldSec: 0,
  captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false},
} as const;

// One story scene per shot, hard cuts (the B03-SH03 dissolve is inside its plate). Captions, the channel mark and the story label are drawn by
// overlay `edu50` (./chrome.tsx, ./captions.ts) on the composition clock.
const timeline = assemblePaintedTimeline({clockRate: fps, precision: 4, captions: cuts.map(({start}) => ({at: start, text: ''})), cuts,
  shots: SHOTS50.map(([id, start]) => ({at: start, cue: {shot: plateId(id)}}))});
const singleShots: VideoDefinition[] = SHOTS50.map(([id, start, end]) => ({
  ...common,
  id: plateId(id) + '-ONLY',
  timeline: assemblePaintedTimeline({clockRate: fps, precision: 4, captions: [{at: 0, text: ''}], cuts: [{id, start: 0, end: end - start}],
    shots: [{at: 0, cue: {shot: plateId(id)}}]}),
}));

export default {
  episode: 'edu-ep50',
  channel: 'edu',
  videos: [
    // W5.3 assembly (Editor, 28 Nov 2026): BOARD-R2 20 plates, VOICE-R1 narration and the baked sound stem of sound-cues.json
    // (both built by scripts/edu-series/ep50/short/sound-mix.py), captions + mark + label by overlay `edu50`. Not a loop.
    {...common, id: 'EDU-EP50-SHORT', timeline, overlay: 'edu50',
      narration: {src: 'audio/edu/EDU-EP50-SHORT-voice-mix-v1.wav', amplitude: [], fps},
      audio: [{src: 'audio/edu/EDU-EP50-SHORT-draft-stem-v1.wav', volume: 1}]},
    ...singleShots,
  ],
} satisfies EpisodeVideos;
