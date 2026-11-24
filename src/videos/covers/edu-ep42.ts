import type {Cover, CoverLayout, CoverStyle} from '../cover-overlay';
const mark: NonNullable<CoverLayout['elements']> = [
  {kind: 'text', text: 'NG Story', x: 120, y: 151, size: 22, fill: '#1b222b', stroke: '#1b222b', sw: 6},
  {kind: 'text', text: 'NG Story', x: 120, y: 151, size: 22, fill: '#f4efe6'},
];
const picture = (id: string, plate: string, local: number, grade: CoverLayout['grade'], elements: CoverLayout['elements'] = []): Cover => ({
  id, plate, local, lines: [], scrim: false, layout: {grade, elements: [...mark, ...elements]},
});
/**
 * EDU-EP42-SHORT-PIC-COVERS, pick 1 R1 (2026-11-24, Cover; CV04, CV07, CV09). Script EDU-EP42-SCRIPT-R1.1, Boat EDU-EP42-FACT-R1 (PASS), timed sheet EDU-EP42-SCENE-R1, draft cut R3 passed (Final tab open).
 * Promise: the viewer finds out why a mouth smells bad right after waking (L08-L11), with the story bet "will Ohm's movie wake-up work" paid at L16-L17.
 * Stakes: no danger to life. The stake is a body and a romance: Ohm's first-trip dawn whisper meets his own breath (L01-L03, L06-L07), Fah holds her breath and flees (L07, zip), "ใครปากเหม็น... เรานี่เอง" (L15).
 * Gaps: Why does the mouth smell worst right after waking? (L05 strongest minute, answer L08-L11). Who has the bad breath? yes/no (L01, answer L15). Is it the same gas as rotten eggs? (L10, answer L11). Does gum or coffee fix it? yes/no (L12-L14, gum only briefly L13). Why was Fah ready? (L16-L17).
 * Never shown: the answer (bacteria party in the mouth, the rotten-egg gas, L08-L11), Ohm's sniff reveal (L15) and Fah's fresh return (L16-L17). Pictures show only the pout, the wisp, the eye, Fah's puffed cheeks and one mouth interior with the cleaner (L08 setup).
 * Headline bands (calm): P1 and P2 lower; P3 top (tent ceiling, y 240-700); P4 lower blanket (y 1250-1550); P5 top of the mouth (dark, y 240-640).
 * Plate frames are shot-local (cover frame 15 of its 1 s scene). Scores and sheets: scripts/edu-series/ep42/short/cover/notes.md.
 */
export const EDU42_PICS: Cover[] = [
  picture('P1-lips-wisp', 'EDU42-B01-SH01', 15, {vignette: 0.2, edge: {side: 'bottom', size: 600, opacity: 0.3}}),
  picture('P2-eye-wisp', 'EDU42-B01-SH02', 42, {vignette: 0.28, edge: {side: 'bottom', size: 600, opacity: 0.3}}),
  picture('P3-second-blast', 'EDU42-B03-SH01', 55, {vignette: 0.2, edge: {side: 'top', size: 600, opacity: 0.35}}),
  picture('P4-fah-holds-breath', 'EDU42-B03-SH02', 44, {vignette: 0.2, edge: {side: 'bottom', size: 600, opacity: 0.3}}),
  picture('P5-mouth-inside', 'EDU42-B04-SH01', 60, {vignette: 0.25, edge: {side: 'top', size: 600, opacity: 0.4}}),
];

