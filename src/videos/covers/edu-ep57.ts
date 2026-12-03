import type {Cover, CoverElement, CoverLayout, CoverStyle} from '../cover-overlay';

/**
 * EDU-EP57-SHORT covers, pick 1 (Cover, 2026-12-03; CV04, CV07, CV09). Script EDU-EP57-SCRIPT-R1, Boat EDU-EP57-FACTCHECK-R1, BOARD-R2, final cut
 * out/EDU-EP57-SHORT/EDU-EP57-SHORT.mp4. Channel edu, mark NG Story + label เรื่องสมมุติ. Notes, scores, sheets: scripts/edu-series/ep57/short/build-notes/06-cover-pick1.md (sheets and render.sh in scripts/edu-series/ep57/short/cover/).
 * Hook sheet:
 *   Promise: the viewer finds out why a whole bucket of water loses to one school milk box on a chilli burn (L01 teases, L12 pays: sip for sip, plain milk beats water).
 *   Stakes: Mike, the giant with the bucket, burns to the ears and ends with one kid's milk box while the tiny grandmother wins the gold (L05, L08, L15-L17).
 *   Gaps: (1) Can a whole bucket of water put out a chilli burn? yes/no, L05-L06. (2) Why does water not wash it off? L06 (heat dissolves in oil, not water).
 *         (3) What does work better? L12 (plain milk, sip for sip). (4) Who wins the gold, the giant or the grandmother? yes/no, L16-L17.
 *   Never shown: the verdict "milk beats water" (L12), Yai Thong's cleared plate, Mike with one box (L16-L17).
 * Pictures are episode plates (EDU57-<shot>, shot-local frame), as rendered (plateMove does nothing on these plates, observed 3 Dec 2026); no new painting, no Boss dependency.
 * Pick 1: P1 taken for the user by the fast lane (highest score); P2-P5 are shown at R4. Calm bands (top, y 250-600, under a top edge grade at pick 2): see build note.
 */
const small = (text: string, y: number): CoverElement[] => [
  {kind: 'text', text, x: 120, y, size: 22, fill: '#2f4a2a', stroke: '#2f4a2a', sw: 6},
  {kind: 'text', text, x: 120, y, size: 22, fill: '#f4efe6'},
];
// The cover compositions set chrome.channelLabel to '' (index.ts) and draw the NG Story mark and story label here.
const mark: CoverElement[] = [...small('NG Story', 151), ...small('เรื่องสมมุติ', 181)];
type Move = NonNullable<CoverLayout['plateMove']>;
const picture = (id: string, plate: string, local: number, plateMove: Move | undefined, elements: CoverElement[] = [], vignette = 0.25): Cover => ({
  id, plate, local, lines: [], scrim: false, layout: {...(plateMove && {plateMove}), grade: {vignette}, elements: [...elements, ...mark]},
});
/** A cue stroke over a dark wider one, so it survives any ground. */
const cue = (d: string, w: number, color = '#ff3b30'): CoverElement[] => [
  {kind: 'path', d, stroke: '#2a1410', sw: w + 14, linecap: 'round'},
  {kind: 'path', d, stroke: color, sw: w, linecap: 'round'},
];
const ring = (cx: number, cy: number, rx: number, ry: number): CoverElement[] => [
  {kind: 'ellipse', cx, cy, rx, ry, fill: 'none', stroke: '#2a1410', sw: 30},
  {kind: 'ellipse', cx, cy, rx, ry, fill: 'none', stroke: '#ff3b30', sw: 16},
];
export const EDU57_PICS: Cover[] = [
  picture('P1-bucket-vs-box', 'EDU57-B01-SH01', 25, undefined, ring(932, 1022, 66, 84)),
  picture('P2-ears-on-fire', 'EDU57-B03-SH02', 36, undefined),
  picture('P3-tongue-chilli', 'EDU57-B02-SH03', 59, undefined),
  picture('P4-box-macro', 'EDU57-B01-SH02', 25, undefined),
  picture('P5-boast', 'EDU57-B01-SH06', 68, undefined),
];
export const EDU57_COVER_STYLE: CoverStyle = {accent: '#ffd23f'};
export const EDU57_PICK = 'P1-bucket-vs-box';

