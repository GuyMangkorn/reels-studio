import type {Painter, Pt} from '../kit/painter';
import {CREW, makeFigure, penProp, POSES, SCALE, SCRIBE, type Face} from './cast';
import {drawFigure, onTwos, type Placed, type Pose} from './cutout';
import {MEASURE} from './measure';
import {BASE, EG, lineW, paintWall, wallXf, type Xf} from './style';
import {FLAT_HIPS, PEN_LEN, wallMat} from './transition';

// EDU-EP35-SHORT flat wall shots B01-SH02, B01-SH03, B02-SH02 (Boss W5.2 hard batch 1, 2026-11-22): the group 1 wall (style.ts), the cut-out
// crew W1-W6 and SCRIBE (cast.ts, cutout.ts) on the ST02 wall map (crew feet x 120 + 140 i, scribe hips 1320, stand 1120, all on R1 at y 820),
// so every wall shot and the B02-SH03 break picture (transition.ts) show the same wall. Pose motion = per-angle blends of the group 1 keys.

/** Wall camera `cam (W)`: wall point `view` at screen (540, 490), scale `s`. */
export const wallCam = (view: Pt, s: number): Xf => wallXf(s, view[0], view[1]);
export const mixPt = (a: Pt, b: Pt, u: number): Pt => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];

/** The wall ground under every wall shot: a wide wall (seed 34) and, over it, the exact plaster of the B02-SH03 break picture (seed 35,
 *  x 760-1760, y 20-1600), so the plaster the pieces carry is the plaster the earlier shots show. */
export const paintWallGround = (p: Painter, xf: Xf) => {
  paintWall(p, xf, {x0: -120, x1: 2400, top: -160, bottom: 2000, seed: 34});
  paintWall(p, xf, {x0: 760, x1: 1760, top: 20, bottom: 1600, seed: 35});
};

/** Blend two cut-out poses angle by angle (missing angles = 0); `lift` and `root` blend too, `ground` from `a`. */
export const mixPose = (a: Pose, b: Pose, u: number): Pose => {
  const keys = new Set([...Object.keys(a.a), ...Object.keys(b.a)]), out: Record<string, number> = {};
  keys.forEach((k) => { out[k] = (a.a[k] ?? 0) + ((b.a[k] ?? 0) - (a.a[k] ?? 0)) * u; });
  return {a: out, ground: u < 0.5 ? a.ground : b.ground, lift: (a.lift ?? 0) + ((b.lift ?? 0) - (a.lift ?? 0)) * u};
};
/** Pose plus angle offsets. */
export const addPose = (a: Pose, d: Record<string, number>): Pose => {
  const out = {...a.a};
  Object.entries(d).forEach(([k, v]) => { out[k] = (out[k] ?? 0) + v; });
  return {...a, a: out};
};

/** Idle on twos (VD35: the cut-out cast holds and breathes on twos): a slow torso/head sway per figure, angle degrees. */
export const idle = (L: number, i: number, amp = 1): Record<string, number> => {
  const f = onTwos(L), w = (2 * Math.PI * f) / (54 + 6 * i) + i * 1.7;
  return {torso: 0.9 * amp * Math.sin(w), head: 1.4 * amp * Math.sin(w + 0.9)};
};

/** Crew W1-W6 standing in profile right at their wall marks. `alpha(i)` 0..1 paints each in (layer alpha, same seeds as the plate); `pose(i)` per figure. */
export const paintCrew = (p: Painter, xf: Xf, o: {alpha?: (i: number) => number; pose?: (i: number) => Pose; only?: number[]} = {}): Placed[] => {
  const out: Placed[] = [];
  CREW.forEach((d, i) => {
    if (o.only && !o.only.includes(i)) return;
    const a = o.alpha ? o.alpha(i) : 1;
    if (a <= 0) return;
    const q = a < 1 ? p.layer(a, 0) : p;
    out[i] = drawFigure(q, xf, makeFigure(d), o.pose ? o.pose(i) : POSES.stand, {foot: [120 + i * 140, BASE.r1], facing: 1, id: 10 + i});
  });
  return out;
};

