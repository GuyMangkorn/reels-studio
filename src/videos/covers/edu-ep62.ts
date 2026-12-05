import type {Cover, CoverElement, CoverStyle} from '../cover-overlay';

/**
 * EDU-EP62-SHORT covers, pick 1 (Cover, 2026-12-05; CV04, CV07, CV09). Script EDU-EP62-SCRIPT-R2, Boat EDU-EP62-FACTCHECK-R1, BOARD-R4, draft cut
 * out/EDU-EP62-SHORT/clips/_draft_cut.mp4 (R3 passed 2026-12-05). Channel edu, mark NG Story + label เรื่องสมมุติ (Mild is invented). Previous series cover: edu-ep57.ts.
 * Notes, scores, sheets: scripts/edu-series/ep62/short/cover/notes.md; render.sh in the same folder.
 * Hook sheet:
 *   Promise: the viewer finds out why legs lurch on a stopped escalator although the eyes see it is still (L10-L16: the brain has just tuned the walk to a
 *            moving escalator, the legs run "auto mode" before the foot lands, nothing carries the body, so it lurches).
 *   Stakes:  Mild, in public, lurches onto a dead escalator, becomes "a lab subject", is announced to the whole queue as dancing and loses her shoelace cover story
 *            because she wears flip-flops (L02, L09, L17-L19). No fall, no injury, no danger claim (fact-check "Safety"). The bait is recognition and public shame, not harm.
 *   Gaps:    (1) Who pushed her? yes/no: nobody, the steps are dead still (L02-L03). (2) Does the wobble have a name? yes/no: yes, "อาการบันไดเลื่อนเสีย" (L05).
 *            (3) How many rounds on a moving platform does it take to get the effect in a lab? one or two (L07-L08). (4) Can you stop it by knowing the escalator is
 *            off? no, you still lurch (L13-L14, yes/no). (5) Why does the body lurch when nothing pushes? it waits to be carried (L10-L12, L15-L16).
 *   Never shown: the payoff words "อาการบันไดเลื่อนเสีย" (L05), "รอให้บันไดพา / โหมดออโต้" as the answer (L10-L15), the lab's "one or two rounds" (L08), and the final
 *            twist: the flip-flop close-up with the strap (L18-L19, B05-SH03). Flip-flops are in every plate from frame 0 (CL01, picture only), so a full figure shows them
 *            small; no cover has a tight flip-flop crop or a ring on a foot (it would spend the punchline).
 * Pictures are built-shot stills (no chrome, full size, shot-local frame) painted by `render.sh plates` into public/covers/edu-ep62/Pn.png and drawn through `image:`
 * (EP62 shots are not in the painted registry, and `plate` is ignored when `image` is set; the registry stays untouched). No new painting, no Boss dependency.
 * Picture ideas (frames are shot-local of the built shots; global frame in the draft cut in brackets): P1 danger moment, the lurch, B01-SH01 f14 (f14, the frame-0 shot,
 * L01-L03); P2 face and emotion, hand over mouth, B03-SH04 f15 (f749, L09); P3 odd view, the frozen "specimen" pitching forward under a spotlight vignette with a red
 * forward arrow, B02-SH01 f60 (f374, L05); P4 odd view, the AUTO ghost steps out of her, B04-SH02 f40 (f932, L11-L12); P5 contradiction wide, the dead flight with the
 * ปิดปรับปรุง sign and one swaying woman ringed, B01-SH04 f30 (f172, L03-L04). Swapped for lack of a payoff-safe frame: "scale shock" (nothing in the film is tiny vs
 * huge; P5 is the nearest, a small figure on a long still flight) and "subject close" (the only close subject is the flip-flop, the L19 punchline, CV04).
 * Rejected after viewing: the queue stares (B05-SH01 f77, scored 6, small group), the lab (B03-SH01, calm and small figures), AUTO ghost back view (B04-SH03, ghost small).
 * Grade only on the plates (round 2-4, 5 Dec 2026): soft-light tint and deep vignette so the pale cream plates do not read dull next to the 76k and 33k covers.
 * Calm bands: P1 top y 250-600 (sign boards, needs a top edge grade at pick 2); P2 lower y 1300-1600 over floor and rail (floor grade); P3 top y 250-800 (plain cream under the
 * spotlight; the arrow sits at y 1740, below the last-baseline limit 1540, so pick 2 moves or drops it); P4 top y 250-560 (sign boards) and lower y 1300-1600 (floor); P5 lower
 * y 1450-1600 (floor) and top y 250-450 (glass roof).
 */
