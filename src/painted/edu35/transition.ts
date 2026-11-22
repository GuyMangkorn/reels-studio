import {ell, hardFill, inkLine} from '../kit/draw';
import {hash} from '../kit/hash';
import type {Painter, Pt} from '../kit/painter';
import {clipPolyPainter} from '../kit/sedan';
import type {V3} from '../kit/space';
import {type YCam} from '../kit/ycam';
import {paintFigureAt} from '../kit/figure-at';
import {CREW, makeFigure, penProp, POSES, SCALE, SCRIBE} from './cast';
import {drawFigure, type Placed, type Pose} from './cutout';
import {awning, flakeStand, longShadow, paintAnimals, paintDM1Back} from './dm1';
import {paintFlake, partial} from './flake';
import {MEASURE} from './measure';
import {BASE, EG, lineW, paintWall, wallXf, type Xf} from './style';
import {CREW3D, dryAnchors, LINEN, paintHeadBand, paintScribe, SCRIBE3D, SEBA_BAND} from './village-cast';

// EDU-EP35-SHORT B02-SH03 "the wall opens" (VD35-19; Film W3.1 group 2a LF-TR, 2026-11-22; brief R2 transition). ONE canvas: the SET-DM1 village
// is painted first through the village camera, then the wall's plaster pieces are drawn over it as opaque flat polygons (no alpha blend:
// DF-20261120-opaque-fill-composite), each piece = the whole group 1 wall (style.ts, cutout.ts, the flat SCRIBE, the flake on its stand) seen
// through the wall camera at f18, clipped to the piece's convex Voronoi cell and moved by a rigid 2D transform (drop, turn, tip). The 3D scribe is
// staged so his head centre and pen tip land on the flat scribe's (acceptance ±20 px at f18). Pieces round the pen tip break first.

/** Wall camera at the break (phase A ends f14 at s 1.36, held through phase B). */
export const WALL_CAM = {s: 1.36, view: [1260, 450] as Pt};
export const FLAT_HIPS: Pt = [1320, BASE.r1];
export const PEN_LEN = 120;

/** The flat scribe of B02-SH02's held vow pose (pen raised, smug), as drawn by group 1 (cast.ts / cutout.ts). */
export const flatScribe = () => makeFigure(SCRIBE, {seated: true, face: 'smug', hands: {F: {kind: 'fist', shows: 'back'}}, props: [penProp('handF', 58, PEN_LEN)]});
/** `vowHold` (new flat key for the B02-SH02 hold and B02-SH03 phase A): the penUp torso and head with the arm folded so the reed pen stands up in
 *  front of his face like a pointer. Angles found by a dry-run search so the flat pen tip lands on the four-head 3D scribe's natural raised pen
 *  (hand 0.3 m forward and 0.36 m above the shoulder, pen tilted 21 deg forward of vertical): the group 1 `penUp` (arm straight up) put the
 *  flat tip 0.68 m above the 3D head, past a four-head arm's reach (0.52 m + pen), so its pen could not be matched without stretching the arm. */
export const VOW_PEN_ANG = -1.2;
export const FLAT_POSE = {...POSES.penUp, a: {...POSES.penUp.a, armF: 56, foreF: 131, handF: 20}, lift: 10};

/** Reed mat on the wall (wall px), as `looks.ts` group 1. */
export const wallMat = (p: Painter, xf: Xf, x0: number, x1: number, y: number) => {
  p.flat(EG.yellowOchre, [xf.pt([x0, y - 10]), xf.pt([x1, y - 10]), xf.pt([x1 + 6, y]), xf.pt([x0 - 6, y])]);
  for (let x = x0 + 14; x < x1; x += 22) { p.inkStill(3600 + x, 'rotring', '#a87a2a', lineW(1.6 * xf.k)); p.brush.spline([xf.pt([x, y - 9]), xf.pt([x + 4, y - 1])], 0); }
  p.inkStill(3599, 'rotring', EG.black, lineW(2.2 * xf.k)); p.brush.spline([xf.pt([x0 - 6, y]), xf.pt([x0, y - 10]), xf.pt([x1, y - 10]), xf.pt([x1 + 6, y]), xf.pt([x0 - 6, y])], 0.2);
};
/** Flake on its low stand (wall px), as `looks.ts` group 1 `standWithFlake`. */
export const wallStand = (p: Painter, xf: Xf, x: number, base: number, w: number, topH = 52) => {
  const top = base - topH, half = w * 0.55;
  for (const [a, b] of [[x - half + 8, x - half + 18], [x + half - 18, x + half - 8]]) p.flat(EG.wood, [xf.pt([a, top]), xf.pt([b, top]), xf.pt([b, base]), xf.pt([a, base])]);
  p.flat(EG.wood, [xf.pt([x - half, top - 8]), xf.pt([x + half, top - 8]), xf.pt([x + half, top]), xf.pt([x - half, top])]);
  p.inkStill(3700, 'rotring', EG.black, lineW(2.2 * xf.k));
  p.brush.spline([xf.pt([x - half, top - 8]), xf.pt([x + half, top - 8]), xf.pt([x + half, top]), xf.pt([x - half, top]), xf.pt([x - half, top - 8])], 0);
  const c = xf.pt([x, top - 8 - w * 0.36]);
  paintFlake(p, {cx: c[0], cy: c[1], w: w * xf.k, rows: 5, allRows: true, id: 9, edge: true});
};

