import type {Cover, CoverElement, CoverLayout, CoverStyle} from '../cover-overlay';

/**
 * EDU-EP55-SHORT covers (Cover, 2026-11-30; CV04, CV07, CV09, CV11). Script EDU-EP55-SCRIPT-R1, Boat EDU-EP55-FACTCHECK-R1, BOARD-R4.
 * Channel edu, mark NG Story. Notes, scores and sheets: scripts/edu-series/ep55/short/cover/notes.md.
 * Hook sheet:
 *   Promise: the viewer finds out why the urge to pee jumps right at the front door (L01; answer L08, hedged "เชื่อกันว่า").
 *   Stakes: Bank may wet himself at his own door, then finds the toilet taken and the shower running (L04-L05, L16-L19).
 *   Gaps: (1) Why now, after an hour of traffic? L08. (2) Does this have a real name? yes/no, L05, L07. (3) Can a photo of a door do it?
 *         yes/no, L11. (4) Is the open door the end of it? yes/no, L15. (5) Does he make it? yes/no, L17-L19 (never answered on screen).
 *   Never shown: the locked bathroom, Mum, the shower (L17-L19); the name "อาการกุญแจเสียบประตู" (L07).
 * Headline band: the wall and door above Bank's hair (y 250-560) under a top edge grade.
 * Not registered in ./index.ts (EP55 shots are `Pic55` functions, not registry plates, and the final render was running): the stills render
 * from the cover-only entry src/painted/edu55/covers-index.tsx; `plate` below is that entry's picture id.
 * Titles (CV11; T1 recommended with C2; the user picks both at R4):
 *   T1 everyday why   "ทำไมปวดฉี่พุ่ง ตอนกำลังไขกุญแจ?"           L01, answer L08
 *   T2 you            "คุณปวดฉี่จี๊ด ตอนเจอประตูตัวเองมั้ย?"        L01, L05
 *   T3 contradiction  "อั้นฉี่มาตลอดทาง ทำไมแพ้หน้าประตู?"          L02-L03
 *   T4 odd name       "ฉี่เล็ดตอนไขประตู มีชื่อเรียกด้วย?"            L05-L07
 *   T5 odd fact       "บางคนแค่เห็นรูปประตู ก็ปวดฉี่ได้?"             L11
 */

const mark: CoverElement[] = [
  {kind: 'text', text: 'NG Story', x: 120, y: 151, size: 22, fill: '#2f4a2a', stroke: '#2f4a2a', sw: 6},
  {kind: 'text', text: 'NG Story', x: 120, y: 151, size: 22, fill: '#f4efe6'},
];
const picture = (id: string, grade: CoverLayout['grade'], elements: CoverElement[] = []): Cover => ({
  id, plate: id, local: 15, lines: [], scrim: false, layout: {grade, elements: [...elements, ...mark]},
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
/** P1: shiver marks beside his head. */
const SHIVER = [...cue('M 95 650 Q 70 700 92 752', 14, '#ffffff'), ...cue('M 55 625 Q 18 702 52 782', 14, '#ffffff')];
/** P2: knocking-knee marks. */
const KNEES = [...cue('M 385 1420 Q 345 1495 385 1570', 16, '#ffffff'), ...cue('M 325 1395 Q 268 1495 325 1595', 16, '#ffffff'),
  ...cue('M 690 1420 Q 730 1495 690 1570', 16, '#ffffff'), ...cue('M 750 1395 Q 807 1495 750 1595', 16, '#ffffff')];
/** P4: alarm rays over the red button. */
const ALARM = [...cue('M 175 1060 L 175 985', 18, '#ffd23f'), ...cue('M 265 1085 L 320 1025', 18, '#ffd23f'), ...cue('M 85 1085 L 40 1025', 18, '#ffd23f')];

export const EDU55_PICS: Cover[] = [
  picture('P1-panic-keys', {vignette: 0.25}, SHIVER),
  picture('P2-pee-dance-door', {vignette: 0.25}, KNEES),
  picture('P3-keyhole-miss', {vignette: 0.25}, ring(478, 1000, 100, 160)),
  picture('P4-brain-alarm', {vignette: 0.3}, ALARM),
  picture('P5-endless-hall', {vignette: 0.55}, [...ring(550, 838, 110, 205),
    {kind: 'path', d: 'M 560 1660 L 562 1110', stroke: '#2a1410', sw: 34, dash: '60 44'}, {kind: 'path', d: 'M 560 1660 L 562 1110', stroke: '#ff3b30', sw: 20, dash: '60 44'},
    ...cue('M 508 1135 L 562 1072 L 616 1135', 20)]),
];
export const EDU55_COVER_STYLE: CoverStyle = {accent: '#ffd23f'};
export const EDU55_PICK = 'P1-panic-keys';
// Pick 1: P1-panic-keys taken for the user by the fast lane (9/10, highest); P2-P5 are shown at R4.
const BAND: CoverLayout = {grade: {vignette: 0.25, edge: {side: 'top', size: 820, opacity: 0.55}}, elements: [...SHIVER, ...mark]};
const P1 = {plate: EDU55_PICK, local: 15, scrim: false as const, layout: BAND};
const two = (id: string, a: string, sa: number, b: string, sb: number): Cover => ({...P1, id, lines: [
  {text: a, y: 335, size: sa, x: 540}, {text: b, y: 515, size: sb, accent: true, x: 540}]});
// Pick 2: five texts on P1; the user picks at R4. C2 recommended.
export const EDU55_COVERS: Cover[] = [
  two('C1-will-he-make-it', 'จะราด!', 150, 'ทันมั้ย?', 200),
  two('C2-home-makes-worse', 'ถึงบ้าน', 150, 'ยิ่งจะราด!', 190),
  two('C3-you-too', 'คุณก็', 150, 'เป็นมั้ย?', 195),
  two('C4-one-hour', 'อั้น 1 ชม.', 140, 'แพ้ประตู!', 190),
  {...P1, id: 'C5-has-a-name', look: {label: {color: '#ff3b30', ink: '#ffffff', pad: 0.3}}, lines: [
    {text: 'อาการนี้', y: 330, size: 130, x: 540}, {text: 'มีชื่อด้วย!?', y: 515, size: 150, accent: true, x: 540}]},
];
