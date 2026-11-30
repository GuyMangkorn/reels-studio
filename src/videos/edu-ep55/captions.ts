import {POP_FADE_OUT_FRAMES, POP_FROM_SCALE, POP_IN_FRAMES, POP_OPACITY_FRAMES, POP_RISE_PX} from '../../painted/edu26/captions26';

// EDU-EP55-SHORT caption cards (Editor, W5.3, 30 Nov 2026; EDU-EP55-BOARD-R4 K01-K31 ranges, EDU-EP55-SCRIPT-R1 wording, VOICE-R1).
// Composition frames [start, end). A "\n" is an authored two-line break (EC04); no card shortens or changes the spoken wording.
// One change against the board: K05 ends at the B01-SH05 cut (249, not 251), as its shot block allows, and K14/K15 change at the B03-SH02 cut (694, not 695).
export const EP55_CAPTION_CARDS: readonly (readonly [number, number, string, string])[] = [
  [0, 36, 'ทำไมปวดฉี่…', 'K01'], [36, 106, 'พอใกล้ถึงบ้าน\nยิ่งจะราด', 'K02'], [109, 155, 'เฮ้ย! รถติด\nชั่วโมงนึงยังไหว…', 'K03'], [155, 186, 'ทำไมมาตอนนี้!', 'K04'],
  [189, 249, 'แบงค์อั้นได้\nทั้งสุขุมวิท…', 'K05'], [251, 305, 'แต่มาแพ้รูกุญแจ\nบ้านตัวเอง', 'K06'], [308, 361, 'เข้าสิ เข้าสิ…', 'K07'], [361, 410, 'ดอกไหนเนี่ย!', 'K08'],
  [413, 475, 'ปวดจนเล็ด\nตอนไขประตูบ้านเนี่ย', 'K09'], [475, 509, 'มีชื่อจริง ๆ นะ', 'K10'], [512, 553, 'มีชื่อด้วย!?', 'K11'], [556, 589, 'ฝรั่งเรียก', 'K12'],
  [589, 644, 'อาการ\nกุญแจเสียบประตู', 'K13'], [647, 694, 'เชื่อกันว่า\nสมองจำได้', 'K14'], [694, 731, 'เจอประตูบ้าน\nเมื่อไหร่', 'K15'], [731, 759, 'ได้ฉี่เมื่อนั้น', 'K16'],
  [762, 822, 'ประตูบ้านมาแล้ว!\nเตรียมตัว!', 'K17'], [825, 889, 'ยังไม่ถึงโว้ย!', 'K18'], [892, 939, 'คนมีอาการนี้บางคน', 'K19'], [939, 977, 'แค่ดูรูปประตูบ้าน', 'K20'],
  [977, 1022, 'ก็ปวดจนเล็ดได้', 'K21'], [1025, 1082, 'ใครส่งรูปบ้านมา\nบล็อกหมด!', 'K22'], [1085, 1169, 'บางคน ได้ยิน\nเสียงน้ำไหลก็ปวด', 'K23'], [1187, 1268, 'เข้าแล้ว! รอดแล้ว!', 'K24'],
  [1271, 1317, 'แต่ถามคนไข้\nกลุ่มหนึ่ง', 'K25'], [1317, 1383, 'คนปวดพุ่ง\nตอนเดินไปห้องน้ำ', 'K26'], [1383, 1443, 'มีเยอะกว่า\nตอนเปิดประตูบ้านอีก', 'K27'], [1446, 1536, 'สามเมตร…\nทำไมยาวเป็นกิโล!', 'K28'],
  [1544, 1616, 'แม่อยู่ลูก…\nแป๊บนึงนะ', 'K29'], [1619, 1690, 'แล้วแม่ก็…\nเปิดฝักบัว', 'K30'], [1708, 1760, 'แม่! อย่าเปิดน้ำ!', 'K31'],
];
if (EP55_CAPTION_CARDS.length !== 31 || EP55_CAPTION_CARDS.some(([a, b], i) => b <= a || (i > 0 && a < EP55_CAPTION_CARDS[i - 1][1]))) throw new Error('EDU-EP55-BOARD-R4 requires 31 ordered caption cards');

/** EC05 pop-in (EP26 values); a card with no successor fades out, the card at frame 0 is at rest. Pure function of the composition frame. */
export const pose = (g: number) => {
  const card = EP55_CAPTION_CARDS.find(([start, end]) => start <= g && g < end);
  if (!card) return null;
  const [start, end] = card;
  const followed = EP55_CAPTION_CARDS.some(([s]) => s === end);
  const fadeOut = followed ? 1 : Math.min(1, (end - g) / POP_FADE_OUT_FRAMES);
  if (start === 0) return {card, opacity: 1, dy: 0, scale: 1};
  const k = g - start, e = 1 - Math.pow(1 - Math.min(1, k / POP_IN_FRAMES), 3);
  return {card, opacity: Math.min(1, (k + 1) / POP_OPACITY_FRAMES) * fadeOut, dy: (1 - e) * POP_RISE_PX, scale: POP_FROM_SCALE + (1 - POP_FROM_SCALE) * e};
};
