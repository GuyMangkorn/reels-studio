import type {Cover, CoverElement, CoverLayout, CoverStyle} from '../cover-overlay';

/**
 * EDU-EP53-SHORT covers (Cover, 2026-11-29; CV04, CV07, CV09, CV11). Script EDU-EP53-SCRIPT-R3, Boat EDU-EP53-FACTCHECK-R1/R2, draft R3 passed 21/21.
 * Channel edu, mark NG Story. Notes, scores, titles and sheets: scripts/edu-series/ep53/short/cover/notes.md.
 * Hook sheet:
 *   Promise: the viewer finds out why orange juice tastes bitter right after brushing (L01; answer L10-L12).
 *   Stakes: Mint gags on her live stream in front of her viewers, fakes a smile through tears, and loses the stream to her mother (L02-L05, L16-L18).
 *   Gaps: (1) Is the juice spoiled? yes/no, L03, L08. (2) Is it the mint flavour? yes/no, L09, answer L10-L11. (3) What in the toothpaste does it? L10.
 *         (4) Is her tongue broken? yes/no, L13, answer L14. (5) Will brushing again fix it? yes/no, L15, answer L16-L17.
 *   Never shown: the foaming agent by name or picture (L10-L11), the mother taking over the live (L18).
 * Headline band: top (y 270-600) over the shelf and window under a top edge grade; P3 only: bottom (y 1260-1520) over Mint's shirt.
 * Not registered in ./index.ts: EP53 shots are Look functions, not registry plates, and the delivery render was running. Stills render from the
 * cover-only entry src/painted/edu53/covers-index.tsx; `plate` and `local` name the source shot and shot-local frame.
 */
export const mark: CoverElement[] = [
  {kind: 'text', text: 'NG Story', x: 120, y: 151, size: 22, fill: '#2f4a2a', stroke: '#2f4a2a', sw: 6},
  {kind: 'text', text: 'NG Story', x: 120, y: 151, size: 22, fill: '#f4efe6'},
];
/** The film's LIVE badge, drawn larger as a picture cue. */
const live = (x: number, y: number): CoverElement[] => [
  {kind: 'path', d: `M ${x} ${y} h 190`, stroke: '#ffffff', sw: 122, linecap: 'round'},
  {kind: 'path', d: `M ${x} ${y} h 190`, stroke: '#ff2d46', sw: 104, linecap: 'round'},
  {kind: 'ellipse', cx: x + 8, cy: y, rx: 16, ry: 16, fill: '#ffffff'},
  {kind: 'text', text: 'LIVE', x: x + 40, y: y + 26, size: 72, fill: '#ffffff'},
];
/** A dark-edged red ring. */
const ring = (cx: number, cy: number, rx: number, ry: number): CoverElement[] => [
  {kind: 'ellipse', cx, cy, rx, ry, stroke: '#2a1410', sw: 34},
  {kind: 'ellipse', cx, cy, rx, ry, stroke: '#ff3b30', sw: 18},
];
const picture = (id: string, plate: string, local: number, elements: CoverElement[] = []): Cover => ({
  id, plate, local, lines: [], scrim: false, layout: {grade: {vignette: 0.2}, elements: [...elements, ...mark]},
});

export const EDU53_PICS: Cover[] = [
  picture('P1-fake-smile', 'EDU53S-B04-SH03', 60, live(650, 1505)),
  picture('P2-mouthful', 'EDU53S-B01-SH02', 30, live(560, 1505)),
  picture('P3-bitter-vs-sweet', 'EDU53S-B03-SH05', 30),
  picture('P4-foam-and-sip', 'EDU53S-B04-SH02', 90, live(110, 1505)),
  picture('P5-tongue-stage', 'EDU53S-B03-SH04', 112, ring(258, 1085, 120, 205)),
];
export const EDU53_COVER_STYLE: CoverStyle = {accent: '#ffa62b'};

/** Pick 1: the highest score, taken for the user by the fast lane; the other four are shown at R4. */
export const EDU53_PICKED = 'P1-fake-smile';
// Pick 2: five texts on P1 (same framing and LIVE cue). Angles: stakes quote (stands in for extreme number: the only number belongs to the lab
// test, L11), yes/no, you, contradiction, sticker odd detail (stands in for wrong vs right: the film gives no do or don't). C1 recommended.
// User pick (R4, 2026-11-29): cover C4-just-brushed with title T1; the shared words are accepted by the user.
// Titles (CV11; T1 recommended, repeats no word of C1; scores in notes.md):
//   T1 contradiction  "แปรงฟันเสร็จ ดื่มน้ำส้ม ทำไมขมขนาดนี้?"     L01, answer L10-L12
//   T2 myth           "น้ำส้มขมหลังแปรงฟัน เพราะรสมิ้นต์จริงเหรอ?"  L09, answer L10-L11
//   T3 you            "คุณก็เคยใช่มั้ย? แปรงฟันแล้วน้ำส้มขม"        L01
//   T4 yes/no         "น้ำส้มขมหลังแปรงฟัน แปลว่าบูดหรือเปล่า?"     L03, L08
//   T5 story          "น้ำส้มแก้วเดียว ทำเช้านี้พังได้ยังไง?"          L02-L05 (repeats no word of C1 or C4)
const BAND: CoverLayout = {grade: {vignette: 0.2, edge: {side: 'top', size: 860, opacity: 0.66}}, elements: [...live(650, 1505), ...mark]};
const P1 = {plate: 'EDU53S-B04-SH03', local: 60, scrim: false as const, layout: BAND};
const two = (id: string, a: string, sa: number, b: string, sb: number): Cover => ({...P1, id, lines: [
  {text: a, y: 405, size: sa, x: 525},
  {text: b, y: 610, size: sb, accent: true, x: 525}]});
export const EDU53_COVERS: Cover[] = [
  two('C1-like-medicine', 'อย่างกับ', 160, 'กินยา!', 220),
  two('C2-gone-off', 'น้ำส้ม', 160, 'บูดเหรอ?', 205),
  two('C3-you-too', 'คุณก็', 160, 'เคยขม?', 215),
  two('C4-just-brushed', 'เพิ่งแปรงฟัน', 140, 'ขมเฉย!', 220),
  {...P1, id: 'C5-keep-smiling', look: {label: {color: '#ff3b30', ink: '#ffffff', pad: 0.3}}, lines: [
    {text: 'ยิ้มไว้', y: 385, size: 150, x: 525},
    {text: 'ไลฟ์อยู่!', y: 610, size: 170, accent: true, x: 525}]},
];
