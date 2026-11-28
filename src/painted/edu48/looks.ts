import type {CastDef, FigAnchors} from '../kit/cast';
import {bodyFrame} from '../kit/cast';
import {seatedGround} from '../kit/car-seat';
import {ell, hardFill, inkLine} from '../kit/draw';
import {paintFigureAt, type FigureAtOpts} from '../kit/figure-at';
import {mittenThumbSide} from '../kit/hand-gestures';
import {openEyesT} from '../kit/mid-hands';
import type {Painter, Pt} from '../kit/painter';
import type {FaceState} from '../kit/head';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {flatCircle, type Item} from '../kit/world';
import {BEAM, BEAM_PALE, CAP, DOCTOR, NEIGHBOUR_BOY, NURSE, PROCTOR, capInTeeth, MOUTH_CAP_K, paintCoatPockets, pocketWrist} from './cast48';
import {beamRest, beamWrite, doctorForceps, facing} from './hands48';
import {MEASURE, rec} from './measure';
import {LF_MACRO_CAM, LF_MACRO_PEN_CAM, LF_MACRO_THROUGH_CAM, PEN, STANDARD, THROAT, coneCap, paintMacro, paintPenSmall, paintStandard, paintThroat} from './inserts';
import {BAY, C, CORR, HALL, W, add, clipPainter, paintBay, paintCorridor, paintHall, paintWheelchair, wheelchairHandles, ycam, type Soles} from './set';

export {MEASURE};

// EDU-EP48-SHORT W3.1 look frames, group A (Boss, 27 Nov 2026; EDU-EP48-BRIEF-R1 "Look frames needed", BOARD-R1 camera lines, re-measured
// here): LF-HALL (B02-SH01, SP48-2 cap in the teeth, SP48-4 teen body behind a desk), CK-PROCTOR (B03-SH01 cast check), LF-CORRIDOR
// (B04-SH04, SP48-5 wheelchair push), LF-BAY (B04-SH05, the doctor's forceps, warm payoff light). Group B (LF-MACRO, LF-THROAT, LF-STANDARD
// and the SP48-1 / SP48-3 spike frames) paints from inserts.ts, registered at the end. React-free so measure-looks.ts runs it headless.

export type LookDef = {shot: string; t: number; paper: string; caption?: string; label?: boolean; paint: (p: Painter) => void};

/** Paint a figure; records lead px, head rows and x under `key`. `cut`: world point of the edge that hides the lower body. */
export const fig = (p: Painter, c: YCam, def: CastDef, o: FigureAtOpts, id: string, key: string, x: {cut?: V3; held?: (q: Painter, a: FigAnchors, u: number) => void} = {}): FigAnchors | null => {
  const a = paintFigureAt(p, c, def, {...o, held: x.held});
  if (a) {
    rec(id, {[`${key} lead px`]: Math.round(a.bottom - a.top), [`${key} head top y`]: Math.round(a.top), [`${key} chin y`]: Math.round(a.chin), [`${key} head px`]: Math.round(a.chin - a.headTop), [`${key} x`]: Math.round(a.head[0])});
    const q = x.cut && camPoint(c, x.cut);
    if (q) rec(id, {[`${key} visible lead px`]: Math.round(Math.min(a.bottom, q[1], 1920) - Math.max(0, a.top)), [`${key} cut y`]: Math.round(q[1])});
  }
  return a;
};
const SIT_HIP = HALL.seat + 0.05;

// ------------------------------------------------------------------------------------------------------------------- LF-HALL
/** LF-HALL, B02-SH01 first frame: HALL-FRONT close, Beam frontal behind his desk, chest-up, writing with the bare pen in his RIGHT hand (five-
 *  finger Hands3D, `pen` mesh), LEFT hand flat on the paper, the chewed blue cap in his teeth (SP48-2), face `worried`; behind him soft rows of
 *  flat students, the neighbour boy soft on screen right (Beam's LEFT, x 0), the back-wall notice board. */
