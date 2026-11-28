import type {Cover, CoverLayout, CoverStyle} from '../cover-overlay';
// The cover composition's chrome still prints the shared default label "@TamMaiLa" at (120, 128); the chip hides it so only the NG Story mark reads (as on EP47/EP48).
const mark: NonNullable<CoverLayout['elements']> = [
  {kind: 'rect', x: 108, y: 126, w: 150, h: 36, rx: 10, fill: '#241812', opacity: 0.94},
  {kind: 'text', text: 'NG Story', x: 120, y: 151, size: 22, fill: '#1b222b', stroke: '#1b222b', sw: 6},
  {kind: 'text', text: 'NG Story', x: 120, y: 151, size: 22, fill: '#f4efe6'},
];
const LOW = {vignette: 0.25, edge: {side: 'bottom' as const, size: 780, opacity: 0.5}};
// A red loop arrow laid on the footprint ring of EDU49-B01-SH01 local 70 (ring centre 540,1300; open at the top, behind the trunk).
const LOOP_D = 'M 810 1177 A 470 150 0 1 1 270 1177';
const loop: NonNullable<CoverLayout['elements']> = [
  {kind: 'path', d: LOOP_D, stroke: '#2a1c12', sw: 44, linecap: 'round'},
  {kind: 'path', d: LOOP_D, stroke: '#ff3b30', sw: 26, linecap: 'round'},
  {kind: 'path', d: 'M 372 1154 L 283 1238 L 256 1116 Z', fill: '#ff3b30', stroke: '#2a1c12', sw: 9},
];
const picture = (id: string, plate: string, local: number, grade: CoverLayout['grade'], elements: NonNullable<CoverLayout['elements']> = []): Cover => ({
  id, plate, local, lines: [], scrim: false, layout: {grade, elements: [...mark, ...elements]},
});
/**
 * EDU-EP49-SHORT-PIC-COVERS, pick 1 (2026-11-28, Cover; CV04, CV07, CV09). Script EDU-EP49-SCRIPT-R1, Boat EDU-EP49-FC-R1, board EDU-EP49-BOARD-R2, R3 draft passed. Channel edu, mark NG Story.
 * Hook sheet:
 *   Promise: the viewer finds out why people lost in a forest walk in circles (L01; answer L03, L11-L13).
 *   Stakes: Kong, sure of his sense of direction, keeps coming back to his own ribbon tree in thick mist and thinks a spirit is blinding him (L06-L10).
 *   Gaps: (1) Is it a ghost (ผีบังตา)? yes/no, L02, L10. (2) Why the same tree again? L07, L13. (3) Can anyone walk straight with no sun? yes/no, L11. (4) Is it unequal legs? yes/no, L12. (5) Where does Kong end up? L15-L17.
 *   Never shown: the parking lot, the car, the friend, the horn, the figure-8 map with its P (L14-L17).
 * Headline band (calm, named for pick 2): lower frame y 1200-1540 under a bottom edge grade.
 * All five are episode plates (EDU49-*, shot-local frames; cover frame 15). No new cover painting: no Boss dependency and no registry change while the final render runs.
 * Scores and sheets: scripts/edu-series/ep49/short/cover/notes.md.
 */
export const EDU49_PICS: Cover[] = [
  picture('P1-ribbon-face', 'EDU49-B02-SH04', 55, LOW),
  picture('P2-footprint-loop', 'EDU49-B01-SH01', 70, {vignette: 0.25}, loop),
  picture('P3-ribbon-close', 'EDU49-B01-SH02', 38, LOW),
  picture('P4-bush-face', 'EDU49-B05-SH02', 80, LOW),
  picture('P5-loop-in-the-sky', 'EDU49-B01-SH03', 105, {vignette: 0.3}),
];
export const EDU49_COVER_STYLE: CoverStyle = {accent: '#ffd23f'};

/**
 * EDU-EP49-SHORT-COVERS: pick 2 (cover-design skill sections 3-7), Cover, 2026-11-28. Picture P1-ribbon-face (EDU49-B02-SH04 local 55, taken for the user by the fast lane, 9/10).
 * Hook sheet: the PIC header above. Band: Kong's body and the trunk, y 1200-1540, bottom edge grade. Last baseline 1505 (CV06 limit 1540). Mark NG Story.
 * Accent red #ff5d49 on the stakes line (the ribbon's red). No parking lot, car, friend or map; no claim of death or injury.
 *
 * Candidates (one text angle each):
 *   C1 yes/no bet           "เดินตรง / ได้มั้ย?"      L11; answered L11, L13
 *   C2 you                  "คุณก็ / วนแบบนี้?"       L03
 *   C3 odd detail (quote)   "ต้นเดิม / อีกแล้ว!"      L09 verbatim; swaps the number angle (the film's big number, 40 minutes, belongs to the ending)
 *   C4 contradiction        "ยิ่งหนี / ยิ่งเจอ!"      L08-L09
 *   C5 myth, sticker        "ผีบังตา?"               L02, L10
 * Titles (skill section 4, CV11; scores in scripts/edu-series/ep49/short/cover/notes.md):
 *   T1 why                  "ทำไมคนหลงป่าถึงเดินวนเป็นวงกลม?"          L01, L13
 *   T2 you                  "ถ้าคุณหลงป่า จะเผลอเดินวนมั้ย?"            L03, L11
 *   T3 contradiction        "มั่นใจว่าเดินตรง ทำไมวนกลับที่เก่า?"          L05, L13
 *   T4 myth                 "หลงป่าแล้วเดินวน ผีบังตาจริงมั้ย?"            L02, L13
 *   T5 extreme (as question) "ป่าไม่มีแดด ไม่มีใครเดินตรงได้จริงมั้ย?"     L11, L13
 */
const CV = {plate: 'EDU49-B02-SH04', local: 55, scrim: false as const};
const BAND: CoverLayout = {grade: {vignette: 0.25, edge: {side: 'bottom', size: 900, opacity: 0.85}}, elements: mark};
const RED = {accentFill: '#ff5d49'};
const two = (id: string, a: string, sa: number, b: string, sb: number): Cover => ({...CV, id, look: RED, layout: BAND, lines: [
  {text: a, y: 1300, size: sa, x: 520},
  {text: b, y: 1505, size: sb, accent: true, x: 520}]});
export const EDU49_COVERS: Cover[] = [
  two('C1-walk-straight', 'เดินตรง', 180, 'ได้มั้ย?', 195),
  two('C2-you-too', 'คุณก็', 180, 'วนแบบนี้?', 175),
  two('C3-same-tree', 'ต้นเดิม', 185, 'อีกแล้ว!', 200),
  two('C4-flee-find', 'ยิ่งหนี', 185, 'ยิ่งเจอ!', 200),
  {...CV, id: 'C5-ghost-blind', look: {label: {color: '#ff5d49', ink: '#ffffff', pad: 0.3}}, layout: BAND, lines: [
    {text: 'ผีบังตา?', y: 1440, size: 220, accent: true, x: 520}]},
];
