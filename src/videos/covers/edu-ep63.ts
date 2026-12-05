import type {Cover, CoverElement, CoverStyle} from '../cover-overlay';

/**
 * EDU-EP63-SHORT covers, pick 1 (Cover, 2026-12-05; CV04, CV07, CV09). Script EDU-EP63-SCRIPT-R1, Boat EDU-EP63-FACTCHECK-R1, BOARD-R4, draft cut (R3 passed 2026-12-05).
 * Channel edu, mark NG Story + label เรื่องสมมุติ (Pong and Jae Muay are invented). Previous series cover: edu-ep62.ts (same engine pattern).
 * Notes, scores, sheets: scripts/edu-series/ep63/short/cover/notes.md; render.sh in the same folder.
 * Hook sheet:
 *   Promise: the viewer finds out why the legs do not hurt on gym day one but hurt most on day two or three (L09-L13: not lactic acid; unfamiliar moves, mostly the slow lowering,
 *            leave tiny fibre-level damage; the body sends repair; the swelling hurts and peaks on day two or three; L14: the second time hurts much less).
 *   Stakes:  Pong, who boasted "no pain, no lactic acid" after 100 squats, cannot sit on his own toilet (L01-L02, L06: rope from the door handle) and walks down the stairs
 *            backwards while sixty-year-old Jae Muay strolls past (L07-L08). Public shame and a body that will not lower; no injury or danger claim (fact-check "No advice").
 *   Gaps:    (1) Why did it not hurt yesterday? L02 asks, L13 answers (yes/no style: was it the lactic acid? no, L09). (2) Is it lactic acid? no, L09. (3) Which half of a squat
 *            hurts, up or down? the lowering, L11. (4) When does it hurt most? day two or three, L13. (5) Does it hurt every time? no, much less the next time, L14.
 *   Never shown: the answer pictures: the inside-view of the thigh, rope bundles, repair crew, lactic blob and siren (B04), the lowering as the culprit (L11), Jae Muay's
 *            "less next time" (L14) and the final twist (L16-L17: a week later, "ก็ยังไม่ใช่กรดแลคติก"). Covers use only B01-B03 frames, all before L09.
 * Pictures are built-shot stills (no chrome, full size, shot-local frame) painted by `render.sh plates` into public/covers/edu-ep63/Pn.png and drawn through `image:`
 * (EP63 shots are not in the painted registry; `plate` is ignored when `image` is set). No new painting, no Boss dependency.
 * Picture ideas (shot-local frame; global frame in the draft cut in brackets): P1 danger moment, Pong hovering over the toilet, teeth gritted, hands clamped, red ring on the
 * shaking knees, B01-SH01 f50 (f50, L01); P2 face and emotion, wide eyes at the camera, B01-SH03 f20 (f129, L02); P3 odd view, side view hanging on a rope tied to the door
 * handle, B03-SH01 f70 (f582, L06); P4 subject close, low-angle Pong stuck on a stair in a suit, hand on the rail, B03-SH03 f50 (f735, L08); P5 face and emotion, the boast: Pong
 * flexes both arms, eyes shut, smug, the lime top the loudest colour of the five, B02-SH02 f100 (f371, L04; the irony of "no pain" before day two).
 * Scouted and not taken: B01-SH01 f5 and f28 (same as P1, less strain), B03-SH02 (two figures small on a long stair), B02-SH03 f50 (Jae Muay squatting lower: two figures, scored 6, busy ceiling and clock), B02-SH01 (two small figures), B01-SH03 f45.
 * Calm bands: P1 top y 250-560 (window and wall, needs a top edge grade at pick 2); P2 top y 250-620 (plain wall, window at y 280-400 is the only detail); P3 top y 250-700
 * (window and wall, light); P4 top y 250-1000 (flat green wall, the cleanest of the five); P5 top y 250-560 (ceiling panels, plain).
 * P3 picture is the plate cropped 1.385x on Pong and the rope (render.sh plates).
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
const picture = (id: string, n: number, grade: Grade, elements: CoverElement[] = []): Cover => ({
  id, plate: `EDU63-COVER-P${n}`, image: `covers/edu-ep63/P${n}.png`, local: 15, lines: [], scrim: false, layout: {grade, elements: [...elements, ...mark]},
});
const WARM = {color: '#ff8a1f', opacity: 0.3, blend: 'soft-light' as const};
export const EDU63_PICS: Cover[] = [
  picture('P1-hover', 1, {vignette: 0.55, tint: WARM}, ring(570, 1040, 190, 140)),
  picture('P2-gasp', 2, {vignette: 0.5, tint: WARM}),
  picture('P3-rope', 3, {vignette: 0.55, tint: WARM}),
  picture('P4-stuck-stair', 4, {vignette: 0.5, tint: WARM}),
  picture('P5-flex-boast', 5, {vignette: 0.5, tint: WARM}),
];
export const EDU63_COVER_STYLE: CoverStyle = {accent: '#ff5d49'};