/**
 * Pick 2 (Cover, 2026-12-03): five texts on P1 (EDU57-B01-SH01 local 25) plus five titles (CV11). Same picture, ring and mark; a dark floor
 * (calm band) from y 1130 holds the headline, last baseline 1520 (above 1540). Words are all spoken or shown: ดับเผ็ด/เผ็ด (L06, L12), ซด (L05, L07),
 * พริก 10 เม็ด (L02), ทอง (L02, L16-L17). Nothing claims water makes the burn hotter; no casein or fat claim.
 * Text angles: C1 yes/no bet, C2 you, C3 extreme number, C4 wrong vs right (red-yellow sticker, with "?"), C5 contradiction/contest (who gets the gold).
 * Titles (formula, paying lines; T1 is the decided working title and the recommended one):
 *   T1 contradiction/scale "น้ำเปล่าทั้งถัง แพ้นมกล่องเดียว: แข่งส้มตำ ไมค์ปะทะยาย"   L01, L12, L17
 *   T2 survival yes/no     "ซดน้ำทั้งถัง เผ็ดยังไม่หาย? ยายทองจิบนมกล่องเดียว"      L05-L08, L12
 *   T3 you transformed     "ถ้าคุณกินพริก 10 เม็ด จะดับเผ็ดด้วยอะไร?"               L02, L06, L12
 *   T4 myth/mistake        "ดับเผ็ดด้วยน้ำ ผิดมาตลอด? นักวิจัยเทียบอึกต่ออึก"        L06, L12
 *   T5 scale/contest       "ไมค์ตัวเท่าตู้เย็น vs ยายตัวเท่าถัง ใครกินพริกชนะ?"      L03, L16-L17 (asks, does not give the result)
 * Spacing glyphs T1 43 (3 over, the decided working title), T2 39, T3 32, T4 36, T5 39. Recommended: C1 with T1 (C1 words repeat none of T1's); T3 would repeat "ดับเผ็ด" with C1.
 */
const FLOOR = (y0: number, max = 0.94): CoverElement[] => [
  ...Array.from({length: 26}, (_, i) => ({kind: 'rect' as const, x: 0, y: y0 + i * 10, w: 1080, h: 10, fill: '#1b2230', opacity: max * ((u) => u * u * (3 - 2 * u))((i + 0.5) / 26), under: true})),
  {kind: 'rect', x: 0, y: y0 + 260, w: 1080, h: 1920 - y0 - 260, fill: '#1b2230', opacity: max, under: true},
];
const P1 = {plate: 'EDU57-B01-SH01', local: 25, scrim: false as const};
const BAND: CoverLayout = {grade: {vignette: 0.25}, elements: [...FLOOR(1130), ...ring(932, 1022, 66, 84), ...mark]};
const two = (id: string, a: string, sa: number, b: string, sb: number, look?: Cover['look']): Cover => ({...P1, id, ...(look && {look}), layout: BAND, lines: [
  {text: a, y: 1325, size: sa, x: 520},
  {text: b, y: 1520, size: sb, accent: true, x: 520}]});
export const EDU57_COVERS: Cover[] = [
  two('C1-put-out-yes-no', 'ดับเผ็ด', 190, 'ได้มั้ย?', 210),
  two('C2-you-pick', 'คุณจะซด', 180, 'อะไร?', 220),
  two('C3-ten-chillies', 'พริก', 190, '10 เม็ด!', 220),
  two('C4-wrong-way', 'ซดน้ำ', 190, 'ผิดมั้ย?', 200, {label: {color: '#ffd23f', ink: '#1b120a', pad: 0.3}}),
  two('C5-who-gets-gold', 'ใครได้', 190, 'ทอง?', 230),
];
