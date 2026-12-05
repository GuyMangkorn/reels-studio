import {POP_FADE_OUT_FRAMES, POP_FROM_SCALE, POP_IN_FRAMES, POP_OPACITY_FRAMES, POP_RISE_PX} from '../../painted/edu26/captions26';

// EDU-EP67-SHORT caption cards (Editor, W5.3a draft cut, 5 Dec 2026): the K cards of the shot sheets in scripts/edu-series/ep67/short/shots/*.md (EDU-EP67-BOARD-R3 frames,
// EDU-EP67-VOICE-R3 line spans), already split to <= 15 base columns for CAPTION_SCALE 1.6 (81.6 px, D9). Composition frames [start, end), 30 fps; the wording is the script's
// (name บอส). A card that ends where another starts is followed (no fade); a card with a gap after it fades out over POP_FADE_OUT_FRAMES. Card K33 ends at G1470; the
// 2 s hold on Bank's face (B05-SH04, G1470-1529) has no card (ER03).
export const EP67_CAPTION_CARDS: readonly (readonly [number, number, string, string])[] = [
  [0, 38, 'แปรงข้างบันไดเลื่อน', 'K01'], [38, 81, 'ไม่ได้มีไว้ขัดรองเท้า', 'K02'],
  [90, 120, 'ไอ้หนู!', 'K03'], [120, 146, 'เอาเท้าออกจาก', 'K04'], [146, 169, 'แปรง!', 'K04b'],
  [169, 197, 'บอสขัดรองเท้า', 'K05'], [197, 237, 'กับแปรงทุกเช้า…', 'K06'], [237, 272, 'ไม่มีใครเก็บตังค์', 'K07'],
  [272, 319, 'ลุง! ผมต้องวิ้ง', 'K08'], [319, 366, 'ก่อนเจอน้องเขา!', 'K09'],
  [366, 397, 'วันจันทร์ ขาว…', 'K10'], [397, 429, 'วันอังคาร วิ้ง…', 'K11'], [429, 461, 'วันพุธ เป็นรองเท้า', 'K12'], [461, 487, 'ยางนิ่ม ๆ', 'K12b'],
  [497, 510, 'เฮ้ย!', 'K13'], [510, 530, 'ทำไมมันดูด', 'K14'], [530, 558, 'รองเท้าผม!', 'K14b'],
  [558, 586, 'เพราะข้างขั้นบันได', 'K15'], [586, 611, 'มีซอก…', 'K15b'], [611, 638, 'ขั้นมันเลื่อน', 'K16'], [638, 670, 'ผนังมันนิ่ง', 'K16b'],
  [670, 714, 'ยางนิ่ม ๆ ฝืด ๆ', 'K17'], [714, 732, 'ถูผนัง…', 'K17b'], [732, 752, 'เลยโดนลากไป', 'K18'], [752, 776, 'ทางซอก…', 'K18b'],
  [776, 796, 'พร้อมศักดิ์ศรี', 'K19'], [796, 822, 'ของบอส', 'K19b'],
  [822, 852, 'ที่อเมริกา', 'K20'], [852, 868, 'เคสรองเท้า', 'K21'], [868, 899, 'ติดบันไดเลื่อน…', 'K21b'], [899, 917, 'เกือบทั้งหมด', 'K22'], [917, 950, 'เป็นยางนิ่ม ๆ', 'K22b'],
  [950, 1030, 'คู่ที่ผมใส่อยู่เลย!', 'K23'],
  [1030, 1076, 'แปรงนี่มีไว้เตือน', 'K24'], [1076, 1105, 'ให้เท้าอยู่ห่างซอก', 'K25'], [1105, 1128, 'ต่างหาก', 'K25b'],
  [1128, 1195, 'เอ็งถูมันทุกเช้า…', 'K26'], [1195, 1252, 'นึกว่าข้าเชียร์เหรอ', 'K27'],
  [1252, 1278, 'ตั้งแต่วันนั้น', 'K28'], [1278, 1316, 'บอสยืนกลางขั้น…', 'K29'],
  [1326, 1352, 'ไอ้หนู!', 'K30'], [1352, 1379, 'เอาเท้าออกจาก', 'K31'], [1379, 1404, 'แปรง!', 'K31b'],
  [1404, 1441, 'ลุง! ผมต้องวิ้ง', 'K32'], [1441, 1470, 'ก่อนเจอน้องเขา!', 'K33'],
];
if (EP67_CAPTION_CARDS.length !== 45 || EP67_CAPTION_CARDS.some(([a, b], i) => b <= a || (i > 0 && a < EP67_CAPTION_CARDS[i - 1][1]))) throw new Error('EDU-EP67 requires 45 ordered caption cards');

/** EC05 pop-in (EP26 values); a card with no successor fades out, the card at frame 0 is at rest. Pure function of the composition frame. */
export const pose = (g: number) => {
  const card = EP67_CAPTION_CARDS.find(([start, end]) => start <= g && g < end);
  if (!card) return null;
  const [start, end] = card;
  const followed = EP67_CAPTION_CARDS.some(([s]) => s === end);
  const fadeOut = followed ? 1 : Math.min(1, (end - g) / POP_FADE_OUT_FRAMES);
  if (start === 0) return {card, opacity: 1, dy: 0, scale: 1};
  const k = g - start, e = 1 - Math.pow(1 - Math.min(1, k / POP_IN_FRAMES), 3);
  return {card, opacity: Math.min(1, (k + 1) / POP_OPACITY_FRAMES) * fadeOut, dy: (1 - e) * POP_RISE_PX, scale: POP_FROM_SCALE + (1 - POP_FROM_SCALE) * e};
};
