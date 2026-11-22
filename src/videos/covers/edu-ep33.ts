import type {Cover, CoverLayout, CoverStyle} from '../cover-overlay';

/**
 * EDU-EP33-SHORT-PIC-COVERS, pick 1 (CV04, CV07, CV09). Script R3, Boat FACT-R3 and timed sheet SS-R1.
 * Promise: the viewer finds out why Khaotu's guilty face can mislead (L07–L08, L21) and who made the mess (L16, L24).
 * Stakes: Khaotu's owner reads his face as a confession (L04), then puts him on a wanted poster (L23).
 * Gaps: Did Khaotu tear the cushion? (yes/no, L05/L16). Why does he look guilty when scolded? (L07–L08, L21). Who made the recurring messes? (L16, L24).
 * Never shown: Som or her evidence, the CCTV footage, the culprit in the act, and the ending gag (L16/L24–L25, L17–L18).
 * Headline bands: P1 lower floor, P2 upper right, P3 above Khaotu, P4 lower floor, P5 left side.
 * Plate frames are shot-local. For measured bands and picture scores, see scripts/edu-series/ep33/cover/notes.md.
 */
const mark: NonNullable<CoverLayout['elements']> = [
  {kind: 'text', text: '@TamMaiLa', x: 120, y: 151, size: 22, fill: '#1b222b', stroke: '#1b222b', sw: 6},
  {kind: 'text', text: '@TamMaiLa', x: 120, y: 151, size: 22, fill: '#f4efe6'},
];

const picture = (id: string, plate: string, local: number, grade: CoverLayout['grade'], elements: CoverLayout['elements'] = []): Cover => ({
  id, plate, local, lines: [], scrim: false, layout: {grade, elements: [...mark, ...elements]},
});

export const EDU33_PICS: Cover[] = [
  picture('P1-door', 'EDU33-B05-SH02', 40, {vignette: 0.24, edge: {side: 'bottom', size: 650, opacity: 0.32}}, [
    {kind: 'path', d: 'M820 632l41 -25 M828 666l43 5', stroke: '#302720', sw: 23, linecap: 'round'},
    {kind: 'path', d: 'M820 632l41 -25 M828 666l43 5', stroke: '#ffd075', sw: 11, linecap: 'round'},
  ]),
  picture('P2-owner', 'EDU33-B02-SH02', 34, {vignette: 0.25, edge: {side: 'top', size: 460, opacity: 0.35}}),
  picture('P3-guilty-face', 'EDU33-B01-SH01', 30, {vignette: 0.22, edge: {side: 'top', size: 425, opacity: 0.35}}),
  picture('P4-shards', 'EDU33-B05-SH01', 23, {vignette: 0.34}, [
    {kind: 'ellipse', cx: 641, cy: 785, rx: 270, ry: 92, stroke: '#152125', sw: 29},
    {kind: 'ellipse', cx: 641, cy: 785, rx: 270, ry: 92, stroke: '#ff5d49', sw: 16},
  ]),
  picture('P5-poster', 'EDU33-B06-SH01', 49, {vignette: 0.25, edge: {side: 'left', size: 560, opacity: 0.26}}),
];

export const EDU33_COVER_STYLE: CoverStyle = {accent: '#f4c660'};

/**
 * EDU-EP33-SHORT-COVERS, pick 2 R1 (2026-11-22). User selected P3, EDU33-B01-SH01 f30.
 * Titles (CV11; evidence from SCRIPT-R3 and FACT-R3):
 * T1 You transformed: ถ้าหมอนขาด คุณจะโทษหมาไหม? (L03–L05)
 * T2 Survival yes/no, blame at stake: ปลาทูหาย ฝีมือหมาหรือเปล่า? (L09–L11, L16)
 * T3 Contradiction: ประตูยังไม่เปิด ทำไมหมาหงอแล้ว? (L12, L21)
 * T4 Scale / extreme, escalation: สามวันสามคดี ฝีมือหมาตัวเดียวเหรอ? (L03, L09, L12, L23)
 * T5 Myth / mistake: ขนมหาย ดูออกไหมว่าหมากินจริง? (L06, L20, L07–L08)
 * Score, sheets and claim boundaries: scripts/edu-series/ep33/cover/notes.md.
 */
const pickedPicture = EDU33_PICS[2];
const topBand: CoverLayout = {
  ...pickedPicture.layout,
  grade: {...pickedPicture.layout?.grade, edge: {side: 'top', size: 625, opacity: 0.76}},
};

export const EDU33_COVERS: Cover[] = [
  {...pickedPicture, id: 'C1-whodunit', layout: topBand, lines: [
    {text: 'ข้าวตูทำ?', x: 105, anchor: 'start', y: 403, size: 176, accent: true}]},
  {...pickedPicture, id: 'C2-apology', layout: topBand, lines: [
    {text: 'ขอโทษครับ', x: 96, anchor: 'start', y: 400, size: 164, accent: true}]},
  {...pickedPicture, id: 'C3-scolded', layout: topBand, lines: [
    {text: 'โดนดุฟรี?', x: 104, anchor: 'start', y: 398, size: 177, accent: true}]},
  {...pickedPicture, id: 'C4-face-as-proof', layout: topBand, lines: [
    {text: 'หน้าฟ้อง?', x: 104, anchor: 'start', y: 415, size: 181, accent: true}]},
  {...pickedPicture, id: 'C5-wanted', layout: topBand, lines: [
    {text: 'ประกาศจับ', x: 112, anchor: 'start', y: 397, size: 165, accent: true,
      look: {label: {color: '#27232b', ink: EDU33_COVER_STYLE.accent, pad: 0.24}}}]},
];
