import {mittenThumbSide} from '../kit/hand-gestures';
import type {Painter} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, type YCam} from '../kit/ycam';
import {add, bankItem} from './cast67';
import {paintShoe, shoeBend, type Shoe} from './macro';
import {MEASURE, rec} from './measure';
import {paintSection, SEC, secCam} from './section';
import {FOOT_BACK, nlY, paintEscSet, phaseFor, rider, TAN30} from './set';
import {paintShelf} from './shelf';

export {MEASURE};

// EDU-EP67-SHORT W3.1 look frames (Boss, 4 Dec 2026; EDU-EP67-BRIEF-R1 "Look stills and look frames needed", EDU-EP67-BOARD-R1 camera lines):
// LF67-MACRO (B01-SH01 f 0), LF67-ESC (B01-SH02 end frame), LF67-SECTION (B03-SH02 at about f 70), LF67-SHELF (B03-SH04 last frame).
// React-free so measure-looks.ts runs it headless. Values chosen where the sheet and the set disagree are listed in the build notes.

export type LookDef = {shot: string; t: number; paper: string; caption?: string; label?: boolean; paint: (p: Painter) => void};
const DEG = Math.PI / 180;
export const ycam = (x: number, y: number, z: number, yaw: number, f: number, hy: number, pitch = 0): YCam => ({x, y, z, yaw: yaw * DEG, pitch: pitch * DEG, f, hy});

/** Height of a rider's tread under the nose line (FOOT_BACK behind the nose): macro cameras drop by it so the board's framing holds. */
const TREAD_DROP = FOOT_BACK * TAN30;

// ------------------------------------------------------------------------------------------------------------------- LF67-MACRO
/** CAM-MACRO at B01-SH01 f 0 (`pos (0.14, 0.75, -1.75), yaw 36.9, pitch -26.6, f 900, hy 760`), lens lowered by TREAD_DROP. */
export const MACRO_CAM = ycam(0.14, 0.75 - TREAD_DROP, -1.75, 36.9, 900, 760, -26.6);
/** Bank's right sneaker: heel at the step nose with its outer collar side 6 mm into the bristle tips (x 0.45), toe turned in 7 deg so the
 *  forefoot's outer sole edge stays at x 0.438 (6.6 cm from the gap); toe up the escalator. */
export const bankRightShoe = (s: number, scrub = 0): Shoe => { const r = rider(s, 0.4); return {kind: 'sneaker', heel: [0.412, r[1], r[2] + FOOT_BACK + scrub], yaw: -0.12}; };
const lfMacro = (): LookDef => {
  const s = 1.0, c = MACRO_CAM, right = bankRightShoe(s), r = rider(s, 0.08), left: Shoe = {kind: 'sneaker', heel: [0.08, r[1], r[2] + FOOT_BACK + 0.04], yaw: -0.08};
  return {shot: 'B01-SH01', t: 0, paper: '#8e949a', caption: 'แปรงข้างบันไดเลื่อน', label: false, paint: (p) => {
    paintEscSet(p, c, {phase: phaseFor(s), cleat: 0.012, rightOnly: true, sMin: 0.2, sMax: 3.2, brushFine: 0.006, bend: shoeBend(right), railShift: s,
      items: [{at: [left.heel[0], left.heel[1], left.heel[2] - 0.14], draw: (q) => paintShoe(q, c, left, {seed: 67460})}, {at: [0.4, r[1], r[2]], draw: (q) => paintShoe(q, c, right, {seed: 67400})}]});
    const sh = camPoint(c, [0.4, r[1] + 0.045, r[2]]), toe = camPoint(c, [0.4, r[1] + 0.03, r[2] - 0.13]), heel = camPoint(c, [0.4, r[1] + 0.05, r[2] + 0.14]);
    const gap = camPoint(c, [0.502, r[1], r[2]]), sole = camPoint(c, [0.45, r[1], r[2]]), tip = camPoint(c, [0.444, nlY(r[2]) + 0.052, r[2] + 0.1]);
    if (sh && toe && heel && gap && sole && tip) rec('LF67-MACRO', {'shoe centre': `${Math.round(sh[0])},${Math.round(sh[1])}`, 'shoe length px (heel->toe)': Math.round(Math.hypot(heel[0] - toe[0], heel[1] - toe[1])),
      'gap line x,y at shoe': `${Math.round(gap[0])},${Math.round(gap[1])}`, 'sole edge -> gap px': Math.round(Math.hypot(gap[0] - sole[0], gap[1] - sole[1])), 'bristle tip at heel contact': `${Math.round(tip[0])},${Math.round(tip[1])}`});
  }};
};

