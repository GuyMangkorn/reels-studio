import {POP_FADE_OUT_FRAMES, POP_FROM_SCALE, POP_IN_FRAMES, POP_OPACITY_FRAMES, POP_RISE_PX} from '../../painted/edu26/captions26';

// EDU-EP41-SHORT caption cards (Editor, W5.3 draft cut, 28 Nov 2026; EDU-EP41-BOARD-R2.1 windows, script cards K01-K33 re-segmented to the EP26 size, EC04)
// in composition frames [start, end), 30 fps. Thai wording is EDU-EP41-SCRIPT-R1 verbatim; a/b parts split on the board's word anchors. A "\n" is an
// authored two-line break. A card followed by another is replaced at once. No card in the end hold (f1830-1887).
export const EP41_CAPTION_CARDS: readonly (readonly [number, number, string])[] = [
  [0, 63, 'ทำไมสเลอปี้\nเย็นอยู่ในปาก…'], // K01
  [63, 113, 'แต่ไปจี๊ดที่หน้าผาก'], // K02
  [115, 138, 'เปามีหนึ่งนาที'], // K03a
  [138, 177, 'ก่อนรถโรงเรียนมา…'], // K03b
  [179, 230, 'ขึ้นรถห้ามมีน้ำ'], // K04
  [234, 292, 'แก้วละยี่สิบ…'], // K05a
  [292, 333, 'ไม่ทิ้งเว้ย!'], // K05b
  [336, 386, 'อึกแรก ชื่นใจ'], // K06
  [386, 434, 'อึกสอง สดชื่น'], // K07
  [434, 455, 'อึกสาม…'], // K08
  [463, 524, 'โอ๊ย! สมองแข็ง!'], // K09
  [529, 566, 'สมองไม่ได้แข็งหรอก'], // K10
  [566, 603, 'เย็นแค่เพดานปาก'], // K11
  [608, 630, 'แต่เพดานปาก'], // K12a
  [630, 653, 'กับหน้าผาก'], // K12b
  [653, 699, 'ใช้สายประสาท\nชุดเดียวกัน'], // K13
  [703, 746, 'สมองเลยเดามั่ว…'], // K14
  [746, 786, 'ไปปวดหน้าผากแทน'], // K15
  [790, 834, 'แต่รถโรงเรียน\nโผล่มาแล้ว'], // K16
  [839, 881, 'เปาเลยดูด\nเร็วกว่าเดิม'], // K17
  [886, 949, 'ตำราโรคปวดหัว\nยังเขียนไว้'], // K18
  [949, 987, 'ตัวการตัวเต็งคือ'], // K19a
  [987, 1049, 'น้ำแข็งเกล็ด\nดูดเร็ว ๆ'], // K19b
  [1053, 1141, 'โอ๊ย… ไม่ทิ้ง…\nไม่ทิ้ง!'], // K20
  [1145, 1200, 'ข่าวดีคือ\nแป๊บเดียวก็หาย'], // K21
  [1205, 1278, 'หายแล้ว… รอดแล้ว!'], // K22
  [1278, 1306, 'ข่าวร้ายคือ'], // K23a
  [1306, 1335, 'บางคนหายแล้ว…'], // K23b
  [1339, 1372, 'มีรอบสอง'], // K24
  [1376, 1403, 'ยายที่ป้ายรถ'], // K25
  [1403, 1452, 'เอาลิ้นแปะ\nเพดานปากให้ดู'], // K26
  [1457, 1503, 'ทริกนี้\nหมอแนะนำจริงนะ'], // K27
  [1503, 1541, 'ลิ้นอุ่น ๆ ช่วยได้'], // K28
  [1545, 1597, 'แต่เปานึกว่า\nยายทำหน้าล้อ'], // K29
  [1601, 1638, 'เปาซัดอึกสุดท้าย'], // K30
  [1641, 1675, 'แล้วกุมหัวขึ้นรถ'], // K31
  [1679, 1737, 'อ้าว หมดแล้วเหรอ…'], // K32
  [1742, 1784, 'วันนี้ร้อน'], // K33a
  [1784, 1830, 'ลุงให้ถือขึ้นได้นะ'], // K33b
];

/** EC05 pop-in (EP26 values); a card with no successor fades out, the card at frame 0 is at rest. */
export const pose = (g: number) => {
  const card = EP41_CAPTION_CARDS.find(([start, end]) => start <= g && g < end);
  if (!card) return null;
  const [start, end] = card;
  const followed = EP41_CAPTION_CARDS.some(([s]) => s === end);
  const fadeOut = followed ? 1 : Math.min(1, (end - g) / POP_FADE_OUT_FRAMES);
  if (start === 0) return {card, opacity: 1, dy: 0, scale: 1};
  const k = g - start, e = 1 - Math.pow(1 - Math.min(1, k / POP_IN_FRAMES), 3);
  return {card, opacity: Math.min(1, (k + 1) / POP_OPACITY_FRAMES) * fadeOut, dy: (1 - e) * POP_RISE_PX, scale: POP_FROM_SCALE + (1 - POP_FROM_SCALE) * e};
};