/** The whole wall at the break as one picture through `xf` (wall camera, optionally moved): plaster, rulings, band, W5/W6 at the left edge, the
 *  scribe on his mat with the flake on its stand. Returns the flat scribe's placement. */
export const paintWallPicture = (p: Painter, xf: Xf, scribe?: {rig: ReturnType<typeof makeFigure>; pose: Pose}): Placed => {
  paintWall(p, xf, {x0: 760, x1: 1760, top: 20, bottom: 1600, seed: 35});
  [4, 5].forEach((i) => drawFigure(p, xf, makeFigure(CREW[i]), POSES.stand, {foot: [120 + i * 140, BASE.r1], facing: 1, id: 10 + i}));
  wallMat(p, xf, 1180, 1460, BASE.r1);
  wallStand(p, xf, 1120, BASE.r1, 130);
  // W5.2 (Boss): B02-SH02 paints this same picture with its own scribe pose (the vow), so its last frame equals B02-SH03 frame 0
  return drawFigure(p, xf, scribe?.rig ?? flatScribe(), scribe?.pose ?? FLAT_POSE, {foot: FLAT_HIPS, s: SCALE.scribe, facing: -1, id: 20});
};

// ---- Voronoi pieces (wall px) ----
type Poly = Pt[];
const clipHalf = (poly: Poly, a: Pt, n: Pt, c: number): Poly => {
  // keep points with n·q <= c
  const out: Poly = [];
  for (let i = 0; i < poly.length; i++) {
    const P = poly[i], Q = poly[(i + 1) % poly.length];
    const dp = n[0] * P[0] + n[1] * P[1] - c, dq = n[0] * Q[0] + n[1] * Q[1] - c;
    if (dp <= 0) out.push(P);
    if ((dp < 0) !== (dq < 0) && dp !== dq) { const t = dp / (dp - dq); out.push([P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t]); }
  }
  void a;
  return out;
};
/** Seeds of the 11 pieces: four round the pen tip, seven in a ring, so the cracks read as radiating from the pen (wall px). */
export const pieceSeeds = (tip: Pt): Pt[] => {
  const s: Pt[] = [];
  [0.4, 1.9, 3.3, 4.9].forEach((a, i) => s.push([tip[0] + Math.cos(a) * (120 + 30 * hash(i)), tip[1] + Math.sin(a) * (110 + 40 * hash(i + 9))]));
  for (let i = 0; i < 7; i++) { const a = -0.3 + (i * Math.PI * 2) / 7 + 0.25 * hash(i * 3.3); s.push([tip[0] + Math.cos(a) * (430 + 90 * hash(i * 1.7)), tip[1] + Math.sin(a) * (520 + 110 * hash(i * 2.1))]); }
  return s;
};
export const voronoi = (seeds: Pt[], rect: [number, number, number, number]): Poly[] => seeds.map((s, i) => {
  let poly: Poly = [[rect[0], rect[1]], [rect[2], rect[1]], [rect[2], rect[3]], [rect[0], rect[3]]];
  seeds.forEach((o, j) => {
    if (i === j) return;
    const n: Pt = [o[0] - s[0], o[1] - s[1]], m: Pt = [(o[0] + s[0]) / 2, (o[1] + s[1]) / 2];
    poly = clipHalf(poly, m, n, n[0] * m[0] + n[1] * m[1]);
  });
  return poly;
});

const centroid = (poly: Poly): Pt => [poly.reduce((a, q) => a + q[0], 0) / poly.length, poly.reduce((a, q) => a + q[1], 0) / poly.length];

