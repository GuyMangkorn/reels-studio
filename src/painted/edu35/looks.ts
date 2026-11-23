import type {ReactNode} from 'react';
import type {Painter, Pt} from '../kit/painter';
import {CREW, makeFigure, PHARAOH, POSES, SCALE, SCRIBE, SUPERIOR, WORKMAN, penProp, sackProp, staffProp, type Dress, type FigureOpts} from './cast';
import {drawFigure, type Placed, type Pose} from './cutout';
import {paintFlake} from './flake';
import {LOOK_DEFS2} from './looks2';
import {LOOK_DEFS3} from './looks3';
import {LOOK_DEFS4} from './looks4';
import {LOOK_DEFS5} from './looks5';
import {MEASURE} from './measure';
import {BASE, EG, IDENTITY, lineW, paintPlaster, paintTextBand, paintWall, ruling, wallXf, type Xf} from './style';

export {MEASURE};

// EDU-EP35-SHORT W3.1 group 1 element stills (Film, 2026-11-22; EDU-EP35-BRIEF-R1.1 "W3 group 1"): ST01 style sheet and ST02 wall map (VD35-02,
// VD35-03), CK01 cut-out rig sheet and key poses of the scribe and one workman (VD35-04–VD35-06), FL01 the hero flake both sides (VD35-08, N1) and
// CAL01 the calibration wall at s 1 (scribe seated, workman, superior, pharaoh's lower half, flake on its stand; CAL01-B the brief's 500 px scribe).
// React-free so `scripts/edu-series/ep35/short/measure-looks.ts` can run them headless.

export type LookDef = {shot: string; t: number; paper: string; caption?: string; paint: (p: Painter) => void;
  /** Thai chip (VD35-10: white rounded rectangle, dark outline, subtitle family about 46 px), screen box [x0, y0, x1, y1]; group 2 looks. */
  chip?: {text: string; box: [number, number, number, number]};
  /** Crisp DOM text laid on painted boxes (group 2b LF-PHONE: header name and chat bubbles), screen box [x0, y0, x1, y1]. */
  texts?: {text: string; box: readonly [number, number, number, number]; size: number; color: string; weight?: number; align?: 'left' | 'center'}[];
  /** false: no story label (VD35-12: on f0-132, faded by f147); group 3b stills past f147 draw `@TamMaiLa` only. Default true (the opening state). */
  label?: boolean;
  /** A crisp layer laid over the canvas, under the DOM text and captions (fix round 1, 2026-11-22: the LF-PHONE SVG hand, `PhoneHandSvg`). */
  overlay?: () => ReactNode};

const box = (b: [number, number, number, number]) => ({top: Math.round(b[1]), bottom: Math.round(b[3]), height: Math.round(b[3] - b[1]), left: Math.round(b[0]), right: Math.round(b[2])});
/** Record a figure: screen height, head unit (crown to chin), heads tall, feet/seat bottom vs its baseline, face row. */
const rec = (key: string, f: Placed, baseline: number) => {
  const hb = f.pieceBox.head;
  const headPx = Math.round(hb[3] - hb[1]);
  MEASURE[key] = {...box(f.box), headBoxPx: headPx, faceRow: Math.round((hb[1] + hb[3]) / 2), baselineGapPx: Math.round(baseline - f.box[3])};
};

