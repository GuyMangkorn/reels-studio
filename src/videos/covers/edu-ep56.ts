import type {Cover, CoverElement, CoverStyle} from '../cover-overlay';

/**
 * EDU-EP56-LONG covers: 16:9 (1920x1080), registered with `coversVideo('EDU-EP56-LONG', EDU56_COVERS, EDU56_COVER_STYLE, 'long')` in ./index.ts.
 * Picture (pick 1, user choice 2 Dec 2026): P2 `public/covers/EDU-EP56-LONG_pic-P2.png` (C04-S02-SH02 f140: whale head looms over scared Jo in the bubble).
 * Pick-2 notes and scores: scripts/edu-series/ep56/long/cover/notes-pick2.md. Inputs: script EDU-EP56-SCRIPT-R2, Boat EDU-EP56-FACTCHECK-R2.
 *
 * Hook sheet (from pick 1):
 * - Promise: the viewer finds out what the sea takes from Jo sinking ~11 km after a dropped phone and what waits at the bottom (L121-L124, L126-L131).
 * - Stakes: Jo sinks level by level into dark and pressure; whale and anglerfish pass the bubble (L060, L065-L066); the bubble never breaks (L009).
 * - Gaps: phone back? yes/no L126-L131; how deep? L013-L014; what waits at the bottom? L018, L121-L124; each glow his phone? L038, L064, L126-L128; first in the world? L017, L118-L119.
 * - Never shown: the bag, the lit phone on the floor, "ไม่มีสัญญาณ", the two people of 1960.
 * Calm bands on P2: top strip y 64-260 all across (dark water, edge grade top), bottom band x 500-1500 y 780-1010 (dark water, left of the badge box).
 *
 * Titles (CV11; none repeats a cover headline word; film shows Jo as the victim, ER11, so no "คุณ"):
 * T1 situation   มือถือหล่นร่องลึกที่สุดในโลก… ตามไปเจออะไร?          (L001, L014-L124)
 * T2 survival    จมตามลงทะเลลึกสุดในโลก หามือถือเจอมั้ย?              (L126-L131; phone found, no signal)
 * T3 contradiction ลงทะเลไม่กี่สิบเมตร… ทำไมสีแดงหายก่อนเพื่อน?        (L025-L027, F004)
 * T4 scale       หย่อนเอเวอเรสต์ลงร่องลึก ยอดจะโผล่พ้นน้ำมั้ย?         (L014, F002: summit stays 2 km under)
 * T5 myth        ใครว่าทะเลลึกแค่มืด? มันริบของไปทีละอย่าง             (L025-L078, each chapter takes one thing)
 */
export const EDU56_COVER_STYLE: CoverStyle = {accent: '#ffd23f'};
const P2 = 'covers/EDU-EP56-LONG_pic-P2.png';
const topEdge = (size: number, opacity = 0.82) => ({edge: {side: 'top' as const, size, opacity}});
// Jo's face at about (313, 533); a dark wide stroke under the accent ring survives any ground.
const joRing: CoverElement[] = [
  {kind: 'ellipse', cx: 313, cy: 545, rx: 112, ry: 128, stroke: '#0b0d16', sw: 26, under: true},
  {kind: 'ellipse', cx: 313, cy: 545, rx: 112, ry: 128, stroke: '#ff3b3b', sw: 12, under: true},
];
export const EDU56_COVERS: Cover[] = [
  {id: 'A', plate: 'P2', image: P2, local: 15, scrim: false, layout: {grade: topEdge(420), elements: joRing},
    lines: [{text: 'รอดมั้ย?', y: 330, size: 260, x: 80, anchor: 'start', accent: true}]},
  {id: 'B', plate: 'P2', image: P2, local: 15, scrim: false, layout: {grade: topEdge(420)},
    lines: [{text: 'เกือบ 11 กม.', y: 300, size: 230, x: 80, anchor: 'start', accent: true}]},
  {id: 'C', plate: 'P2', image: P2, local: 15, scrim: false, layout: {grade: topEdge(560, 0.88)},
    lines: [{text: 'ข้างล่างนั่น', y: 260, size: 170, x: 80, anchor: 'start'}, {text: 'มีอะไรรอ?', y: 455, size: 210, x: 80, anchor: 'start', accent: true}]},
  {id: 'D', plate: 'P2', image: P2, local: 15, scrim: false, look: {label: {color: '#e63946', ink: '#fff6e0', pad: 0.2}}, layout: {grade: topEdge(480, 0.85)},
    lines: [{text: 'วาฬมา!', y: 280, size: 200, x: 1840, anchor: 'end'}, {text: 'ไม่สนโจ้', y: 490, size: 200, x: 1840, anchor: 'end', accent: true}]},
  {id: 'E', plate: 'P2', image: P2, local: 15, scrim: false, layout: {grade: {edge: {side: 'bottom', size: 360, opacity: 0.8}}},
    lines: [{text: 'ได้มือถือคืนมั้ย?', y: 965, size: 165, x: 1500, anchor: 'end', accent: true}]},
];