export const BEAM_AT: V3 = [1.3, 0, 0.8];
export const LF_HALL_CAM: YCam = {...ycam(1.3, 1.2, -0.3, 180, 1000, 600, -8), near: 0.05};
const PAPER_Z = 0.56;
export const HALL_WRITE = beamWrite([1.35, HALL.deskTop + 0.003, PAPER_Z - 0.04], [1.5, 0.82, 0.78]);
export const HALL_REST = beamRest([1.2, HALL.deskTop + 0.03, PAPER_Z + 0.02], [1.1, 0.81, 0.73]);
export const lfHall = (c: YCam = LF_HALL_CAM, t = 0): LookDef => {
  // The head blinks on seed + 1: the t 0 still would catch Beam's eyes shut (r3 viewer check), so it takes the first open-eyed time.
  const id = 'LF-HALL', wr = HALL_WRITE, lr = HALL_REST, openT = t === 0 ? openEyesT(4841) : t;
  const beam: Item = {at: add(BEAM_AT, [0, 0, 0.02]), draw: (q, cc) => {
    const at = seatedGround(BEAM, [BEAM_AT[0], SIT_HIP, BEAM_AT[2]], 'front'), cap = capInTeeth(camUnit(cc, at), {t, dir: 1});
    fig(q, cc, BEAM, {at, view: 'front', pose: 'P31', face: 'worried', faceState: {mouth: 'clench', open: 0, look: [0.05, 0.45], bite: cap.bite}, t: openT, seed: 4840,
      fig: {lean: 0.06, headPitch: 0.15, rArm: {to: W(cc, wr.wrist), via: W(cc, wr.arm.elbow), exact: true, noHand: true}, lArm: {to: W(cc, lr.hand.wrist), via: W(cc, lr.elbow), exact: true, noHand: true}}}, id, 'beam',
      {cut: [BEAM_AT[0], HALL.deskTop, BEAM_AT[2] - 0.5], held: (pp, a, u) => {
        const end = cap.end;
        rec(id, {'cap outer end x': Math.round(end[0]), 'cap outer end y': Math.round(end[1]), 'cap px long': Math.round(CAP.len * u * MOUTH_CAP_K * 0.94), 'cap wide end px': Math.round(CAP.dw * u * MOUTH_CAP_K), 'head u px/m': Math.round(u)});
      }});
  }};
  const boy: Item = {at: [0, 0, 0.82], draw: (q, cc) => fig(q, cc, NEIGHBOUR_BOY, {at: seatedGround(NEIGHBOUR_BOY, [0, SIT_HIP, 0.8], 'front'), view: 'front', pose: 'P31', face: 'worried', faceState: {look: [0, 0.9]}, t, seed: 4850, tint: {to: '#d8d2c4', u: 0.35}}, id, 'neighbour boy (soft)')};
  return {shot: 'B02-SH01', t, paper: C.cream, caption: 'อย่างบีม ม.สอง', label: true, paint: (p) => {
    paintHall(p, c, {extra: [beam, boy], skip: [], flat: (x, row) => (row > 0.9 || (row === 0.8 && x !== 0 && x !== 1.3)) ? {soft: row > 2.5 ? 0.45 : 0.3, girl: (x * 10 + row * 3) % 2 > 1} : null});
    // The 825-shape pen (white barrel, blue spiral lines, dark blue tail plug) along the kit pen frame: tip 0.088 below its origin, tail 0.07 above.
    paintPenSmall(p, c, add(wr.pen.o, wr.pen.y, -0.088), add(wr.pen.o, wr.pen.y, 0.07), PEN.r);
    const f = facing(c, wr.arm.hand), g = facing(c, lr.hand);
    const tip = camPoint(c, wr.tip);
    rec(id, {'R hand shows': f.shows, 'R thumb on screen': f.thumbOnScreen, 'L hand shows': g.shows, 'L thumb on screen': g.thumbOnScreen, 'pen tip y': tip ? Math.round(tip[1]) : -1, 'R wrist y': Math.round(W(c, wr.wrist)[1]), 'L wrist y': Math.round(W(c, lr.hand.wrist)[1])});
  }};
};

// ------------------------------------------------------------------------------------------------------------------- CK-PROCTOR
/** CK-PROCTOR, B03-SH01 (cast check): HALL-BACK wide from behind row 5, rows of flat backs, Beam's back at row 3 right of centre; the proctor
 *  standing behind her desk under the clock, both hands pressed on the desk top, `suspicious`, glasses down her nose. */
export const PROCTOR_AT: V3 = [0, 0, -3.38];
export const CK_PROCTOR_CAM: YCam = ycam(0.6, 1.2, 3.75, 0, 1100, 640);
/** AN07 fix (r2): the desk top is nearer than her body, so it covered the mittens. Repaint the figure after the hall through boxes around the
 *  two hands only (wrist to fingertips plus a margin), so the hands lie on the desk top and nothing else of her crosses it. */
