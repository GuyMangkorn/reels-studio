import type {Cover, CoverLayout, CoverStyle} from '../cover-overlay';
/**
 * EDU-EP50-SHORT covers (Cover, 2026-11-28; CV04, CV07, CV09, CV11). Script EDU-EP50-SCRIPT-R2, Boat fact-check (ready-for-storyboard), BOARD-R2,
 * R3 draft passed 20/20. Channel edu, mark NG Story. Notes, scores and sheets: scripts/edu-series/ep50/short/cover/notes.md.
 * Hook sheet:
 *   Promise: the viewer finds out why a chameleon turns loud colours (L01; answer L02, shown L08-L16).
 *   Stakes: small Khiao's skin gives him away to a big rival (L08-L09), the female turns him down (L15), he drains to grey-brown (L16).
 *   Gaps: (1) Does the loud colour hide him? yes/no, L02. (2) Where does the green come from? L10-L11. (3) What turns him orange? L06-L08, L12.
 *         (4) Does the female like the orange? yes/no, L15. (5) What colour is a loser? L16.
 *   Never shown: the "show off and threaten" answer as text, the female's no, the drab ending, the skin diagram.
 * Headline band (calm): the dark leaf area, y 1150-1540, under a bottom edge grade.
 * All pictures are episode plates (shot-local frames) pushed with plateMove. No new cover painting: it needs a registry line, which would change the
 * render-input hash of the running final render. No Boss dependency.
 * Titles (CV11; T1 recommended):
 *   T1 contradiction   "ทำไมคาเมเลียนเปลี่ยนสีให้ตัวเองเด่น?"        L01-L02
 *   T2 myth            "คาเมเลียนเปลี่ยนสีเพื่อพรางตัว จริงเหรอ?"      L02
 *   T3 you             "ถ้าตัวคุณเปลี่ยนสีทุกครั้งที่โมโห?"              L08, L12
 *   T4 event (no scale or survival in the film)  "โดนว่าตัวเล็ก คาเมเลียนเลยส้มทั้งตัว!"   L06-L08
 *   T5 odd fact        "สีเขียวคาเมเลียน ไม่ได้มาจากสีเขียว?"         L10-L11
 */
// The cover compositions set chrome.channelLabel to '' (index.ts) and draw the NG Story mark here, light on a dark outline like the episode's label.
const mark: NonNullable<CoverLayout['elements']> = [
  {kind: 'text', text: 'NG Story', x: 120, y: 151, size: 22, fill: '#2f4a2a', stroke: '#2f4a2a', sw: 6},
  {kind: 'text', text: 'NG Story', x: 120, y: 151, size: 22, fill: '#f4efe6'},
];
type Move = NonNullable<CoverLayout['plateMove']>;
const picture = (id: string, plate: string, local: number, plateMove: Move): Cover => ({id, plate, local, lines: [], scrim: false, layout: {plateMove, grade: {vignette: 0.25}, elements: mark}});
export const EDU50_PICS: Cover[] = [
  picture('P1-half-turned-face', 'EDU50-B01-SH01', 20, {x: -0.04, y: 0.05, scale: 1.2}),
  picture('P2-head-close', 'EDU50-B02-SH05', 63, {x: -0.05, y: 0.05, scale: 1.2}),
  picture('P3-gape', 'EDU50-B04-SH03', 78, {x: 0.02, y: 0.03, scale: 1.2}),
  picture('P4-two-cones', 'EDU50-B03-SH02', 40, {x: 0, y: 0.05, scale: 1.05}),
  picture('P5-draining', 'EDU50-B04-SH04', 45, {x: 0.02, y: 0.03, scale: 1.18}),
];
export const EDU50_COVER_STYLE: CoverStyle = {accent: '#ffb02e'};

// Pick 1 (EDU50_PICS) above: P1 9/10 taken by the fast lane; P2-P5 are shown at R4.
// Pick 2: five texts on P1 (EDU50-B01-SH01 local 20), same push. Angles: yes/no bet, you, odd detail (the film has no number), contradiction,
// slang sticker (the film forbids nothing). C1 recommended.
const P1 = {plate: 'EDU50-B01-SH01', local: 20, scrim: false as const};
const BAND: CoverLayout = {plateMove: {x: -0.04, y: 0.05, scale: 1.2}, grade: {vignette: 0.25, edge: {side: 'bottom', size: 800, opacity: 0.55}}, elements: mark};
const two = (id: string, a: string, sa: number, b: string, sb: number): Cover => ({...P1, id, layout: BAND, lines: [
  {text: a, y: 1285, size: sa, x: 520},
  {text: b, y: 1505, size: sb, accent: true, x: 520}]});
export const EDU50_COVERS: Cover[] = [
  two('C1-hidden-like-this', 'แบบนี้', 170, 'ซ่อนมิด?', 200),
  two('C2-you-think', 'คุณว่า', 170, 'ไว้ซ่อน?', 200),
  two('C3-green-from', 'สีเขียว', 180, 'มาจากไหน?', 180),
  two('C4-want-hide', 'อยากซ่อน', 160, 'แต่ส้ม!', 200),
  {...P1, id: 'C5-triggered', look: {label: {color: '#ff8a1e', ink: '#1b120a', pad: 0.3}}, layout: BAND, lines: [
    {text: 'ของขึ้น!', y: 1420, size: 220, accent: true, x: 520}]},
];
