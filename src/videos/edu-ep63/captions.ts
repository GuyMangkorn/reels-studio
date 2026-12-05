import {POP_FADE_OUT_FRAMES, POP_FROM_SCALE, POP_IN_FRAMES, POP_OPACITY_FRAMES, POP_RISE_PX} from '../../painted/edu26/captions26';

// EDU-EP63-SHORT caption cards (Editor, W5.3, 5 Dec 2026; EDU-EP63-BOARD-R4 K01-K31 ranges, EDU-EP63-SCRIPT-R1 wording, VOICE-R1).
// Composition frames [start, end); the ranges are contiguous as the board gives them (each card replaces the one before at once, the last fades out).
// A "\n" is an authored two-line break at a word boundary (EC04, checked with scripts/caption-breaks.mjs); no card changes the spoken wording.
export const EP63_CAPTION_CARDS: readonly (readonly [number, number, string, string])[] = [
  [0, 56, 'ชักโครกอยู่แค่คืบ…', 'K01'], [56, 109, 'แต่ก้นไปไม่ถึง', 'K02'], [109, 173, 'โอ๊ย!\nเมื่อวานยังไม่ปวดเลย!', 'K03'],
  [173, 213, 'เมื่อวาน ป๋องสควอต', 'K04'], [213, 271, 'ข้างเจ๊หมวยวัยหกสิบ', 'K05'], [271, 336, 'ร้อยทีไม่ปวดเลยเจ๊!', 'K06'], [336, 421, 'กรดแลคติกผมไม่มี!', 'K07'],
  [421, 512, 'จ้า…\nพรุ่งนี้มาเล่าใหม่นะลูก', 'K08'], [512, 569, 'เช้านี้ ป๋องนั่งชักโครก', 'K09'], [569, 606, 'ต้องโหนเชือก', 'K10'],
  [606, 634, 'วันที่สาม', 'K11'], [634, 685, 'เดินถอยหลังลงบันได', 'K12'], [685, 762, 'โอ๊ย…\nกรดแลคติกตีกลับ!', 'K13'],
  [762, 804, 'ไม่ใช่กรดแลคติกหรอก…', 'K14'], [804, 853, 'มันหมดตั้งแต่\nวันแรกแล้ว', 'K15'], [853, 886, 'ท่าที่ไม่คุ้น', 'K16'],
  [886, 931, 'ทำให้กล้าม\nเสียหายจิ๋ว ๆ', 'K17'], [931, 971, 'ระดับเส้นใย', 'K18'], [971, 1029, 'โดยเฉพาะตอน\nค่อย ๆ ย่อลง…', 'K19'], [1029, 1070, 'ไม่ใช่ตอนดันขึ้น', 'K20'],
  [1070, 1123, 'ร่างกายส่งทีมซ่อมมา…', 'K21'], [1123, 1158, 'แล้วบวมกับ\nอักเสบเบา ๆ', 'K22'], [1158, 1191, 'ก็ทำให้เจ็บ', 'K23'],
  [1191, 1232, 'กว่าจะบวมจนเจ็บสุด…', 'K24'], [1232, 1283, 'ก็วันที่สองสามโน่น', 'K25'], [1283, 1339, 'ครั้งแรกก็งี้แหละลูก…', 'K26'], [1339, 1414, 'รอบหน้า\nปวดน้อยลงเยอะ', 'K27'],
  [1414, 1450, 'อาทิตย์ต่อมา…', 'K28'], [1450, 1512, 'ร้อยทีไม่ปวดเลย!', 'K29'], [1512, 1578, 'กรดแลคติกกลัวผมแล้ว!', 'K30'], [1578, 1636, 'ซึ่ง…\nก็ยังไม่ใช่กรดแลคติกอยู่ดี', 'K31'],
];
if (EP63_CAPTION_CARDS.length !== 31 || EP63_CAPTION_CARDS.some(([a, b], i) => b <= a || a !== (i ? EP63_CAPTION_CARDS[i - 1][1] : 0)) || EP63_CAPTION_CARDS[30][1] !== 1636) throw new Error('EDU-EP63-BOARD-R4 requires 31 contiguous caption cards K01-K31 on [0, 1636)');

/** EC05 pop-in (EP26 values); a card with no successor fades out, the card at frame 0 is at rest. Pure function of the composition frame. */
export const pose = (g: number) => {
  const card = EP63_CAPTION_CARDS.find(([start, end]) => start <= g && g < end);
  if (!card) return null;
  const [start, end] = card;
  const followed = EP63_CAPTION_CARDS.some(([s]) => s === end);
  const fadeOut = followed ? 1 : Math.min(1, (end - g) / POP_FADE_OUT_FRAMES);
  if (start === 0) return {card, opacity: 1, dy: 0, scale: 1};
  const k = g - start, e = 1 - Math.pow(1 - Math.min(1, k / POP_IN_FRAMES), 3);
  return {card, opacity: Math.min(1, (k + 1) / POP_OPACITY_FRAMES) * fadeOut, dy: (1 - e) * POP_RISE_PX, scale: POP_FROM_SCALE + (1 - POP_FROM_SCALE) * e};
};