export const proctorHandsOver = (p: Painter, c: YCam, proctor: Item, rHand: V3, lHand: V3, id: string) => {
  const u = camUnit(c, rHand), boxes = [rHand, lHand].map((h): [number, number, number, number] => { const q = W(c, h); return [q[0] - 0.075 * u, q[1] - 0.05 * u, q[0] + 0.075 * u, q[1] + 0.13 * u]; });
  proctor.draw(clipPainter(p, boxes), c);
  rec(id, {'R hand box': boxes[0].map(Math.round).join(','), 'L hand box': boxes[1].map(Math.round).join(',')});
};
const ckProctor = (): LookDef => {
  const c = CK_PROCTOR_CAM, id = 'CK-PROCTOR', t = 0, hd = HALL.proctorDesk;
  const rHand: V3 = [-0.22, 0.765, hd[2] - 0.25], lHand: V3 = [0.22, 0.765, hd[2] - 0.25];
  const proctor: Item = {at: add(PROCTOR_AT, [0, 0, 0]), bias: 0.2, draw: (q, cc) => fig(q, cc, PROCTOR, {at: PROCTOR_AT, view: 'front', pose: 'P01', face: 'suspicious', faceState: {look: [-0.6, 0]}, t, seed: 4860,
    fig: {lean: 0.05, rArm: {to: W(cc, rHand), via: W(cc, [-0.21, 1.04, PROCTOR_AT[2] + 0.02]), exact: true, open: mittenThumbSide('right', 'back')}, lArm: {to: W(cc, lHand), via: W(cc, [0.21, 1.04, PROCTOR_AT[2] + 0.02]), exact: true, open: mittenThumbSide('left', 'back')}}}, id, 'proctor', {cut: [0, 0.75, hd[2] + 0.3]})};
  const beam: Item = {at: add(BEAM_AT, [0, 0, -0.02]), draw: (q, cc) => fig(q, cc, BEAM, {at: seatedGround(BEAM, [BEAM_AT[0], SIT_HIP, BEAM_AT[2]], 'front'), view: 'back', pose: 'P31', t, seed: 4841}, id, 'beam (back)')};
  return {shot: 'B03-SH01', t, paper: C.cream, caption: 'ใครต้มน้ำในห้องสอบ!', label: true, paint: (p) => {
    paintHall(p, c, {extra: [proctor, beam], flat: (x, row) => (x === 1.3 && row === 0.8) ? null : {back: true, girl: (x * 10 + row * 3) % 2 > 1}});
    proctorHandsOver(p, c, proctor, rHand, lHand, id);
  }};
};

// ------------------------------------------------------------------------------------------------------------------- LF-CORRIDOR
/** LF-CORRIDOR, B04-SH04 (late in the dolly, measured): CORRIDOR yaw 0, Beam in the wheelchair `front`, pale, `worried`, pushed toward the lens
 *  by the proctor (`front`, `flat`, both hands on the handles at 0.95 m); foreground right the nurse behind her counter, profile facing screen
 *  left, looking at her kettle (`suspicious`), RIGHT (far) hand on the counter. Restaged from BOARD-R1: wheelchair at z -1.6 (not -2.0..-5.0)
 *  and the camera at z 2.2, f 1050, so the two leads approach 480 px. */
export const WC_AT: V3 = [-0.25, 0, -0.2];
const WC_AT0 = WC_AT;
const WC_HIP = 0.53;
/** Beam's soles in the chair, from the rig's seated legs (front view): the shoe ellipse sits 0.017 out from and 0.017 under each ankle,
 *  0.030 tall, so the footplates touch it (AN10). */
export const beamSoles = (at: V3 = WC_AT): Soles => {
  const def = BEAM_PALE, g = seatedGround(def, [at[0], WC_HIP, at[2]], 'front');
  const legs = bodyFrame(def, {view: 'front', sit: 1}).mode!.legs;
  const xs = legs.map((l) => g[0] + l.ankle[0] + Math.sign(l.ankle[0]) * 0.017).sort((a, b) => a - b) as [number, number];
  return {xs, y: g[1] + legs[0].ankle[1] - 0.047, z: g[2]};
};
/** Walk phase of the proctor's push step in the still (cycles). */
export const PUSH_STEP = 0.22;
export const LF_CORRIDOR_CAM: YCam = ycam(0.2, 1.75, 3.1, 0, 1320, 560, -8);
/** W5.2 (B04-SH04, opt-in; defaults keep the approved still): `at` wheelchair ground point, `step` proctor walk phase, Beam's and the nurse's
 *  face state, the nurse's head pitch, `id` for the measure record. */