/**
 * EDU-EP42-SHORT-COVERS: pick 2 (cover-design skill sections 3-7), Cover, 2026-11-24. User picked picture P4 (fah-holds-breath, EDU42-B03-SH02 local 44) on 24 Nov 2026 ("ใช้ P4 ทำต่อ").
 * Hook sheet: the PIC header above (EDU-EP42-SCRIPT-R1.1, EDU-EP42-FACT-R1 PASS). P4 shows no breath cue, so the text carries the hook. Band: lower blanket y 1250-1550 (all five, bottom edge grade).
 * Tag: small "เรื่องสมมุติ" under the mark on all five (the video carries it from frame 0; fiction label, ER13). Mark spacing widened so the chrome's "@TamMaiLa" does not peek out behind "NG Story" (seen in pick 1: "La").
 * Accent #f4c660. Last baseline 1445 (CV06 limit 1540). Constraints (FACT-R1): no amount of saliva drop, no "same smell as rotten eggs" (F006), no coffee claim (F012), no "everyone" (F009);
 * the answer (L08-L11), Ohm's sniff (L15), Fah's fresh return and the brush line (L16-L17) stay unshown.
 *
 * Candidates (one text angle each; every word said or shown in the film):
 *   C1 survival bet   "ปากเหม็น / รอดมั้ย?"           accent line 2  L00-L01 (words), escape zip L07, Fah back fine L16
 *   C2 you            "ปากคุณ / เหม็นมั้ย?"            accent line 2  L00 asks the viewer's own mouth; yes at L15 (his), the mechanism L08-L11
 *   C3 extreme        "เหม็นแรงสุด / ตอนตื่น!"         accent line 2  L05 "แรงที่สุดของเช้า ตอนเพิ่งตื่น" (F013, medium, small studies; same wording as the line)
 *   C4 odd detail     "เต็นท์เรา / มีอะไรตาย?"         accent line 2 on a sticker  Fah's L03 "เต็นท์เรามีอะไรตายป่ะ" (quote, trimmed particle)
 *   C5 contradiction  "กระซิบหวาน… / กลั้นหายใจ!"      accent line 2  L02 sweet whisper, L07 "ฟ้ากลั้นหายใจอยู่"
 *   Not used: "ไข่เน่า", "แบคทีเรีย", "น้ำลาย" (answer L08-L11), "แปรงฟัน", "กาแฟ", "หมากฝรั่ง" (L12-L17 punchlines), "ทุกคน".
 * Titles (skill section 4, CV11; scores, pairs and checks in scripts/edu-series/ep42/short/cover/notes.md):
 *   T1 you transformed "ถ้าคุณกระซิบปลุกแฟน… ทำไมเธอวิ่งหนี?"          L02, L06-L07, zip, answer L08-L11
 *   T2 survival yes/no "หมากฝรั่ง 3 เม็ด กลบกลิ่นปากเช้าได้มั้ย?"      L12-L13 (gum only briefly, F011; three pieces L12)
 *   T3 contradiction   "นอนเฉย ๆ ทั้งคืน… ทำไมตื่นมาปากเหม็น?"          L00, L08-L09 (bacteria work all night)
 *   T4 extreme         "กลิ่นปากแรงที่สุดของเช้า… เกิดตอนไหน?"          L05 (F013)
 *   T5 forbidden       "อย่ากระซิบปลุกแฟน ถ้าปากคุณเพิ่งตื่น!"          L04-L07, L15-L17
 */
const mark2: NonNullable<CoverLayout['elements']> = [
  {kind: 'text', text: 'NG Story', x: 120, y: 151, size: 22, spacing: 0.18, fill: '#1b222b', stroke: '#1b222b', sw: 6},
  {kind: 'text', text: 'NG Story', x: 120, y: 151, size: 22, spacing: 0.18, fill: '#f4efe6'},
  {kind: 'text', text: 'เรื่องสมมุติ', x: 120, y: 196, size: 24, fill: '#1b222b', stroke: '#1b222b', sw: 6},
  {kind: 'text', text: 'เรื่องสมมุติ', x: 120, y: 196, size: 24, fill: '#fff1da'},
];
// Final (user pick, 24 Nov 2026): C2 carries no "เรื่องสมมุติ" tag, mark only.
const mark3: NonNullable<CoverLayout['elements']> = mark2.slice(0, 2);
const P4 = {plate: 'EDU42-B03-SH02', local: 44, scrim: false as const};
const P4_LAYOUT: CoverLayout = {grade: {vignette: 0.2, edge: {side: 'bottom', size: 620, opacity: 0.42}}, elements: mark2};
const STICKER = {label: {color: '#ff5d49', ink: '#ffffff', pad: 0.3}};
export const EDU42_COVERS: Cover[] = [
  {...P4, id: 'C1-bet-survive', lines: [
    {text: 'ปากเหม็น', y: 1280, size: 160, x: 540},
    {text: 'รอดมั้ย?', y: 1445, size: 180, accent: true, x: 540}], layout: P4_LAYOUT},
  {...P4, id: 'C2-you-mouth', lines: [
    {text: 'ปากคุณ', y: 1280, size: 160, x: 540},
    {text: 'เหม็นมั้ย?', y: 1445, size: 180, accent: true, x: 540}], layout: {...P4_LAYOUT, elements: mark3}},
  {...P4, id: 'C3-strongest-waking', lines: [
    {text: 'เหม็นแรงสุด', y: 1280, size: 140, x: 540},
    {text: 'ตอนตื่น!', y: 1445, size: 180, accent: true, x: 540}], layout: P4_LAYOUT},
  {...P4, id: 'C4-something-died', lines: [
    {text: 'เต็นท์เรา', y: 1280, size: 150, x: 540},
    {text: 'มีอะไรตาย?', y: 1445, size: 160, accent: true, x: 540, look: STICKER}], layout: P4_LAYOUT},
  {...P4, id: 'C5-whisper-holdbreath', lines: [
    {text: 'กระซิบหวาน…', y: 1280, size: 140, x: 540},
    {text: 'กลั้นหายใจ!', y: 1445, size: 170, accent: true, x: 540}], layout: P4_LAYOUT},
];
export const EDU42_COVER_STYLE: CoverStyle = {accent: '#f4c660'};
