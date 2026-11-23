// EDU-EP35-SCENES-R1.7 caption cards (VOICE-R3.1, 1693 f): speech [on, off) in composition frames (30 fps), copied from the sheet's Chrome and captions table
// (Editor draft cut 2, 22 Nov 2026). The five split points the Editor measured in draft cut 1 (L03, L11, L15; build-notes #w6-editor-draft-cut-1) are already in the sheet.
// The last card's off is 1638 so that the hold rule (+6 f) ends it on f1644, the sheet's "last card on until f1644". `cardsWithHold` applies the sheet's hold rule.
export const EP35_SPEECH_CARDS = [
  [3, 29, 'ลาเหรอ'], [32, 50, 'เป็นอะไร'],
  [63, 97, 'แต่ก่อนจดลงหิน'],
  [108, 137, 'เสมียนเช็กชื่อ'], [137, 176, 'ช่างสร้างสุสานฟาโรห์'], [176, 193, 'สี่สิบคน'], [205, 227, 'ใครไม่มา'], [235, 253, 'เขียนเหตุผล'], [253, 275, 'ด้วยหมึกแดง'],
  [281, 321, 'งานของฟาโรห์นะ'], [330, 349, 'ใครขาด'], [354, 375, 'ฉันจดหมด'],
  [384, 407, 'ที่ลาบ่อยสุดคือ'], [407, 420, 'ป่วย'],
  [427, 462, 'ตาเจ็บ'],
  [468, 489, 'โอเค…'], [490, 517, 'ยังพอเข้าใจ'],
  [545, 558, 'เซบา'], [558, 576, 'โดนแมงป่อง'], [577, 601, 'ต่อยหนัก'],
  [610, 622, 'โอ๊ย!'],
  [641, 675, 'ออฟฟิศเราแค่ยุงกัด'],
  [683, 711, 'แล้วก็มีคนขาด…'], [724, 744, 'เพราะไปทำงาน'], [744, 762, 'ให้เจ้านาย'],
  [774, 799, 'แล้วฟาโรห์'], [799, 823, 'ไม่ใช่เจ้านายเหรอ'],
  [829, 866, 'ใบลาของหมู่บ้านนี้'], [866, 892, 'ยังมีอีกนะ…'], [903, 932, 'ลาไปทำมัมมี่'], [932, 954, 'ให้พี่ชาย'],
  [963, 994, 'ลางานศพทีไร'], [1001, 1034, 'เราแค่ไปฟังสวด…'], [1045, 1068, 'ที่นี่ต้องช่วย'], [1068, 1093, 'ทำมัมมี่ด้วย'],
  [1103, 1117, 'แล้วก็…'], [1125, 1158, 'ลาไปต้มเบียร์'], [1168, 1203, 'เสมียนก็จดให้เฉย ๆ'],
  [1219, 1237, 'ส่วนค่าแรง'], [1237, 1255, 'ช่างพวกนี้…'], [1258, 1289, 'จ่ายเป็นธัญพืช'], [1296, 1311, 'เงินเดือนออก'], [1312, 1342, 'เป็นกระสอบ'],
  [1363, 1390, 'เสมียนจดหมดจริง'], [1392, 1427, 'อย่างที่ลั่นไว้'],
  [1452, 1492, 'สุสานฟาโรห์ในหุบเขา'], [1492, 1525, 'ถูกงัดไปหลายหลุม'], [1525, 1548, 'ในสมัยโบราณ'], [1558, 1590, 'แต่แผ่นหินใบลา'], [1594, 1638, 'ยังอยู่ในพิพิธภัณฑ์'],
] as const;

type Card = readonly [on: number, off: number, text: string];
/** Sheet rule: a card stays up to 6 f past its off frame when the next card is not due, and is never shorter than 12 f when the next card allows. */
export const cardsWithHold = (cards: readonly Card[] = EP35_SPEECH_CARDS): Card[] => cards.map(([on, off, text], i) => {
  const next = cards[i + 1]?.[0] ?? Infinity;
  let end = Math.min(off + 6, next);
  if (end - on < 12) end = Math.min(on + 12, next);
  return [on, Math.max(end, off), text] as const;
});
export const EP35_CAPTION_CARDS = cardsWithHold();