export type CorridorOpts = {at?: V3; step?: number; beamFace?: Partial<FaceState>; nurseLook?: Pt; nursePitch?: number; id?: string};
export const lfCorridor = (c: YCam = LF_CORRIDOR_CAM, t = 0, spin = 0, o: CorridorOpts = {}): LookDef => {
  const WC_AT = o.at ?? WC_AT0, id = o.id ?? 'LF-CORRIDOR', [hr, hl] = wheelchairHandles(WC_AT), pAt: V3 = add(WC_AT, [0.22, 0, -0.66]), soles = beamSoles(WC_AT);
  const proctor: Item = {at: pAt, draw: (q, cc) => fig(q, cc, PROCTOR, {at: pAt, view: 'front', pose: 'P01', face: 'neutral', faceState: {look: [-0.1, 0.25]}, t, seed: 4861,
    // Push (AN08, r3): knees bent so the shoulders drop toward the handles, mid-step (one foot off the floor behind), head down into the
    // push, elbows bent out and back; fists on the rubber grips (AN07: grips turned outward, handleX 0.31, clear of Beam on both sides).
    fig: {crouch: 0.08, walk: o.step ?? PUSH_STEP, stride: 1, headPitch: 0.12, rArm: {to: W(cc, add(hr, [0.03, 0, 0])), via: W(cc, add(pAt, [-0.3, 0.83, -0.02])), exact: true, fist: mittenThumbSide('right', 'back')}, lArm: {to: W(cc, add(hl, [0.022, 0, 0])), via: W(cc, add(pAt, [0.22, 0.83, -0.02])), exact: true, fist: mittenThumbSide('left', 'back')}}}, id, 'proctor')};
  const chairBack: Item = {at: add(WC_AT, [0, 0, -0.3]), draw: (q, cc) => paintWheelchair(q, cc, 5400, WC_AT, 'back', spin, soles)};
  const beam: Item = {at: add(WC_AT, [0, 0, 0.0]), draw: (q, cc) => fig(q, cc, BEAM_PALE, {at: seatedGround(BEAM_PALE, [WC_AT[0], WC_HIP, WC_AT[2]], 'front'), view: 'front', pose: 'P31', face: 'worried', faceState: {look: [0.15, 0.1], ...o.beamFace}, t, seed: 4842, tint: {to: '#dfe8e2', u: 0.1}}, id, 'beam')};
  const chairFront: Item = {at: add(WC_AT, [0, 0, 0.3]), draw: (q, cc) => paintWheelchair(q, cc, 5400, WC_AT, 'front', spin, soles)};
  const nAt: V3 = [1.0, 0, 0.6];
  const nurse: Item = {at: nAt, draw: (q, cc) => fig(q, cc, NURSE, {at: nAt, view: 'left', pose: 'P01', face: 'suspicious', faceState: {look: o.nurseLook ?? [-0.4, 0.6]}, t, seed: 4870,
    fig: {headPitch: o.nursePitch ?? 0.25}}, id, 'nurse', {cut: [CORR.counter.x0, CORR.counter.top, 0.6]})};
  return {shot: 'B04-SH04', t, paper: C.hospCream, caption: 'รูนี้แค่ซื้อเวลาไปหาหมอ', label: true, paint: (p) => {
    paintCorridor(p, c, {extra: [proctor, chairBack, beam, chairFront], front: [nurse]});
    // The fists lie over the grips (AN07): repaint her through a box round each hand only (as CK-PROCTOR over the desk).
    const u = camUnit(c, hr), boxes = [hr, hl].map((h): [number, number, number, number] => { const q = W(c, h); return [q[0] - 0.045 * u, q[1] - 0.045 * u, q[0] + 0.045 * u, q[1] + 0.045 * u]; });
    proctor.draw(clipPainter(p, boxes), c);
    rec(id, {'R grip box': boxes[0].map(Math.round).join(','), 'L grip box': boxes[1].map(Math.round).join(',')});
    const h = camPoint(c, hl);
    if (h) rec(id, {'L handle y': Math.round(h[1])});
    const span = (q: [number, number][]) => { const xs = q.map((v) => v[0]), ys = q.map((v) => v[1]); return {x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys)}; };
    const k = CORR.kettle, kb = span([...flatCircle(c, k, 0.08, 18), ...flatCircle(c, add(k, [0, 0.22, 0]), 0.065, 18), W(c, add(k, [0.11, 0.2, 0.03]))]);
    const rb = span([0.47, 0.65].flatMap((x) => [1.05, 1.31].flatMap((y) => [-0.38, -0.14].map((z) => W(c, [x, y, z])))));
    const box = (b: {x0: number; x1: number; y0: number; y1: number}) => `x ${Math.round(b.x0)}-${Math.round(b.x1)} y ${Math.round(b.y0)}-${Math.round(b.y1)}`;
    rec(id, {'sole y m': Math.round(soles.y * 1000) / 1000, 'sole x m': soles.xs.map((x) => x.toFixed(3)).join(' / '), 'sole px': soles.xs.map((x) => W(c, [x, soles.y, soles.z]).map(Math.round).join(',')).join(' / '), 'kettle box': box(kb), 'rack box': box(rb)});
  }};
};