/** The scribe's rest pose of ST02 (seated upright on the mat, hands low, pen behind the ear). */
export const REST: Pose = {...POSES.sigh, lift: 10, a: {...POSES.sigh.a, torso: 0, head: 0}};
const NOOP = {brush: new Proxy({}, {get: () => () => undefined}), flat: () => undefined, layer: () => NOOP, inkStill: () => undefined, ink: () => undefined} as unknown as Painter;
/** Hand at the ear, taking the pen from behind it (B01-SH03 f221-229): the fist centre solved onto the middle of the ear pen (head-local
 *  (-24, -84), cast.ts `headShapes`), upright torso. Angles are scale-free, so one solve at s 1 serves every wall camera. */
export const EAR: Pose = (() => {
  const base: Pose = {...POSES.penUp, lift: 10, a: {...POSES.penUp.a, torso: 2, head: 4, handF: -40}};
  const xf = wallXf(1, 540, 490), rig = makeFigure(SCRIBE, {seated: true, penBehindEar: true, hands: {F: {kind: 'fist', shows: 'back'}}});
  const run = (a: number, f: number) => drawFigure(NOOP, xf, rig, {...base, a: {...base.a, armF: a, foreF: f}}, {foot: [0, 800], s: 1, facing: 1, dry: true});
  // the elbow is kept at or behind the ear pen's x (facing +1 in the solve), so the forearm rises to the ear behind the face, never across
  // the eyes (W5.2 QA: the unconstrained solve crossed the face); a coarse grid first, then coordinate descent
  const err = (a: number, f: number) => { const q = run(a, f), h = q.at('handF', [0, 20]), e = q.at('head', [-24, -84]), el = q.pivots.foreF; return Math.hypot(h[0] - e[0], h[1] - e[1]) + 3 * Math.max(0, el[0] - (e[0] + 5)); };
  let a = 0, f = 0, best = Infinity;
  for (let ga = -180; ga < 180; ga += 10) for (let gf = -180; gf < 180; gf += 10) { const e = err(ga, gf); if (e < best) { best = e; a = ga; f = gf; } }
  let step = 8;
  while (step > 0.25) {
    let moved = false;
    for (const [da, df] of [[step, 0], [-step, 0], [0, step], [0, -step]] as const) { const e = err(a + da, f + df); if (e < best - 1e-6) { best = e; a += da; f += df; moved = true; } }
    if (!moved) step /= 2;
  }
  { const q = run(a, f), h = q.at('handF', [0, 20]), e = q.at('head', [-24, -84]); MEASURE['EAR-solve'] = {armF: Math.round(a), foreF: Math.round(f), cost: Math.round(best), handToPenPx: Math.round(Math.hypot(h[0] - e[0], h[1] - e[1])), elbow: q.pivots.foreF.map(Math.round).join(','), ear: e.map(Math.round).join(',')}; }
  // foreF unwrapped to the forward-over-the-top form, so mixPose to and from REST / the reach swings the hand up and down in front of the
  // body instead of round behind the back
  return {...base, a: {...base.a, armF: a, foreF: f < 0 ? f + 360 : f}};
})();
/** The writing key (group 1 `write`) on the mat. */
export const WRITE: Pose = {...POSES.write, lift: 10};

export type ScribeState = {pose: Pose; face?: Face; pen: 'ear' | 'hand'};
export const scribeRig = (s: ScribeState) => makeFigure(SCRIBE, {seated: true, face: s.face ?? 'plain', penBehindEar: s.pen === 'ear',
  hands: {F: {kind: 'fist', shows: 'back'}}, props: s.pen === 'hand' ? [penProp('handF', 58, PEN_LEN)] : []});

