import {POP_FADE_OUT_FRAMES, POP_FROM_SCALE, POP_IN_FRAMES, POP_OPACITY_FRAMES, POP_RISE_PX} from '../../painted/edu26/captions26';

// EDU-EP62-SHORT caption cards (Editor, W5.3, 5 Dec 2026; EDU-EP62-BOARD-R4 K01-K31 ranges, EDU-EP62-SCRIPT-R2 wording, VOICE-R2).
// Composition frames [start, end). A "\n" is an authored two-line break at a word boundary (EC04); no card shortens or changes the spoken wording.
// Only change against the board: K17 is split into K17a "เดี๋ยว…" [737, 753) and K17b [753, 808) at the B03-SH04/SH05 cut as the shot blocks ask.
export const EP62_CAPTION_CARDS: readonly (readonly [number, number, string, string])[] = [
  [0, 36, 'บันไดเลื่อนดับ…', 'K01'], [36, 77, 'แต่ทำไมขาวูบ?', 'K02'], [80, 142, 'ว้าย!\nเมื่อกี้ใครผลักเรา!', 'K03'],
  [145, 188, 'ไม่มีใครผลักหรอก…', 'K04'], [188, 222, 'บันไดนิ่งสนิท', 'K05'], [225, 271, 'ตัวล่างวิ่งยังไม่เซ…', 'K06'], [271, 314, 'ตัวนี้ดับแท้ ๆ!', 'K07'],
  [317, 385, 'ขาวูบแบบนี้\nมีชื่อจริง ๆ…', 'K08'], [385, 411, 'ฝรั่งเรียก', 'K09'], [411, 464, 'อาการ\nบันไดเลื่อนเสีย', 'K10'], [467, 537, 'บันไดเสีย…\nไม่ใช่ขาฉัน!', 'K11'],
  [540, 589, 'นักวิจัยให้คนเดิน\nบนแท่นเลื่อน', 'K12'], [589, 617, 'ในห้องแล็บ', 'K13'], [620, 666, 'แค่เดินรอบสองรอบ', 'K14'],
  [666, 693, 'ขึ้นแท่นที่หยุด', 'K15'], [693, 734, 'ตัวก็เซไปข้างหน้า', 'K16'], [737, 753, 'เดี๋ยว…', 'K17a'], [753, 808, 'ฉันเพิ่งลงจาก\nตัวที่วิ่ง!', 'K17b'],
  [811, 851, 'สมองเพิ่งจูนท่าเดิน', 'K18'], [851, 892, 'ตามบันไดที่วิ่ง', 'K19'], [895, 945, 'ขาเลยเข้าโหมดออโต้', 'K20'],
  [948, 1041, 'บันไดเลื่อน!\nโน้มตัว! ก้าวไว!', 'K21'], [1044, 1126, 'มันดับ!\nตาฉันเห็นอยู่!', 'K22'], [1129, 1162, 'ต่อให้รู้ว่ามันหยุด', 'K23'], [1162, 1200, 'ตัวก็ยังเซอยู่ดี', 'K24'],
  [1203, 1263, 'ตัวเหมือนรอบันไดพา…', 'K25'], [1263, 1324, 'แต่ไม่มีใครพา\nเลยวูบ', 'K26'], [1327, 1375, 'เหมือนยกกล่อง\nที่นึกว่าหนัก…', 'K27'], [1375, 1404, 'แต่กล่องเปล่า', 'K28'],
  [1407, 1482, 'แม่ พี่เขา\nเต้นอะไรอะ', 'K29'], [1485, 1547, 'อุ๊ย\nเชือกรองเท้าหลุด!', 'K30'], [1550, 1602, 'มายด์ใส่รองเท้าแตะ', 'K31'],
];
if (EP62_CAPTION_CARDS.length !== 32 || EP62_CAPTION_CARDS.some(([a, b], i) => b <= a || (i > 0 && a < EP62_CAPTION_CARDS[i - 1][1]))) throw new Error('EDU-EP62-BOARD-R4 requires 32 ordered caption cards (K01-K31, K17 split)');

/** EC05 pop-in (EP26 values); a card with no successor fades out, the card at frame 0 is at rest. Pure function of the composition frame. */
export const pose = (g: number) => {
  const card = EP62_CAPTION_CARDS.find(([start, end]) => start <= g && g < end);
  if (!card) return null;
  const [start, end] = card;
  const followed = EP62_CAPTION_CARDS.some(([s]) => s === end);
  const fadeOut = followed ? 1 : Math.min(1, (end - g) / POP_FADE_OUT_FRAMES);
  if (start === 0) return {card, opacity: 1, dy: 0, scale: 1};
  const k = g - start, e = 1 - Math.pow(1 - Math.min(1, k / POP_IN_FRAMES), 3);
  return {card, opacity: Math.min(1, (k + 1) / POP_OPACITY_FRAMES) * fadeOut, dy: (1 - e) * POP_RISE_PX, scale: POP_FROM_SCALE + (1 - POP_FROM_SCALE) * e};
};