// ------------------------------------------------------------------------------------------------------------------- LF-BAY
/** LF-BAY, B04-SH05 first frame: BAY yaw 0, the doctor near frame right `front`, holding up long thin forceps in his RIGHT hand (five-finger
 *  Hands3D) with the chewed blue cap in the tips beside his face (`tired`), LEFT hand in his coat pocket; behind him at frame left Beam sitting up
 *  in bed (`right` view), `relieved`; the monitor's calm trace; warm window light from frame left. */
export const DOC_AT: V3 = [0.32, 0, 0.7];
export const BEAM_BED: V3 = [-0.2, 0.71, 0];
export const LF_BAY_CAM: YCam = ycam(0.0, 1.38, 1.65, 0, 1000, 700);
export const FORCEPS = {grip: [-0.02, 1.42, 1.0] as V3, tip: [-0.1, 1.58, 1.05] as V3};
export const BAY_HAND = doctorForceps(FORCEPS.grip, [0.065, 1.23, 0.85]);
/** W5.2 (B04-SH05, opt-in; defaults keep the approved still): `tilt` forceps and cap turned about the grip (deg, + = tips toward screen
 *  left), `glint` 0..1 a small star on the cap, `beamEyes` (one blink), `id` for the measure record. */
export type BayOpts = {tilt?: number; glint?: number; beamEyes?: FaceState['eyes']; id?: string};
export const lfBay = (c: YCam = LF_BAY_CAM, t = 0, o: BayOpts = {}): LookDef => {
  const id = o.id ?? 'LF-BAY', fh = BAY_HAND;
  const doctor: Item = {at: DOC_AT, draw: (q, cc) => fig(q, cc, DOCTOR, {at: DOC_AT, view: 'front', pose: 'P01', face: 'tired', faceState: {look: [-0.85, -0.45]}, t, seed: 4880,
    fig: {rArm: {to: W(cc, fh.wrist), via: W(cc, fh.arm.elbow), exact: true, noHand: true}, lArm: {to: W(cc, add(DOC_AT, pocketWrist('front'))), exact: true, noHand: true}}}, id, 'doctor',
      // LEFT hand fully inside the coat's own patch pocket (BOARD-R3): no hand is painted, the pocket covers the wrist.
      {held: (pp) => paintCoatPockets(pp, 'front', (u, v) => W(cc, add(DOC_AT, [u, v, 0])))})};
  const beam: Item = {at: [BEAM_BED[0], 0, 0], draw: (q, cc) => fig(q, cc, BEAM, {at: seatedGround(BEAM, BEAM_BED, 'right'), view: 'right', pose: 'P31', face: 'relieved', faceState: {look: [0.5, 0], open: 0, mouth: 'smirk', ...(o.beamEyes ? {eyes: o.beamEyes} : {})}, fig: {lean: -0.12}, t, seed: 4843, tint: {to: C.warm, u: 0.08}}, id, 'beam (bed)')};
  return {shot: 'B04-SH05', t, paper: '#e9e4d8', caption: 'หมอส่องกล้อง คีบฝาออกมาได้', label: true, paint: (p) => {
    paintBay(p, c, {beforeBlanket: [beam], extra: [doctor], t});
    // Forceps (thin steel, two shanks to the tips, finger rings below the grip) and the chewed cap in the tips; the 3D hand pinches over it.
    const g = W(c, FORCEPS.grip), tr = (o.tilt ?? 0) * Math.PI / 180, rot = (q: [number, number]): [number, number] => { const dx = q[0] - g[0], dy = q[1] - g[1]; return [g[0] + dx * Math.cos(tr) + dy * Math.sin(tr), g[1] - dx * Math.sin(tr) + dy * Math.cos(tr)]; };
    const tp = rot(W(c, FORCEPS.tip)), u = camUnit(c, FORCEPS.grip), K = 2.8;
    for (const s2 of [-1, 1]) inkLine(p, 4897 + s2, ell(g[0] + s2 * 0.012 * u, g[1] + 0.02 * u, 0.009 * u, 0.011 * u, 12), {weight: 2, color: '#9aa1aa'});
    inkLine(p, 4895, [[g[0] - 0.01 * u, g[1] + 0.01 * u], [g[0] - 0.004 * u, g[1]], [tp[0] - 0.003 * u, tp[1]]], {closed: false, weight: 2.6, color: '#8d949d'});
    inkLine(p, 4896, [[g[0] + 0.01 * u, g[1] + 0.01 * u], [g[0] + 0.004 * u, g[1]], [tp[0] + 0.003 * u, tp[1]]], {closed: false, weight: 2.6, color: '#b9c0c8'});
    // The chewed 825-shape cap across the tips: narrow end up-right (open its full width, tooth nicks), pen end down-left, clip tab bent.
    const cap = rot(W(c, add(FORCEPS.tip, [0.0, 0.004, 0]))), L = CAP.len * u * K, w = CAP.dw * u * K, a = -65 * Math.PI / 180 - tr;
    const cc = coneCap(p, 4899, [cap[0] - Math.cos(a) * L / 2, cap[1] - Math.sin(a) * L / 2], a, L, w, {chewed: true, ends: 0.45, clipSide: 1});
    const hole = cc.tip;
    // Forceps jaws over the cap (the tips close on its middle).
    inkLine(p, 4904, [[tp[0] - 0.003 * u, tp[1]], [cap[0] - 0.004 * u, cap[1] - 0.012 * u]], {closed: false, weight: 2.4, color: '#8d949d'});
    inkLine(p, 4905, [[tp[0] + 0.003 * u, tp[1]], [cap[0] + 0.006 * u, cap[1] - 0.006 * u]], {closed: false, weight: 2.4, color: '#b9c0c8'});
    if (o.glint) { // one small four-point glint on the cap's wide shoulder
      const gl: [number, number] = [cap[0] - Math.cos(a) * L * 0.18, cap[1] - Math.sin(a) * L * 0.18], r = 0.012 * u * o.glint;
      hardFill(p, 4906, '#ffffff', [[gl[0], gl[1] - r], [gl[0] + r * 0.22, gl[1] - r * 0.22], [gl[0] + r, gl[1]], [gl[0] + r * 0.22, gl[1] + r * 0.22], [gl[0], gl[1] + r], [gl[0] - r * 0.22, gl[1] + r * 0.22], [gl[0] - r, gl[1]], [gl[0] - r * 0.22, gl[1] - r * 0.22]]);
    }
    const f = facing(c, fh.arm.hand);
    rec(id, {'R hand shows': f.shows, 'R thumb on screen': f.thumbOnScreen, 'cap x': Math.round(cap[0]), 'cap y': Math.round(cap[1]), 'cap px long': Math.round(L), 'hole x': Math.round(hole[0]), 'hole y': Math.round(hole[1])});
  }};
};

