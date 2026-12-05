import {coversVideo} from '../cover-overlay';
import type {EpisodeVideos} from '../types';
import {EDU62_COVER_STYLE, EDU62_COVERS, EDU62_PICS} from './edu-ep62';
import {EDU63_COVER_STYLE, EDU63_PICS} from './edu-ep63';
import {EDU57_COVER_STYLE, EDU57_COVERS, EDU57_PICS} from './edu-ep57';
import {EDU56_COVER_STYLE, EDU56_COVERS} from './edu-ep56';
import {EDU1_COVER_STYLE, EDU1_COVERS, EDU1_COVERS_V2} from './edu-ep01';
import {EDU2_COVER_STYLE, EDU2_COVERS, EDU2_COVERS_V2} from './edu-ep02';
import {EDU4_COVER_STYLE, EDU4_COVERS, EDU4_COVERS_V2} from './edu-ep04';
import {EDU3_COVER_STYLE, EDU3_COVERS, EDU3_COVERS_V2} from './edu-ep03';
import {EDU5_COVER_STYLE, EDU5_COVERS} from './edu-ep05';
import {EDU6_COVER_STYLE, EDU6_COVERS, EDU6_COVERS_V2, EDU6_COVERS_V3, EDU6_PICS} from './edu-ep06';
import {EDU7_COVER_STYLE, EDU7_COVERS, EDU7_PICS} from './edu-ep07';
import {EDU8_COVER_STYLE, EDU8_COVERS, EDU8_PICS} from './edu-ep08';
import {EDU11_COVER_STYLE, EDU11_COVERS, EDU11_PICS} from './edu-ep11';
import {EDU14_COVER_STYLE, EDU14_COVERS, EDU14_PICS} from './edu-ep14';
import {EDU15_COVER_STYLE, EDU15_COVERS, EDU15_COVERS_V2, EDU15_PICS} from './edu-ep15';
import {EDU9_COVER_STYLE, EDU9_COVERS, EDU9_PICS} from './edu-ep09';
import {EDU13_COVER_STYLE, EDU13_COVERS, EDU13_PICS} from './edu-ep13';
import {EDU17_COVER_STYLE, EDU17_COVERS, EDU17_PICS} from './edu-ep17';
import {EDU16_COVER_STYLE, EDU16_COVERS, EDU16_COVERS_V2, EDU16_PICS} from './edu-ep16';
import {EDU18_COVER_STYLE, EDU18_COVERS, EDU18_PICS} from './edu-ep18';
import {EDU19_COVER_STYLE, EDU19_COVER_STYLE_V2, EDU19_COVERS, EDU19_COVERS_V2, EDU19_PICS, EDU19_PICS_V2} from './edu-ep19';
import {EDU20_COVER_STYLE, EDU20_COVERS, EDU20_PICS} from './edu-ep20';
import {EDU21_COVER_STYLE, EDU21_COVERS, EDU21_PICS} from './edu-ep21';
import {EDU22_COVER_STYLE, EDU22_COVERS, EDU22_PICS} from './edu-ep22';
import {EDU26_COVER_STYLE, EDU26_COVERS, EDU26_PICS} from './edu-ep26';
import {EDU31_COVER_STYLE, EDU31_COVERS, EDU31_PICS} from './edu-ep31';
import {EDU32_COVER_STYLE, EDU32_COVERS, EDU32_PICS} from './edu-ep32';
import {EDU35_COVER_STYLE, EDU35_COVERS, EDU35_PICS} from './edu-ep35';
import {EDU33_COVER_STYLE, EDU33_COVERS, EDU33_PICS} from './edu-ep33';
import {EDU44_COVER_STYLE, EDU44_COVERS, EDU44_PICS} from './edu-ep44';
import {EDU42_COVER_STYLE, EDU42_COVERS, EDU42_PICS} from './edu-ep42';
import {EDU38_COVER_STYLE, EDU38_COVERS, EDU38_PICS} from './edu-ep38';
import {EDU47_COVER_STYLE, EDU47_COVERS, EDU47_PICS} from './edu-ep47';
import {EDU41_COVER_STYLE, EDU41_COVERS, EDU41_PICS} from './edu-ep41';
import {EDU50_COVER_STYLE, EDU50_COVERS, EDU50_PICS} from './edu-ep50';
import {EDU51_COVER_STYLE, EDU51_COVERS, EDU51_PICS} from './edu-ep51';
import {EDU48_COVER_STYLE, EDU48_COVERS, EDU48_PICS} from './edu-ep48';
import {EDU49_COVER_STYLE, EDU49_COVERS, EDU49_PICS} from './edu-ep49';
import {EG_COVER_STYLE, EG_COVERS} from './everyone-gone';
import {EG2_A_LAYOUT, EG2_A_TYPE, EG2_COVER_STYLE, EG2_COVERS} from './everyone-gone-ep02';
import {WDG_COVER_STYLE, WDG_COVERS} from './wendigo';
import {ZC2_COVER_STYLE, ZC2_COVERS} from './zombie-condo2';