const small = (text: string, y: number): CoverElement[] => [
  {kind: 'text', text, x: 120, y, size: 22, fill: '#22303a', stroke: '#22303a', sw: 6},
  {kind: 'text', text, x: 120, y, size: 22, fill: '#f4efe6'},
];
// The cover compositions set chrome.channelLabel to '' (index.ts) and draw the NG Story mark and story label here.
const mark: CoverElement[] = [...small('NG Story', 151), ...small('เรื่องสมมุติ', 181)];
type Grade = NonNullable<NonNullable<Cover['layout']>['grade']>;
const ring = (cx: number, cy: number, rx: number, ry: number): CoverElement[] => [
  {kind: 'ellipse', cx, cy, rx, ry, fill: 'none', stroke: '#2a1410', sw: 30},
  {kind: 'ellipse', cx, cy, rx, ry, fill: 'none', stroke: '#ff3b30', sw: 16},
];
/** A cue stroke over a dark wider one, so it survives any ground. */
const cue = (d: string, w: number, color = '#ff3b30'): CoverElement[] => [
  {kind: 'path', d, stroke: '#2a1410', sw: w + 14, linecap: 'round'},
  {kind: 'path', d, stroke: color, sw: w, linecap: 'round'},
];
const picture = (id: string, n: number, grade: Grade, elements: CoverElement[] = []): Cover => ({
  id, plate: `EDU62-COVER-P${n}`, image: `covers/edu-ep62/P${n}.png`, local: 15, lines: [], scrim: false, layout: {grade, elements: [...elements, ...mark]},
});
// Round 2 (5 Dec 2026): the plates are pale cream and read dull on the shelf next to the 76k and 33k covers, so each gets a soft-light tint and a deep vignette
// (grade only; the picture is unchanged).
export const EDU62_PICS: Cover[] = [
  picture('P1-lurch', 1, {vignette: 0.55, tint: {color: '#ff8a1f', opacity: 0.3, blend: 'soft-light'}}),
  picture('P2-gasp', 2, {vignette: 0.5, tint: {color: '#ff8a1f', opacity: 0.3, blend: 'soft-light'}}),
  picture('P3-specimen', 3, {vignette: 0.9, tint: {color: '#ff7a00', opacity: 0.5, blend: 'soft-light'}}, [...cue('M 200 1740 L 860 1740', 26), ...cue('M 860 1740 L 770 1670 M 860 1740 L 770 1810', 26)]),
  picture('P4-auto-ghost', 4, {vignette: 0.6, tint: {color: '#1e5bff', opacity: 0.3, blend: 'soft-light'}}),
  picture('P5-dead-flight', 5, {vignette: 0.55, tint: {color: '#ff8a1f', opacity: 0.3, blend: 'soft-light'}}, ring(722, 1055, 215, 345)),
];
export const EDU62_COVER_STYLE: CoverStyle = {accent: '#ffd23f'};