/** CK-PROCTOR-MID (cast check only, not a storyboard frame): the proctor at mid shot from the room (yaw 0, 2 m), same pose, so her face,
 *  glasses, blouse and skirt can be judged at a readable size (CK-PROCTOR's wide gives her a 69 px head). */
export const CK_PROCTOR_MID_CAM: YCam = ycam(0.15, 0.95, -1.35, 0, 1000, 640);
const ckProctorMid = (): LookDef => ({...ckProctor(), shot: 'B03-SH01 (cast check, mid)', caption: undefined, paint: (p) => {
  const c = CK_PROCTOR_MID_CAM, id = 'CK-PROCTOR-MID', hd = HALL.proctorDesk, t = 0;
  const rHand: V3 = [-0.22, 0.765, hd[2] - 0.25], lHand: V3 = [0.22, 0.765, hd[2] - 0.25];
  const proctor: Item = {at: PROCTOR_AT, bias: 0.2, draw: (q, cc) => fig(q, cc, PROCTOR, {at: PROCTOR_AT, view: 'front', pose: 'P01', face: 'suspicious', faceState: {look: [-0.6, 0]}, t, seed: 4860,
    fig: {lean: 0.05, rArm: {to: W(cc, rHand), via: W(cc, [-0.21, 1.04, PROCTOR_AT[2] + 0.02]), exact: true, open: mittenThumbSide('right', 'back')}, lArm: {to: W(cc, lHand), via: W(cc, [0.21, 1.04, PROCTOR_AT[2] + 0.02]), exact: true, open: mittenThumbSide('left', 'back')}}}, id, 'proctor', {cut: [0, 0.75, hd[2] + 0.3]})};
  paintHall(p, c, {extra: [proctor], flat: () => null});
  proctorHandsOver(p, c, proctor, rHand, lHand, id);
}});

