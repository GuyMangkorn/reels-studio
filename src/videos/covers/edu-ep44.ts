import type {Cover, CoverLayout, CoverStyle} from '../cover-overlay';
const mark: NonNullable<CoverLayout['elements']> = [
  {kind: 'text', text: 'NG Story', x: 120, y: 151, size: 22, fill: '#1b222b', stroke: '#1b222b', sw: 6},
  {kind: 'text', text: 'NG Story', x: 120, y: 151, size: 22, fill: '#f4efe6'},
];
const picture = (id: string, plate: string, local: number, grade: CoverLayout['grade'], elements: CoverLayout['elements'] = []): Cover => ({
  id, plate, local, lines: [], scrim: false, layout: {grade, elements: [...mark, ...elements]},
});
/**
 * EDU-EP44-SHORT-PIC-COVERS, pick 1 R1 (2026-11-24, Cover; CV04, CV07, CV09). Script R1.3, Boat FACTCHECK-R1.2 (PASS), scenes SCENE-R1, draft R3 passed. Channel edu, mark NG Story.
 * Promise: the viewer finds out why fresh pineapple stings the tongue and why canned does not (L05 cause, hedged "เชื่อกันว่า"; L14 canned, heat destroyed the enzyme).
 * Stakes: Uncle Lek's tongue, five pineapples in five minutes for a motorbike; mild sting only, never injury (L04, L07; Boat VD44-10: no bleeding, no "ย่อยลิ้น", pink tongues, no teeth or faces on pineapples).
 * Gaps: (1) Does pineapple really "eat" you back? yes/no, L00A tease, L02, L05-L06. (2) Why does it sting? L05. (3) Who wins, the big man or the grandmother? L11-L12, L16. (4) Does salt help? L10, L12. (5) Why does canned not sting? L14.
 * Never shown: the crate of cans and the "canned does not sting" payoff (L13-L14, L16), the motorbike going to Yai (L16), the inside views (ภาพจำลอง, L05/L14; they cannot carry the label on a cover). No salt working, no bleeding.
 * Headline band (calm, named for pick 2): the mint table below the subject, y 1200-1500, bottom edge grade; P1, P2, P5 mint is bare, P3 and P4 have slice stacks in it (headline over a dark scrim then).
 * Plate frames are shot-local (cover frame 15 of its 1 s scene). All five are plates (no Boss dependency). Rings are pick-1 graphic cues, red over dark.
 * Scores and sheets: scripts/edu-series/ep44/short/cover/notes.md.
 */
const LOW = {vignette: 0.2, edge: {side: 'bottom' as const, size: 640, opacity: 0.3}};
const ring = (cx: number, cy: number, rx: number, ry: number): NonNullable<CoverLayout['elements']> => [
  {kind: 'ellipse', cx, cy, rx, ry, stroke: '#2a1c12', sw: 26},
  {kind: 'ellipse', cx, cy, rx, ry, stroke: '#ff5d49', sw: 14},
];
export const EDU44_PICS: Cover[] = [
  picture('P1-giant-slice', 'EDU44-B01-SH01', 23, LOW),
  picture('P2-wince-bite', 'EDU44-B02-SH04', 38, LOW),
  picture('P3-stare-mid-bite', 'EDU44-B01-SH02', 30, LOW, ring(724, 752, 112, 108)),
  picture('P4-tongue-out-cry', 'EDU44-B02-SH02', 40, LOW, ring(608, 672, 62, 92)),
  picture('P5-yai-tongue', 'EDU44-B04-SH03', 70, LOW, ring(592, 640, 70, 88)),
];
export const EDU44_COVER_STYLE: CoverStyle = {accent: '#f4c660'};