/** Reed mat under a seated figure (wall px). */
const mat = (p: Painter, xf: Xf, x0: number, x1: number, y: number) => {
  p.flat(EG.yellowOchre, [xf.pt([x0, y - 10]), xf.pt([x1, y - 10]), xf.pt([x1 + 6, y]), xf.pt([x0 - 6, y])]);
  for (let x = x0 + 14; x < x1; x += 22) { p.inkStill(3600 + x, 'rotring', '#a87a2a', lineW(1.6 * xf.k)); p.brush.spline([xf.pt([x, y - 9]), xf.pt([x + 4, y - 1])], 0); }
  p.inkStill(3599, 'rotring', EG.black, lineW(2.2 * xf.k)); p.brush.spline([xf.pt([x0 - 6, y]), xf.pt([x0, y - 10]), xf.pt([x1, y - 10]), xf.pt([x1 + 6, y]), xf.pt([x0 - 6, y])], 0.2);
};
/** Low wooden stand with the hero flake upright on it (wall px; `w` = flake long side). Returns the flake box on screen. */
const standWithFlake = (p: Painter, xf: Xf, x: number, base: number, w: number, topH = 52) => {
  const top = base - topH, half = w * 0.55;
  const legs: [number, number][] = [[x - half + 8, x - half + 18], [x + half - 18, x + half - 8]];
  for (const [a, b] of legs) p.flat(EG.wood, [xf.pt([a, top]), xf.pt([b, top]), xf.pt([b, base]), xf.pt([a, base])]);
  p.flat(EG.wood, [xf.pt([x - half, top - 8]), xf.pt([x + half, top - 8]), xf.pt([x + half, top]), xf.pt([x - half, top])]);
  p.inkStill(3700, 'rotring', EG.black, lineW(2.2 * xf.k));
  p.brush.spline([xf.pt([x - half, top - 8]), xf.pt([x + half, top - 8]), xf.pt([x + half, top]), xf.pt([x - half, top]), xf.pt([x - half, top - 8])], 0);
  const c = xf.pt([x, top - 8 - w * 0.36]);
  return paintFlake(p, {cx: c[0], cy: c[1], w: w * xf.k, rows: 5, allRows: true, id: 9, edge: true});
};

type Slot = {pose: Pose; opts?: FigureOpts; dress?: Dress; label: string; after?: (p: Painter, f: Placed) => void};

/** The full hero flake held up between both hands (B07-SH01): drawn over the hands, centred between the two fists' finger ends. */
const heldFlake = (w: number) => (p: Painter, f: Placed) => {
  const a = f.at('handF', [0, 30]), b = f.at('handB', [0, 30]);
  paintFlake(p, {cx: (a[0] + b[0]) / 2 + w * 0.12, cy: Math.min(a[1], b[1]) - w * 0.1, w, id: 8});
};

/** ST01 — style sheet at s 1: palette swatches, line weights, the ink sample (a small flake), rulings, the text band under a caption, R2 dado. */
const st01 = (): LookDef => ({shot: 'ST01', t: 0, paper: EG.ground, caption: 'ใครไม่มา เขียนเหตุผลด้วยหมึกแดง', paint: (p) => {
  const xf = IDENTITY;
  paintWall(p, xf, {x0: -20, x1: 1100, top: -20, bottom: 1940});
  const sw = [EG.ground, EG.redOchre, EG.yellowOchre, EG.blue, EG.malachite, EG.black, EG.gypsum, EG.skin, EG.ink.red, EG.band];
  sw.forEach((c, i) => {
    const x = 50 + i * 100, y = 190, pts: Pt[] = [[x, y], [x + 80, y], [x + 80, y + 80], [x, y + 80]];
    p.flat(c, pts); p.inkStill(3800 + i, 'rotring', EG.black, lineW(4)); p.brush.spline([...pts, pts[0]], 0);
  });
  // Line weights: figure outline 4 px at s 1, hieratic black and red (at the 900 px insert), plaster crack 1.3 px.
  ([[4, EG.black], [4.5, EG.ink.black], [4.3, EG.ink.red], [1.3, EG.crack]] as const).forEach(([w, c], i) => {
    p.inkStill(3820 + i, 'rotring', c, lineW(w)); p.brush.spline([[80, 330 + i * 26], [520, 326 + i * 26], [1000, 332 + i * 26]], 0.4);
  });
  const f = paintFlake(p, {cx: 540, cy: 620, w: 560, rows: 8, u: 0.55, id: 2});
  MEASURE.ST01 = {flakeLongSide: Math.round(f.box[2] - f.box[0]), flakeTop: Math.round(f.box[1]), flakeBottom: Math.round(f.box[3])};
}});

