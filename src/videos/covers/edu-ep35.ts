import type {Cover, CoverStyle} from '../cover-overlay';

/**
 * EDU-EP35-SHORT-PIC-COVERS, Cover pick 1, 2026-11-23 (cover-design skill sections 1-2, 6-7). Inputs: EDU-EP35-SCRIPT-R1.2 (short/script.md), FACT-R1.1,
 * scene sheet SCENES-R1.7, the draft cut (draft4, R9.1, 20 shots ok). Scores, shelf check and runner-ups: scripts/edu-series/ep35/cover/notes.md.
 * Promise: the viewer finds out that the men who cut the pharaohs' tombs really called in sick, and the reasons the scribe wrote down (L03, L05-L13).
 * Stakes: a proud scribe's crew thins reason by reason; Seba is badly stung by a scorpion (L07); the pharaoh is the boss (L09); the tombs were broken into
 *   while the stone sick list survived (L17).
 * Gaps: Did tomb builders really call in sick? (yes/no) -> L03. What reasons did they give? -> L05-L13. Who took the crew, and why is the pharaoh the boss?
 *   -> L08-L09. What were they paid in? -> L15. What survived of it all? -> L17.
 * Never shown (CV04): the beer pot (L13), the grain sacks (L15), the forced tomb door and the museum case (L17), the embalming booth (L11-L12), the tomb
 *   robbery. No museum photo; the flake stays a painted reconstruction.
 * Plates (all episode plates at a shot-local frame; the cover's local frame is the plate's shot-local frame): P1 B03-SH03 f52 (hand flat on the sand, the
 *   scorpion a hand-length away, red ring cue, dark top edge hides the register inset), P2 B03-SH02 f20 (the scribe, "โอเค…"), P3 B04-SH02 f56 (the
 *   painted pharaoh, the boss), P4 B03-SH04 f30 (the gold-ring close-up of a hand with the bite mark, L07b), P5 B01-SH01 f45 (the chat: "ลาป่วยค่ะ" /
 *   "เป็นอะไร", the Short's frame 0 look).
 * Headline bands (calm, for pick 2): P1 top y 250-560 (dark edge) or lower sand y 1000-1500; P2 lower right sand y 1250-1540; P3 left of the figure
 *   x 40-330 y 700-1500 (narrow, the raised hand sits at y ~600) or top y 250-420; P4 lower sand y 1100-1540; P5 none free (phone fills the frame; plan a
 *   top band over the status bar y 250-480 with an edge grade).
 */
const INK = '#1b222b';
const MARK = [
  {kind: 'text' as const, text: '@TamMaiLa', x: 120, y: 151, size: 22, fill: INK, stroke: INK, sw: 6},
  {kind: 'text' as const, text: '@TamMaiLa', x: 120, y: 151, size: 22, fill: '#f2f6ff'},
];
const RING = [
  {kind: 'ellipse' as const, cx: 800, cy: 640, rx: 165, ry: 100, stroke: '#0b0d16', sw: 26},
  {kind: 'ellipse' as const, cx: 800, cy: 640, rx: 165, ry: 100, stroke: '#ff3b30', sw: 13},
];
const P = (id: string, plate: string, local: number, vig = 0.6, extra: object = {}, elements: any[] = MARK): Cover =>
  ({id, plate, local, scrim: false, lines: [], layout: {grade: {vignette: vig, ...extra}, elements}});
export const EDU35_PICS: Cover[] = [
  P('P1-sting', 'EDU35-B03-SH03', 52, 0.5, {edge: {side: 'top', size: 560, opacity: 0.85}}, [...MARK, ...RING]),
  P('P2-scribe', 'EDU35-B03-SH02', 20),
  P('P3-pharaoh', 'EDU35-B04-SH02', 56, 0.55),
  P('P4-bite-ring', 'EDU35-B03-SH04', 30),
  P('P5-phone', 'EDU35-B01-SH01', 45, 0.5),
];
export const EDU35_COVER_STYLE: CoverStyle = {accent: '#ff3b30'};