/**
 * Pick 2 (Cover, 2026-12-05; CV02, CV04, CV09, CV11): five texts on P4-auto-ghost (B04-SH02 f40, the user's pick of 5 Dec 2026), same picture, grade and mark. A dark top edge
 * (calm band y 250-620, over the sign boards) holds the headline; last baseline 600 (limit 1540); nothing is drawn below, so the feet and the red flip-flops (y about 1360, small)
 * stay as in the film and are not ringed (the L19 punchline stays unspent). Every word is said or shown: ขาวูบ, ดับ, แท้ ๆ (L01, L04), ใครผลัก (L02), ไม่มีใครผลัก (L03),
 * ตัวเซ (L08, L14). Not used: the name (L05), "โหมดออโต้" (L11), "รอบสองรอบ" (L08), the flip-flop (L19). The ghost is the film's AUTO cartoon (L11-L12); no cover calls it a ghost,
 * a pusher or a danger. Text angles: C1 yes/no bet (knowing does not help, L13-L14), C2 you, C3 who (gap 1, L02-L03; one huge word on a yellow sticker), C4 wrong vs
 * right / contradiction (red-on-white sticker, nobody pushed, L03), C5 contradiction (ดับแท้ ๆ แต่วูบ, L04).
 * Titles (formula, paying lines; none repeats a word of its paired cover headline, see report for pairs):
 *   T1 contradiction   "บันไดเลื่อนดับอยู่แท้ ๆ ทำไมก้าวขึ้นแล้วขาวูบ?"        L01, L10-L16
 *   T2 you transformed "คุณก้าวขึ้นบันไดที่ดับ… ทำไมตัวเซเอง ไม่มีใครผลัก?"     L02-L03, L10-L16
 *   T3 survival yes/no "รู้ว่าบันไดเลื่อนดับ ห้ามขาวูบได้มั้ย?"                L13-L14 (asks, the film answers no)
 *   T4 myth/mistake    "ขาวูบบนบันไดที่ดับ สมองหรือขาที่ผิด?"                 L06, L10-L16 (the film: neither is broken, the walk was tuned)
 *   T5 story gap       "มายด์ก้าวขึ้นบันไดที่ดับ แล้วเหมือนโดนผลัก… ใครผลัก?"   L02-L03 (invented Mild, the cover keeps the label เรื่องสมมุติ)
 */
const EDGE: Grade = {vignette: 0.6, tint: {color: '#1e5bff', opacity: 0.3, blend: 'soft-light'}, edge: {side: 'top', size: 760, opacity: 0.88}};
const text2 = (id: string, a: string, sa: number, b: string, sb: number, look?: Cover['look']): Cover => ({
  id, plate: 'EDU62-COVER-P4', image: 'covers/edu-ep62/P4.png', local: 15, scrim: false, ...(look && {look}),
  layout: {grade: EDGE, elements: [...mark]},
  lines: [{text: a, y: 420, size: sa, x: 520}, {text: b, y: 610, size: sb, accent: true, x: 520}],
});
export const EDU62_COVERS: Cover[] = [
  text2('C1-knowing-yes-no', 'รู้ว่าดับ', 180, 'ยังวูบ?', 220),
  text2('C2-you', 'คุณก็', 180, 'ขาวูบ?', 230),
  text2('C3-who', 'ใคร', 170, 'ผลัก?', 250, {label: {color: '#ffd23f', ink: '#1b120a', pad: 0.3}}),
  text2('C4-nobody-pushed', 'ไม่มีใครผลัก', 125, 'แต่ตัวเซ!', 200, {label: {color: '#ff3b30', ink: '#ffffff', pad: 0.3}}),
  text2('C5-dead-yet', 'ดับแท้ ๆ', 190, 'แต่วูบ!', 230),
];

/** User pick (structured question, 2026-12-05): cover C4 on picture P4, title T3. Final render: `sh scripts/edu-series/ep62/short/cover/render.sh final` -> out/ep62-cover/final/C4-nobody-pushed.png (frame 105). */
export const EDU62_PICK = {picture: 'P4-auto-ghost', cover: 'C4-nobody-pushed', title: 'T3', titleText: 'รู้ว่าบันไดเลื่อนดับ ห้ามขาวูบได้มั้ย?'} as const;