// ------------------------------------------------------------------------------------------------------------------- LF67-ESC
/** CAM-CRANE end. The board's end (`pos (0.05, 2.67, -6.27), yaw 180, pitch -18, f 900, hy 800`) is 0.26 m UNDER the nose line at its z
 *  (2.93), inside the steps: the steps between it and Bank would hide his feet. Chosen end: 1.6 m above the nose line, same axis and yaw,
 *  steeper pitch and a longer lens to keep the lead (`pos (0.05, 4.40, -6.00), pitch -36, f 1250, hy 560`). */
export const ESC_CAM = ycam(0.05, 4.4, -6.0, 180, 1250, 560, -36);
const lfEsc = (): LookDef => {
  const s = 2.85, c = ESC_CAM, at = rider(s, 0.31);
  const hand: V3 = add(at, [0.1, 1.13, -0.1]), elbow: V3 = add(at, [0.21, 0.97, -0.02]);
  return {shot: 'B01-SH02', t: 0, paper: '#c9c6bd', caption: 'ไม่ได้มีไว้ขัดรองเท้า', label: false, paint: (p) => paintEscSet(p, c, {phase: phaseFor(s), cleat: 0.05, railShift: s,
    items: [bankItem('LF67-ESC', at, {face: 'smug', faceState: {look: [-0.35, 0.45]}, fig: {knock: {amount: 0, shift: 0.05}},
      rArm: {to: hand, via: elbow, fist: mittenThumbSide('right', 'back')}})]})};
};

// ------------------------------------------------------------------------------------------------------------------- LF67-SECTION
const lfSection = (): LookDef => ({shot: 'B03-SH02', t: 0, paper: SEC.paper, caption: 'เลยโดนลากไปทางซอก…', label: true,
  paint: (p) => paintSection(p, secCam(70), {edge: 0.003, pull: 0, smear: 1}, 'LF67-SECTION')});

// ------------------------------------------------------------------------------------------------------------------- LF67-SHELF
/** CAM-SHELF-TRUCK last frame. The board's end (`pos (-0.05, 0.16, 0.45), yaw 0, pitch -8, f 1300`) frames x -0.24..0.14 at the shoes, so the
 *  flag pin at x 0.20 is off frame and only one soft shoe shows; this end looks back along the row from the front right at shoe height (`pos (1.00, 0.16, 0.60), yaw -60, pitch -8, f 2200, hy 800, cx -90`; a long lens compresses the row) so the row
 *  recedes out of frame on the left, uncountable, and the mint clog, the sneaker and the flag pin all read. */
export const SHELF_CAM: YCam = {...ycam(1.0, 0.16, 0.6, -60, 2200, 800, -8), cx: -90};
const lfShelf = (): LookDef => ({shot: 'B03-SH04', t: 0, paper: '#2a1d17', caption: 'เกือบทั้งหมดเป็นยางนิ่ม ๆ', label: true, paint: (p) => paintShelf(p, SHELF_CAM, 'LF67-SHELF')});

export const LOOK_DEFS: Record<string, () => LookDef> = {
  'LF67-MACRO': lfMacro,
  'LF67-ESC': lfEsc,
  'LF67-SECTION': lfSection,
  'LF67-SHELF': lfShelf,
};