/**
 * EDU-EP44-SHORT-COVERS: pick 2 (cover-design skill sections 3-7), Cover, 2026-11-24. Picture P1-giant-slice (EDU44-B01-SH01 local 23, picked by the fast lane, 10/10), no ring.
 * Hook sheet: the PIC header above (SCRIPT-R1.3, FACTCHECK-R1.2). Band: the bare mint table y 1200-1500, bottom edge grade. Last baseline 1480 (CV06 limit 1540). Mark NG Story.
 * Accent red #ff5d49 on the stakes word. Boat limits kept: hedge by "?", no injury, no teeth or faces on pineapples, no inside view, no canned crate, no salt working, no motorbike winner.
 *
 * Candidates (one text angle each; every word said in the film):
 *   C1 you              "สับปะรด / กำลังกินคุณ?"   accent line 2  L00A tease (K00A-K00B), L02 grounds, L05-L06 pays (hedged by "?")
 *   C2 extreme number   "5 ลูก / 5 นาที"          accent line 2  L00 "ห้าลูก ห้านาที"
 *   C3 contradiction    "ยิ่งกิน / ยิ่งแสบ?"       accent line 2  L03-L04, L07 (sweet, then sting, then worse); L05 cause
 *   C4 wrong vs right   "จิ้มเกลือ / ช่วยมั้ย?"    accent line 2  L08-L10 (Yai's belief), L12 (her answer); no relief shown
 *   C5 one huge word    "จี๊ด!" on a red sticker    L04 Lek's line; the viewer's own tongue
 *   Not used: "กระป๋อง" (L13-L14 payoff), "ยายชนะ" (L12, L16), "ย่อยลิ้น", any injury word, "อย่า" (the film never says do not eat).
 * Titles (skill section 4, CV11; scores and pairs in scripts/edu-series/ep44/short/cover/notes.md):
 *   T1 you transformed "ถ้าคุณกินสับปะรด 5 ลูกใน 5 นาที… ลิ้นจะเป็นไง?"  L00 ("ห้าลูก ห้านาที"), L03-L07, L14
 *   T2 survival yes/no "แข่งกินสับปะรด 5 ลูก ชนะมอไซค์ได้มั้ย?"          L00-L01, L11-L12, L16
 *   T3 contradiction   "สับปะรดหวาน… ทำไมกินแล้วลิ้นแสบ?"              L03-L05
 *   T4 scale / extreme "สับปะรด 5 ลูก 5 นาที แลกมอไซค์ 1 คัน!"             L00-L01
 *   T5 myth / mistake  "แสบลิ้นเพราะกรดอย่างเดียว… จริงเหรอ?"              L05 (hedged: enzyme and acid)
 */
const CV = {plate: 'EDU44-B01-SH01', local: 23, scrim: false as const};
// The cover composition's chrome still prints the shared default label "@TamMaiLa" at (120, 128); the chip hides it so only the NG Story mark reads (reported to the coordinator).
const CHIP: NonNullable<CoverLayout['elements']> = [{kind: 'rect', x: 108, y: 126, w: 150, h: 36, rx: 10, fill: '#1b222b', opacity: 0.92}];
const BAND: CoverLayout = {grade: {vignette: 0.2, edge: {side: 'bottom', size: 760, opacity: 0.42}}, elements: [...CHIP, ...mark]};
const RED = {accentFill: '#ff5d49'};
export const EDU44_COVERS: Cover[] = [
  {...CV, id: 'C1-you-eaten', look: RED, lines: [
    {text: 'สับปะรด', y: 1290, size: 160, x: 540},
    {text: 'กำลังกินคุณ?', y: 1465, size: 165, accent: true, x: 540}], layout: BAND},
  {...CV, id: 'C2-number-5x5', look: RED, lines: [
    {text: '5 ลูก', y: 1290, size: 170, x: 540},
    {text: '5 นาที', y: 1470, size: 190, accent: true, x: 540}], layout: BAND},
  {...CV, id: 'C3-more-more', look: RED, lines: [
    {text: 'ยิ่งกิน', y: 1290, size: 165, x: 540},
    {text: 'ยิ่งแสบ?', y: 1470, size: 185, accent: true, x: 540}], layout: BAND},
  {...CV, id: 'C4-salt-help', look: RED, lines: [
    {text: 'จิ้มเกลือ', y: 1290, size: 160, x: 540},
    {text: 'ช่วยมั้ย?', y: 1465, size: 175, accent: true, x: 540}], layout: BAND},
  {...CV, id: 'C5-jii', look: {label: {color: '#ff5d49', ink: '#ffffff', pad: 0.3}}, lines: [
    {text: 'จี๊ด!', y: 1440, size: 330, accent: true, x: 540}], layout: BAND},
];