/** ST02 — the whole wall at s 0.42 (Space W): frieze, R0 (empty until group 2), R1 crew line at the plan marks, scribe on his mat, pharaoh; text band; R2. */
const st02 = (): LookDef => ({shot: 'ST02', t: 0, paper: '#2b2620', paint: (p) => {
  const xf = wallXf(0.42, 1170, -509);
  paintWall(p, xf, {x0: -60, x1: 2400, top: -700, bottom: 1920});
  CREW.forEach((d, i) => drawFigure(p, xf, makeFigure(d), POSES.stand, {foot: [120 + i * 140, BASE.r1], facing: 1, id: 10 + i}));
  mat(p, xf, 1180, 1460, BASE.r1);
  standWithFlake(p, xf, 1120, BASE.r1, 130);
  drawFigure(p, xf, makeFigure(SCRIBE, {seated: true, penBehindEar: true, face: 'smug'}), {...POSES.sigh, lift: 10, a: {...POSES.sigh.a, torso: 0, head: 0}}, {foot: [1320, BASE.r1], s: SCALE.scribe, facing: -1, id: 20});
  const ph = drawFigure(p, xf, makeFigure(PHARAOH), POSES.stand, {foot: [2000, BASE.r1], s: SCALE.pharaoh, facing: -1, id: 21});
  MEASURE.ST02 = {pharaohWallTop: Math.round((ph.box[1] - 490) / 0.42 - 509)};
}});

/** CK01-RIG — the workman assembled (left) and his pieces laid out with their pivots (right), sheet scale 0.8. */
const ckRig = (): LookDef => ({shot: 'CK01', t: 0, paper: EG.ground, paint: (p) => {
  const xf = IDENTITY;
  paintPlaster(p, xf, -20, -20, 1100, 1940, {seed: 41});
  ruling(p, xf, -20, 1100, 824, 6, EG.redOchre);
  paintTextBand(p, xf, -20, 1100);
  const rig = makeFigure(WORKMAN, {face: 'plain'});
  const f = drawFigure(p, xf, rig, POSES.stand, {foot: [200, 820], s: 0.95, facing: 1, id: 30});
  rec('CK01-RIG-assembled', f, 820);
  const cells: [string, number, number][] = [['head', 560, 300], ['torso', 760, 340], ['kilt', 960, 230], ['armB', 520, 420], ['foreB', 640, 430], ['handB', 750, 470],
    ['thighN', 850, 450], ['shinN', 960, 470], ['footN', 820, 760], ['pelvis', 980, 700]];
  cells.forEach(([id, x, y], i) => {
    const q = rig.pieces.find((r) => r.id === id)!;
    const solo = drawFigure(p, xf, {pieces: [{...q, parent: null, at: [0, 0]}]}, {a: {}}, {foot: [x, y], s: 0.8, facing: 1, id: 31 + i});
    const [px, py] = solo.pivots[id];
    p.flat(EG.malachite, [[px - 7, py], [px, py - 7], [px + 7, py], [px, py + 7]]);
  });
  // Pivots on the assembled figure.
  Object.entries(f.pivots).forEach(([, [px, py]]) => p.flat(EG.malachite, [[px - 6, py], [px, py - 6], [px + 6, py], [px, py + 6]]));
}});

/** A sheet of poses on two R1-style registers (baselines y 470 and 830), three slots each, at sheet scale `s`. */
const poseSheet = (shot: string, slots: Slot[], s: number, facing: 1 | -1, caption: string, seatedMat: boolean, cols = [190, 540, 890]): LookDef => ({shot, t: 0, paper: EG.ground, caption, paint: (p) => {
  const xf = IDENTITY;
  paintPlaster(p, xf, -20, -20, 1100, 1940, {seed: 43});
  ruling(p, xf, -20, 1100, 140, 6, EG.redOchre);
  ruling(p, xf, -20, 1100, 474, 6, EG.redOchre);
  ruling(p, xf, -20, 1100, 834, 6, EG.redOchre);
  paintTextBand(p, xf, -20, 1100);
  slots.forEach((sl, i) => {
    const base = i < 3 ? 470 : 830, cx = cols[i % 3];
    if (seatedMat) mat(p, xf, cx - 70, cx + 150, base);
    const rig = makeFigure(sl.dress ?? WORKMAN, sl.opts);
    const pose = seatedMat ? {...sl.pose, lift: 10 / s} : sl.pose;
    const foot: Pt = [cx + (seatedMat ? 70 : 0), base];
    if (sl.label === 'write') {
      const tip = drawFigure(p, xf, rig, pose, {foot, s, facing, dry: true}).at('pen', [0, 90 * 0.65]);
      standWithFlake(p, xf, tip[0] - 4, base, 110, Math.max(24, base - tip[1] - 110 * 0.5));
    }
    const f = drawFigure(p, xf, rig, pose, {foot, s, facing, id: 40 + i});
    sl.after?.(p, f);
    rec(`${shot}-${sl.label}`, f, base);
  });
}});

