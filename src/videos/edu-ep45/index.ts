import type {EpisodeVideos, VideoDefinition} from '../types';
import type {Edu45ChromeProps} from './chrome';
import {CK_TIMELINE, LOOK_PROPS, LOOK_TIMELINE} from './looks';
import {MKT_SET} from './set-mkt';
import {SPIKE_SET} from './set-spike';
import {SHORT_PROPS, SHORT_TIMELINE} from './shots';
import {CAST, SP1, SP2, SP3, SP4, SP5, SP6, SP7} from './spikes';

// EDU-EP45 feasibility spikes (Boss, 24 Nov 2026; EDU-EP45-BRIEF-R1 SP1-SP7 and the cast line-up). Compositions EDU45-*: throwaway, not the deliverable.
// The SP1 range check was rendered with the RV sample as `narration` (4.0 s, evidence in the store); the copy in public/ was removed after it.
const base = {format: 'short', ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false}} as const;
const spike = (id: string, shots: {scene: VideoDefinition['timeline'][number]}[], extra: Partial<VideoDefinition> = {}): VideoDefinition => ({...base, id, timeline: shots.map((s) => s.scene), ...extra});
const sp1: Edu45ChromeProps = {
  cards: [[0, 30, 'ถ้าความฝืดหายไป\nสิบวินาที', 0], [30, 60, 'ผ้าที่ผูกเอวอยู่\nก็ไปด้วย', 0.6], [60, 90, 'พอน้าเชิดจะวิ่งหนีหนี้', 0.5], [90, 120, 'ทุกอย่างก็ลื่นสนิท', 0.4]],
  ticks: [[0, 0], [40, 1], [80, 10]],
};
export default {
  episode: 'edu-ep45', channel: 'edu', sets: [SPIKE_SET, MKT_SET],
  videos: [
    spike('EDU45-SP1', SP1, {overlay: 'edu45', overlayProps: sp1}),
    spike('EDU45-SP1-NOCAP', SP1, {overlay: 'edu45', overlayProps: {...sp1, text: false, box: false}}),
    spike('EDU45-SP1-BOX', SP1, {overlay: 'edu45', overlayProps: {...sp1, text: false}}),
    spike('EDU45-SP1-TEXT', SP1, {overlay: 'edu45', overlayProps: {...sp1, box: false}}),
    {...base, id: 'EDU45-LOOK', timeline: LOOK_TIMELINE, overlay: 'edu45', overlayProps: LOOK_PROPS},
    {...base, id: 'EDU45-LOOK-NOCAP', timeline: LOOK_TIMELINE, overlay: 'edu45', overlayProps: {...LOOK_PROPS, text: false, box: false}},
    {...base, id: 'EDU45-CAST', timeline: CK_TIMELINE},
    // EDU-EP45-SCENES-R1 story shots on the sheet's frames (Boss groups G3, G1, G2 built; other slots blank). Editor's assembly owns narration, sound and the final captions.
    // W5.3 draft (EDU-EP45-DRAFT-R1): VOICE-R2 and the cue sheet baked by scripts/edu-series/ep45/short/sound-mix.py (voice + one bed/texture/accent stem, as EDU-EP44).
    {...base, id: 'EDU45-SHORT', timeline: SHORT_TIMELINE, overlay: 'edu45', overlayProps: SHORT_PROPS,
      narration: {src: 'narration/EDU-EP45-SHORT-narration-v1.wav', amplitude: [], fps: 30},
      audio: [{src: 'audio/edu/EDU-EP45-SHORT-draft-stem-v1.wav', volume: 1}]},
    {...base, id: 'EDU45-SHORT-NOCAP', timeline: SHORT_TIMELINE, overlay: 'edu45', overlayProps: {...SHORT_PROPS, text: false, box: false}},
    spike('EDU45-CAST-SPIKE', CAST), spike('EDU45-SP2', SP2), spike('EDU45-SP3', SP3), spike('EDU45-SP4', SP4), spike('EDU45-SP5', SP5), spike('EDU45-SP6', SP6), spike('EDU45-SP7', SP7),
  ],
} satisfies EpisodeVideos;