/** Fall state of one piece at frame `f`: progress from its start frame; drop with gravity (ease-in), turn up to ±25°, tip forward (vertical squash). */
export const pieceState = (i: number, start: number, f: number) => {
  const tau = Math.max(0, (f - start) / 30);
  const drop = 0.5 * 9000 * tau * tau; // px, stylised gravity (about 1.3 x real at 700 px/m)
  const turn = (hash(i * 7.1) > 0.5 ? 1 : -1) * Math.min(25, 25 * tau / 0.3);
  const tip = Math.max(0.45, 1 - 1.6 * tau);
  return {tau, drop, turn, tip};
};

export type TransitionOut = {flat: Placed; flatHead: Pt; flatTip: Pt; head3d?: Pt; tip3d?: Pt; cam: YCam};

/** The village camera that puts the 3D scribe's head centre on the flat scribe's and his seated height near the flat one (dry runs). */
export const matchCam = (t: number): {cam: YCam; flatHead: Pt; flatTip: Pt; flatH: number; penAng: number} => {
  const xf = wallXf(WALL_CAM.s, ...WALL_CAM.view);
  const NOOPP = {brush: new Proxy({}, {get: () => () => undefined})} as unknown as Painter;
  const flat = drawFigure(NOOPP, xf, flatScribe(), FLAT_POSE, {foot: FLAT_HIPS, s: SCALE.scribe, facing: -1, dry: true});
  const hb = flat.pieceBox.head;
  const flatHead: Pt = [(hb[0] + hb[2]) / 2, (hb[1] + hb[3]) / 2];
  const flatTip = flat.at('pen', [0, PEN_LEN * 0.7]), flatBack = flat.at('pen', [0, -PEN_LEN * 0.35]);
  const penAng = Math.atan2(flatTip[1] - flatBack[1], flatTip[0] - flatBack[0]);
  const flatH = flat.box[3] - hb[1]; // mat to crown (the raised arm is above the crown in this pose)
  // seated 3D height (measured on CK02: 1.07 m mat to crown) -> distance for the same screen height at f 1000
  const f = 1000, d = (f * 1.07) / flatH;
  const at: V3 = [0.15, 0, -0.05];
  const yawDeg = -8, yaw = (yawDeg * Math.PI) / 180;
  const base: YCam = {x: at[0] - Math.sin(yaw) * d, y: 0.8, z: at[2] + Math.cos(yaw) * d, yaw, f, hy: 900, cx: 0};
  const a = dryAnchors(base, SCRIBE3D, {at, view: 'left', t, face: 'smug', shadow: false, pose: 'P01', fig: {floorSit: 1, seated: true}});
  const head = a ? a.head : [540, 900];
  const cam: YCam = {...base, cx: (base.cx ?? 0) + (flatHead[0] - head[0]), hy: base.hy + (flatHead[1] - head[1])};
  return {cam, flatHead, flatTip, flatH, penAng};
};

/**
 * LF-TR painter: the village (SET-DM1 through the match camera, crew line at the left, the 3D scribe pen raised) and the wall's pieces at frame
 * `f` on top. `mode`: 'frame' = the look frame; 'wall' = phase A only (no piece moved: f14); 'village' = no pieces (the 3D side alone);
 * 'match' = the village with the flat scribe's outline and the four match marks (QA).
 */