const scribeSlots = (): Slot[] => {
  const fist = {kind: 'fist', shows: 'back'} as const;
  return [
    {label: 'write', pose: POSES.write, opts: {seated: true, face: 'plain', hands: {F: fist}, props: [penProp('handF', 58, 90)]}},
    {label: 'penUp', pose: POSES.penUp, opts: {seated: true, face: 'smug', hands: {F: fist}, props: [penProp('handF', 58)]}},
    {label: 'sigh', pose: POSES.sigh, opts: {seated: true, face: 'sigh', penBehindEar: true}},
    {label: 'pointUp', pose: POSES.pointUp, opts: {seated: true, face: 'offended', penBehindEar: true, hands: {F: {kind: 'point', shows: 'back'}}}},
    {label: 'holdUp', pose: POSES.holdUp, opts: {seated: true, face: 'smug', penBehindEar: true, hands: {F: {kind: 'open', shows: 'palm'}, B: {kind: 'open', shows: 'palm'}}}, after: heldFlake(190)},
  ];
};
const ckScribe = (): LookDef => poseSheet('CK01-SCRIBE', scribeSlots().map((s) => ({...s, dress: SCRIBE})), SCALE.scribe * 0.95, -1, 'งานของฟาโรห์นะ ใครขาด ฉันจดหมด', true, [270, 580, 880]);

const ckWorkman = (): LookDef => poseSheet('CK01-WORKMAN', [
  {label: 'stand', pose: POSES.stand},
  {label: 'walkA', pose: POSES.walkA},
  {label: 'walkB', pose: POSES.walkB},
  {label: 'hop', pose: POSES.hop, dress: CREW[4], opts: {face: 'ouch'}},
  {label: 'sit', pose: POSES.sit, dress: CREW[4], opts: {face: 'ouch', hands: {F: {kind: 'open', shows: 'palm'}}}},
  {label: 'carry', pose: POSES.carry, opts: {face: 'happy', hands: {B: {kind: 'open', shows: 'back'}, F: {kind: 'open', shows: 'back'}}, props: [sackProp('torso', [-30, -168], 53)]}},
], 0.6, 1, 'ที่ลาบ่อยสุดคือป่วย…', false);

/** FL01 — the hero flake in Space F (900 px long side, centre (540, 500)) on the plaster wall with the text band; front with its last red reason
 *  mid-write (the write-on reveals the stroke itself, no pen or hand in the insert), back full. */
const fl01 = (side: 'front' | 'back'): (() => LookDef) => () => ({shot: 'FL01', t: 0, paper: EG.ground,
  caption: side === 'front' ? 'เสมียนเช็กชื่อช่างสี่สิบคน' : 'ใบลาของหมู่บ้านนี้ยังมีอีกนะ…', paint: (p) => {
    const xf = IDENTITY;
    paintPlaster(p, xf, -20, -20, 1100, 1940, {seed: 47});
    paintTextBand(p, xf, -20, 1100);
    const f = paintFlake(p, {cx: 540, cy: 500, w: 900, side, u: side === 'front' ? 0.6 : 1, id: 3});
    MEASURE[`FL01-${side.toUpperCase()}`] = {longSide: Math.round(f.box[2] - f.box[0]), top: Math.round(f.box[1]), bottom: Math.round(f.box[3]), rows: f.rowsY.join(' ')};
  }});

