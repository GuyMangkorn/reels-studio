import type {Cover, CoverLayout, CoverStyle} from '../cover-overlay';
const mark: NonNullable<CoverLayout['elements']> = [
  {kind: 'text', text: '@TamMaiLa', x: 120, y: 151, size: 22, fill: '#1b222b', stroke: '#1b222b', sw: 6},
  {kind: 'text', text: '@TamMaiLa', x: 120, y: 151, size: 22, fill: '#f4efe6'},
];
const picture = (id: string, plate: string, local: number, grade: CoverLayout['grade'], elements: CoverLayout['elements'] = []): Cover => ({
  id, plate, local, lines: [], scrim: false, layout: {grade, elements: [...mark, ...elements]},
});
/**
 * EDU-EP38-SHORT-PIC-COVERS, pick 1 R1 (2026-11-23, Cover; CV04, CV07, CV09). Script R2, Boat FACT-R2 (ready-for-storyboard), timed sheet SCENE-R1, Final passed 23 Nov 2026.
 * Promise: the viewer finds out how paying for rat tails left living tailless rats (L11) and rat farms around Hanoi (L12), 1902 French Hanoi (L02).
 * Stakes: the inspector's cash-for-tails rule backfires: he pays for tails of rats that stay alive and ends up funding the supply (L10-L13, L14). No body in danger; the stake is his dignity and the city's rat problem.
 * Gaps: Why would anyone pay cash for rat tails? (L06-L08). How can there be rats with no tails when tails are the proof? (L10-L11). Did people really farm rats for the bounty? (yes/no, L12-L13; sourced Vann, farms outside town). Was it really 20,000 in one day? (L08, a reported tally, caption only).
 * Never shown: the farm and its suppliers as a reveal (L12-L13, B05), the tails-filled desk punchline (L14, B06) and the sewer-home payoff (L14). Pictures show the tail, the tailless rat and the smug or shocked inspector only.
 * Headline bands (calm): P1 top (dark wood, y 240-700); P2 lower table/ground (y 1200-1500, grey); P3 top (sky and roof, y 240-640, graded); P4 lower ground (brown, y 1150-1500); P5 (CV1) dark near stage floor (y 1150-1500).
 * Plate frames are shot-local (cover frame 15 of its 1 s scene). Painted CV1 (plate EDU38-CV1, Boss 23 Nov 2026, scripts/edu-series/ep38/cover/CV1-one-shot.md) replaces P5.
 * Scores and sheets: scripts/edu-series/ep38/cover/notes.md.
 */

export const EDU38_PICS: Cover[] = [
  picture('P1-tail-for-coin', 'EDU38-B01-SH01', 40, {vignette: 0.22, edge: {side: 'top', size: 640, opacity: 0.38}}, [
    {kind: 'ellipse', cx: 905, cy: 805, rx: 200, ry: 70, stroke: '#2a1c12', sw: 26},
    {kind: 'ellipse', cx: 905, cy: 805, rx: 200, ry: 70, stroke: '#ff5d49', sw: 14},
  ]),
  picture('P2-smug-ledger', 'EDU38-B03-SH03', 100, {vignette: 0.2, edge: {side: 'bottom', size: 640, opacity: 0.4}}),
  picture('P3-shock-at-rat', 'EDU38-B05-SH02', 20, {vignette: 0.24, edge: {side: 'top', size: 560, opacity: 0.5}}, [
    {kind: 'ellipse', cx: 245, cy: 955, rx: 165, ry: 78, stroke: '#2a1c12', sw: 26},
    {kind: 'ellipse', cx: 245, cy: 955, rx: 165, ry: 78, stroke: '#ff5d49', sw: 14},
  ]),
  picture('P4-stage-tailless', 'EDU38-B01-SH03', 55, {vignette: 0.3, edge: {side: 'bottom', size: 640, opacity: 0.32}}, [
    {kind: 'ellipse', cx: 830, cy: 1025, rx: 135, ry: 80, stroke: '#1d1612', sw: 26},
    {kind: 'ellipse', cx: 830, cy: 1025, rx: 135, ry: 80, stroke: '#ff5d49', sw: 14},
  ]),
  // P5 replaced by the painted CV1 plate (Boss, 23 Nov 2026; CV1-one-shot.md). Was: P5-rat-in-the-fields, EDU38-B04-SH01 local 100.
  picture('P5-CV1-tailless-giant', 'EDU38-CV1', 15, {vignette: 0.3, edge: {side: 'bottom', size: 640, opacity: 0.3}}, [
    {kind: 'ellipse', cx: 604, cy: 924, rx: 92, ry: 82, stroke: '#1d1612', sw: 26},
    {kind: 'ellipse', cx: 604, cy: 924, rx: 92, ry: 82, stroke: '#ff5d49', sw: 14},
  ]),
];

