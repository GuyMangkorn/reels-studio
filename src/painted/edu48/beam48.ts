import {camUnit} from '../kit/ycam';
import {seatedGround} from '../kit/car-seat';
import {bodyFrame} from '../kit/cast';
import type {ExpressionId} from '../kit/expressions';
import type {FaceState} from '../kit/head';
import {openEyesT} from '../kit/mid-hands';
import type {Painter, Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, type YCam} from '../kit/ycam';
import type {Item} from '../kit/world';
import {BEAM, CAP, NEIGHBOUR_BOY, capInTeeth, MOUTH_CAP_K} from './cast48';
import {beamRest, beamWrite, facing, type Arm48} from './hands48';
import {PEN, paintPenSmall} from './inserts';
import {BEAM_AT, fig} from './looks';
import {rec} from './measure';
import {HALL, W, add, paintHall} from './set';

// EDU-EP48-SHORT W5.2 batches B and C (Boss, 28 Nov 2026; EDU-EP48-BOARD-R4): Beam at his desk in SET-HALL, the LF-HALL rig made a state, so
// B02-SH01 / SH02 / SH04 and B03-SH02 paint the same seat, cap, pen and room with their own camera, face and arms. React-free (the shot files
// lay the Hands3D overlay with the same state). LF-HALL itself (looks.ts) is unchanged.

const SIT_HIP = HALL.seat + 0.05;
export const PAPER_Z = 0.56;
/** `sit` amount whose hip height is SIT_HIP with the feet on the floor (the LF-HALL seat sits 0.11 m above BEAM's own sit-1 hip). */
export const PERCH = (() => { let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (bodyFrame(BEAM, {view: 'front', sit: m}).hipV > SIT_HIP) a = m; else b = m; } return (a + b) / 2; })();
/** LF-HALL pen tip on the paper and the writing elbow. */
export const TIP0: V3 = [1.35, HALL.deskTop + 0.003, PAPER_Z - 0.04];
export const W_ELBOW: V3 = [1.5, 0.82, 0.78];
export const REST = beamRest([1.2, HALL.deskTop + 0.03, PAPER_Z + 0.02], [1.1, 0.81, 0.73]);
/** Face clock: each shot starts on the first open-eyed time of the LF-HALL head (seed 4840 blinks on 4841), then runs on. */
export const faceT = (local: number) => openEyesT(4841) + local / 30;

/** Writing strokes (B02-SH01): small side-to-side letters along Beam's right (+x), drifting right, a short lift between words. Seek-safe. */
export const strokeTip = (sec: number): V3 => {
  const w = (sec * 0.45) % 1, lift = Math.max(0, Math.sin(Math.PI * Math.min(1, w / 0.12))) * (w < 0.12 ? 1 : 0);
  return add(TIP0, [0.004 * Math.sin(2 * Math.PI * 3.1 * sec) + 0.022 * w - 0.011, 0.006 * lift, 0.0025 * Math.sin(2 * Math.PI * 6.2 * sec + 1)]);
};
export const writeAt = (tip: V3) => beamWrite(tip, W_ELBOW);

export type ArmW = {wrist: V3; elbow: V3};
export type BeamState = {
  t: number; face: ExpressionId; faceState: Partial<FaceState>;
  /** Cap in the teeth: chew clock (s), nudge scale (x the head's px/m over LF-HALL's), clip bend; null = no cap (B02-SH04 from the gasp). */
  cap: {t: number; amp?: number; bend?: number} | null;
  r: ArmW; l: ArmW;
  /** Painted arms end in the arm's own mitten (B03-SH02 is Hands3D for both, so always noHand here). */
  lean?: number; nod?: Pt; back?: number; rise?: number;
  /** Feet on the floor (B03-SH02 sees under the desk): a partial `sit` that puts the hip at the LF-HALL seat height with the ground at 0. */
  feet?: boolean;
  /** Flat students: eyes per seat (null = blank as LF-HALL). */
  eyes?: (x: number, row: number) => Pt | undefined;
  pen?: {tip: V3; tail: V3} | null;
  /** Scene hands for the facing record (thumb check). */
  hands?: Arm48[];
};

