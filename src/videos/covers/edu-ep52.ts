import type {Cover, CoverElement, CoverLayout, CoverStyle} from '../cover-overlay';

/**
 * EDU-EP52-SHORT covers (Cover, 2026-11-29; CV04, CV07, CV09, CV11). Script EDU-EP52-SCRIPT-R2, Boat EDU-EP52-FACTCHECK-R2, BOARD-R8, R3 draft passed 24/24.
 * Channel edu, mark NG Story. Notes, scores, titles and sheets: scripts/edu-series/ep52/short/cover/notes.md.
 * Hook sheet:
 *   Promise: the viewer finds out why a few sips of coffee can send you to the toilet before the coffee reaches the colon (L01-L02; answer L08-L09).
 *   Stakes: Non cannot hold for 30 seconds in a taxi at a 180-second red light, and the driver has just washed the car (L05-L07a).
 *   Gaps: (1) Has the coffee even reached the colon? yes/no, L02. (2) How fast? L08. (3) What tells the colon? L09. (4) Is it today's coffee that
 *         wants out? yes/no, L10. (5) Is it only the caffeine? yes/no, L15.
 *   Never shown: yesterday's chicken rice (L10), the DECAF cup (L12-L15), the driver's "เหมือนเมื่อวาน" (L17).
 * Headline band: the plain cab lining above Non's head (y 250-560) under a top edge grade.
 * Not registered in ./index.ts: EP52 shots are Look functions, not registry plates, and the final render was running. The stills render from the
 * cover-only entry src/painted/edu52/covers-index.tsx; `plate` and `local` below name the source shot and shot-local frame.
 */
export const mark: CoverElement[] = [
  {kind: 'text', text: 'NG Story', x: 120, y: 151, size: 22, fill: '#2f4a2a', stroke: '#2f4a2a', sw: 6},
  {kind: 'text', text: 'NG Story', x: 120, y: 151, size: 22, fill: '#f4efe6'},
];
/** A cue stroke with a dark wider stroke under it, so it survives any ground. */
export const cue = (d: string, w = 22): CoverElement[] => [
  {kind: 'path', d, stroke: '#2a1410', sw: w + 18, linecap: 'round'},
  {kind: 'path', d, stroke: '#ff3b30', sw: w, linecap: 'round'},
];
const picture = (id: string, plate: string, local: number, grade: CoverLayout['grade'], elements: CoverElement[] = []): Cover => ({
  id, plate, local, lines: [], scrim: false, layout: {grade, elements: [...elements, ...mark]},
});

/** A dark-edged red ring. */
const ring = (cx: number, cy: number, rx: number, ry: number): CoverElement[] => [
  {kind: 'ellipse', cx, cy, rx, ry, stroke: '#2a1410', sw: 34},
  {kind: 'ellipse', cx, cy, rx, ry, stroke: '#ff3b30', sw: 18},
];
/** Gurgle marks beside Non's belly hand on P1 (the picked picture; pick 2 keeps them). */
export const P1_CUES: CoverElement[] = [...cue('M 690 1500 l 46 -34 l 30 52 l 46 -34 l 30 52', 16), ...cue('M 712 1595 l 46 -34 l 30 52 l 46 -34 l 30 52', 16)];

export const EDU52_PICS: Cover[] = [
  picture('P1-holding-it', 'EDU52S-B02-SH05', 48, {vignette: 0.25}, P1_CUES),
  picture('P2-180-seconds', 'EDU52S-B02-SH04', 15, {vignette: 0.25}),
  picture('P3-inside-gut', 'EDU52S-B01-SH03', 66, {vignette: 0.25}, [...ring(650, 885, 165, 92), ...ring(770, 1640, 108, 100)]),
  picture('P4-cup-and-belly', 'EDU52S-B01-SH01', 0, {vignette: 0.25}, [...cue('M 600 1500 l 62 -46 l 40 70 l 62 -46 l 40 70 l 62 -46'), ...cue('M 660 1625 l 62 -46 l 40 70 l 62 -46 l 40 70')]),
  picture('P5-driver-eyes', 'EDU52S-B02-SH05a', 35, {vignette: 0.3}),
];
export const EDU52_COVER_STYLE: CoverStyle = {accent: '#ffd23f'};

// Pick 1: P1-holding-it taken for the user by the fast lane (9/10, highest); P2-P5 are shown at R4.
// Pick 2: five texts on P1 (B02-SH05 local 48, same framing and cue). Angles: contradiction, extreme number, you, stakes quote (stands in for wrong
// vs right: the film forbids nothing), sticker odd detail (stands in for survival bet: the film never shows whether Non makes it). C1 recommended.
// Titles (CV11; T1 recommended, chosen to repeat no word of C1; scores in notes.md):
//   T1 contradiction  "กาแฟยังไม่ถึงลำไส้ใหญ่ ทำไมหาห้องน้ำแล้ว?"   L02, answer L09 (picked with C1, user, R4, 2026-11-29)
//   T2 everyday why   "ทำไมกินกาแฟแล้วปวดอึไวขนาดนี้?"          L01, answer L08-L09 (Boat O3 wording)
//   T3 number         "สี่นาทีหลังกาแฟ ลำไส้บางคนทำอะไร?"        L08
//   T4 myth           "ท้องปั่นหลังกาแฟ เพราะคาเฟอีนอย่างเดียว?"  L15
//   T5 you            "ถ้าท้องคุณเรียกด่วน ตอนติดไฟแดง 180 วิ?"   L04-L07
const BAND: CoverLayout = {grade: {vignette: 0.25, edge: {side: 'top', size: 820, opacity: 0.62}}, elements: [...P1_CUES, ...mark]};
const P1 = {plate: 'EDU52S-B02-SH05', local: 48, scrim: false as const, layout: BAND};
const two = (id: string, a: string, sa: number, b: string, sb: number): Cover => ({...P1, id, lines: [
  {text: a, y: 420, size: sa, x: 525},
  {text: b, y: 645, size: sb, accent: true, x: 525}]});
export const EDU52_COVERS: Cover[] = [
  two('C1-just-sipped', 'เพิ่งจิบ', 180, 'ปวดอึ?!', 220),
  two('C2-four-minutes', 'แค่', 170, '4 นาที?!', 220),
  two('C3-you-too', 'คุณก็', 180, 'เป็นมั้ย?', 210),
  two('C4-not-thirty', 'อั้นไม่ถึง', 180, '30 วิ!', 230),
  {...P1, id: 'C5-urgent-meeting', look: {label: {color: '#ff3b30', ink: '#ffffff', pad: 0.3}}, lines: [
    {text: 'ท้องเรียก', y: 410, size: 160, x: 525},
    {text: 'ประชุมด่วน!', y: 640, size: 165, accent: true, x: 525}]},
];
