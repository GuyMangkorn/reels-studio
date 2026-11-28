import {seatedGround} from '../kit/car-seat';
import type {FigAnchors} from '../kit/cast';
import {hardFill, inkLine} from '../kit/draw';
import type {ExpressionId} from '../kit/expressions';
import {mittenThumbSide} from '../kit/hand-gestures';
import type {FaceState} from '../kit/head';
import type {Painter, Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camUnit, type YCam} from '../kit/ycam';
import type {Item} from '../kit/world';
import {BEAM, CAP, COAT_POCKET, DOCTOR, capInTeeth, MOUTH_CAP_K, paintCoatPockets, pocketWrist} from './cast48';
import {coneCap} from './inserts';
import {BEAM_BED, fig} from './looks';
import {rec} from './measure';
import {BAY, C, W, add, clipPainter, paintBay} from './set';

// EDU-EP48-SHORT W5.2 batch F (Boss, 28 Nov 2026; EDU-EP48-BOARD-R4): the SET-BAY two-shot of B05-SH01 and B05-SH03. Beam sits up in the
// bed exactly as LF-BAY (`right` view, hip BEAM_BED, lean -0.12, blanket from x -0.36, top 0.87); the doctor stands at the bedside at DOC2,
// `left` (B05-SH01, offering the zip bag with his far RIGHT hand) or `front` (B05-SH03, the empty bag hanging from his RIGHT hand); his LEFT hand
// is in the coat's own patch pocket in both (`paintCoatPockets`). Figure scale (2.3-2.7 m): mittens (hand-drawing section 4). React-free (measure-shots.ts runs it).

export const DOC2: V3 = [0.38, 0, 0.55];
/** The zip bag (new prop, sized to the K 2.8 cap): 0.12 wide x 0.17 tall, a blue zip strip along the top. */
export const BAG = {w: 0.12, h: 0.17, k: 2.8};

/** The zip bag hanging from `top` (world centre of its zip edge): clear plastic, the chewed cap inside (`cap`), or empty and slack. */
export const paintBag = (p: Painter, c: YCam, top: V3, o: {cap: boolean; seed?: number; tilt?: number; hk?: number}) => {
  const s = o.seed ?? 4930, u = camUnit(c, top), t0 = W(c, top), w = BAG.w * u, h = BAG.h * u * (o.hk ?? 1), tl = (o.tilt ?? 0) * Math.PI / 180;
  const at = (x: number, y: number): Pt => [t0[0] + x * Math.cos(tl) - y * Math.sin(tl), t0[1] + x * Math.sin(tl) + y * Math.cos(tl)];
  const slack = o.cap ? 0 : 0.18 * w;
  const body = [at(-w / 2, 0), at(w / 2, 0), at(w / 2 - slack * 0.4, h), at(-w / 2 + slack * 0.4, h)];
  hardFill(p, s, '#e4edf1', body);
  if (o.cap) {
    const L = CAP.len * u * BAG.k, cw = CAP.dw * u * BAG.k, a = tl - 80 * Math.PI / 180, mid = at(0, h * 0.36); // narrow end up; the clip tail runs down past the pen end, inside the bag
    coneCap(p, s + 2, [mid[0] - Math.cos(a) * L / 2, mid[1] - Math.sin(a) * L / 2], a, L, cw, {chewed: true, ends: 0.45, clipSide: 1});
  } else inkLine(p, s + 3, [at(-w * 0.2, h * 0.3), at(-w * 0.05, h * 0.75)], {closed: false, weight: 1, color: '#b8c6cc'});
  // Plastic sheen over the cap, the zip strip, the outline.
  inkLine(p, s + 4, [at(w * 0.3, h * 0.12), at(w * 0.24, h * 0.8)], {closed: false, weight: 2, color: '#ffffff'});
  hardFill(p, s + 5, '#5a7fb8', [at(-w / 2, 0), at(w / 2, 0), at(w / 2, h * 0.08), at(-w / 2, h * 0.08)]);
  inkLine(p, s + 6, body, {closed: true, weight: 1.2, color: '#8b9aa3'});
  return {top: t0, u};
};