/** Beam in his seat (front view, P31) with the cap in his teeth; records lead, head rows, cap and mouth px under `id`. */
export const beamItem = (id: string, s: BeamState): Item => ({at: add(BEAM_AT, [0, 0, 0.02]), draw: (q, cc) => {
  const hip: V3 = [BEAM_AT[0], SIT_HIP, BEAM_AT[2] + (s.back ?? 0)];
  const at = s.feet ? [hip[0], 0, hip[2]] as V3 : seatedGround(BEAM, hip, 'front');
  const cap = s.cap ? capInTeeth(camUnit(cc, at), {t: s.cap.t, dir: 1, amp: s.cap.amp, bend: s.cap.bend}) : null;
  fig(q, cc, BEAM, {at, view: 'front', pose: 'P31', face: s.face, faceState: {...s.faceState, ...(cap ? {bite: cap.bite} : {})}, t: s.t, seed: 4840,
    fig: {lean: s.lean ?? 0.06, headPitch: 0.15, nod: s.nod, ...(s.feet ? {sit: PERCH} : {}), rise: s.rise, rArm: {to: W(cc, s.r.wrist), via: W(cc, s.r.elbow), exact: true, noHand: true}, lArm: {to: W(cc, s.l.wrist), via: W(cc, s.l.elbow), exact: true, noHand: true}}}, id, 'beam',
    {cut: [BEAM_AT[0], HALL.deskTop, BEAM_AT[2] - 0.5], held: (pp, a, u) => {
      rec(id, {...(cap ? {'mouth x': Math.round(cap.mouth[0]), 'mouth y': Math.round(cap.mouth[1])} : {}), 'head u px/m': Math.round(u), 'R shoulder': a.rShoulder.map(Math.round).join(','), 'L shoulder': a.lShoulder.map(Math.round).join(','), 'R hand px': a.rHand.map(Math.round).join(','), 'L hand px': a.lHand.map(Math.round).join(',')});
      if (!cap) return;
      const end = cap.end;
      rec(id, {'cap outer end x': Math.round(end[0]), 'cap outer end y': Math.round(end[1]), 'cap px long': Math.round(CAP.len * u * MOUTH_CAP_K * 0.94), 'cap wide end px': Math.round(CAP.dw * u * MOUTH_CAP_K)});
    }});
}});

/** SET-HALL from the front with Beam (and the soft neighbour boy, outside most of these frames), then the painted pen over the room. */
export const paintBeamDesk = (p: Painter, c: YCam, id: string, s: BeamState, extra: Item[] = []) => {
  const boy: Item = {at: [0, 0, 0.82], draw: (q, cc) => fig(q, cc, NEIGHBOUR_BOY, {at: seatedGround(NEIGHBOUR_BOY, [0, SIT_HIP, 0.8], 'front'), view: 'front', pose: 'P31', face: 'worried', faceState: {look: [0, 0.9]}, t: s.t, seed: 4850, tint: {to: '#d8d2c4', u: 0.35}}, id, 'neighbour boy (soft)')};
  paintHall(p, c, {extra: [beamItem(id, s), boy, ...extra], flat: (x, row) => (row > 0.9 || (row === 0.8 && x !== 0 && x !== 1.3)) ? {soft: row > 2.5 ? 0.45 : 0.3, girl: (x * 10 + row * 3) % 2 > 1, eyes: s.eyes?.(x, row)} : null});
  if (s.pen) paintPenSmall(p, c, s.pen.tip, s.pen.tail, PEN.r);
  for (const [i, h] of (s.hands ?? []).entries()) { const f = facing(c, h.hand); rec(id, {[`hand${i} shows`]: f.shows, [`hand${i} thumb on screen`]: f.thumbOnScreen}); }
  rec(id, {'R wrist y': Math.round(W(c, s.r.wrist)[1]), 'L wrist y': Math.round(W(c, s.l.wrist)[1])});
};
/** Pen ends from the kit pen frame (tip 0.088 below its origin, tail 0.07 above), as LF-HALL. */
export const penOf = (w: ReturnType<typeof writeAt>) => ({tip: add(w.pen.o, w.pen.y, -0.088), tail: add(w.pen.o, w.pen.y, 0.07)});
export const proj = (c: YCam, v: V3): Pt => camPoint(c, v) ?? [-9999, -9999];
