import type {Cover, CoverLayout, CoverStyle} from '../cover-overlay';
/**
 * EDU-EP51-SHORT covers (Cover, 2026-11-29; CV04, CV07, CV09, CV11). Script EDU-EP51-SCRIPT-R3, Boat EDU-EP51-FACTCHECK-R2, BOARD-R3,
 * draft picture passed 2026-11-29. Channel edu, mark NG Story, label เรื่องสมมุติ. Notes and scores: scripts/edu-series/ep51/short/cover/notes.md.
 * Hook sheet:
 *   Promise: the viewer finds out why a ball in someone else's groin makes us wince (L01; answer L06).
 *   Stakes: Jay's noodles land on him when the clip hits (L04-L05); his "safe" cat clip does it again (L10-L11) and he ends curled up (L15).
 *   Gaps: (1) Why do I feel it when it was not mine? (L05A; answer L06). (2) Do some people really feel pain? yes/no (answer L08).
 *         (3) Is the brain pairing like Bluetooth? yes/no (L07; answer L16). (4) Why does the man hit ache in the belly? (L12; answer L13-L14).
 *         (5) Is the cat clip safe? yes/no (L10; answer L11).
 *   Never shown: the brain-circuit answer (L06), "หนึ่งในสี่" as picture, the testes/kidney answer (L13-L14), the punchline (L16).
 *   Nothing on a cover may read as genital.
 * Headline band (calm): y 1200-1540, a smooth dark floor that also takes the weak seated legs out (P4: the clip card's own empty floor).
 * Picture ideas: P1 danger moment, P2 face and emotion, P3 odd view (brain pairing), P4 subject close (swaps scale shock: no size gap in the
 * film), P5 consequence (swaps diagram: the diagrams show the answers).
 * Titles (CV11; T1 recommended):
 *   T1 contradiction "บอลอัดเป้าคนอื่น ทำไมคุณสะดุ้งด้วย?"       L01, L06
 *   T2 you           "คุณเคยเจ็บแทนคนในคลิปมั้ย?"                L04, L08
 *   T3 yes/no        "แค่ดูคนอื่นเจ็บ ตัวเองเจ็บจริงได้มั้ย?"     L06, L08
 *   T4 myth          "เจ็บแทนคนอื่น แค่คิดไปเองจริงเหรอ?"         L06, L08
 *   T5 odd body fact "อัดเป้าทีเดียว ทำไมจุกถึงท้อง?"            L12-L14
 * All pictures are episode plates (shot-local frames) pushed with plateMove. No new cover painting, no Boss dependency.
 */
// The cover compositions set chrome.channelLabel to '' (index.ts) and draw the NG Story mark and story label here, like the episode's chrome.
const small = (text: string, y: number): NonNullable<CoverLayout['elements']> => [
  {kind: 'text', text, x: 120, y, size: 22, fill: '#2f4a2a', stroke: '#2f4a2a', sw: 6},
  {kind: 'text', text, x: 120, y, size: 22, fill: '#f4efe6'},
];
const mark: NonNullable<CoverLayout['elements']> = [...small('NG Story', 151), ...small('เรื่องสมมุติ', 181)];
type Move = NonNullable<CoverLayout['plateMove']>;
/** Smooth dark floor from y0 to y0+260 px, solid below: the calm headline band; it also takes the weak seated legs out of the picture. */
const floor = (y0: number, max = 0.96): NonNullable<CoverLayout['elements']> => [
  ...Array.from({length: 26}, (_, i) => ({kind: 'rect' as const, x: 0, y: y0 + i * 10, w: 1080, h: 10, fill: '#1b2230', opacity: max * ((u) => u * u * (3 - 2 * u))((i + 0.5) / 26), under: true})),
  {kind: 'rect', x: 0, y: y0 + 260, w: 1080, h: 1920 - y0 - 260, fill: '#1b2230', opacity: max, under: true},
];
const picture = (id: string, plate: string, local: number, plateMove: Move, y0?: number): Cover =>
  ({id, plate, local, lines: [], scrim: false, layout: {plateMove, grade: {vignette: 0.2}, elements: [...(y0 ? floor(y0) : []), ...mark]}});
/** Comic pang marks around the curled head (a picture cue): dark wider stroke under the accent. */
const pang: NonNullable<CoverLayout['elements']> = ['M 668 468 L 718 548', 'M 790 398 L 815 502', 'M 925 396 L 905 500', 'M 1040 458 L 990 538']
  .flatMap((d) => [{kind: 'path' as const, d, stroke: '#1b120a', sw: 26, linecap: 'round' as const}, {kind: 'path' as const, d, stroke: '#ffd23f', sw: 13, linecap: 'round' as const}]);
const cued = (c: Cover, cue: NonNullable<CoverLayout['elements']>): Cover => ({...c, layout: {...c.layout, elements: [...(c.layout?.elements ?? []), ...cue]}});
export const EDU51_PICS: Cover[] = [
  picture('P1-ball-incoming', 'EDU51-B01-SH01', 20, {x: 0, y: 0.05, scale: 1.12}, 1010),
  picture('P2-wince-close', 'EDU51-B01-SH02', 40, {x: 0, y: 0.05, scale: 1.2}, 960),
  picture('P3-brain-pairing', 'EDU51-B03-SH02', 40, {x: 0, y: 0.03, scale: 1.1}, 1050),
  picture('P4-cat-airborne', 'EDU51-B04-SH02', 58, {x: 0, y: 0, scale: 1}),
  cued(picture('P5-curled-up', 'EDU51-B05-SH01', 48, {x: -0.05, y: 0, scale: 1.16}, 1230), pang),
];
export const EDU51_COVER_STYLE: CoverStyle = {accent: '#ffd23f'};

// Pick 1 (EDU51_PICS) above: P1 9/10 taken by the fast lane; P2-P5 are shown at R4.
// Pick 2: five texts on P1 (EDU51-B01-SH01 local 20), same push. Angles: contradiction, you, extreme number, wrong vs right (not hit, yet
// wincing), odd detail sticker (swaps forbidden: the film forbids nothing). C1 recommended.
const P1 = {plate: 'EDU51-B01-SH01', local: 20, scrim: false as const};
const BAND: CoverLayout = {plateMove: {x: 0, y: 0.05, scale: 1.12}, grade: {vignette: 0.2}, elements: [...floor(1000), ...mark]};
const two = (id: string, a: string, sa: number, b: string, sb: number): Cover => ({...P1, id, layout: BAND, lines: [
  {text: a, y: 1260, size: sa, x: 520},
  {text: b, y: 1495, size: sb, accent: true, x: 520}]});
export const EDU51_COVERS: Cover[] = [
  two('C1-he-hit-we-wince', 'เขาโดน', 190, 'เราเสียว?', 200),
  two('C2-you-too', 'คุณก็', 180, 'เป็นมั้ย?', 200),
  two('C3-one-in-four', 'ราว 1 ใน 4', 150, 'เจ็บจริง!', 220),
  two('C4-not-hit', 'ไม่ได้โดน', 170, 'เสียวทำไม?', 175),
  {...P1, id: 'C5-bluetooth', look: {label: {color: '#ffd23f', ink: '#1b120a', pad: 0.3}}, layout: BAND, lines: [
    {text: 'สมองต่อ', y: 1250, size: 170, x: 520},
    {text: 'บลูทูธ?', y: 1500, size: 200, accent: true, x: 520}]},
];
