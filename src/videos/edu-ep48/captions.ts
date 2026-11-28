import {POP_FADE_OUT_FRAMES, POP_FROM_SCALE, POP_IN_FRAMES, POP_OPACITY_FRAMES, POP_RISE_PX} from '../../painted/edu26/captions26';

// EDU-EP48-SHORT caption cards K01-K34 (Editor, W5.3, 28 Nov 2026; EDU-EP48-BOARD-R4 windows, script EDU-EP48-SCRIPT-R2 wording) in composition
// frames [start, end), 30 fps. A "\n" is an authored two-line break (EC04). No card on f618-625 (whistle), f1436-1459 (silent beat), from f1645.
export const EP48_CAPTION_CARDS: readonly (readonly [number, number, string])[] = [
  [0, 64, 'ทำไมฝาปากกามีรู…'],                 // K01
  [64, 125, 'รูของหมึกน่ะ\nอยู่ที่ด้าม'],        // K02
  [125, 164, 'ส่วนรูที่ฝา'],                    // K03
  [164, 214, 'มีไว้ให้คุณหายใจ…'],              // K04
  [214, 270, 'เผื่อวันที่\nสำลักมันเข้าไป'],      // K05
  [270, 314, 'อย่างบีม ม.2'],                   // K06
  [314, 344, 'ฝาปากกาอยู่ในปาก'],               // K07
  [344, 393, 'มากกว่าบนปากกา'],                 // K08
  [393, 428, 'ข้อหนึ่งกัด…'],                   // K09
  [428, 479, 'ข้อห้ากัดแรงขึ้น…'],              // K10
  [479, 506, 'ข้อสิบเจ็ด…'],                    // K11
  [506, 567, 'ยากจน\nสูดหายใจเฮือก…'],          // K12
  [567, 618, 'ฝาหลุดลงหลอดลมเลย'],              // K13
  [626, 686, 'ใครต้มน้ำในห้องสอบ!'],            // K14
  [686, 761, 'แค่ก ๆ… ครูครับ…'],               // K15
  [761, 812, 'ผมกลืนฝาปากกา'],                  // K16
  [812, 857, 'ไม่ได้กลืนหรอกบีม'],              // K17
  [857, 900, 'ลงผิดท่อต่างหาก'],                // K18
  [900, 950, 'ฝาขวางหลอดลม\nก็จริง…'],          // K19
  [950, 1007, 'แต่ลมยังลอดรูได้'],              // K20
  [1007, 1072, 'เหมือนหายใจ\nผ่านหลอดคนกาแฟ'],  // K21
  [1072, 1118, 'มาตรฐานสากลบอกเลย'],            // K22
  [1118, 1147, 'ฝาปากกาเด็ก'],                  // K23
  [1147, 1197, 'ถ้าไม่ใหญ่\nจนสูดไม่ลง…'],       // K24
  [1197, 1232, 'ก็ต้องรั่ว'],                    // K25
  [1232, 1264, 'รูนี้แค่ซื้อเวลา'],             // K26
  [1264, 1300, 'ไปหาหมอ'],                      // K27
  [1300, 1330, 'หมอส่องกล้อง'],                 // K28
  [1330, 1373, 'คีบฝาออกมาได้'],                // K29
  [1373, 1436, 'เก็บไว้เป็น\nที่ระลึกไหม'],       // K30
  [1460, 1506, 'คนเขียนมาตรฐาน\nเขารู้'],        // K31
  [1506, 1533, 'ห้ามยังไง'],                    // K32
  [1533, 1582, 'เด็กก็กัดฝาอยู่ดี'],             // K33
  [1582, 1645, 'ฝาเล็ก ๆ\nเลยต้องมีรูไง'],       // K34
];

/** EC05 pop-in (EP26 values); a card with no successor fades out, the card at frame 0 is at rest. Pure function of the composition frame. */
export const pose = (g: number) => {
  const card = EP48_CAPTION_CARDS.find(([start, end]) => start <= g && g < end);
  if (!card) return null;
  const [start, end] = card;
  const followed = EP48_CAPTION_CARDS.some(([s]) => s === end);
  const fadeOut = followed ? 1 : Math.min(1, (end - g) / POP_FADE_OUT_FRAMES);
  if (start === 0) return {card, opacity: 1, dy: 0, scale: 1};
  const k = g - start, e = 1 - Math.pow(1 - Math.min(1, k / POP_IN_FRAMES), 3);
  return {card, opacity: Math.min(1, (k + 1) / POP_OPACITY_FRAMES) * fadeOut, dy: (1 - e) * POP_RISE_PX, scale: POP_FROM_SCALE + (1 - POP_FROM_SCALE) * e};
};
