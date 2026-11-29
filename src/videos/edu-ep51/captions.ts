import {POP_FADE_OUT_FRAMES, POP_FROM_SCALE, POP_IN_FRAMES, POP_OPACITY_FRAMES, POP_RISE_PX} from '../../painted/edu26/captions26';

// EDU-EP51-SHORT caption cards (Editor, W5.3, 28 Nov 2026; EDU-EP51-BOARD-R3 windows, script EDU-EP51-SCRIPT-R3 wording, checked against
// EDU-EP51-VOICE-R2 anchors) in composition frames [start, end), 30 fps. A "\n" is an authored two-line break (EC04). No card on the ball
// hit [294,313).
export const EP51_CAPTION_CARDS: readonly (readonly [number, number, string])[] = [
  [0, 55, 'ทำไมบอลอัดเป้า\nคนอื่น…'],              // K01
  [55, 108, 'แต่เราดันเสียวแปลบตาม'],             // K02
  [117, 148, 'เจย์กินก๋วยเตี๋ยว…'],                // K35
  [148, 182, 'ปลอดภัยสุด ๆ'],                     // K04
  [190, 294, 'ซู้ด… ชีวิตดี'],                     // K36
  [313, 372, 'อู๊ย… เจ็บแทน…'],                    // K07
  [382, 436, 'เฮ้ย ก๋วยเตี๋ยว!'],                   // K08
  [445, 503, 'คนในจอ\nโดนบอลลูกเดียว…'],            // K09
  [503, 538, 'เจย์โดนทั้งชาม'],                    // K10
  [548, 597, 'ไม่ใช่เป้าผมสักหน่อย…'],             // K37
  [597, 638, 'เสียวทำไมวะ'],                       // K38
  [647, 682, 'เพราะเห็นคนอื่นเจ็บ'],               // K39
  [682, 721, 'สมองเปิด\nวงจรความเจ็บ'],              // K40
  [721, 765, 'ของเราเองบางส่วน'],                  // K14
  [774, 810, 'นี่สมองแอบต่อบลูทูธ'],               // K41
  [810, 831, 'เหรอเนี่ย'],                          // K42
  [840, 884, 'คนราว ๆ หนึ่งในสี่'],                // K17
  [887, 942, 'ถึงขั้นเจ็บ\nที่ตัวเองจริง ๆ'],          // K18
  [951, 1014, 'ผมนี่แหละ… หนึ่งในสี่'],             // K20
  [1022, 1060, 'งั้นปิดบลูทูธ…'],                  // K43
  [1060, 1128, 'ดูคลิปแมว\nปลอดภัยกว่า'],           // K44
  [1137, 1166, 'แมวอ้วนโดด…'],                     // K45
  [1166, 1207, 'ลงเป้าเจ้าของเป๊ะ'],                // K46
  [1216, 1290, 'โอ๊ย… ทำไมจุกท้อง'],               // K47
  [1299, 1338, 'เพราะตอนอยู่\nในท้องแม่…'],          // K28
  [1338, 1389, 'ไข่อยู่ข้าง ๆ ไตโน่น'],              // K29
  [1398, 1435, 'แล้วค่อยย้ายลงมา…'],               // K30
  [1435, 1503, 'สายประสาทยังต่อ\nจากแถวท้อง'],     // K31
  [1512, 1588, 'ปิดบลูทูธแล้วนะเว้ย…'],             // K48
  [1598, 1637, 'บลูทูธน่ะปิดได้…'],                // K49
  [1637, 1675, 'แต่สมองปิดไม่ได้'],                 // K50
];

/** Per-frame row offset, px (Round 10, user: the viewer must see who speaks L12). K47 sits above both faces while B04-SH03 is seated (shot-local
 *  5-23; the card is low and Jay upright), then returns to the standard row at the swap to the curl (composition 1235). */
export const rowShift = (g: number) => (g >= 1216 && g < 1235 ? -390 : 0);
/** EC05 pop-in (EP26 values); a card with no successor fades out, the card at frame 0 is at rest. Pure function of the composition frame. */
export const pose = (g: number) => {
  const card = EP51_CAPTION_CARDS.find(([start, end]) => start <= g && g < end);
  if (!card) return null;
  const [start, end] = card;
  const followed = EP51_CAPTION_CARDS.some(([s]) => s === end);
  const fadeOut = followed ? 1 : Math.min(1, (end - g) / POP_FADE_OUT_FRAMES);
  if (start === 0) return {card, opacity: 1, dy: 0, scale: 1};
  const k = g - start, e = 1 - Math.pow(1 - Math.min(1, k / POP_IN_FRAMES), 3);
  return {card, opacity: Math.min(1, (k + 1) / POP_OPACITY_FRAMES) * fadeOut, dy: (1 - e) * POP_RISE_PX, scale: POP_FROM_SCALE + (1 - POP_FROM_SCALE) * e};
};