/** Half-width of the near-arm repaint, m. */
const ARM_R = 0.044;
/** Draws only the polygons and ink lines whose every vertex passes `inside`. */
const onlyPainter = (p: Painter, inside: (q: Pt) => boolean): Painter => {
  const b = p.brush as unknown as Record<string, (...a: unknown[]) => unknown>;
  const brush = new Proxy(b, {get: (t, k) => k === 'polygon' ? (pts: Pt[]) => { if (pts.every(inside)) t.polygon(pts); }
    : k === 'spline' ? (pts: Pt[], cv?: number) => { if (pts.every(inside)) t.spline(pts, cv); }
      : (typeof t[k as string] === 'function' ? (t[k as string] as (...a: unknown[]) => unknown).bind(t) : t[k as string])});
  return {...p, brush: brush as unknown as Painter['brush'], layer: (a: number, sd: number) => onlyPainter(p.layer(a, sd), inside)};
};

export type Bay2 = {
  id: string; t: number;
  doc: {view: 'left' | 'front'; face: ExpressionId; faceState: Partial<FaceState>; hand: V3; via?: V3};
  bag: {top: V3; cap: boolean; tilt?: number};
  beam: {face: ExpressionId; faceState: Partial<FaceState>; hand?: V3; via?: V3; chew?: {t: number; amp?: number}};
};