export const paintTransition = (p: Painter, o: {f: number; t: number; mode?: 'frame' | 'wall' | 'village' | 'match'; wallS?: number; crack?: number; cam?: YCam}) => {
  // W5.2 (Boss, B02-SH03 shot): `wallS` the wall camera scale of phase A (default the break scale 1.36), `crack` 0..1 the hairline growth of
  // phase A (default 1, the look frames), `cam` the village camera of phase C (default the match camera). Defaults give the look frames.
  const mode = o.mode ?? 'frame';
  const {cam, flatHead, flatTip, flatH} = matchCam(o.t);
  const c = o.cam ?? cam;
  if (mode !== 'wall') {
    paintDM1Back(p, c, {t: o.t});
    // crew line W3..W6 at their marks (W1, W2 out of frame left), the scribe, the stand
    // W5.2: W1 and W2 join (off frame at the match camera, in frame when phase C pulls back); W4 wears his linen eye band (B03-SH01 continuity)
    const crew: [keyof typeof CREW3D, V3][] = [['W1', [-5.0, 0, 0.3]], ['W2', [-4.3, 0, 0.3]], ['W3', [-3.6, 0, 0.3]], ['W4', [-2.9, 0, 0.3]], ['W5', [-2.2, 0, 0.3]], ['W6', [-1.5, 0, 0.3]]];
    crew.forEach(([, at], i) => longShadow(p, c, 35960 + i, at, 1.72, 0.2, 45));
    longShadow(p, c, 35966, [0.15, 0, -0.05], 1.07, 0.3, 45);
    paintAnimals(p, c, o.t);
    crew.forEach(([id, at], i) => {
      const a = paintFigureAtSafe(p, c, id, at, o.t, i);
      if (a && id === 'W5') paintHeadBand(p, a, 0, 'right', SEBA_BAND, 35975);
      if (a && id === 'W4') paintHeadBand(p, a, 0, 'right', LINEN, 35976, {eye: true});
    });
    const s = paintScribe(p, c, {at: [0.15, 0, -0.05], view: 'left', act: 'penUp', face: 'smug', t: o.t, seed: 35980, penAng: VOW_PEN_ANG});
    flakeStand(p, c, {rows: 3, u: 0.5});
    awning(p, c, 'front');
    awning(p, c, 'roof');
    if (s) {
      const hh = s.a.head;
      MEASURE['LF-TR-match'] = {
        flatHead: flatHead.map(Math.round).join(','), head3d: hh.map(Math.round).join(','), headOffPx: Math.round(Math.hypot(hh[0] - flatHead[0], hh[1] - flatHead[1])),
        flatTip: flatTip.map(Math.round).join(','), tip3d: s.penTip ? s.penTip.map(Math.round).join(',') : 'n/a', tipOffPx: s.penTip ? Math.round(Math.hypot(s.penTip[0] - flatTip[0], s.penTip[1] - flatTip[1])) : -1,
        flatSeatedPx: Math.round(flatH), seated3dPx: Math.round(s.bottom - s.top), top3d: Math.round(s.top), crown3d: Math.round(s.a.headTop), bottom3d: Math.round(s.bottom), crownToMat3dPx: Math.round(s.bottom - s.a.headTop),
        cam: `pos (${c.x.toFixed(2)}, ${c.y.toFixed(2)}, ${c.z.toFixed(2)}) yaw ${((c.yaw * 180) / Math.PI).toFixed(1)} f ${c.f} hy ${Math.round(c.hy)} cx ${Math.round(c.cx ?? 0)}`,
      };
    }
  }
  if (mode === 'village') return;
  const xf0 = wallXf(o.wallS ?? WALL_CAM.s, ...WALL_CAM.view);
  if (mode === 'match') {
    // flat scribe outline over the village + the match marks (head centres: circles; pen tips: crosses; flat = red, 3D = blue)
    const NOINK = {...p, flat: () => undefined} as Painter;
    drawFigure(NOINK, xf0, flatScribe(), FLAT_POSE, {foot: FLAT_HIPS, s: SCALE.scribe, facing: -1, id: 21});
    const m = MEASURE['LF-TR-match'];
    const h3 = String(m?.head3d ?? '0,0').split(',').map(Number) as Pt, t3 = String(m?.tip3d ?? '0,0').split(',').map(Number) as Pt;
    const mark = (q: Pt, col: string, cross: boolean, id: number) => cross
      ? (inkLine(p, id, [[q[0] - 14, q[1] - 14], [q[0] + 14, q[1] + 14]], {color: col, weight: 0.9, still: true}), inkLine(p, id + 1, [[q[0] - 14, q[1] + 14], [q[0] + 14, q[1] - 14]], {color: col, weight: 0.9, still: true}))
      : inkLine(p, id, ell(q[0], q[1], 20, 20, 20), {color: col, weight: 0.9, still: true, closed: true});
    mark(flatHead, '#d01818', false, 36001); mark(h3, '#1848d0', false, 36003);
    mark(flatTip, '#d01818', true, 36005); mark(t3, '#1848d0', true, 36008);
    return;
  }
  // Pieces: Voronoi cells over the visible wall (wall px), seeded round the pen tip; start frames by distance from the tip (the four at the pen
  // go at about f6, the outer ring f11-f15; estimate, brief phase B f14-34); pieces past the bottom of the frame are skipped.
  // W5.2: the cell rectangle reaches past the frame at phase A's s 1.32 (was 860, 85, 1660, 1505: exactly the frame at s 1.36)
  const rect: [number, number, number, number] = [840, 60, 1680, 1540];
  const tipWall: Pt = [WALL_CAM.view[0] + (flatTip[0] - 540) / WALL_CAM.s, WALL_CAM.view[1] + (flatTip[1] - 490) / WALL_CAM.s];
  const crack = o.crack ?? 1;
  const seeds = pieceSeeds(tipWall);
  const cells = voronoi(seeds, rect);
  const order = cells.map((cell, i) => ({cell, i, d: Math.hypot(centroid(cell)[0] - tipWall[0], centroid(cell)[1] - tipWall[1])}));
  // far pieces first (they are still in place, drawn under the falling near ones)
  order.sort((a, b) => b.d - a.d);
  let gone = 0, moving = 0, still = 0;
  order.forEach(({cell, i, d}) => {
    const start = mode === 'wall' ? 999 : 4 + d / 60;
    const st = pieceState(i, start, o.f);
    const scr = cell.map((q) => xf0.pt(q));
    const cc = centroid(scr);
    const bottom = Math.max(...scr.map((q) => q[1]));
    const rad = (st.turn * Math.PI) / 180, co = Math.cos(rad), si = Math.sin(rad);
    const move = (q: Pt): Pt => {
      // tip about the piece's bottom edge (vertical squash), turn about the centroid, drop
      const y1 = bottom - (bottom - q[1]) * st.tip, x1 = q[0];
      const dx = x1 - cc[0], dy = y1 - (bottom - (bottom - cc[1]) * st.tip);
      return [cc[0] + dx * co - dy * si, bottom - (bottom - cc[1]) * st.tip + dx * si + dy * co + st.drop];
    };
    const poly = scr.map(move);
    if (Math.min(...poly.map((q) => q[1])) > 1930) { gone++; return; }
    if (st.tau > 0) moving++; else still++;
    // thickness edge (the plaster's broken edge, lime under the paint) below a moving piece, then the piece picture clipped to its cell
    if (st.tau > 0) hardFill(p, 36100 + i, '#cdb894', poly.map(([x, y]) => [x, y + 10 + 6 * st.tau] as Pt));
    const xf: Xf = {pt: (q) => move(xf0.pt(q)), k: xf0.k * Math.sqrt(st.tip)};
    const cp = clipPolyPainter(p, poly);
    paintWallPicture(cp, xf);
    // crack ribbon round the piece (black hairline, DF-20261121-flat-ink-lines); W5.2: a still piece's ribbon grows with `crack`, nearest the
    // pen tip first, from the outline point nearest the tip
    const ci = st.tau > 0 ? 1 : Math.max(0, Math.min(1, (crack - 0.45 * Math.min(1, d / 700)) / 0.55));
    if (ci > 0) {
      const tipS = xf0.pt(tipWall), k0 = poly.reduce((b, q, j) => (Math.hypot(q[0] - tipS[0], q[1] - tipS[1]) < Math.hypot(poly[b][0] - tipS[0], poly[b][1] - tipS[1]) ? j : b), 0);
      const ring = [...poly.slice(k0), ...poly.slice(0, k0), poly[k0]];
      const line = ci < 1 ? partial(ring, ci) : ring;
      if (line.length >= 2) { p.inkStill(36200 + i, 'rotring', EG.black, lineW(st.tau > 0 ? 2.2 : 1.8)); p.brush.spline(line, 0); }
    }
  });
  // a few plaster grains falling
  if (mode === 'frame' && crack > 0) for (let k = 0; k < 26; k++) {
    const x = 380 + hash(k * 3.7) * 600, y0 = 420 + hash(k * 5.1) * 700, fall = 0.5 * 9000 * Math.pow(Math.max(0, (o.f - 6 - hash(k) * 4) / 30), 2);
    const y = y0 + fall, r = 2 + hash(k * 1.3) * 4;
    if (y < 1920) hardFill(p, 36300 + k, hash(k * 2.2) > 0.5 ? '#e6d3ad' : '#cdb894', [[x - r, y], [x, y - r], [x + r, y], [x, y + r]]);
  }
  MEASURE['LF-TR-pieces'] = {frame: o.f, total: cells.length, gone, moving, still};
};

const paintFigureAtSafe = (p: Painter, c: YCam, id: keyof typeof CREW3D, at: V3, t: number, i: number) =>
  paintFigureAt(p, c, CREW3D[id], {at, view: 'right', pose: 'P01', t, seed: 35965 + i * 5});
