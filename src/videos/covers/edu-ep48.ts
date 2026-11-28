import type {Cover, CoverLayout, CoverStyle} from '../cover-overlay';
// The cover composition's chrome still prints the shared default label "@TamMaiLa" at (120, 128); the chip hides it so only the NG Story mark reads (as on EP47).
const mark: NonNullable<CoverLayout['elements']> = [
  {kind: 'rect', x: 108, y: 126, w: 150, h: 36, rx: 10, fill: '#241812', opacity: 0.94},
  {kind: 'text', text: 'NG Story', x: 120, y: 151, size: 22, fill: '#1b222b', stroke: '#1b222b', sw: 6},
  {kind: 'text', text: 'NG Story', x: 120, y: 151, size: 22, fill: '#f4efe6'},
];
const ring = (cx: number, cy: number, rx: number, ry: number): NonNullable<CoverLayout['elements']> => [
  {kind: 'ellipse', cx, cy, rx, ry, stroke: '#2a1c12', sw: 28},
  {kind: 'ellipse', cx, cy, rx, ry, stroke: '#ff3b30', sw: 16},
];
const LOW = {vignette: 0.25, edge: {side: 'bottom' as const, size: 780, opacity: 0.5}};
const picture = (id: string, plate: string, local: number, grade: CoverLayout['grade'], elements: NonNullable<CoverLayout['elements']> = []): Cover => ({
  id, plate, local, lines: [], scrim: false, layout: {grade, elements: [...mark, ...elements]},
});
/**
 * EDU-EP48-SHORT-PIC-COVERS, pick 1 R1 (2026-11-28, Cover; CV04, CV07, CV09). Script EDU-EP48-SCRIPT-R2, Boat EDU-EP48-FC-R1 + FC-ADD1/2, rows ROWS-R4, R3 draft passed. Channel edu, mark NG Story.
 * Hook sheet:
 *   Promise: the viewer finds out why a pen cap has a hole (L01; answer L03, L10, L12, L17).
 *   Stakes: a chewed cap is gasped into Beam's windpipe in an exam (L06); he whistles and is taken to hospital (L07-L08, L13-L14). Never claimed that the hole saves (L13).
 *   Gaps: (1) Is the cap hole for the ink? yes/no, L02-L03. (2) If you inhale a cap, can you still breathe? yes/no, L10 (this story's cap, because air passes the hole). (3) Is it required? L12. (4) Does the hole mean you are safe? yes/no, L13 (no).
 *   Never shown: the cap back in Beam's mouth in hospital (L15-L16 ending), the air line through the hole (L10), the doctor holding the removed cap (L14-L15).
 * Headline band (calm, named for pick 2): lower frame y 1200-1540 under a bottom edge grade.
 * All five are episode plates (EDU48-*, shot-local frames; cover frame 15). No new cover painting: no Boss dependency and no registry change while the final render runs.
 * Pen: Lancer 825 shape as the episode draws it; no name, logo or standard mark (FC-ADD1; cap hole at the top end confirmed by the user's real pen).
 * Scores and sheets: scripts/edu-series/ep48/short/cover/notes.md.
 */
export const EDU48_PICS: Cover[] = [
  picture('P1-chew-sweat', 'EDU48-B02-SH02', 84, LOW, ring(768, 938, 178, 105)),
  picture('P2-gasp-face', 'EDU48-B02-SH04', 60, LOW, ring(552, 876, 105, 80)),
  picture('P3-cap-in-windpipe', 'EDU48-B02-SH05', 45, {vignette: 0.2}, ring(424, 900, 105, 170)),
  picture('P4-through-the-hole', 'EDU48-B01-SH01', 40, {vignette: 0.3}),
  picture('P5-cap-close', 'EDU48-B01-SH03', 20, {vignette: 0.3}),
];
export const EDU48_COVER_STYLE: CoverStyle = {accent: '#ffd23f'};

/**
 * EDU-EP48-SHORT-COVERS: pick 2 (cover-design skill sections 3-7), Cover, 2026-11-28. Picture P1-chew-sweat (EDU48-B02-SH02 local 84, taken for the user by the fast lane, 9/10), ring on the cap kept.
 * Hook sheet: the PIC header above. Band: Beam's shirt, y 1200-1540, bottom edge grade. Last baseline 1505 (CV06 limit 1540). Mark NG Story.
 * Accent red #ff5d49 on the stakes line. No air line, no souvenir ending, no claim that the hole saves, no standard mark, no brand.
 *
 * Candidates (one text angle each):
 *   C1 survival bet        "สูดเข้าไป / รอดมั้ย?"      L06 สูด; answered L10, L13 (this story's cap)
 *   C2 you                 "คุณก็ / กัดแบบนี้?"         L04-L05 shown habit, L16
 *   C3 number              "ข้อ 17 / ฝาหลุด!"          L05 ข้อสิบเจ็ด, L06 ฝาหลุด
 *   C4 contradiction       "ยิ่งยาก / ยิ่งกัด!"          L05 กัดแรงขึ้น, L06 ยาก; swaps wrong-vs-right (the film never says อย่า)
 *   C5 odd detail, sticker "ต้องรั่ว!"                   L12 verbatim
 * Titles (skill section 4, CV11; scores in scripts/edu-series/ep48/short/cover/notes.md):
 *   T1 myth/why     "ทำไมฝาปากกามีรู? เผื่อคนอย่างคุณ"      L01, L03 เผื่อ, L17
 *   T2 you          "ถ้าคุณสำลักฝาปากกา จะหายใจได้มั้ย?"     L03, L10
 *   T3 survival     "ฝาปากกาหลุดลงหลอดลม รอดมั้ย?"         L06, L13-L14
 *   T4 contradiction "ทำไมฝาปากกาเล็ก ๆ ต้องทำให้รั่ว?"       L12, L17
 *   T5 habit        "ชอบกัดฝาปากกา? รูนี้มีไว้เผื่อคุณ"        L03, L04
 */
const CV = {plate: 'EDU48-B02-SH02', local: 84, scrim: false as const};
const BAND: CoverLayout = {grade: {vignette: 0.25, edge: {side: 'bottom', size: 900, opacity: 0.85}}, elements: [...mark, ...ring(768, 938, 178, 105)]};
const RED = {accentFill: '#ff5d49'};
const two = (id: string, a: string, sa: number, b: string, sb: number): Cover => ({...CV, id, look: RED, layout: BAND, lines: [
  {text: a, y: 1300, size: sa, x: 520},
  {text: b, y: 1505, size: sb, accent: true, x: 520}]});
export const EDU48_COVERS: Cover[] = [
  two('C1-inhaled-survive', 'สูดเข้าไป', 165, 'รอดมั้ย?', 200),
  two('C2-you-too', 'คุณก็', 170, 'กัดแบบนี้?', 175),
  two('C3-question-17', 'ข้อ 17', 170, 'ฝาหลุด!', 200),
  two('C4-harder-bite', 'ยิ่งยาก', 170, 'ยิ่งกัด!', 200),
  {...CV, id: 'C5-must-leak', look: {label: {color: '#ff5d49', ink: '#ffffff', pad: 0.3}}, layout: BAND, lines: [
    {text: 'ต้องรั่ว!', y: 1440, size: 230, accent: true, x: 520}]},
];
