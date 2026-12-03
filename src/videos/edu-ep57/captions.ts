import {POP_FADE_OUT_FRAMES, POP_FROM_SCALE, POP_IN_FRAMES, POP_OPACITY_FRAMES, POP_RISE_PX} from '../../painted/edu26/captions26';

// EDU-EP57-SHORT caption cards (Editor, W5.3 draft cut, 3 Dec 2026; EDU-EP57-SCRIPT-R1 K01-K32 wording, EDU-EP57-VOICE-R1 line spans and word onsets in
// scripts/edu-series/ep57/short/voice-measure.json, EDU-EP57-BOARD-R2 shot cuts). Composition frames [start, end), 30 fps. A "\n" is an authored break at a word boundary
// (scripts/caption-breaks.mjs). Shorter cards than the script's K list: K04, K13, K18, K21, K30, K32 are split at the speech pauses (suffix a/b); the wording is unchanged.
// Cards that end at a shot cut stop 0-3 f before it; cards after a pause start at the word. The last card runs past the last frame on purpose: the video cuts on the last
// word ("กล่อง", f1979) with no fade and no hold (user decision, delivery.md).
export const EP57_CAPTION_CARDS: readonly (readonly [number, number, string, string])[] = [
  [0, 44, 'น้ำเปล่าทั้งถัง…', 'K01'], [44, 92, 'แพ้นมกล่องเดียว', 'K02'],
  [98, 150, 'พริกสิบเม็ด', 'K03'], [150, 199, 'หมดจานก่อนได้ทอง…', 'K04a'], [199, 228, 'เริ่ม!', 'K04b'],
  [234, 322, 'ฝั่งซ้าย ไมค์\nตัวเท่าตู้เย็น…', 'K05'], [326, 372, 'ฝั่งขวา ยายทอง', 'K06'], [381, 424, 'ตัวเท่าถังน้ำ\nของไมค์', 'K07'],
  [430, 477, 'นมเด็กเหรอยาย?', 'K08'], [483, 538, 'ผมมีน้ำทั้งถัง!', 'K09'],
  [544, 618, 'อึก อึก… หายแล้ว!', 'K10'], [631, 670, 'เอ๊ะ ไม่หาย!', 'K11'],
  [676, 706, 'เพราะความเผ็ด\nของพริก', 'K12'], [706, 745, 'ละลายในน้ำมัน', 'K13a'], [745, 782, 'ไม่ละลายในน้ำ…', 'K13b'], [782, 832, 'น้ำเปล่า\nเลยล้างไม่ออก', 'K14'],
  [839, 885, 'แต่ไมค์แก้ปัญหา\nแบบไมค์…', 'K15'], [889, 938, 'ซดเพิ่มอีกสามขัน', 'K16'],
  [945, 1010, 'ร้อนไปถึงหู\nแล้วครับ!', 'K17'],
  [1017, 1050, 'ส่วนยายทอง…', 'K18a'], [1053, 1101, 'คำนึง จิบนมที…', 'K18b'], [1104, 1155, 'เหมือนนั่งดู\nละครหลังข่าว', 'K19'],
  [1161, 1192, 'ยาย! เอาน้ำผมมั้ย?', 'K20'], [1192, 1226, 'กล่องเดียว', 'K21a'], [1226, 1278, 'ไม่รอดหรอก!', 'K21b'],
  [1298, 1343, 'ไฟน้ำมัน…', 'K22'], [1347, 1412, 'เขาไม่ราดน้ำ\nกันหรอกลูก', 'K23'],
  [1418, 1478, 'นักวิจัยเทียบกัน\nอึกต่ออึก…', 'K24'], [1484, 1552, 'นมจืดดับเผ็ดได้\nดีกว่าน้ำเปล่า', 'K25'],
  [1558, 1630, 'ยาย! แบ่งผม\nอึกนึงครับ!', 'K26'], [1635, 1694, 'นมเด็กนะลูก', 'K27'],
  [1700, 1736, 'ไมค์เหลือพริก\nสามเม็ด…', 'K28'], [1740, 1780, 'กับน้ำแข็งก้อนเดียว', 'K29'],
  [1784, 1840, 'ยายทองหมดจาน!', 'K30a'], [1840, 1872, 'ชนะ!', 'K30b'],
  [1876, 1910, 'ทองเป็นของ\nยายทอง…', 'K31'], [1910, 1934, 'ส่วนไมค์', 'K32a'], [1934, 1990, 'ได้นมเด็ก\nไปหนึ่งกล่อง', 'K32b'],
];
if (EP57_CAPTION_CARDS.length !== 38 || EP57_CAPTION_CARDS.some(([a, b], i) => b <= a || (i > 0 && a < EP57_CAPTION_CARDS[i - 1][1]))) throw new Error('EDU-EP57 requires 38 ordered caption cards');

/** EC05 pop-in (EP26 values); a card with no successor fades out (the last card ends after the last frame, so it never fades), the card at frame 0 is at rest. Pure function of the composition frame. */
export const pose = (g: number) => {
  const card = EP57_CAPTION_CARDS.find(([start, end]) => start <= g && g < end);
  if (!card) return null;
  const [start, end] = card;
  const followed = EP57_CAPTION_CARDS.some(([s]) => s === end);
  const fadeOut = followed ? 1 : Math.min(1, (end - g) / POP_FADE_OUT_FRAMES);
  if (start === 0) return {card, opacity: 1, dy: 0, scale: 1};
  const k = g - start, e = 1 - Math.pow(1 - Math.min(1, k / POP_IN_FRAMES), 3);
  return {card, opacity: Math.min(1, (k + 1) / POP_OPACITY_FRAMES) * fadeOut, dy: (1 - e) * POP_RISE_PX, scale: POP_FROM_SCALE + (1 - POP_FROM_SCALE) * e};
};
