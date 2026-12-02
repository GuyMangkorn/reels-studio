import type {RefCard} from '../ref-photo-card';

/**
 * EDU-EP56-LONG real-photo cards RC01–RC15 (EDU-EP56-BRIEF-R4 card list; photos EDU-EP56-REFPHOTOS-R1, Boat). Anchored by narration line
 * ID + offset, so the regenerated voice moves them; Editor resolves the frames with `refCardSchedule`. Empty `src` = no card, no cue.
 * RC02 and RC15 are omitted (user choice); RC06 has no usable file (scripts/edu-series/ep56/build-notes/boss-ref-card.md).
 * RC11 is the whole three-panel research figure (two seabed frames and a specimen); RC13 rings the two xenophyophores.
 * Pill text says what the photo is; none comes from the story's dive.
 */
const src = (id: string) => `ref/edu56/${id}.jpg`;
const REAL = 'ภาพจริง';
const COLLECTED = `${REAL} · ตัวอย่างที่เก็บขึ้นมา`;
const ELSEWHERE = `${REAL} · ถ่ายที่อื่น`;
const NONE = {src: '', size: [0, 0], credit: '', licence: '', pill: REAL} as const;

export const REF_CARDS56: readonly RefCard[] = [
  {id: 'RC01', shot: 'C03-S01-SH05', line: 'L040', offsetSec: 0.5, holdSec: 3.5, slots: ['L', 'LL'], label: 'ปลาขวานเรืองแสง',
    pill: `${REAL} · จับขึ้นมาถ่ายบนเรือ`, credit: 'HulloThere', licence: 'CC BY 4.0', src: src('P03a'), size: [1000, 670]},
  {id: 'RC02', shot: 'C03-S02-SH01', line: 'L042', offsetSec: 1, holdSec: 4, slots: ['R', 'LL'], label: 'ปลาหัวใส', ...NONE},
  {id: 'RC03', shot: 'C03-S02-SH04', line: 'L045', offsetSec: 0.3, holdSec: 2.6, slots: ['L', 'R'], label: 'ไซโฟโนฟอร์',
    pill: `${REAL} · ชนิดใกล้เคียง`, credit: 'NOAA Ocean Exploration, 2025 Beyond the Blue', licence: 'PD', src: src('P05a'), size: [1000, 759]},
  {id: 'RC04', shot: 'C03-S03-SH02', line: 'L051', offsetSec: 0.5, holdSec: 4, slots: ['R', 'L'], at: [1458, 482], scale: 0.78, label: 'ฝูงคริลล์', // under the krill swarm
    pill: `${REAL} · ตัวอย่างฝูงสัตว์`, credit: 'Jamie Hall / NOAA', licence: 'PD', src: src('P07a'), size: [1000, 686]},
  {id: 'RC05', shot: 'C04-S02-SH02', line: 'L060', offsetSec: 2.5, holdSec: 3.5, slots: ['L', 'LL'], label: 'วาฬหัวทุย แม่กับลูก',
    pill: `${REAL} · ถ่ายในน้ำตื้น`, credit: 'Gabriel Barathieu', licence: 'CC BY-SA 2.0', src: src('P08a'), size: [1000, 562], whole: true, dim: true},
  {id: 'RC06', shot: 'C04-S03-SH04', line: 'L066', offsetSec: 0.3, holdSec: 3.5, slots: ['L', 'LL'], label: 'ปลาตกเบ็ด', ...NONE, dim: true},
  {id: 'RC07', shot: 'C04-S04-SH02', line: 'L069', offsetSec: 0.5, holdSec: 4.5, slots: ['L', 'LL'], at: [640, 500], label: 'ปลาตกเบ็ด ตัวผู้ติดตัวเมีย', // between Jo's face and the anglerfish
    pill: `${REAL} · ตัวอย่างพิพิธภัณฑ์`, credit: 'Andrew Butko', licence: 'CC BY-SA 3.0', src: src('P09a'), size: [1000, 424], whole: true, dim: true},
  {id: 'RC08', shot: 'C05-S01-SH05', line: 'L082', offsetSec: 1, holdSec: 4, slots: ['R', 'LL'], label: 'หิมะทะเล',
    pill: ELSEWHERE, credit: 'Ifremer (00401-51200)', licence: 'CC BY 4.0', src: src('P11a'), size: [600, 450], cropped: true, dim: true},
  {id: 'RC09', shot: 'C05-S03-SH03', line: 'L094', offsetSec: 1.5, holdSec: 4, slots: ['L', 'R'], scale: 0.72, label: 'ซากวาฬใต้ทะเล', // left of Jo
    pill: ELSEWHERE, credit: 'NOAA National Marine Sanctuaries / OET', licence: 'CC BY 2.0', src: src('P12a'), size: [1000, 562], cropped: true, dim: true},
  {id: 'RC10', shot: 'C05-S03-SH05', line: 'L096', offsetSec: 1.5, holdSec: 4, slots: ['L', 'R'], label: 'หนอนกินกระดูก', at: [400, 34], // above the worm row
    pill: COLLECTED, credit: 'Rouse et al. 2018, Zootaxa', licence: 'CC BY 3.0', src: src('P13a'), size: [960, 610], cropped: true, dim: true},
  {id: 'RC11', shot: 'C06-S01-SH05', line: 'L104', offsetSec: 1.5, holdSec: 4, slots: ['R', 'LL'], at: [1300, 320], label: 'ปลาสเนลฟิช', // right of the snailfish path
    pill: `${REAL} · จากงานวิจัย`, credit: 'Gerringer et al. 2017, Zootaxa', licence: 'CC BY 3.0', src: src('P14a'), size: [481, 639], whole: true, dim: true},
  {id: 'RC12', shot: 'C06-S02-SH03', line: 'L109', offsetSec: 0.5, holdSec: 4, slots: ['R', 'L'], at: [1400, 396], label: 'แอมฟิพอด', // clear of the amphipod's tail
    pill: COLLECTED, credit: 'Daiju Azuma', licence: 'CC BY-SA 2.5', src: src('P15a'), size: [797, 598], whole: true, dim: true},
  {id: 'RC13', shot: 'C06-S03-SH02', line: 'L115', offsetSec: 0.5, holdSec: 4, slots: ['L', 'R'], label: 'เซโนไฟโอฟอร์',
    pill: ELSEWHERE, credit: 'Mountains in the Sea 2004, NOAA OE', licence: 'CC BY 2.0', src: src('P17a'), size: [1000, 540], focus: [0.4, 0.5], cropped: true, dim: true,
    marks: [{x: 0.335, y: 0.828, r: 0.054}, {x: 0.4125, y: 0.903, r: 0.054}]},
  {id: 'RC14', shot: 'C06-S04-SH03', line: 'L119', offsetSec: 2, holdSec: 3.5, slots: ['L', 'R'], label: 'ยานเทรียสต์',
    pill: REAL, credit: 'U.S. Navy photo NH 96797', licence: 'PD', src: src('P18a'), size: [1000, 744], whole: true, dim: true},
  {id: 'RC15', shot: 'C06-S05-SH03', line: 'L123', offsetSec: 2.5, holdSec: 4.5, slots: ['L', 'R'], label: 'ถุงพลาสติกที่ก้นร่องลึก', ...NONE, dim: true},
];
