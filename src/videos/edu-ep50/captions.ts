import {POP_FADE_OUT_FRAMES, POP_FROM_SCALE, POP_IN_FRAMES, POP_OPACITY_FRAMES, POP_RISE_PX} from '../../painted/edu26/captions26';

// EDU-EP50-SHORT caption cards K01-K37 (no K29; Editor, W5.3, 28 Nov 2026; EDU-EP50-BOARD-R2 windows, script EDU-EP50-SCRIPT-R2 wording) in
// composition frames [start, end), 30 fps. Long board cards are split at the voice-measure pauses (a/b). A "\n" is an authored two-line break (EC04).
export const EP50_CAPTION_CARDS: readonly (readonly [number, number, string])[] = [
  [0, 46, 'ทำไมคาเมเลียน\nต้องเปลี่ยนสี'],            // K01
  [46, 74, 'จนแสบตา…'],                                // K02
  [78, 100, 'ทั้งที่แบบนั้น'],                          // K03a
  [100, 140, 'ซ่อนไม่มิดเลย'],                           // K03b
  [142, 174, 'เพราะสีจัด ๆ'],                            // K04
  [174, 211, 'มีไว้อวดกับขู่…'],                         // K05
  [211, 246, 'ไม่ได้มีไว้ซ่อน'],                         // K06
  [251, 294, 'เจ้าเขียว ชื่อเขียว'],                     // K07
  [294, 323, 'ตัวก็เขียว…'],                             // K08
  [323, 375, 'นั่งบนใบไม้ หายเลย'],                      // K09
  [377, 397, 'แต่ไอ้โต'],                                // K10a
  [397, 436, 'คู่แข่งตัวเบ้อเริ่ม'],                     // K10b
  [436, 471, 'มาเกาะกิ่งเดียวกัน'],                      // K11
  [478, 515, 'นิ่งไว้…'],                                // K12a
  [515, 551, 'เราคือใบไม้'],                             // K12b
  [558, 622, 'กิ่งนี้ของข้า…'],                          // K13
  [622, 675, 'ตัวเล็กหลบไป'],                            // K14
  [682, 708, 'ใครตัวเล็ก…'],                             // K15a
  [708, 740, 'ฉันมาก่อน'],                               // K15b
  [746, 767, 'แค่นี้…'],                                 // K16
  [767, 810, 'เจ้าเขียว\nก็ส้มทั้งตัว'],                 // K17
  [816, 841, 'ไอ้โตเห็นเข้า'],                           // K18a
  [841, 875, 'ก็ส้มใส่บ้าง…'],                           // K18b
  [878, 906, 'เหมือนกรวยจราจร'],                         // K19a
  [906, 933, 'มีเรื่องกัน'],                             // K19b
  [939, 973, 'สีเขียวตอนแรกเนี่ย'],                      // K20
  [973, 1016, 'ไม่ได้มาจาก\nสีเขียวนะ'],                  // K21
  [1022, 1056, 'มาจากสีเหลือง'],                           // K22
  [1056, 1086, 'บวกแสงสีฟ้า'],                             // K23
  [1086, 1115, 'ที่ผลึกจิ๋วใต้ผิว'],                       // K24a
  [1115, 1136, 'สะท้อน'],                                  // K24b
  [1143, 1170, 'พอของขึ้น'],                               // K25a
  [1170, 1204, 'ผลึกถ่างห่างกัน'],                         // K25b
  [1204, 1232, 'ฟ้าหาย…'],                                 // K26a
  [1232, 1266, 'ตัวเลยเหลืองส้ม'],                         // K26b
  [1273, 1322, 'แล้วสาวก็ผ่านมา'],                         // K27
  [1330, 1351, 'หวัดดีครับ…'],                             // K28a
  [1351, 1383, 'ผมเขียวครับ'],                             // K28b
  [1389, 1433, 'สาวเจ้าตัวเข้มปื้ด…'],                     // K30
  [1433, 1466, 'แปลว่า ไม่เอา'],                           // K31
  [1473, 1514, 'หนุ่มคาเมเลียนที่แพ้'],                    // K32
  [1514, 1567, 'มักหม่น\nเป็นน้ำตาลเทา…'],                 // K33
  [1567, 1600, 'เหมือนยกธงขาว'],                           // K34
  [1622, 1692, 'เราคือ… กิ่งไม้'],                         // K35
  [1699, 1745, 'ซ่อนเนียน\nสุดของวัน…'],                   // K36
  [1745, 1770, 'ก็ตอนที่ไม่มีใคร'],                        // K37a
  [1770, 1812, 'อยากมองแล้ว'],                             // K37b
];

/** EC05 pop-in (EP26 values); a card with no successor fades out, the card at frame 0 is at rest. Pure function of the composition frame. */
export const pose = (g: number) => {
  const card = EP50_CAPTION_CARDS.find(([start, end]) => start <= g && g < end);
  if (!card) return null;
  const [start, end] = card;
  const followed = EP50_CAPTION_CARDS.some(([s]) => s === end);
  const fadeOut = followed ? 1 : Math.min(1, (end - g) / POP_FADE_OUT_FRAMES);
  if (start === 0) return {card, opacity: 1, dy: 0, scale: 1};
  const k = g - start, e = 1 - Math.pow(1 - Math.min(1, k / POP_IN_FRAMES), 3);
  return {card, opacity: Math.min(1, (k + 1) / POP_OPACITY_FRAMES) * fadeOut, dy: (1 - e) * POP_RISE_PX, scale: POP_FROM_SCALE + (1 - POP_FROM_SCALE) * e};
};
