import type {Cover, CoverElement, CoverLayout, CoverStyle} from '../cover-overlay';

/**
 * NAT-EP02-SHORT covers, pick 2 (Cover W6c.2, 4 Dec 2026; CV02, CV04, CV09, CV11). Picture A (pic1 `CV-A-face`, user pick 4 Dec 2026): the wombat front view with the film's
 * googly eyes and one cube floating at its chest, drawn by `PicA` in src/videos/nat-ep02/cover-pics.tsx (photo-kit cutouts, no episode shot file), text and cues here as overlay.
 * Overlay `nat02-covers` (src/videos/nat-ep02/covers.tsx), composition NAT-EP02-COVERS (nat-ep02/index.ts), cover = scene frame 15. Channel nature, mark NG Story.
 * Script R1.2 (scripts/nature-series/ep02/short/script.md), Boat fact-check R1 / R1.1 / R1.2 recheck (short/fact-check.md); line IDs below are the script's.
 *
 * Hook sheet (from pick 1; the user asked to use the hook word "อึ", which the film itself says at L01, frame 0, so it is not a spoiler of the film's twist):
 *   Promise: the viewer finds out how and why a wombat's poop is a cube (L02 confirms, L06-L08 how, L11-L13 why it is left on rocks).
 *   Stakes: no danger to a body; the stake is a wrong belief (a dice) and disgust vs curiosity (L01 breaks it).
 *   Gaps: (1) a dice? L01-L02. (2) can poop really be a cube? L02-L03. (3) how many a day? L05 (80-100). (4) who shapes it? L06-L08 (the gut, from inside, researchers think).
 *         (5) 1 m body, 6-9 m gut, L09-L10. (6) why leave it on rocks? L11-L13 (sign, may stay put; both hedged). (7) whose poop has no corners? L19 (punchline).
 *   Never shown: the shaping inside the gut (L06-L08) and the L19 punchline's reasoning; no digestion time, no health claim, no "prize won by the poop" (L16 corrects it).
 * Layout: top edge grade y 0-760 under the headline band y 300-620, last baseline 610 (safe zone y 240-1680, x < 960, CV06). Accent yellow (stakes word), red only for cues.
 *
 * Text angles (all words said or shown; Boat verdicts in brackets):
 *   C1 one huge word        "อึ" + small "เหลี่ยม"     L01 (said), L02-L03 (cube shape "เหลี่ยมจริงๆ", rounded corners), picture shows the cube       [L01 verified, L02 verified]
 *   C2 yes/no bet           "อึเหลี่ยม / จริงมั้ย?"   gap 2, paid at L02 "ใช่ ... เหลี่ยมจริงๆ", L03                                                   [L02, L03 verified]
 *   C3 extreme number       "วันละ / 80-100 ก้อน"     L05 "ราว 80 ถึง 100 ก้อน" (the "ราว" is dropped; range kept; picture shows one cube, the film shows the count) [L05 softened N3]
 *   C4 wrong vs right       "ไม่ใช่ / ลูกเต๋า!"       L01 "นี่ไม่ใช่ลูกเต๋านะ", sticker, red ring on the cube                                                       [L01 hook, wombat's own comparison]
 *   C5 contradiction (you)  "อึคุณ / ไม่มีมุม?"       L19 punchline "อึของพวกเธอ ต่างหาก ที่ไม่มีมุม" (joke, N6; "?" keeps it a bet)               [L19 not-factual joke, flagged]
 *
 * Titles (CV11; formula, paying lines; none says a digestion time, a health claim or a prize for the poop):
 *   T1 contradiction   "อึวอมแบตเหลี่ยมจริงๆ… แล้วใครเป็นคนปั้น?"         L02, L06-L07
 *   T2 yes/no          "อึเหลี่ยมมีจริงมั้ย? ถามวอมแบตดู"                 L01-L03
 *   T3 scale / number  "ตัวยาว 1 เมตร ลำไส้ 6-9 เมตร ทำไมอึเหลี่ยม?"    L09-L10, L06-L08 (the gut does shape the cube; "ราว" lost, flagged)
 *   T4 myth / mistake  "ใครว่าอึต้องกลม? วอมแบตวางอึเหลี่ยมบนหิน"     L11, L19
 *   T5 you             "ถ้าคุณเจอ \"ลูกเต๋า\" บนหิน… ใครวางไว้?"          L11-L12
 * Scores and sheets: scripts/nature-series/ep02/build-notes/07-cover-pick2.md.
 */
