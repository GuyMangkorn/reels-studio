// EDU-EP56-LONG C06-S06-SH02 [17722, 17847), SET04-B, Z6, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S06-SH02.md).
// Boss G14 (30 Nov 2026). L127 "ไม่หลอกแล้ว…": Jo, arms crossed (kit P03), turned away in profile (facing screen right, away from the light
// at the front left), eyes shut, suspicious. He stays on his knees (C06-S05-SH05 left him kneeling; SH08 kneels): P03 arms on the kit
// kneel body (`kneelPose`, the arms moved with the kneeling shoulder). Held; a breath and a small chin lift at f8-20 ("not again").
// Push z 3.40 -> 3.30. The bag floats at the right, where LF56-06 has it (`BAG_B`).
// Shared with SH04, SH08: `JO_KNEEL`, `BAG_B`, `kneelPose`, `paintJo`.
import type {FigPose} from '../../kit/cast';
import type {FaceState} from '../../kit/head';
import type {ExpressionId} from '../../kit/expressions';
import type {Painter, Pt} from '../../kit/painter';
import {poseFor, poseMix, type AnyPoseId} from '../../kit/poses';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {logDisc} from '../bubble';
import {shoulder56} from '../cast56';
import {paintPosed56, type Posed56} from '../poses56';
import {paintBagAt} from '../props-floor';
import {FLOOR_BUBBLE} from '../set-floor';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {floorBack, floorFront, JO6, r2, Z6} from './C06-S03-SH01';
import {floorB} from './C06-S03-SH03';

const N = 125;
/** Jo's knees on the floor disc in the SET04-B shots (LF56-06's mark). */
export const JO_KNEEL: V3 = [-0.1, 0.3, 0.2];
/** The bag at the right of SET04-B: LF56-06 paints it at (1560, 520), 330 px tall from z 3.10 / hy 430, i.e. this point 1.3 m out, floating. */
export const BAG_B: V3 = [0.9, 0.9, 1.8];

type Arm = NonNullable<FigPose['rArm']>;
const shift = (a: Arm | undefined, d: Pt): Arm | undefined => a && {...a, to: [a.to[0] + d[0], a.to[1] + d[1]], via: a.via ? [a.via[0] + d[0], a.via[1] + d[1]] : a.via};
/**
 * A kit standing pose (or a mix of two) on the kit kneel body: `poseFor` / `poseMix` place the arms from the standing shoulder, so each arm
 * moves by the shoulder's drop into the kneel (bone lengths kept). `view` 'front' or 'right'.
 */
export const kneelPose = (c: YCam, at: V3, a: AnyPoseId, b: AnyPoseId, u: number, view: 'front' | 'right' | 'left'): Partial<FigPose> => {
  const g = camPoint(c, at)!, un = camUnit(c, at), m = u <= 0 ? poseFor(a, JO6, g, un, view) : poseMix(a, b, u, JO6, g, un, view);
  const d = (s: 'r' | 'l'): Pt => { const v = view as 'front' | 'right', k = shoulder56(c, JO6, at, s, v, {kneel: 1}), st = shoulder56(c, JO6, at, s, v, {}); return [k[0] - st[0], k[1] - st[1]]; };
  return {...m, kneel: 1, rArm: shift(m.rArm, d('r')), lArm: shift(m.lArm, d('l'))};
};
/** Jo in the lamp light (G13's tint), kneeling at `JO_KNEEL`. */
export const paintJo = (p: Painter, c: YCam, fig: Partial<FigPose>, o: {view: 'front' | 'right' | 'left'; face: ExpressionId; faceState?: Partial<FaceState>; t: number;
  held?: Posed56['held']; log?: (q: object) => void}) => {
  const posed: Posed56 = {pose: 'P01', view: o.view, fig, faceState: o.faceState, held: o.held, arms: {}, marks: {}};
  return paintPosed56(p, {c, def: JO6, at: JO_KNEEL}, posed, {face: o.face, S: 57900, t: o.t, shadow: '#2a241c', tint: {to: '#3a2414', u: 0.08}}, o.log);
};

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = floorB(mix(3.4, 3.3, easeIO(local / (N - 1)))), o = FLOOR_BUBBLE;
  const lift = seg(local, 8, 20) * (1 - 0.6 * seg(local, 60, 90)), breathe = Math.sin(t * 1.5) * 0.005;
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (q: object) => Object.assign(L, q);
    logDisc(log, floorBack(p, c, t, o));
    const fig = {...kneelPose(c, JO_KNEEL, 'P03', 'P03', 0, 'right'), nod: [0, 0.05 * lift] as Pt, rise: breathe};
    paintJo(p, c, fig, {view: 'right', face: 'suspicious', faceState: {eyes: 'shut'}, t, log});
    floorFront(p, c, o);
    const b = paintBagAt(p, c, [BAG_B[0] + 0.03 * Math.sin(t * 0.5), BAG_B[1] + 0.02 * Math.sin(t * 0.7), BAG_B[2]], t, 59600);
    if (b) log({bag: {centre: b.centre.map(Math.round), h: Math.round(b.h)}});
    return {...L, camZ: r2(c.z), lift: r2(lift)};
  }};
};
