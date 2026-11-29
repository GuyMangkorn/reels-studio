import {POP_FADE_OUT_FRAMES, POP_FROM_SCALE, POP_IN_FRAMES, POP_OPACITY_FRAMES, POP_RISE_PX} from '../../painted/edu26/captions26';
import {rangeOf, type Shot52} from '../../painted/edu52/shots52';

// EDU-EP52-SHORT caption cards (Editor, W5.3, 29 Nov 2026; EDU-EP52-BOARD-R6 VO windows, EDU-EP52-SCRIPT-R2 wording, VOICE-R2).
// Written shot-local [shot, from, to, card ID, text]; long board cards are split at the voice anchors (a/b). A "\n" is an authored
// two-line break (EC04). No card shortens or changes the spoken wording.
const LOCAL: [Shot52, number, number, string, string][] = [
  ['B01-SH01', 0, 53, 'K01', 'ทำไมกินกาแฟ\nแล้วปวดอึ…'],
  ['B01-SH02', 0, 41, 'K02', 'แค่ไม่กี่อึกเอง'],
  ['B01-SH03', 0, 20, 'K03', 'ทั้งที่กาแฟ'],
  ['B01-SH03', 20, 73, 'K04', 'ยังไปไม่ถึง\nลำไส้ใหญ่เลย'],
  ['B02-SH01', 0, 56, 'K05', 'นนท์ ซื้อกาแฟดำเย็น'],
  ['B02-SH01', 56, 93, 'K06', 'ขึ้นแท็กซี่'],
  ['B02-SH01a', 0, 31, 'K06a-a', 'สีลมครับพี่…'],
  ['B02-SH01a', 31, 64, 'K06a-b', 'ประชุมเก้าโมง'],
  ['B02-SH02', 0, 36, 'K07', 'จิบไปสองอึก…'],
  ['B02-SH02', 36, 88, 'K08', 'ท้องขอเรียก\nประชุมด่วนก่อน'],
  ['B02-SH03', 0, 20, 'K09-a', 'พี่ครับ…'],
  ['B02-SH03', 20, 61, 'K09-b', 'ไฟแดงนี้กี่วิ'],
  ['B02-SH04', 0, 58, 'K10', 'ร้อยแปดสิบครับ'],
  ['B02-SH05', 0, 74, 'K11', 'ผมอั้นไม่ถึงสามสิบ'],
  ['B02-SH05a', 0, 58, 'K11a', 'รถผมเพิ่งล้างนะครับ'],
  ['B03-SH01', 0, 36, 'K12-a', 'บางคน กินกาแฟ'],
  ['B03-SH01', 36, 67, 'K12-b', 'ไปแค่สี่นาที'],
  ['B03-SH01', 67, 116, 'K13', 'ลำไส้ใหญ่ก็บีบแล้ว'],
  ['B03-SH02', 0, 37, 'K14', 'กาแฟลงกระเพาะปุ๊บ…'],
  ['B03-SH03', 0, 40, 'K15-a', 'ก็มีสัญญาณวิ่ง'],
  ['B03-SH03', 40, 66, 'K15-b', 'ไปบอกลำไส้ใหญ่'],
  ['B03-SH03', 66, 98, 'K16', 'ว่าเคลียร์ทางได้'],
  ['B03-SH03a', 0, 76, 'K16a', 'เมื่อวานกินอะไรมาครับ'],
  ['B03-SH03b', 0, 47, 'K16b-a', 'ข้าวมันไก่…'],
  ['B03-SH03b', 47, 86, 'K16b-b', 'ทำไมครับ'],
  ['B03-SH04', 0, 31, 'K17', 'ของที่จะออกมา'],
  ['B03-SH04', 31, 79, 'K18', 'ไม่ใช่กาแฟแก้วนี้หรอก…'],
  ['B03-SH04', 79, 123, 'K19', 'จานเมื่อวานนั่นแหละ'],
  ['B04-SH02', 0, 31, 'K21-a', 'วันรุ่งขึ้น'],
  ['B04-SH02', 31, 72, 'K21-b', 'นนท์เปลี่ยนเป็นดีแคฟ'],
  ['B04-SH03', 0, 60, 'K22-a', 'ไม่มีคาเฟอีน…'],
  ['B04-SH03', 60, 104, 'K22-b', 'ไม่มีปัญหา…'],
  ['B04-SH03', 104, 128, 'K22a-a', 'ท้องจ๋า'],
  ['B04-SH03', 128, 170, 'K22a-b', 'คุยกันดี ๆ นะ'],
  ['B04-SH04', 0, 64, 'K23', 'แต่ท้องนนท์\nไม่ได้อ่านฉลาก'],
  ['B04-SH04a', 0, 36, 'K23a-a', 'ไม่จริง…'],
  ['B04-SH04a', 36, 77, 'K23a-b', 'นี่ดีแคฟนะ'],
  ['B04-SH05', 0, 40, 'K24', 'ไม่ใช่แค่คาเฟอีนนะ…'],
  ['B04-SH05', 40, 78, 'K25', 'บางคนกินดีแคฟ'],
  ['B04-SH05', 78, 127, 'K26', 'ลำไส้ใหญ่\nก็บีบเหมือนกัน'],
  ['B05-SH01a', 0, 38, 'K27a', 'พี่ครับ ไฟแดงนี้…'],
  ['B05-SH02', 0, 14, 'K28', 'ร้อยแปดสิบ…'],
  ['B05-SH02', 14, 61, 'K29', 'เหมือนเมื่อวานครับ'],
];

/** Cards in composition frames [start, end), 30 fps: [start, end, text, card ID]. */
export const EP52_CAPTION_CARDS: readonly (readonly [number, number, string, string])[] = LOCAL.map(([shot, from, to, id, text]) => {
  const {start} = rangeOf(shot);
  return [start + from, start + to, text, id] as const;
});

/** EC05 pop-in (EP26 values); a card with no successor fades out, the card at frame 0 is at rest. Pure function of the composition frame. */
export const pose = (g: number) => {
  const card = EP52_CAPTION_CARDS.find(([start, end]) => start <= g && g < end);
  if (!card) return null;
  const [start, end] = card;
  const followed = EP52_CAPTION_CARDS.some(([s]) => s === end);
  const fadeOut = followed ? 1 : Math.min(1, (end - g) / POP_FADE_OUT_FRAMES);
  if (start === 0) return {card, opacity: 1, dy: 0, scale: 1};
  const k = g - start, e = 1 - Math.pow(1 - Math.min(1, k / POP_IN_FRAMES), 3);
  return {card, opacity: Math.min(1, (k + 1) / POP_OPACITY_FRAMES) * fadeOut, dy: (1 - e) * POP_RISE_PX, scale: POP_FROM_SCALE + (1 - POP_FROM_SCALE) * e};
};
