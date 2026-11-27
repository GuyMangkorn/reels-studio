import type {Cover, CoverLayout, CoverStyle} from '../cover-overlay';
// The cover composition's chrome still prints the shared default label "@TamMaiLa" at (120, 128); the chip hides it so only the NG Story mark reads (as on EP44).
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
 * EDU-EP47-SHORT-PIC-COVERS, pick 1 R1 (2026-11-27, Cover; CV04, CV07, CV09). Script EDU-EP47-SCRIPT-R2, Boat FACTCHECK-R1 + R2 recheck, rows ROWS-R6, draft R4 passed. Channel edu, mark NG Story.
 * Hook sheet:
 *   Promise: the viewer finds out why Europeans ate mummy (L11-L14; answer L13-L14).
 *   Stakes: you swallow ground corpse as medicine (L01-L02); some of it was fresh corpses dried by dealers (L09); the count drinks it and keeps falling (L06-L07).
 *   Gaps: (1) Did people really eat mummy? yes/no, L01-L02. (2) What did it taste like? L06. (3) Did it work? yes/no, NOT claimed either way (L07 shows more falls). (4) Was all of it real mummy? yes/no, L08-L09. (5) Why would anyone eat it? L11-L14.
 *   Never shown: tar / bitumen, the barrel, the old book and its "mumia" page (L11-L13, L15), any translation-slip word (L14).
 * Headline band (calm, named for pick 2): lower frame y 1200-1540 under a bottom edge grade (the count's doublet in P1, P2).
 * Plate frames are shot-local (cover frame 15 of its 1 s scene). All five are episode plates (no Boss dependency, no registry change). Rings are pick-1 graphic cues.
 * Scores and sheets: scripts/edu-series/ep47/short/cover/notes.md.
 */
export const EDU47_PICS: Cover[] = [
  picture('P1-spoon-at-lips', 'EDU47-B01-SH01', 30, LOW),
  picture('P2-tears-goblet', 'EDU47-B02-SH05', 70, LOW),
  picture('P3-hands-mumia-jar', 'EDU47-B03-SH03', 81, LOW),
  picture('P4-drying-yard', 'EDU47-B03-SH04', 90, {vignette: 0.45, edge: {side: 'bottom', size: 900, opacity: 0.5}}),
  picture('P5-doctor-grinds-hand', 'EDU47-B02-SH03', 40, LOW, ring(685, 1078, 140, 90)),
];
export const EDU47_COVER_STYLE: CoverStyle = {accent: '#f4c660'};

/**
 * EDU-EP47-SHORT-COVERS: pick 2 (cover-design skill sections 3-7), Cover, 2026-11-27. Picture P1-spoon-at-lips (EDU47-B01-SH01 local 30, taken for the user by the fast lane, 9/10), no ring.
 * Hook sheet: the PIC header above. Band: the count's doublet, y 1200-1520, bottom edge grade. Last baseline 1500 (CV06 limit 1540). Mark NG Story.
 * Accent red #ff5d49 on the stakes word. No tar, no book, no translation-slip word, no claim that the powder worked.
 *
 * Candidates (one text angle each):
 *   C1 contradiction     "ยานี้ / ทำจากศพ"          accent line 2  L01 (medicine), L14 ("กินศพ")
 *   C2 you / bet         "เป็นคุณ / กล้ามั้ย?"        accent line 2  frame 0 spoon; L06 taste
 *   C3 extreme number    "ดื่มกัน / หลายร้อยปี"       accent line 2  L02 verbatim words
 *   C4 the count's boast "ของแท้ / จากอียิปต์!"       accent line 2  L10 verbatim; swaps the wrong-vs-right angle (the film has no "อย่า" or right way)
 *   C5 one huge word     "ผงศพ!" on a red sticker     L02 (powder), L14 (corpse)
 * Titles (skill section 4, CV11; scores and pairs in scripts/edu-series/ep47/short/cover/notes.md):
 *   T1 contradiction  "ทำไมคนยุโรปถึงกินมัมมี่?"                 the user's own wording; L11-L14
 *   T2 you            "ถ้าคุณตกม้าสมัยก่อน หมออาจให้กินมัมมี่"     L03-L04
 *   T3 yes/no         "ซื้อยามัมมี่สมัยก่อน ได้ของแท้ชัวร์มั้ย?"      L08-L09
 *   T4 extreme        "คนยุโรปกินมัมมี่เป็นยา นานหลายร้อยปี!"      L01-L02
 *   T5 myth           "ผงมัมมี่ชงไวน์ เคยเป็นยาจริงเหรอ?"         L01-L02
 */
const CV = {plate: 'EDU47-B01-SH01', local: 30, scrim: false as const};
const BAND: CoverLayout = {grade: {vignette: 0.2, edge: {side: 'bottom', size: 820, opacity: 0.5}}, elements: mark};
const RED = {accentFill: '#ff5d49'};
const two = (id: string, a: string, sa: number, b: string, sb: number): Cover => ({...CV, id, look: RED, layout: BAND, lines: [
  {text: a, y: 1330, size: sa, x: 540},
  {text: b, y: 1510, size: sb, accent: true, x: 540}]});
export const EDU47_COVERS: Cover[] = [
  two('C1-medicine-corpse', 'ยานี้', 165, 'ทำจากศพ', 185),
  two('C2-you-dare', 'เป็นคุณ', 165, 'กล้ามั้ย?', 185),
  two('C3-centuries', 'ดื่มกัน', 160, 'หลายร้อยปี', 175),
  two('C4-genuine-egypt', 'ของแท้', 165, 'จากอียิปต์!', 170),
  {...CV, id: 'C5-corpse-powder', look: {label: {color: '#ff5d49', ink: '#ffffff', pad: 0.3}}, layout: BAND, lines: [
    {text: 'ผงศพ!', y: 1450, size: 270, accent: true, x: 540}]},
];