// ------------------------------------------------------------------------------------------------------------------- group B (inserts.ts)
/** LF-MACRO, B01-SH01 frame 0 (BOARD-R2): the clean backlit cap in three-quarter view, narrow open tip at frame left, K01 from frame 0. */
const lfMacro = (): LookDef => ({shot: 'B01-SH01', t: 0, paper: '#fff6e0', caption: 'ทำไมฝาปากกามีรู…', label: false, paint: (p) => paintMacro(p, LF_MACRO_CAM, 'cap', 'LF-MACRO')});
/** LF-MACRO-THROUGH, B01-SH01 f31 on "มีรู": on the cap's axis, the backlight through the bore. */
const lfMacroThrough = (): LookDef => ({shot: 'B01-SH01 (f31)', t: 1.03, paper: '#fff6e0', caption: 'ทำไมฝาปากกามีรู…', label: false, paint: (p) => paintMacro(p, LF_MACRO_THROUGH_CAM, 'cap', 'LF-MACRO-THROUGH')});
/** LF-MACRO-PEN, B01-SH02 local 34: the dark navy tail plug and its air hole. */
const lfMacroPen = (): LookDef => ({shot: 'B01-SH02 (local 34)', t: 0, paper: '#fff6e0', caption: 'รูของหมึกน่ะ อยู่ที่ด้าม', label: false, paint: (p) => paintMacro(p, LF_MACRO_PEN_CAM, 'pen', 'LF-MACRO-PEN')});
/** LF-THROAT, B02-SH05 first frame: the cap lodged, the windpipe's soft glow, no air line yet, no labels. */
const lfThroat = (): LookDef => ({shot: 'B02-SH05', t: 0, paper: THROAT.ground, caption: 'ฝาหลุดลงหลอดลมเลย', label: true, paint: (p) => paintThroat(p, 0, {glowPipe: true, id: 'LF-THROAT'})});
/** SP48-3 spike frames: the B03-SH03 / B04-SH01 state with the dashed air line, at t 0 and t 0.33 s (dash phase moves with t, seek-safe). */
const lfThroatAir = (t: number, id: string) => (): LookDef => ({shot: 'B04-SH01 (SP48-3 spike, air line)', t, paper: THROAT.ground, caption: 'แต่ลมยังลอดรูได้', label: true, paint: (p) => paintThroat(p, t, {air: true, id})});
/** LF-STANDARD, B04-SH03: the ISO 11540 card, both panels shown (state after "ก็ต้องรั่ว"), K22 under it. */
const lfStandard = (): LookDef => ({shot: 'B04-SH03', t: 0, paper: STANDARD.ground, caption: 'มาตรฐานสากลบอกเลย', label: true, paint: (p) => paintStandard(p, 0)});

export const LOOK_DEFS: Record<string, () => LookDef> = {'LF-HALL': () => lfHall(), 'CK-PROCTOR': ckProctor, 'CK-PROCTOR-MID': ckProctorMid, 'LF-CORRIDOR': () => lfCorridor(), 'LF-BAY': () => lfBay(),
  'LF-MACRO': lfMacro, 'LF-MACRO-THROUGH': lfMacroThrough, 'LF-MACRO-PEN': lfMacroPen, 'LF-THROAT': lfThroat, 'LF-THROAT-AIR': lfThroatAir(0, 'LF-THROAT-AIR'), 'LF-THROAT-AIR-T033': lfThroatAir(0.33, 'LF-THROAT-AIR-T033'), 'LF-STANDARD': lfStandard};