/** CAL01 — one wall at s 1 (wall = screen): superior, workman, the flake on its stand, the scribe seated writing on his mat, the pharaoh's lower half. */
const cal = (scribeSeatedPx?: number): (() => LookDef) => () => ({shot: 'CAL01', t: 0, paper: EG.ground, caption: 'แล้วฟาโรห์ไม่ใช่เจ้านายเหรอ', paint: (p) => {
  const xf = IDENTITY, key = scribeSeatedPx ? 'CAL01-B' : 'CAL01';
  paintWall(p, xf, {x0: -20, x1: 1100, top: -20, bottom: 1940, seed: 52});
  const sup = drawFigure(p, xf, makeFigure(SUPERIOR, {hands: {F: {kind: 'fist', shows: 'back'}}, props: [staffProp('handF', 58)]}), POSES.superior, {foot: [270, BASE.r1], s: SCALE.superior, facing: 1, id: 60});
  rec(`${key}-superior`, sup, BASE.r1);
  const wk = drawFigure(p, xf, makeFigure(WORKMAN), POSES.stand, {foot: [80, BASE.r1], s: SCALE.workman, facing: 1, id: 61});
  rec(`${key}-workman`, wk, BASE.r1);
  // Scribe: hips at x 640 facing −x; at the brief's 500 px seated height (CAL01-B) his scale is set from a dry run.
  const scribeRig = makeFigure(SCRIBE, {seated: true, face: 'plain', hands: {F: {kind: 'fist', shows: 'back'}}, props: [penProp('handF', 58, 90)]});
  const pose = {...POSES.write, lift: 10};
  let s = SCALE.scribe;
  if (scribeSeatedPx) {
    const dry = drawFigure(p, xf, scribeRig, pose, {foot: [0, 1000], s: 1, facing: -1, dry: true});
    s = scribeSeatedPx / (1000 - dry.box[1]);
  }
  const hips = scribeSeatedPx ? 790 : 730;
  mat(p, xf, hips - 150 * s / 1.1, hips + 110 * s / 1.1, BASE.r1);
  const dryS = drawFigure(p, xf, scribeRig, pose, {foot: [hips, BASE.r1], s, facing: -1, dry: true});
  const tip = dryS.at('pen', [0, 90 * 0.65]);
  const fl = standWithFlake(p, xf, tip[0] - 4, BASE.r1, 120 * Math.max(1, s / 1.1), Math.max(24, BASE.r1 - tip[1] - 120 * Math.max(1, s / 1.1) * 0.5));
  const sc = drawFigure(p, xf, scribeRig, pose, {foot: [hips, BASE.r1], s, facing: -1, id: 62});
  rec(`${key}-scribe`, sc, BASE.r1);
  MEASURE[`${key}-scribe`].scale = Math.round(s * 100) / 100;
  MEASURE[`${key}-flake`] = {longSide: Math.round(fl.box[2] - fl.box[0]), top: Math.round(fl.box[1]), bottom: Math.round(fl.box[3]), penTipX: Math.round(tip[0]), penTipY: Math.round(tip[1])};
  const ph = drawFigure(p, xf, makeFigure(PHARAOH), POSES.stand, {foot: [scribeSeatedPx ? 1130 : 1060, BASE.r1], s: SCALE.pharaoh, facing: -1, id: 63});
  MEASURE[`${key}-pharaoh`] = {...box(ph.box), fullHeightWallPx: Math.round(ph.box[3] - ph.box[1])};
}});

export const LOOK_DEFS: Record<string, () => LookDef> = {
  ST01: st01, ST02: st02,
  'CK01-RIG': ckRig, 'CK01-SCRIBE': ckScribe, 'CK01-WORKMAN': ckWorkman,
  'FL01-FRONT': fl01('front'), 'FL01-BACK': fl01('back'),
  CAL01: cal(), 'CAL01-B': cal(500),
  ...LOOK_DEFS2,
  ...LOOK_DEFS3,
  ...LOOK_DEFS4,
  ...LOOK_DEFS5,
};