/**
 * Cover candidates per deliverable (.agents/skills/cover-design/references/principles.md), kept out of the episode modules so that editing a cover
 * never changes an episode's scene keys or pins. `scripts/render.mjs <ID>` renders `<ID>-COVERS` stills beside the MP4.
 */
const covers: EpisodeVideos = {
  episode: 'covers',
  videos: [
    coversVideo('EDU-EP56-LONG', EDU56_COVERS, EDU56_COVER_STYLE, 'long'),
    coversVideo('WDG-EP01-SHORT', WDG_COVERS, WDG_COVER_STYLE),
    coversVideo('EG-EP01-SHORT', EG_COVERS, EG_COVER_STYLE),
    coversVideo('ZCONDO2-SHORT-TH', ZC2_COVERS, ZC2_COVER_STYLE),
    coversVideo('EG-EP02-SHORT', EG2_COVERS, EG2_COVER_STYLE),
    coversVideo('EG-EP02-SHORT-A-TYPE', EG2_A_TYPE, EG2_COVER_STYLE),
    coversVideo('EG-EP02-SHORT-A-LAYOUT', EG2_A_LAYOUT, EG2_COVER_STYLE),
    coversVideo('EDU-EP01-SHORT', EDU1_COVERS, EDU1_COVER_STYLE),
    coversVideo('EDU-EP01-SHORT-V2', EDU1_COVERS_V2, EDU1_COVER_STYLE),
    coversVideo('EDU-EP02-SHORT', EDU2_COVERS, EDU2_COVER_STYLE),
    coversVideo('EDU-EP02-SHORT-V2', EDU2_COVERS_V2, EDU2_COVER_STYLE),
    coversVideo('EDU-EP04-SHORT', EDU4_COVERS, EDU4_COVER_STYLE),
    coversVideo('EDU-EP04-SHORT-V2', EDU4_COVERS_V2, EDU4_COVER_STYLE),
    coversVideo('EDU-EP03-SHORT', EDU3_COVERS, EDU3_COVER_STYLE),
    coversVideo('EDU-EP03-SHORT-V2', EDU3_COVERS_V2, EDU3_COVER_STYLE),
    coversVideo('EDU-EP05-SHORT', EDU5_COVERS, EDU5_COVER_STYLE),
    coversVideo('EDU-EP06-SHORT', EDU6_COVERS, EDU6_COVER_STYLE),
    coversVideo('EDU-EP06-SHORT-V2', EDU6_COVERS_V2, EDU6_COVER_STYLE),
    coversVideo('EDU-EP06-SHORT-PIC', EDU6_PICS, EDU6_COVER_STYLE),
    coversVideo('EDU-EP06-SHORT-V3', EDU6_COVERS_V3, EDU6_COVER_STYLE),
    coversVideo('EDU-EP07-SHORT-PIC', EDU7_PICS, EDU7_COVER_STYLE),
    coversVideo('EDU-EP07-SHORT', EDU7_COVERS, EDU7_COVER_STYLE),
    coversVideo('EDU-EP08-SHORT-PIC', EDU8_PICS, EDU8_COVER_STYLE),
    coversVideo('EDU-EP08-SHORT', EDU8_COVERS, EDU8_COVER_STYLE),
    coversVideo('EDU-EP11-SHORT-PIC', EDU11_PICS, EDU11_COVER_STYLE),
    coversVideo('EDU-EP11-SHORT', EDU11_COVERS, EDU11_COVER_STYLE),
    coversVideo('EDU-EP09-SHORT-PIC', EDU9_PICS, EDU9_COVER_STYLE),
    coversVideo('EDU-EP09-SHORT', EDU9_COVERS, EDU9_COVER_STYLE),
    coversVideo('EDU-EP14-SHORT-PIC', EDU14_PICS, EDU14_COVER_STYLE),
    coversVideo('EDU-EP14-SHORT', EDU14_COVERS, EDU14_COVER_STYLE),
    coversVideo('EDU-EP15-SHORT-PIC', EDU15_PICS, EDU15_COVER_STYLE),
    coversVideo('EDU-EP15-SHORT', EDU15_COVERS, EDU15_COVER_STYLE),
    coversVideo('EDU-EP15-SHORT-V2', EDU15_COVERS_V2, EDU15_COVER_STYLE),
    coversVideo('EDU-EP13-SHORT-PIC', EDU13_PICS, EDU13_COVER_STYLE),
    coversVideo('EDU-EP13-SHORT', EDU13_COVERS, EDU13_COVER_STYLE),
    coversVideo('EDU-EP17-SHORT-PIC', EDU17_PICS, EDU17_COVER_STYLE),
    coversVideo('EDU-EP17-SHORT', EDU17_COVERS, EDU17_COVER_STYLE),
    coversVideo('EDU-EP16-SHORT-PIC', EDU16_PICS, EDU16_COVER_STYLE),
    coversVideo('EDU-EP16-SHORT', EDU16_COVERS, EDU16_COVER_STYLE),
    coversVideo('EDU-EP16-SHORT-V2', EDU16_COVERS_V2, EDU16_COVER_STYLE),
    coversVideo('EDU-EP18-SHORT-PIC', EDU18_PICS, EDU18_COVER_STYLE),
    coversVideo('EDU-EP18-SHORT', EDU18_COVERS, EDU18_COVER_STYLE),
    coversVideo('EDU-EP19-SHORT-PIC', EDU19_PICS, EDU19_COVER_STYLE),
    coversVideo('EDU-EP21-SHORT-PIC', EDU21_PICS, EDU21_COVER_STYLE),
    coversVideo('EDU-EP21-SHORT', EDU21_COVERS, EDU21_COVER_STYLE),
    coversVideo('EDU-EP22-SHORT-PIC', EDU22_PICS, EDU22_COVER_STYLE),
    coversVideo('EDU-EP22-SHORT', EDU22_COVERS, EDU22_COVER_STYLE),
    coversVideo('EDU-EP32-SHORT-PIC', EDU32_PICS, EDU32_COVER_STYLE),
    coversVideo('EDU-EP32-SHORT', EDU32_COVERS, EDU32_COVER_STYLE),
    coversVideo('EDU-EP33-SHORT-PIC', EDU33_PICS, EDU33_COVER_STYLE),
    coversVideo('EDU-EP33-SHORT', EDU33_COVERS, EDU33_COVER_STYLE),
    coversVideo('EDU-EP38-SHORT-PIC', EDU38_PICS, EDU38_COVER_STYLE),
    coversVideo('EDU-EP38-SHORT', EDU38_COVERS, EDU38_COVER_STYLE),
    coversVideo('EDU-EP42-SHORT-PIC', EDU42_PICS, EDU42_COVER_STYLE),
    coversVideo('EDU-EP42-SHORT', EDU42_COVERS, EDU42_COVER_STYLE),
    coversVideo('EDU-EP26-SHORT-PIC', EDU26_PICS, EDU26_COVER_STYLE),
    coversVideo('EDU-EP26-SHORT', EDU26_COVERS, EDU26_COVER_STYLE),
    coversVideo('EDU-EP31-SHORT-PIC', EDU31_PICS, EDU31_COVER_STYLE),
    coversVideo('EDU-EP31-SHORT', EDU31_COVERS, EDU31_COVER_STYLE),
    coversVideo('EDU-EP20-SHORT-PIC', EDU20_PICS, EDU20_COVER_STYLE),
    coversVideo('EDU-EP20-SHORT', EDU20_COVERS, EDU20_COVER_STYLE),
    coversVideo('EDU-EP19-SHORT', EDU19_COVERS, EDU19_COVER_STYLE),
    coversVideo('EDU-EP19-SHORT-V2-PIC', EDU19_PICS_V2, EDU19_COVER_STYLE),
    coversVideo('EDU-EP19-SHORT-V2', EDU19_COVERS_V2, EDU19_COVER_STYLE_V2),
    coversVideo('EDU-EP35-SHORT-PIC', EDU35_PICS, EDU35_COVER_STYLE),
    coversVideo('EDU-EP35-SHORT', EDU35_COVERS, EDU35_COVER_STYLE),
    coversVideo('EDU-EP44-SHORT-PIC', EDU44_PICS, EDU44_COVER_STYLE),
    coversVideo('EDU-EP44-SHORT', EDU44_COVERS, EDU44_COVER_STYLE),
    coversVideo('EDU-EP47-SHORT-PIC', EDU47_PICS, EDU47_COVER_STYLE),
    coversVideo('EDU-EP47-SHORT', EDU47_COVERS, EDU47_COVER_STYLE),
    coversVideo('EDU-EP41-SHORT-PIC', EDU41_PICS, EDU41_COVER_STYLE),
    coversVideo('EDU-EP41-SHORT', EDU41_COVERS, EDU41_COVER_STYLE),
    coversVideo('EDU-EP48-SHORT-PIC', EDU48_PICS, EDU48_COVER_STYLE),
    coversVideo('EDU-EP48-SHORT', EDU48_COVERS, EDU48_COVER_STYLE),
    coversVideo('EDU-EP49-SHORT-PIC', EDU49_PICS, EDU49_COVER_STYLE),
    coversVideo('EDU-EP49-SHORT', EDU49_COVERS, EDU49_COVER_STYLE),
    {...coversVideo('EDU-EP50-SHORT-PIC', EDU50_PICS, EDU50_COVER_STYLE), chrome: {channelLabel: '', progressBar: false}},
    {...coversVideo('EDU-EP50-SHORT', EDU50_COVERS, EDU50_COVER_STYLE), chrome: {channelLabel: '', progressBar: false}},
    {...coversVideo('EDU-EP51-SHORT-PIC', EDU51_PICS, EDU51_COVER_STYLE), chrome: {channelLabel: '', progressBar: false}},
    {...coversVideo('EDU-EP51-SHORT', EDU51_COVERS, EDU51_COVER_STYLE), chrome: {channelLabel: '', progressBar: false}},
    {...coversVideo('EDU-EP57-SHORT-PIC', EDU57_PICS, EDU57_COVER_STYLE), chrome: {channelLabel: '', progressBar: false}},
    {...coversVideo('EDU-EP57-SHORT', EDU57_COVERS, EDU57_COVER_STYLE), chrome: {channelLabel: '', progressBar: false}},
    {...coversVideo('EDU-EP62-SHORT-PIC', EDU62_PICS, EDU62_COVER_STYLE), chrome: {channelLabel: '', progressBar: false}},
    {...coversVideo('EDU-EP62-SHORT', EDU62_COVERS, EDU62_COVER_STYLE), chrome: {channelLabel: '', progressBar: false}},
    {...coversVideo('EDU-EP63-SHORT-PIC', EDU63_PICS, EDU63_COVER_STYLE), chrome: {channelLabel: '', progressBar: false}},
    // User-requested NAT-EP02 style try (D1 sticker, D2 comic, D3 ink), not the edu pick 2: edu-ep63-nat-style.tsx
    {id: 'EDU-EP63-SHORT-NATSTYLE-COVERS', format: 'short', timeline: Array.from({length: 6}, () => ({durationSec: 1, bg: 'none' as const, actors: [], subtitle: ''})), ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, overlay: 'edu63-cover-styles', chrome: {channelLabel: '', progressBar: false}},
  ],
};
export default covers;
