import type {Cover, CoverLayout, CoverStyle} from '../cover-overlay';
// The cover composition's chrome still prints the shared default label "@TamMaiLa" at (120, 128); the chip hides it so only the NG Story mark reads (as on EP44, EP47).
const mark: NonNullable<CoverLayout['elements']> = [
  {kind: 'rect', x: 108, y: 126, w: 150, h: 36, rx: 10, fill: '#241812', opacity: 0.94},
  {kind: 'text', text: 'NG Story', x: 120, y: 151, size: 22, fill: '#1b222b', stroke: '#1b222b', sw: 6},
  {kind: 'text', text: 'NG Story', x: 120, y: 151, size: 22, fill: '#f4efe6'},
];
const picture = (id: string, plate: string, local: number, grade: CoverLayout['grade'], elements: CoverLayout['elements'] = []): Cover => ({
  id, plate, local, lines: [], scrim: false, layout: {grade, elements: [...mark, ...elements]},
});
const ring = (cx: number, cy: number, rx: number, ry: number): NonNullable<CoverLayout['elements']> => [
  {kind: 'ellipse', cx, cy, rx, ry, stroke: '#2a1c12', sw: 26},
  {kind: 'ellipse', cx, cy, rx, ry, stroke: '#ff5d49', sw: 14},
];
const LOW = {vignette: 0.2, edge: {side: 'bottom' as const, size: 640, opacity: 0.3}};
/**
 * EDU-EP41-SHORT-PIC-COVERS, pick 1 R1 (2026-11-28, Cover; CV04, CV07, CV09). Script EDU-EP41-SCRIPT-R1, Boat FACTCHECK-R1, board BOARD-R2, draft R3 passed. Channel edu, mark NG Story.
 * Hook sheet:
 *   Promise: the viewer finds out why a cold drink in the mouth hurts in the forehead (L01; answer L06-L08).
 *   Stakes: a sharp stab in the forehead while the bus is coming (L05, L09-L12), then a second round (L15). Comic pain only, no injury.
 *   Gaps: (1) Why the forehead when the cold is in the mouth? L06-L08. (2) Is my brain freezing? yes/no, L05-L06. (3) Does drinking faster make it worse? yes/no, L10-L11. (4) Once it passes, am I safe? yes/no, L13-L15. (5) Can anything help? yes/no, L16-L17.
 *   Never shown: the shared nerve lines, the answer words (nerve, wrong guess), the tongue-on-palate fix.
 * Headline band (calm, named for pick 2): per picture, see scripts/edu-series/ep41/short/cover/notes.md.
 * Plate frames are shot-local (cover frame 15 of its 1 s scene). All five are episode plates (no new painting, no Boss dependency, no registry change). Ring is a pick-1 graphic cue.
 * Picture ideas: face, subject close, odd view, danger moment (bus), dare (swaps "scale shock": the film has no tiny-vs-huge beat).
 */
export const EDU41_PICS: Cover[] = [
  picture('P1-shock-face', 'EDU41-B04-SH03', 15, LOW),
  picture('P2-cup-throb', 'EDU41-B01-SH02', 29, LOW),
  picture('P3-brain-dial', 'EDU41-B02-SH05', 30, LOW),
  picture('P4-bus-stab', 'EDU41-B03-SH04', 60, LOW, ring(808, 712, 125, 140)),
  picture('P5-cup-dare', 'EDU41-B01-SH04', 70, LOW),
];
export const EDU41_COVER_STYLE: CoverStyle = {accent: '#ff5d49'};

/**
 * EDU-EP41-SHORT-COVERS: pick 2 (cover-design skill sections 3-7), Cover, 2026-11-28. Picture P1-shock-face (EDU41-B04-SH03 local 15, taken for the user by the fast lane, 9/10), painted star kept.
 * Hook sheet: the PIC header above. Band: lower frame over the shirt and the empty top of the cup, y 1220-1540, bottom edge grade. Last baseline 1510 (CV06 limit 1540). Mark NG Story.
 * Accent red #ff5d49 on the stakes words. No nerve, no wrong-guess answer, no tongue fix, no brand logo.
 *
 * Candidates (one text angle each):
 *   C1 contradiction      "เย็นที่ปาก / จี๊ดหน้าผาก"   accent line 2  L01 (F001, F002)
 *   C2 you                "คุณก็เคย / จี๊ดแบบนี้?"      accent line 2  question, not a claim that everyone gets it (F011)
 *   C3 number             "แก้วละ 20 / ไม่ทิ้ง!"        accent line 2  L03, L12 (sticker "20.-")
 *   C4 contradiction bet  "ยิ่งรีบดูด / ยิ่งโดน?"        accent line 2  L10-L11 (F007: more likely, hedged by "?")
 *   C5 one yes/no         "สมอง / แข็ง?" red sticker     L05, answered "no" at L06 (F012)
 * Titles (skill section 4, CV11; scores and pairs in scripts/edu-series/ep41/short/cover/notes.md):
 *   T1 contradiction  "ทำไมดูดสเลอปี้เร็ว ๆ แล้วจี๊ดหน้าผาก"     L01, L06-L08
 *   T2 you            "ถ้าคุณรีบดูดสเลอปี้ จะปวดตรงไหน?"        L02-L05
 *   T3 myth           "ดูดสเลอปี้จนสมองแข็ง ได้จริงเหรอ?"        L05-L06
 *   T4 survival       "จี๊ดจากสเลอปี้หายแล้ว รอดจริงมั้ย?"       L13-L15
 *   T5 number         "สเลอปี้แก้วใหญ่ใน 1 นาที จะโดนอะไร?"     L02-L05
 */
const CV = {plate: 'EDU41-B04-SH03', local: 15, scrim: false as const};
const BAND: CoverLayout = {grade: {vignette: 0.3, edge: {side: 'bottom', size: 900, opacity: 0.8}}, elements: mark};
const RED = {accentFill: '#ff5d49'};
const two = (id: string, a: string, sa: number, b: string, sb: number): Cover => ({...CV, id, look: RED, layout: BAND, lines: [
  {text: a, y: 1320, size: sa, x: 540},
  {text: b, y: 1510, size: sb, accent: true, x: 540}]});
export const EDU41_COVERS: Cover[] = [
  two('C1-mouth-forehead', 'เย็นที่ปาก', 155, 'จี๊ดหน้าผาก', 165),
  two('C2-you-had-it', 'คุณก็เคย', 160, 'จี๊ดแบบนี้?', 175),
  two('C3-twenty-baht', 'แก้วละ 20', 160, 'ไม่ทิ้ง!', 205),
  two('C4-rush-hit', 'ยิ่งรีบดูด', 160, 'ยิ่งโดน?', 200),
  {...CV, id: 'C5-brain-frozen', look: {label: {color: '#ff5d49', ink: '#ffffff', pad: 0.3}}, layout: BAND, lines: [
    {text: 'สมอง', y: 1260, size: 235, accent: true, x: 540},
    {text: 'แข็ง?', y: 1525, size: 235, accent: true, x: 540}]},
];
