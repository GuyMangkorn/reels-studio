import type {Cover, CoverElement, CoverLayout, CoverStyle} from '../cover-overlay';

/**
 * EDU-EP54-SHORT covers (Cover, 2026-11-29; CV04, CV07, CV09, CV11). Script EDU-EP54-SCRIPT-R2, Boat EDU-EP54-FACTCHECK-R1 (O3), BOARD-R4.
 * Channel edu, mark NG Story. Notes, scores and sheets: scripts/edu-series/ep54/short/cover/notes.md.
 * Hook sheet:
 *   Promise: the viewer finds out why lifts so often have a big mirror (L01; answers L09-L10 as a told tale, L15 the in-lift job).
 *   Stakes: Tee gets lost in the mirror and rides past his own floor (L03-L04; L18-L19). Inside the tale, the owner would sooner sell the building (L06).
 *   Gaps: (1) Is the mirror only for fixing hair? yes/no, L11, L15. (2) Who is it for? L15. (3) What is its other job? L11, L15.
 *         (4) Why did the complaints stop when the lift got no faster? L09-L10 (tale). (5) Why does Tee forget the wait in three seconds? L03-L04.
 *   Never shown: the wheelchair rear view and Nun (L12-L16), Tee's missed floor (L18-L19).
 * Headline band: the lift ceiling above Tee's head (y 250-630) under a top edge grade.
 * Not registered in ./index.ts (EP54 shots are `Pic` functions, not registry plates, and the final render was running): the stills render from
 * the cover-only entry src/painted/edu54/covers-index.tsx; `plate` below is that entry's picture id.
 * Titles (CV11; T2 recommended with C1):
 *   T1 everyday why   "ทำไมลิฟต์ชอบติดกระจกเงาบานใหญ่?"            L01
 *   T2 you            "กระจกในลิฟต์ที่คุณส่อง มีอีกงานนะ"           L11, answer L15
 *   T3 told tale      "เรื่องเล่า: ลิฟต์ช้าเท่าเดิม แต่หายบ่น?"       L09-L10 (tale)
 *   T4 number         "บ่นลิฟต์ช้าอยู่ดี ๆ ทำไมลืมใน 3 วิ?"          L04
 *   T5 contradiction  "ลิฟต์แคบ ๆ จะติดกระจกบานใหญ่ไปทำไม?"          L15
 */

const mark: CoverElement[] = [
  {kind: 'text', text: 'NG Story', x: 120, y: 151, size: 22, fill: '#2f4a2a', stroke: '#2f4a2a', sw: 6},
  {kind: 'text', text: 'NG Story', x: 120, y: 151, size: 22, fill: '#f4efe6'},
];
const picture = (id: string, grade: CoverLayout['grade'], elements: CoverElement[] = []): Cover => ({
  id, plate: id, local: 15, lines: [], scrim: false, layout: {grade, elements: [...elements, ...mark]},
});
/** Steel mirror frame and two glass glints, so a mirror-side lens reads as "seen in the mirror". */
const glint = (d: string, w: number, o: number): CoverElement => ({kind: 'path', d, stroke: '#ffffff', sw: w, opacity: o, linecap: 'round'});
const FRAME: CoverElement[] = [
  {kind: 'path', d: 'M 0 0 H 1080 V 1920 H 0 Z M 46 46 V 1874 H 1034 V 46 Z', evenodd: true, fill: '#8e969d'},
  {kind: 'path', d: 'M 46 46 H 1034 V 1874 H 46 Z', stroke: '#3d444b', sw: 10},
  glint('M 90 760 L 330 430', 44, 0.42), glint('M 90 900 L 260 665', 16, 0.42), glint('M 820 1720 L 990 1480', 30, 0.35),
];

/** A red cue stroke over a dark wider one, so it survives any ground. */
const cue = (d: string, w: number): CoverElement[] => [
  {kind: 'path', d, stroke: '#2a1410', sw: w + 14, linecap: 'round'},
  {kind: 'path', d, stroke: '#ff3b30', sw: w, linecap: 'round'},
];
/** P3: the lobby mirror's brass edge, and two dashed side-eye lines between the pair's eyes. */
const SIDE_EYE: CoverElement[] = [
  {kind: 'path', d: 'M 0 0 H 1080 V 1920 H 0 Z M 40 40 V 1880 H 1040 V 40 Z', evenodd: true, fill: '#a9843c'},
  {kind: 'path', d: 'M 40 40 H 1040 V 1880 H 40 Z', stroke: '#4d3a18', sw: 10},
  glint('M 70 420 L 250 160', 40, 0.4), glint('M 70 540 L 170 390', 14, 0.4),
  ...cue('M 415 662 L 645 718 M 595 668 L 650 720 L 578 737', 14),
  ...cue('M 665 852 L 435 806 M 487 786 L 430 805 L 478 852', 14),
];

export const EDU54_PICS: Cover[] = [
  picture('P1-vain-face', {vignette: 0.25}, FRAME),
  picture('P2-giant-mirror', {vignette: 0.3}),
  picture('P3-side-eye', {vignette: 0.25}, SIDE_EYE),
  picture('P4-sell-the-building', {vignette: 0.25}),
  picture('P5-slow-lift', {vignette: 0.25}),
];
export const EDU54_COVER_STYLE: CoverStyle = {accent: '#ffd23f'};
// Pick 1: P1-vain-face taken for the user by the fast lane (9/10, highest); P2-P5 are shown at R4.
export const EDU54_PICK = 'P1-vain-face';
const BAND: CoverLayout = {grade: {vignette: 0.25, edge: {side: 'top', size: 820, opacity: 0.55}},
  elements: [...FRAME.map((e) => ({...e, under: true})), ...mark]};
const P1 = {plate: EDU54_PICK, local: 15, scrim: false as const, layout: BAND};
const two = (id: string, a: string, sa: number, b: string, sb: number): Cover => ({...P1, id, lines: [
  {text: a, y: 392, size: sa, x: 540}, {text: b, y: 594, size: sb, accent: true, x: 540}]});
// Pick 2: five texts on P1; the user picks at R4. C1 recommended.
export const EDU54_COVERS: Cover[] = [
  two('C1-just-for-hair', 'แค่ไว้', 150, 'เซ็ตผม?', 215),
  two('C2-you-too', 'คุณก็', 150, 'ส่อง?!', 235),
  two('C3-three-seconds', '3 วิ', 160, 'ลืมบ่น!', 220),
  two('C4-for-whom', 'มีไว้', 150, 'ให้ใคร?', 225),
  {...P1, id: 'C5-beats-hair', look: {label: {color: '#ff3b30', ink: '#ffffff', pad: 0.3}}, lines: [
    {text: 'สำคัญกว่า', y: 380, size: 145, x: 540}, {text: 'ทรงผม!', y: 590, size: 190, accent: true, x: 540}]},
];