/**
 * EDU-EP35-SHORT-COVERS: pick 2 (cover-design skill sections 3-7), Cover, 2026-11-23. User picked picture P5 (the chat, B01-SH01 f45, pick-1 vignette
 * 0.5); the optional Boss repaint EDU35-CV1 was declined. Hook sheet: the PIC header above (SCRIPT-R1.2, FACT-R1.1). The chat bubbles "ลาป่วยค่ะ" /
 * "เป็นอะไร" are the picture, so no headline repeats them as a statement. Bands: (a) the dark keyboard, y ~910-1230 inside x 160-920, left clear by the
 * grade (the pointing finger starts at y 1250, x 540); (b) C5 only: the top of the phone over the status bar, y 250-500, behind a top edge grade.
 * Accent red #ff3b30 (the ink colour of L03). Last baseline 1200 (CV06 limit 1540).
 *
 * Candidates (one text angle each; every word said or shown in the film, FACT-R1.1 rows):
 *   C1 survival bet   "ช่างฟาโรห์ / ลาจริงมั้ย?"   accent line 2  yes/no gap; L03 (yes: 40 men, reasons in red ink), L05-L13. "ช่างสร้างสุสานฟาโรห์" shortened.
 *   C2 you            "ถ้าคุณ / เป็นเสมียน?"        accent "เป็นเสมียน?"  L03-L04, L16 (the scribe's vow); paid, no verdict.
 *   C3 extreme number "ช่าง 40 คน / ลาเพราะอะไร?"   accent "40 คน"  L03 "สี่สิบคน", gap L05-L13 (F002: 40 named men).
 *   C4 contradiction  "ลาแล้ว / จดลงหิน!"           accent line 2 on a red sticker  L02 "แต่ก่อนจดลงหิน", L17 (the stone list); not the ending twist.
 *   C5 odd detail     "ลาแล้วโดน / หมึกแดง"          top band, accent "หมึกแดง"  L03 "เขียนเหตุผลด้วยหมึกแดง" (F001, F002).
 *   Not used: "ลาไปต้มเบียร์", "ธัญพืช/กระสอบ", "ฟาโรห์คือเจ้านาย", "แมงป่อง" as bait (L09, L13, L15 punchlines), "สามพันปี" (not in R1.2 narration),
 *   "ทาส"/"ขี้เกียจ"/"ข้ออ้าง" (care rules), "ลาประจำเดือน", any tomb name.
 * Titles (skill section 4, CV11; scores and pairs in scripts/edu-series/ep35/cover/notes.md):
 *   T1 you transformed "ถ้าคุณลาป่วยสมัยฟาโรห์… จะโดนจดชื่อมั้ย?"         L01-L03 (register of named men, F002)
 *   T2 survival yes/no "ช่างสร้างสุสานฟาโรห์ ลาป่วยได้จริงมั้ย?"            L03, L05-L13
 *   T3 contradiction   "ลาป่วยทีไรโดนถาม… ยุคฟาโรห์ก็เหมือนกัน"               L01-L02 (dramatized, with the แต่งเติม label)
 *   T4 myth / mistake  "ใครว่าช่างสร้างสุสานฟาโรห์ไม่เคยลา?"                 L03, L05-L13
 *   T5 extreme number  "ใบลาอายุ 3,000 ปี… เขียนว่าลาเพราะอะไร?"            L17 "แผ่นหินใบลา", F001 (about 3,270 years; "3,000" not spoken in R1.2, ask Boat)
 */
const CV = {plate: EDU35_PICS[4].plate, local: EDU35_PICS[4].local, scrim: false as const};
const KEYS = {grade: {vignette: 0.5}, elements: MARK};
const TOP = {grade: {vignette: 0.5, edge: {side: 'top' as const, size: 640, opacity: 0.88}}, elements: MARK};
const STICKER = {label: {color: '#ff3b30', ink: '#ffffff', pad: 0.3}};
export const EDU35_COVERS: Cover[] = [
  {...CV, id: 'C1-bet-leave', lines: [
    {text: 'ช่างฟาโรห์', y: 1040, size: 150, x: 540},
    {text: 'ลาจริงมั้ย?', y: 1200, size: 170, accent: true, x: 540}], layout: KEYS},
  {...CV, id: 'C2-you-scribe', lines: [
    {text: 'ถ้าคุณ', y: 1040, size: 150, x: 540},
    {text: 'เป็นเสมียน?', y: 1200, size: 165, accent: true, x: 540}], layout: KEYS},
  {...CV, id: 'C3-number-40', lines: [
    {text: 'ช่าง 40 คน', y: 1040, size: 160, accent: true, x: 540},
    {text: 'ลาเพราะอะไร?', y: 1200, size: 140, x: 540}], layout: KEYS},
  {...CV, id: 'C4-stone', lines: [
    {text: 'ลาแล้ว', y: 1040, size: 150, x: 540},
    {text: 'จดลงหิน!', y: 1200, size: 165, accent: true, x: 540, look: STICKER}], layout: KEYS},
  {...CV, id: 'C5-red-ink', lines: [
    {text: 'ลาแล้วโดน', y: 310, size: 120, x: 540},
    {text: 'หมึกแดง', y: 480, size: 195, accent: true, x: 540}], layout: TOP},
];
