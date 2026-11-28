import {SHOTS49, rangeOf, plateId, type Shot49} from '../../painted/edu49/shot49';
import {edu49Shots} from '../../painted/shots/edu49';
import {assemblePaintedTimeline} from '../../scenes/assemble';
import type {EpisodeVideos, VideoDefinition} from '../types';

// EDU-EP49-SHORT (BOARD-R2, durationFrames 1673): the assembled video (W5.3) plus one `EDU49-<shot>-ONLY` video per plate, taken from
// ../../painted/shots/edu49.ts.
const fps = 30;
const cuts = SHOTS49.map(([id, start, end]) => ({id, start, end}));
if (cuts.length !== 17 || cuts.some((c, i) => c.start !== (i ? cuts[i - 1].end : 0)) || cuts[16].end !== 1673) throw new Error('EDU-EP49-BOARD-R2 requires 17 contiguous shots on [0, 1673)');
// One story scene per shot, hard cuts. Captions, the channel mark and the story label are drawn by overlay `edu49` (./chrome.tsx).
const timeline = assemblePaintedTimeline({clockRate: fps, precision: 4, captions: cuts.map(({start}) => ({at: start, text: ''})), cuts,
  shots: cuts.map(({id, start}) => ({at: start, cue: {shot: plateId(id)}}))});
const singleShots: VideoDefinition[] = edu49Shots.map((plate) => {
  const id = plate.serves[0] as Shot49, {n} = rangeOf(id);
  return {
    format: 'short', ending: 'A_fade', endFadeSec: 0, endHoldSec: 0,
    captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false},
    id: plateId(id) + '-ONLY',
    timeline: assemblePaintedTimeline({clockRate: fps, precision: 4, captions: [{at: 0, text: ''}], cuts: [{id, start: 0, end: n}],
      shots: [{at: 0, cue: {shot: plateId(id)}}]}),
  };
});

export default {
  episode: 'edu-ep49',
  channel: 'edu',
  videos: [
    // W5.3 assembly (Editor): VOICE-R1 with the L15 ride and the baked sound stem of sound-cues.json (EDU-EP49-CUES-R1), both built by
    // scripts/edu-series/ep49/short/sound-mix.py.
    {format: 'short', ending: 'A_fade', endFadeSec: 0, endHoldSec: 0, captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false},
      id: 'EDU-EP49-SHORT', timeline, overlay: 'edu49',
      narration: {src: 'audio/edu/EDU-EP49-SHORT-voice-mix-v1.wav', amplitude: [], fps},
      audio: [{src: 'audio/edu/EDU-EP49-SHORT-draft-stem-v1.wav', volume: 1}]},
    ...singleShots,
  ],
} satisfies EpisodeVideos;