/** Pen tip (screen) of a scribe state through `xf` (dry run). */
export const penTipOf = (p: Painter, xf: Xf, s: ScribeState): Pt => drawFigure(p, xf, scribeRig(s), s.pose, {foot: FLAT_HIPS, s: SCALE.scribe, facing: -1, dry: true}).at('pen', [0, PEN_LEN * 0.7]);

/** Solve the writing arm (armF, foreF; handF kept) so the pen tip lands on `target` (screen px): coordinate descent from `from`. */
export const reachPen = (p: Painter, xf: Xf, from: Pose, target: Pt, face: Face = 'plain', precision = 0.2): {pose: Pose; err: number} => {
  let a = from.a.armF ?? 0, f = from.a.foreF ?? 0, step = 12;
  const err = (aa: number, ff: number) => {
    const tip = penTipOf(p, xf, {pose: {...from, a: {...from.a, armF: aa, foreF: ff}}, face, pen: 'hand'});
    return Math.hypot(tip[0] - target[0], tip[1] - target[1]);
  };
  let best = err(a, f);
  while (step > precision) {
    let moved = false;
    for (const [da, df] of [[step, 0], [-step, 0], [0, step], [0, -step]] as const) {
      const e = err(a + da, f + df);
      if (e < best - 1e-6) { best = e; a += da; f += df; moved = true; }
    }
    if (!moved) step /= 2;
  }
  return {pose: {...from, a: {...from.a, armF: a, foreF: f}}, err: best};
};

/** Draw the scribe at his wall mark (mat at x 1180-1460) and return the placement. */
export const paintWallScribe = (p: Painter, xf: Xf, s: ScribeState, key?: string): Placed => {
  wallMat(p, xf, 1180, 1460, BASE.r1);
  const f = drawFigure(p, xf, scribeRig(s), s.pose, {foot: FLAT_HIPS, s: SCALE.scribe, facing: -1, id: 20});
  if (key) {
    const hb = f.pieceBox.head;
    MEASURE[key] = {top: Math.round(f.box[1]), bottom: Math.round(f.box[3]), px: Math.round(f.box[3] - f.box[1]), headTop: Math.round(hb[1]), headBottom: Math.round(hb[3]), headX: Math.round((hb[0] + hb[2]) / 2)};
  }
  return f;
};

/** Mouth of the flat scribe (facing screen left): lower front of the head box. */
export const scribeMouth = (f: Placed): Pt => { const hb = f.pieceBox.head; return [hb[0] + (hb[2] - hb[0]) * 0.2, hb[1] + (hb[3] - hb[1]) * 0.66]; };

/** The low wooden stand of the wall flake WITHOUT the flake (transition.ts `wallStand` geometry: x 1120, w 130, top 52 px), and the flake's centre
 *  and bottom on it (wall px), so a shot can drop, squash and write the flake itself. */
export const STAND = {x: 1120, w: 130, topH: 52} as const;
export const standTop = () => BASE.r1 - STAND.topH;
export const flakeRest = (): {cx: number; cy: number; bottom: number} => ({cx: STAND.x, cy: standTop() - 8 - STAND.w * 0.36, bottom: standTop() - 8});
export const paintStandOnly = (p: Painter, xf: Xf) => {
  const top = standTop(), base = BASE.r1, x = STAND.x, half = STAND.w * 0.55;
  for (const [a, b] of [[x - half + 8, x - half + 18], [x + half - 18, x + half - 8]]) p.flat(EG.wood, [xf.pt([a, top]), xf.pt([b, top]), xf.pt([b, base]), xf.pt([a, base])]);
  p.flat(EG.wood, [xf.pt([x - half, top - 8]), xf.pt([x + half, top - 8]), xf.pt([x + half, top]), xf.pt([x - half, top])]);
  p.inkStill(3700, 'rotring', EG.black, lineW(2.2 * xf.k));
  p.brush.spline([xf.pt([x - half, top - 8]), xf.pt([x + half, top - 8]), xf.pt([x + half, top]), xf.pt([x - half, top]), xf.pt([x - half, top - 8])], 0);
};
