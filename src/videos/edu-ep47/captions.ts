import {POP_FADE_OUT_FRAMES, POP_FROM_SCALE, POP_IN_FRAMES, POP_OPACITY_FRAMES, POP_RISE_PX} from '../../painted/edu26/captions26';

// EDU-EP47-SHORT caption cards (Editor, W5.3 draft cut, 26 Nov 2026; EDU-EP47-BOARD-R5 cards K01-K27 re-segmented to the EP26 size, EC04) in composition frames
// [start, end), 30 fps. Thai wording is the script EDU-EP47-SCRIPT-R2 verbatim; the sheet's windows are kept. Splits sit on VOICE-R1 pauses where one exists
// (voice-measure.json), otherwise on a word boundary by anchor. A "\n" is an authored two-line break. A card followed by another is replaced at once.
export const EP47_CAPTION_CARDS: readonly (readonly [number, number, string])[] = [
  [0, 65, 'คนยุโรปเคยกินมัมมี่…'],            // K01
  [65, 100, 'เป็นยานะ'],                       // K02
  [100, 153, 'บดเป็นผง ชงไวน์ดื่ม'],           // K03
  [153, 204, 'กันมาหลายร้อยปี'],               // K04
  [207, 240, 'อย่างท่านเคานต์คนนี้'],          // K05
  [240, 279, 'ตกม้าก่อนงานเต้นรำ'],            // K06a
  [279, 315, 'ช้ำไปทั้งตัว'],                  // K06b
  [321, 359, 'ผงมัมมี่ ชงไวน์แดง…'],           // K07
  [359, 393, 'ของแพงนะขอรับ'],                 // K08
  [397, 427, 'เหมือนซื้อยาหม่อง…'],            // K09
  [427, 478, 'แต่ร้านนี้\nมีโลงศพหลังร้าน'],   // K10
  [482, 531, 'อืม… รสชาติ…'],                  // K11a
  [531, 579, 'โบราณดีนะ'],                     // K11b
  [584, 608, 'แต่วันรุ่งขึ้น'],                // K12a
  [608, 635, 'ตกบันได…'],                      // K12b
  [638, 664, 'วันต่อมา สะดุด'],                // K13a
  [664, 696, 'ผ้าคลุมตัวเอง…'],                // K13b
  [696, 729, 'สั่งเพิ่มอีก'],                  // K14
  [733, 772, 'ผงมัมมี่ขายดี'],                 // K15a
  [772, 819, 'จนของแท้หาไม่ทัน'],              // K15b
  [823, 849, 'พ่อค้าบางคนเลย'],                // K16a
  [849, 870, 'เอาศพใหม่ ๆ'],                   // K16b
  [870, 896, 'มาตากแห้ง'],                     // K16c
  [896, 937, 'ขายว่าเป็นมัมมี่'],              // K17
  [941, 1012, 'ของแท้จากอียิปต์นะ'],           // K18
  [1015, 1054, 'แต่ที่พีคคือ'],                // K19a
  [1054, 1105, 'ยามูมิยาของแท้'],              // K19b
  [1105, 1135, 'ในตำราหมออาหรับ…'],            // K20
  [1140, 1167, 'คือยางมะตอย'],                 // K21a
  [1167, 1192, 'จากธรรมชาติ'],                 // K21b
  [1197, 1242, 'มัมมี่ก็ดำคล้ายกัน'],          // K22
  [1242, 1280, 'แปลต่อกันไปมา'],               // K23a
  [1280, 1332, 'ชื่อยาเลยไปติดที่มัมมี่'],     // K23b
  [1338, 1367, 'สรุปคือ กินศพ'],               // K24a
  [1367, 1417, 'กันมาหลายร้อยปี…'],            // K24b
  [1417, 1452, 'เริ่มจากแปลเพี้ยน'],           // K25
  [1468, 1487, 'ยางมะตอย…'],                   // K26
  [1489, 1540, 'ฟังดูน่ากิน'],                 // K27a
  [1540, 1595, 'ขึ้นเยอะเลยนะ'],               // K27b
];

/** EC05 pop-in (EP26 values); a card with no successor fades out, the card at frame 0 is at rest. */
export const pose = (g: number) => {
  const card = EP47_CAPTION_CARDS.find(([start, end]) => start <= g && g < end);
  if (!card) return null;
  const [start, end] = card;
  const followed = EP47_CAPTION_CARDS.some(([s]) => s === end);
  const fadeOut = followed ? 1 : Math.min(1, (end - g) / POP_FADE_OUT_FRAMES);
  if (start === 0) return {card, opacity: 1, dy: 0, scale: 1};
  const k = g - start, e = 1 - Math.pow(1 - Math.min(1, k / POP_IN_FRAMES), 3);
  return {card, opacity: Math.min(1, (k + 1) / POP_OPACITY_FRAMES) * fadeOut, dy: (1 - e) * POP_RISE_PX, scale: POP_FROM_SCALE + (1 - POP_FROM_SCALE) * e};
};
