import {POP_FADE_OUT_FRAMES, POP_FROM_SCALE, POP_IN_FRAMES, POP_OPACITY_FRAMES, POP_RISE_PX} from '../../painted/edu26/captions26';

// EDU-EP44-SCENE-R1 caption cards K00A-K26 (scene sheets b01-b05, "VO + subtitles" lines) in composition frames [start, end), 30 fps. Editor, W5.3 draft cut, 24 Nov 2026.
// A "\n" is an authored break at a word boundary (Intl.Segmenter checked, scripts/caption-breaks.mjs). K11 is not used (the sheets number K12 after K10).
// A card followed by another is replaced at once; K00B crosses the cut into B01-SH03 by 2 f (sheet); K19 and K26 are not followed and fade out (EC05).
export const EP44_CAPTION_CARDS: readonly (readonly [number, number, string])[] = [
  [0, 24, 'สับปะรด…'],                                   // K00A
  [24, 62, 'กำลังกินคุณอยู่นะ'],                         // K00B
  [62, 108, 'ห้าลูก ห้านาที…'],                          // K00
  [108, 133, 'เริ่ม!'],                                   // K01
  [133, 207, 'มอไซค์เป็นของลุง!'],                        // K02
  [207, 219, 'ลุงไม่รู้…'],                               // K03
  [219, 251, 'สับปะรดมีน้ำย่อย'],                         // K04
  [251, 292, 'ที่ใช้หมักเนื้อให้นุ่ม'],                  // K05
  [292, 354, 'ลูกแรก… หวาน!'],                            // K06
  [354, 411, 'ลูกสอง… จี๊ด!'],                            // K07
  [411, 439, 'เชื่อกันว่าน้ำย่อย'],                       // K08
  [439, 494, 'กัดเมือกที่ป้องกัน\nปากเรา…'],              // K09
  [494, 554, 'กรดของสับปะรด\nเลยแสบยิ่งขึ้น'],            // K10
  [554, 593, 'สับปะรดก็กินลุงกลับ'],                      // K12
  [593, 724, 'ลูกสาม… ลิ้นลุง\nเป็นหมูหมักแล้ว!'],        // K13
  [724, 758, 'ส่วนยายข้าง ๆ…'],                           // K14
  [758, 815, 'จิ้มเกลือทุกชิ้น\nชิลมาก'],                 // K15
  [815, 908, 'ยาย! แข่งนะ\nไม่ใช่กินข้าว!'],              // K16
  [908, 1027, 'จิ้มเกลือสิลูก…\nยายว่ามันช่วย'],          // K17
  [1027, 1091, 'ลุงเร็วกว่า\nแต่หยุดพัดลิ้นทุกคำ…'],     // K18
  [1091, 1139, 'ยายช้า แต่ไม่หยุดเลย'],                   // K19
  [1163, 1313, 'ยายก็แสบลูก…\nแค่ยายไม่พัด'],             // K20
  [1313, 1409, 'รางวัลปลอบใจ…\nสับปะรดกระป๋อง!'],         // K21
  [1409, 1454, 'สับปะรดกระป๋อง\nแทบไม่แสบลิ้น…'],         // K22
  [1454, 1513, 'เพราะความร้อนทำลาย\nน้ำย่อยไปแล้ว'],      // K23
  [1513, 1571, 'ทำไมไม่เอาอันนี้\nมาแข่ง!'],              // K24
  [1571, 1622, 'มอไซค์เป็นของยาย…'],                      // K25
  [1622, 1697, 'ลุงได้สับปะรด\nที่ไม่กินลุงกลับ หนึ่งลัง'], // K26
];

/** EC05 pose of the card at frame g (EP26 values): 5 f ease-out rise of 22 px, scale 0.9 to 1, opacity over 3 f; replaced at once when another card follows; the last fades out over 4 f; frame 0 at rest. */
export const pose = (g: number) => {
  const card = EP44_CAPTION_CARDS.find(([start, end]) => start <= g && g < end);
  if (!card) return null;
  const [start, end] = card;
  if (start === 0) return {card, opacity: 1, dy: 0, scale: 1};
  const k = g - start, e = 1 - Math.pow(1 - Math.min(1, k / POP_IN_FRAMES), 3);
  const followed = EP44_CAPTION_CARDS.some(([s]) => s === end);
  const fadeOut = followed ? 1 : Math.min(1, (end - g) / POP_FADE_OUT_FRAMES);
  return {card, opacity: Math.min(1, (k + 1) / POP_OPACITY_FRAMES) * fadeOut, dy: (1 - e) * POP_RISE_PX, scale: POP_FROM_SCALE + (1 - POP_FROM_SCALE) * e};
};