/**
 * EDU-EP38-SHORT-COVERS: pick 2 (cover-design skill sections 3-7), Cover, 2026-11-23. User picked picture P5 (painted EDU38-CV1, local 15) on 23 Nov 2026;
 * pick-1 grade and red circle on the tail stump kept. Hook sheet: the PIC header above (SCRIPT-R2, FACT-R2). Bands: lower dark ground y 1150-1500 (C1, C2, C4, C5);
 * C3 only: the dark top y 250-700 (edge grade). Nothing shown beyond tails, the tailless rat and the inspector (no farm, no tails-filled desk).
 * Accent #f4c660 (gold of the inspector's tails and the series look). Last baseline 1445 (CV06 limit 1540). Constraints kept (FACT-R2): not "เต็มเมือง" alone (OF05),
 * "ตามรายงาน" beside 20,000 (L08), no farm word (L12-L13 reveal), no "หนูหมด/เพิ่ม" claim (F014).
 *
 * Candidates (one text angle each; every word said or shown in the film):
 *   C1 survival bet   "ซื้อหางหนู / เวิร์กมั้ย?"          accent line 2  yes/no; L01-L02 "หางหนู... ซื้อหางจริงนะ", answer L10-L14
 *   C2 you            "ถ้าคุณ / เป็นผู้ตรวจ?"             accent line 2  L03-L04, L14 "ท่านผู้ตรวจ"; invites the viewer into the inspector's seat
 *   C3 extreme number "20,000 / ตัวในวันเดียว / ตามรายงาน" accent number  L08 "เกิน 20,000 ตัวในวันเดียว ตามรายงาน"; top band
 *   C4 odd detail     "หนูเป็น ๆ / ไม่มีหาง!"              accent line 2 on a sticker  L10 "หนูเป็น ๆ ไม่มีหาง"; the picture's circled stump
 *   C5 contradiction  "จ่ายค่าหาง / หนูยังอยู่!"           accent line 2  L06 (pay for tails), L10-L11 (rats left alive)
 *   Not used: "ฟาร์ม", "หางเต็มโต๊ะ" (L12, L14 punchlines), "เต็มเมือง" (OF05), "ทันสมัย" (L14 callback), any real name.
 * Titles (skill section 4, CV11; scores and pairs in scripts/edu-series/ep38/cover/notes.md):
 *   T1 you transformed "ถ้าคุณจ่ายเงินซื้อหางหนู… หนูจะหมดมั้ย?"          L03-L06, answer L10-L14 (no population claim: the bet is "will it work")
 *   T2 survival yes/no "จ่ายเงินแลกหางหนู ไล่หนูได้มั้ย?"                  L04-L06, L10-L13
 *   T3 contradiction   "ให้เงินล่าหนู… ทำไมเจอหนูไม่มีหาง?"                L06, L10-L11 (outside town, "นอกเมือง" stays in the film)
 *   T4 scale / extreme "รายงานล่าหนู 20,000 ตัวใน 1 วัน… จริงมั้ย?"         L08 (reported tally, F003), L09 "ปั่น"
 *   T5 myth / mistake  "ฝรั่งเศสซื้อหางหนู ปี 1902… พลาดตรงไหน?"           L02, L05, L10-L14
 */
const CV = {plate: 'EDU38-CV1', local: 15, scrim: false as const};
const RING: NonNullable<CoverLayout['elements']> = [
  {kind: 'ellipse', cx: 604, cy: 924, rx: 92, ry: 82, stroke: '#1d1612', sw: 26},
  {kind: 'ellipse', cx: 604, cy: 924, rx: 92, ry: 82, stroke: '#ff5d49', sw: 14},
];
const LOW: CoverLayout = {grade: {vignette: 0.12, edge: {side: 'bottom', size: 560, opacity: 0.12}}, elements: [...mark, ...RING]};
const TOP: CoverLayout = {grade: {vignette: 0.12, edge: {side: 'top', size: 700, opacity: 0.4}}, elements: [...mark, ...RING]};
const STICKER = {label: {color: '#ff5d49', ink: '#ffffff', pad: 0.3}};
export const EDU38_COVERS: Cover[] = [
  {...CV, id: 'C1-bet-worth', lines: [
    {text: 'ซื้อหางหนู', y: 1280, size: 150, x: 540},
    {text: 'เวิร์กมั้ย?', y: 1445, size: 170, accent: true, x: 540}], layout: LOW},
  {...CV, id: 'C2-you-inspector', lines: [
    {text: 'ถ้าคุณ', y: 1280, size: 150, x: 540},
    {text: 'เป็นผู้ตรวจ?', y: 1445, size: 160, accent: true, x: 540}], layout: LOW},
  {...CV, id: 'C3-number-20000', lines: [
    {text: '20,000', y: 440, size: 250, accent: true, x: 540},
    {text: 'ตัวในวันเดียว', y: 565, size: 110, x: 540},
    {text: 'ตามรายงาน', y: 640, size: 62, x: 540}], layout: TOP},
  {...CV, id: 'C4-alive-tailless', lines: [
    {text: 'หนูเป็น ๆ', y: 1280, size: 150, x: 540},
    {text: 'ไม่มีหาง!', y: 1445, size: 170, accent: true, x: 540, look: STICKER}], layout: LOW},
  {...CV, id: 'C5-paid-alive', lines: [
    {text: 'จ่ายค่าหาง', y: 1280, size: 150, x: 540},
    {text: 'หนูยังอยู่!', y: 1445, size: 165, accent: true, x: 540}], layout: LOW},
];
export const EDU38_COVER_STYLE: CoverStyle = {accent: '#f4c660'};
