import {POP_FADE_OUT_FRAMES, POP_FROM_SCALE, POP_IN_FRAMES, POP_OPACITY_FRAMES, POP_RISE_PX} from '../../painted/edu26/captions26';

// EDU-EP53-SHORT caption cards (Editor, W5.3, 29 Nov 2026; EDU-EP53-BOARD-R2 VO windows in composition frames, EDU-EP53-SCRIPT-R2 card
// table K01-K35, VOICE-R1; K01-K02 re-worded and re-timed for EDU-EP53-SCRIPT-R3, VOICE-R2; R3 retime: +36 f from composition frame 1616, VOICE-R3, user draft note R5). K01 is on from frame 0 (ER15.1; board writes 1). A "\n" is an authored two-line break (EC04); no card changes
// the wording. No card in the end hold [1847, 1908). Cards in composition frames [start, end), 30 fps: [start, end, text, card ID].
export const EP53_CAPTION_CARDS: readonly (readonly [number, number, string, string])[] = [
  [0, 78, 'ทำไมแปรงฟันเสร็จ\nกินน้ำส้มแล้วขม', 'K01'],
  [88, 183, 'แหวะ! อย่างกับกินยา!', 'K02'],
  [191, 234, 'น้ำส้มไม่ได้บูดหรอก…', 'K03'],
  [234, 280, 'ตัวการอยู่ในยาสีฟัน', 'K04'],
  [288, 321, 'แต่มินท์ไม่รู้ไง…', 'K05'],
  [321, 354, 'แถมยังไลฟ์อยู่ด้วย', 'K06'],
  [362, 403, 'อื้ม… สดชื่นมากค่ะ', 'K07'],
  [411, 440, 'ตัดไลฟ์ปุ๊บ…', 'K08'],
  [440, 488, 'ก็หันไปเอาเรื่อง\nแม่คนคั้น', 'K09'],
  [496, 592, 'แม่! น้ำส้มบูด\nแล้วปะเนี่ย', 'K10'],
  [600, 640, 'บูดที่ไหน…', 'K11'],
  [640, 685, 'แม่กินยังหวานเจี๊ยบ', 'K12'],
  [692, 754, 'ก็ยาสีฟันหนู\nรสมิ้นต์…', 'K13'],
  [754, 791, 'มันตีกันไง', 'K14'],
  [799, 865, 'ตัวการหลักไม่ใช่\nรสมิ้นต์หรอกแม่…', 'K15'],
  [865, 885, 'สารทำฟอง', 'K16'],
  [885, 937, 'ในยาสีฟัน\nหลายยี่ห้อต่างหาก', 'K17'],
  [945, 984, 'ไม่ต้องมีมิ้นต์สักหยด', 'K18'],
  [984, 1034, 'แค่น้ำผสมสารทำฟอง', 'K19'],
  [1034, 1066, 'อมนาทีเดียว', 'K20'],
  [1066, 1104, 'ของเปรี้ยวก็ขมได้', 'K21'],
  [1112, 1151, 'ความหวานจางลง…', 'K22'],
  [1151, 1177, 'ส่วนความเปรี้ยว', 'K23'],
  [1177, 1223, 'ดันหิ้วความขมมาด้วย', 'K24'],
  [1231, 1290, 'ลิ้นหนูพังแล้วแม่!', 'K25'],
  [1298, 1347, 'ไม่พังหรอก\nเดี๋ยวก็หาย…', 'K26'],
  [1347, 1389, 'แต่มินท์ รอไม่ได้', 'K27'],
  [1397, 1429, 'เธอเลยแก้ปัญหา', 'K28'],
  [1429, 1463, 'ด้วยตัวปัญหาเอง…', 'K29'],
  [1463, 1523, 'แปรงฟันใหม่\nก่อนไลฟ์รอบสอง', 'K30'],
  [1531, 1576, 'กลับมาแล้วค่ะ…', 'K31'],
  [1576, 1615, 'น้ำส้มคั้นสดค่ะ', 'K32'],
  [1659, 1738, 'อื้ม… สด… ชื่น…\nมาก… ค่ะ', 'K33'],
  [1746, 1801, 'หวานจะตาย…', 'K34'],
  [1801, 1847, 'แม่ไลฟ์แทนไหมลูก', 'K35'],
];

/** EC05 pop-in (EP26 values); a card with no successor fades out, the card at frame 0 is at rest. Pure function of the composition frame. */
export const pose = (g: number) => {
  const card = EP53_CAPTION_CARDS.find(([start, end]) => start <= g && g < end);
  if (!card) return null;
  const [start, end] = card;
  const followed = EP53_CAPTION_CARDS.some(([s]) => s === end);
  const fadeOut = followed ? 1 : Math.min(1, (end - g) / POP_FADE_OUT_FRAMES);
  if (start === 0) return {card, opacity: fadeOut, dy: 0, scale: 1};
  const k = g - start, e = 1 - Math.pow(1 - Math.min(1, k / POP_IN_FRAMES), 3);
  return {card, opacity: Math.min(1, (k + 1) / POP_OPACITY_FRAMES) * fadeOut, dy: (1 - e) * POP_RISE_PX, scale: POP_FROM_SCALE + (1 - POP_FROM_SCALE) * e};
};
