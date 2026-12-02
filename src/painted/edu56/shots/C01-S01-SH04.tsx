// EDU-EP56-LONG C01-S01-SH04 [162, 281), SET01-B, Z0, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C01-S01-SH04.md). Boss G01,
// 30 Nov 2026. Deck wide out to sea: the boat alone, low sun ahead; Jo at the rail in back view, both hands on the rail, looking down; Tom
// a step inboard of him and to screen right (feet kept in frame: at the board's eye 1.5 a mark nearer than z 0.6 cuts his feet) in profile facing screen right, a soda can in his RIGHT (near) hand. f48 Tom raises the can a little;
// f77 Jo bows his head further over (and Tom's can fizzes, for Ton's ring-pull cue -b). Camera: truck x 1.60 -> 1.20 over f0-118 in-out.
// Order for B (A2): seaward back layers, rail, then the figures (the camera is inboard, the rail is behind them).
// Action lines: JO leans on the rail looking down at the water: weight on both feet, RIGHT and LEFT fists grip the rail top at 1.0 m at shoulder
// width with the elbows out, looks down over the rail. TOM holds a soda can: weight on both feet, RIGHT hand grips the can at 0.95 m (raised
// to 1.08 m at f48), LEFT arm hangs, looks out to sea.
// Arms are solved in world metres on each cast's own bones (`armBones`, AN04) and passed as exact picture points.
import {bump, easeIO, mix, seg, type Pic56} from '../shots56';
import type {V3} from '../../kit/space';
import type {Pt} from '../../kit/painter';
import {armBones, type Arm, type CastDef} from '../../kit/cast';
import {hardFill, inkLine, washAt} from '../../kit/draw';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {shoulderWorld, solveArmIK3D} from '../../kit/interact-3d';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {circlePts, figure56, jo, lens56, TOM} from '../cast56';
import {JO_RAIL, paintBoatRail, paintBoatSeaward, SET01} from '../set-boat';

const B0 = SET01.B;
const JO_AT: V3 = [JO_RAIL[0], 0, 0.3], TOM_AT: V3 = [1.15, 0, 0.55];
/** One arm solved (`pole` is a world direction for the elbow, not a point: kit `solveArmIK3D`) from the cast's 3D shoulder to a world wrist target (elbow toward `pole`), as an exact picture arm + the stretch ratio. */
const arm3 = (c: YCam, def: CastDef, at: V3, facing: [number, number], side: 'r' | 'l', to: V3, pole: V3, extra: Partial<Arm> = {}) => {
  const sh = shoulderWorld(def, at, facing, side), bones = armBones(def), s = solveArmIK3D(sh, to, pole, bones);
  const P = (v: V3) => camPoint(c, v)!, [ps, pe, pw] = [P(sh), P(s.elbow), P(s.wrist)];
  const len = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const ratio = Math.max(len(ps, pe) / (bones[0] * camUnit(c, sh)), len(pe, pw) / (bones[1] * camUnit(c, s.wrist)));
  return {arm: {to: pw, via: pe, exact: true, ...extra} as Arm, ratio: Math.round(ratio * 100) / 100, wrist: s.wrist, reach: Math.round(s.dist * 100) / 100};
};

export const shot = (local: number): Pic56 => ({paper: '#7fa7c9', paint: (p) => {
  const c = lens56(mix(1.6, 1.2, seg(local, 0, 118, easeIO)), B0.y, B0.z, -10);
  const log: Record<string, unknown> = {};
  paintBoatSeaward(p, c);
  paintBoatRail(p, c);
  // JO, back view, facing -z (out to sea), 0.3 m from the rail: fists on the rail top (y 1.0, z 0.04) at shoulder width, elbows out
  const jd = jo(), jf: [number, number] = [0, -1];
  const bow = mix(0.3, 0.9, seg(local, 70, 84, easeIO));
  const jr = arm3(c, jd, JO_AT, jf, 'r', [JO_AT[0] + 0.2, 1.0, 0.04], [1, -0.3, 0.5], {fist: mittenThumbSide('right', 'palm'), flatFist: true});
  const jl = arm3(c, jd, JO_AT, jf, 'l', [JO_AT[0] - 0.24, 1.0, 0.04], [-1, -0.3, 0.5], {fist: mittenThumbSide('left', 'palm'), flatFist: true});
  figure56(p, c, {def: jd, at: JO_AT, pose: 'P01', face: 'neutral', view: 'back', shadow: '#5a4636', tint: {to: '#ffd08a', u: 0.08},
    fig: {rArm: jr.arm, lArm: jl.arm, headTilt: -bow, nod: [0, -0.05 * bow]}}, 57110, (o) => Object.assign(log, o), 'jo');
  // TOM, profile facing screen right (+x): RIGHT (near) hand holds the can in front of his belly, raised a little at f48
  const td = TOM, tf: [number, number] = [1, 0];
  const lift = seg(local, 44, 56, easeIO), canAt: V3 = [TOM_AT[0] + 0.24, mix(0.95, 1.08, lift), TOM_AT[2] + 0.12];
  const fists: ((q: typeof p) => void)[] = [];
  const tr = arm3(c, td, TOM_AT, tf, 'r', canAt, [-0.35, -1, 0.15],
    {fist: mittenThumbSide('right', 'back'), flatFist: true, onFlatFist: (f) => { fists.push(f); }});
  const ta = figure56(p, c, {def: td, at: TOM_AT, pose: 'P01', face: 'neutral', view: 'right', shadow: '#5a4636', tint: {to: '#ffd08a', u: 0.08},
    fig: {rArm: tr.arm}}, 57210, (o) => Object.assign(log, o), 'tom');
  // the can (0.066 x 0.12 m, lime and silver) in the fist, the fist repainted over it; a fizz puff at f77 (ring pull)
  const cc = camPoint(c, canAt)!, u = camUnit(c, canAt), w = 0.066 * u, h = 0.12 * u, top = cc[1] - h * 0.62;
  const body: Pt[] = [[cc[0] - w / 2, top], [cc[0] + w / 2, top], [cc[0] + w / 2, top + h], [cc[0] - w / 2, top + h]];
  hardFill(p, 57300, '#7cc242', body); hardFill(p, 57301, '#d8dde0', [[cc[0] - w / 2, top + h * 0.38], [cc[0] + w / 2, top + h * 0.38], [cc[0] + w / 2, top + h * 0.52], [cc[0] - w / 2, top + h * 0.52]]);
  hardFill(p, 57302, '#c9cfd3', circlePts(cc[0], top, w / 2, w * 0.14, 14));
  inkLine(p, 57303, body, {weight: 1.6, color: '#2f3a2a', curve: 0, still: true});
  fists.forEach((f) => f(p));
  const fizz = bump(local, 80, 6);
  if (fizz > 0) for (let i = 0; i < 6; i++) washAt(p, 57310 + i, '#ffffff', 160 * fizz, circlePts(cc[0] + (i - 2.5) * w * 0.22, top - w * (0.25 + 0.5 * ((i * 3) % 4) / 3) * (1 + (local - 74) * 0.08), w * 0.09, w * 0.09, 8), 0, 0);
  return {...log, ratio: {jr: jr.ratio, jl: jl.ratio, tr: tr.ratio}, reach: {jr: jr.reach, tr: tr.reach}, can: cc.map(Math.round), tomOk: !!ta};
}});