const small = (text: string, y: number): CoverElement[] => [
  {kind: 'text', text, x: 120, y, size: 22, fill: '#2a1b0e', stroke: '#2a1b0e', sw: 6},
  {kind: 'text', text, x: 120, y, size: 22, fill: '#f4efe6'},
];
export const mark: CoverElement[] = small('NG Story', 151);
const ring = (cx: number, cy: number, rx: number, ry: number): CoverElement[] => [
  {kind: 'ellipse', cx, cy, rx, ry, fill: 'none', stroke: '#2a1410', sw: 28},
  {kind: 'ellipse', cx, cy, rx, ry, fill: 'none', stroke: '#ff3b30', sw: 14},
];
/** The cube floats at x 540, y about 1570 (measured on the pic-A render). */
const CUBE_RING = ring(540, 1572, 205, 190);
const layout = (elements: CoverElement[] = [], edge = 0.62): CoverLayout => ({grade: {vignette: 0.3, edge: {side: 'top', size: 780, opacity: edge}}, elements: [...elements, ...mark]});
const base = {plate: 'NAT02-PIC-A', local: 15, scrim: false as const};
export const NAT02_COVER_STYLE: CoverStyle = {accent: '#ffd23f'};
export const NAT02_PICK_PIC = 'CV-A-face';
export const NAT02_COVERS: Cover[] = [
  {...base, id: 'C1-one-word', layout: layout(), lines: [
    {text: 'อึ', y: 640, size: 440, accent: true, x: 400},
    {text: 'เหลี่ยม', y: 520, size: 120, x: 790}]},
  {...base, id: 'C2-real-yes-no', layout: layout(CUBE_RING), lines: [
    {text: 'อึเหลี่ยม', y: 450, size: 185},
    {text: 'จริงมั้ย?', y: 625, size: 185, accent: true}]},
  {...base, id: 'C3-number', layout: layout(), lines: [
    {text: 'วันละ', y: 430, size: 140},
    {text: '80-100 ก้อน', y: 610, size: 190, accent: true}]},
  {...base, id: 'C4-not-dice', layout: layout(CUBE_RING), look: {label: {color: '#ffd23f', ink: '#1b120a', pad: 0.3}}, lines: [
    {text: 'ไม่ใช่', y: 450, size: 170},
    {text: 'ลูกเต๋า!', y: 610, size: 190, accent: true}]},
  {...base, id: 'C5-yours', layout: layout(), lines: [
    {text: 'อึคุณ', y: 460, size: 190},
    {text: 'ไม่มีมุม?', y: 620, size: 190, accent: true}]},
];

/**
 * NAT-EP02 cover style DEMOS (Cover demo round, 4 Dec 2026; not a pick, W6c stays open). The user found the pick-2 covers "too AI"
 * (cover-style-research.md); three demo directions, all with text C4 (same headline family) so only the picture style varies:
 * D1 sticker-on-paper, D2 comic panel, D3 inked/posterised cutout on paper (the painted kit has no wombat, see nat-ep02/cover-demos.tsx).
 * Pictures are drawn by overlay `nat02-cover-demos` (cover-demos.tsx), text and hand-drawn marks here as overlay (CV07).
 */
const INK = '#1a1208';
/** Hand-drawn loop: a seeded wobbly ellipse, a bit more than one turn (a marker circle that overshoots). */
export const loop = (cx: number, cy: number, rx: number, ry: number, seed = 1, turns = 1.12): string => {
  const pts: string[] = [];
  const n = 90;
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * turns * 2 * Math.PI - 1.2;
    const k = 1 + 0.035 * Math.sin(3 * t + seed) + 0.025 * Math.sin(5 * t + seed * 2) + (i / n) * 0.07;
    pts.push(`${i === 0 ? 'M' : 'L'}${(cx + rx * k * Math.cos(t)).toFixed(1)} ${(cy + ry * k * Math.sin(t)).toFixed(1)}`);
  }
  return pts.join(' ');
};
export const marker = (d: string, sw: number, color: string): CoverElement[] => [
  {kind: 'path', d, stroke: INK, sw: sw + 14, linecap: 'round'},
  {kind: 'path', d, stroke: color, sw, linecap: 'round'},
];
const D1_ARROW = 'M 895 720 C 955 840 950 1000 890 1160';
const D1_HEAD = 'M 826 1100 L 890 1170 L 944 1092';
const D1_CUBE = {x: 665, y: 1520};
export const NAT02_DEMO_CUBE = {d1: D1_CUBE, d1w: 510, d2: {x: 770, y: 1560}, d2w: 400};
const demoBase = {plate: 'NAT02-DEMO', local: 15, scrim: false as const, look: {label: {color: '#ffd23f', ink: '#1b120a', pad: 0.3}}};
/** Text C4 "ไม่ใช่ / ลูกเต๋า!" is lettered per variant by Head1-3 in nat-ep02/cover-demos.tsx (own OFL Thai font each), so the shared Noto lines are empty. */
const demoLines: Cover['lines'] = [];
const D2_ELEMENTS: CoverElement[] = [
  {kind: 'path', d: 'M 650 700 H 910 Q 980 700 980 770 V 860 Q 980 930 910 930 H 890 L 700 1210 L 800 930 H 650 Q 580 930 580 860 V 770 Q 580 700 650 700 Z', fill: '#ffffff', stroke: INK, sw: 14},
  {kind: 'text', text: 'อึฉันเอง!', x: 780, y: 852, size: 92, anchor: 'middle', weight: 900, fill: INK},
  ...mark,
];
export const NAT02_DEMO_COVERS: Cover[] = [
  {...demoBase, id: 'D1-sticker', lines: demoLines, layout: {elements: [
    ...marker(loop(D1_CUBE.x, D1_CUBE.y, 245, 232, 2), 18, '#ff3b30'),
    ...marker(D1_ARROW, 16, '#ffffff'), ...marker(D1_HEAD, 16, '#ffffff'),
    ...mark,
  ]}},
  {...demoBase, id: 'D2-comic', lines: demoLines, layout: {elements: [
    {kind: 'path', d: 'M 650 700 H 910 Q 980 700 980 770 V 860 Q 980 930 910 930 H 890 L 700 1210 L 800 930 H 650 Q 580 930 580 860 V 770 Q 580 700 650 700 Z', fill: '#ffffff', stroke: INK, sw: 14},
    {kind: 'text', text: 'อึฉันเอง!', x: 780, y: 852, size: 92, anchor: 'middle', weight: 900, fill: INK},
    ...mark,
  ]}},
  {...demoBase, id: 'D3-inked', lines: demoLines, layout: {elements: [...mark]}},
  /** D2 art (scene 4 reuses D2) with D1's Mali sticker lettering (user ask, 4 Dec 2026): bubble elements identical to D2's. */
  {...demoBase, id: 'D2-font1', lines: demoLines, layout: {elements: D2_ELEMENTS}},
];
