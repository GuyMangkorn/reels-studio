import {RANGE51} from '../../painted/edu51/shot51';
import {assemblePaintedTimeline} from '../../scenes/assemble';
import type {EpisodeVideos, VideoDefinition} from '../types';

const fps = 30;
const cuts = Object.entries(RANGE51).map(([id, [start, end]]) => ({id, start, end}));
if (cuts.length !== 17 || cuts.some((c, i) => c.start !== (i ? cuts[i - 1].end : 0)) || cuts[16].end !== 1765) throw new Error('EDU-EP51-BOARD-R3 requires 17 contiguous shots on [0, 1765)');
const plateId = (id: string) => `EDU51-${id}`;
const common = {
  format: 'short', ending: 'A_fade', endFadeSec: 0, endHoldSec: 0,
  captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false},
} as const;

// One story scene per shot, hard cuts, except the 10 f dissolve into B04-SH04 [1294,1304): the plate paints over the held last frame of
// B04-SH03 (painted cue `dissolveSec`). Captions, the channel mark and the story label are drawn by overlay `edu51` (./chrome.tsx).
const timeline = assemblePaintedTimeline({clockRate: fps, precision: 4, captions: cuts.map(({start}) => ({at: start, text: ''})), cuts,
  shots: cuts.map(({id, start}) => ({at: start, cue: {shot: plateId(id), ...(id === 'B04-SH04' ? {dissolveSec: 10 / fps} : {})}}))});
const singleShots: VideoDefinition[] = cuts.map(({id, start, end}) => ({
  ...common,
  id: plateId(id) + '-ONLY',
  timeline: assemblePaintedTimeline({clockRate: fps, precision: 4, captions: [{at: 0, text: ''}], cuts: [{id, start: 0, end: end - start}],
    shots: [{at: 0, cue: {shot: plateId(id)}}]}),
}));

export default {
  episode: 'edu-ep51',
  channel: 'edu',
  videos: [
    // W5.3 assembly (Editor, 28 Nov 2026): BOARD-R3 17 plates, VOICE-R2 narration and the baked sound stem of sound-cues.json
    // (both built by scripts/edu-series/ep51/short/sound-mix.py), captions + mark + label by overlay `edu51`. Not a loop.
    {...common, id: 'EDU-EP51-SHORT', timeline, overlay: 'edu51',
      narration: {src: 'audio/edu/EDU-EP51-SHORT-voice-mix-v1.wav', amplitude: [], fps},
      audio: [{src: 'audio/edu/EDU-EP51-SHORT-draft-stem-v3.wav', volume: 1}]},
    ...singleShots,
  ],
} satisfies EpisodeVideos;
