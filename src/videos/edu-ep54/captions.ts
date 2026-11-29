import {POP_FADE_OUT_FRAMES, POP_FROM_SCALE, POP_IN_FRAMES, POP_OPACITY_FRAMES, POP_RISE_PX} from '../../painted/edu26/captions26';

// EDU-EP54-SHORT caption cards (Editor, W5.3, 29 Nov 2026; EDU-EP54-BOARD-R4 K01-K35 ranges, EDU-EP54-SCRIPT-R2 wording, VOICE-R4).
// Composition frames [start, end). A "\n" is an authored two-line break (EC04); no card shortens or changes the spoken wording.
export const EP54_CAPTION_CARDS: readonly (readonly [number, number, string, string])[] = [
  [0, 47, 'ทำไมลิฟต์ชอบ\nติดกระจกเงา', 'K01'], [47, 72, 'บานใหญ่', 'K02'], [75, 95, 'โอ๊ย ลิฟต์อะไร', 'K03'], [95, 139, 'ช้าเป็นเต่า', 'K04'],
  [142, 221, 'เอ๊ะ…\nวันนี้ผมทรงดีแฮะ', 'K05'], [224, 293, 'นี่ตี๋ บ่นลิฟต์ช้า\nได้สามวิ…', 'K06'], [293, 323, 'แล้วก็ลืมเลย', 'K07'],
  [326, 369, 'มีเรื่องเล่า\nคลาสสิกว่า', 'K08'], [369, 439, 'ตึกนึง\nคนบ่นลิฟต์ช้า…', 'K09'], [439, 469, 'เหมือนตี๋เป๊ะ', 'K10'],
  [472, 522, 'เปลี่ยนลิฟต์\nใหม่เหรอ…', 'K11'], [522, 592, 'ขายตึกก่อนดีกว่า', 'K12'], [595, 636, 'เด็กใหม่\nสายจิตวิทยา', 'K13'],
  [636, 668, 'เลยยกมือ', 'K14'], [671, 719, 'ติดกระจกตรงที่\nรอลิฟต์สิครับ', 'K15'], [722, 781, 'คนมัวแต่ส่อง\nหน้าตัวเอง…', 'K16'],
  [781, 826, 'แอบส่องคนข้าง ๆ…', 'K17'], [826, 857, 'จนลืมบ่น', 'K18'], [860, 906, 'ลิฟต์ไม่ได้เร็วขึ้น\nสักวิ…', 'K19'],
  [906, 948, 'แต่เสียงบ่นเงียบกริบ', 'K20'], [951, 1008, 'แต่กระจกในลิฟต์\nมีอีกงาน…', 'K21'], [1008, 1063, 'ที่สำคัญกว่า\nทรงผมตี๋', 'K22'],
  [1066, 1114, 'น้อง ขอกระจก\nหน่อยนะ', 'K23'], [1117, 1172, 'พี่จะเซ็ตผม\nด้วยเหรอครับ', 'K24'], [1175, 1244, 'เปล่า…\nพี่จะถอยออก', 'K25'],
  [1247, 1283, 'ในลิฟต์แคบ ๆ', 'K26'], [1283, 1354, 'กระจกมีไว้ให้\nคนนั่งรถเข็น', 'K27'], [1354, 1399, 'ดูข้างหลัง\nตอนถอยออก', 'K28'],
  [1402, 1437, 'พี่เขาถอยออกเนียน', 'K29'], [1437, 1486, 'กว่าตี๋ถอยรถ\nเข้าซองอีก', 'K30'], [1489, 1574, 'ค่อยยังชั่ว…\nกระจกว่างแล้ว', 'K31'],
  [1577, 1602, 'ประตูปิด…', 'K32'], [1604, 1674, 'ชั้นเมื่อกี้\nชั้นตี๋เองแหละ', 'K33'], [1714, 1728, 'เฮ้ย!', 'K34'], [1728, 1762, 'เลยชั้นแล้ว!', 'K35'],
];
if (EP54_CAPTION_CARDS.length !== 35 || EP54_CAPTION_CARDS.some(([a, b], i) => b <= a || (i > 0 && a < EP54_CAPTION_CARDS[i - 1][1]))) throw new Error('EDU-EP54-BOARD-R4 requires 35 ordered caption cards K01-K35');

/** EC05 pop-in (EP26 values); a card with no successor fades out, the card at frame 0 is at rest. Pure function of the composition frame. */
export const pose = (g: number) => {
  const card = EP54_CAPTION_CARDS.find(([start, end]) => start <= g && g < end);
  if (!card) return null;
  const [start, end] = card;
  const followed = EP54_CAPTION_CARDS.some(([s]) => s === end);
  const fadeOut = followed ? 1 : Math.min(1, (end - g) / POP_FADE_OUT_FRAMES);
  if (start === 0) return {card, opacity: 1, dy: 0, scale: 1};
  const k = g - start, e = 1 - Math.pow(1 - Math.min(1, k / POP_IN_FRAMES), 3);
  return {card, opacity: Math.min(1, (k + 1) / POP_OPACITY_FRAMES) * fadeOut, dy: (1 - e) * POP_RISE_PX, scale: POP_FROM_SCALE + (1 - POP_FROM_SCALE) * e};
};