/** SET-BAY two-shot: bed + Beam, the doctor, the bag; Beam's reaching arm and the doctor's bag hand are repainted over the blanket and the bag. */
export const paintBay2 = (p: Painter, c: YCam, s: Bay2) => {
  const id = s.id, d = s.doc, front = d.view === 'front';
  const doctor: Item = {at: DOC2, draw: (q, cc) => {
    const a = fig(q, cc, DOCTOR, {at: DOC2, view: d.view, pose: 'P01', face: d.face, faceState: d.faceState, t: s.t, seed: 4881,
      // RIGHT hand: offering pinch (left view, far arm, thumb on top: the palm faces the lens) or hanging pinch on the bag (front, back shows).
      fig: {rArm: {to: W(cc, d.hand), ...(d.via ? {via: W(cc, d.via)} : {}), exact: true, fist: mittenThumbSide('right', front ? 'back' : 'palm')}, lArm: {to: W(cc, add(DOC2, pocketWrist(d.view))), exact: true, noHand: true}}}, id, 'doctor',
      {held: (pp) => paintCoatPockets(pp, d.view, (u, v) => W(cc, add(DOC2, [u, v, 0])))}); // LEFT hand in the coat's own patch pocket
    if (a) rec(id, {'doc R reach px / 2 bone px': +(Math.hypot(a.rHand[0] - a.rShoulder[0], a.rHand[1] - a.rShoulder[1]) / (0.52 * camUnit(cc, DOC2))).toFixed(2),
      'doc L reach px / 2 bone px': +(Math.hypot(a.lHand[0] - a.lShoulder[0], a.lHand[1] - a.lShoulder[1]) / (0.52 * camUnit(cc, DOC2))).toFixed(2),
      'doc L wrist px': a.lHand.map(Math.round).join(','), 'doc L pocket mouth y px': Math.round(W(cc, add(DOC2, [0, COAT_POCKET.top, 0]))[1])});
  }};
  const b = s.beam;
  let reach: FigAnchors | undefined; // Beam's rig anchors, for the arm repaint boxes
  const beam: Item = {at: [BEAM_BED[0], 0, 0], draw: (q, cc) => {
    const at = seatedGround(BEAM, BEAM_BED, 'right');
    const cap = b.chew ? capInTeeth(camUnit(cc, at), {t: b.chew.t, amp: b.chew.amp, seed: 4940}) : null;
    const a = fig(q, cc, BEAM, {at, view: 'right', pose: 'P31', face: b.face, faceState: {...b.faceState, ...(cap ? {bite: cap.bite} : {})}, t: s.t, seed: 4843, tint: {to: C.warm, u: 0.08},
      fig: {lean: -0.12, ...(b.hand ? {rArm: {to: W(cc, b.hand), ...(b.via ? {via: W(cc, b.via)} : {}), exact: true, fist: mittenThumbSide('right', 'back')}} : {})}}, id, 'beam (bed)', {held: (pp, aa, u) => {
        if (!cap) return;
        const end = cap.end;
        rec(id, {'cap outer end': end.map(Math.round).join(','), 'cap px long': Math.round(CAP.len * u * MOUTH_CAP_K * 0.94), 'beam head u px/m': Math.round(u)});
      }});
    if (a) reach = a;
    if (a && b.hand) rec(id, {'beam R reach px / 2 bone px': +(Math.hypot(a.rHand[0] - a.rShoulder[0], a.rHand[1] - a.rShoulder[1]) / (0.52 * camUnit(cc, BEAM_BED))).toFixed(2), 'beam R hand px': a.rHand.map(Math.round).join(','), 'beam R shoulder px': a.rShoulder.map(Math.round).join(',')});
  }};
  paintBay(p, c, {beforeBlanket: [beam], extra: [doctor], t: s.t});
  const bag = paintBag(p, c, s.bag.top, {cap: s.bag.cap, tilt: s.bag.tilt});
  // Repaint over the blanket and the bag: Beam's reaching arm (only the shapes along shoulder -> elbow -> hand) and the doctor's mitten on the bag top.
  const dh = W(c, d.hand), du = camUnit(c, d.hand);
  // Only the shapes wholly inside the mitten's disc: a box of that size also painted his coat over the bag's top corner.
  doctor.draw(onlyPainter(p, (q) => Math.hypot(q[0] - dh[0], q[1] - dh[1]) <= 0.13 * du), c);
  if (b.hand && reach) {
    // Repaint only the shapes lying wholly along the near arm (capsules shoulder -> elbow -> hand, a wider disc on the mitten). Clip boxes,
    // even small ones, also repainted his far arm and torso over the blanket (a stepped skin wedge, fixlist C3).
    const bh = W(c, b.hand), bu = camUnit(c, b.hand), sh = reach.rShoulder, el: Pt = [2 * reach.rUpper[0] - sh[0], 2 * reach.rUpper[1] - sh[1]];
    const off = (q: Pt, a: Pt, z: Pt) => { const dx = z[0] - a[0], dy = z[1] - a[1], t = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(q[0] - a[0] - t * dx, q[1] - a[1] - t * dy); };
    const onArm = (q: Pt) => Math.min(off(q, sh, el), off(q, el, bh)) <= ARM_R * bu || Math.hypot(q[0] - bh[0], q[1] - bh[1]) <= 0.08 * bu;
    // Only below the blanket's far top edge (above it the base paint is already right) and on the hand (it lies over the bag).
    const edge = W(c, [BEAM_BED[0], BAY.bed.top + 0.222, BAY.bed.z0 - 0.02])[1];
    beam.draw(onlyPainter(clipPainter(p, [[0, edge, 1080, 1920], [bh[0] - 0.08 * bu, bh[1] - 0.08 * bu, bh[0] + 0.08 * bu, bh[1] + 0.08 * bu]]), onArm), c);
    rec(id, {'beam arm repaint': [sh, el, bh].map((q) => q.map(Math.round).join(',')).join(' > '), 'beam arm r px': Math.round(ARM_R * bu)});
  }
  rec(id, {'bag top px': bag.top.map(Math.round).join(','), 'bag px wide': Math.round(BAG.w * bag.u), 'doc hand px': dh.map(Math.round).join(',')});
};
