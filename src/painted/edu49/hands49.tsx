import {AbsoluteFill} from 'remotion';
import type {CastDef, FigPose} from '../kit/cast';
import type {ExpressionId} from '../kit/expressions';
import {paintFigureAt} from '../kit/figure-at';
import type {FaceState} from '../kit/head';
import {Hands3D} from '../kit/hand3d';
import {bodyFor, midArm, midHands3D, openEyesT, placeMidHand, type Body, type MidCell, type MidHand} from '../kit/mid-hands';
import type {Painter} from '../kit/painter';
import {add3, scale3, type V3} from '../kit/space';
import type {YCam} from '../kit/ycam';

// EDU-EP49-SHORT close shots with five-finger 3D hands (Boss W5.2 hard, 28 Nov 2026; viewer check FS01 C fixes): the kit close-shot hand
// (`placeMidHand`, `midHands3D`, `Hands3D`) on a figure turned front three-quarter (`quarter: 'right'`), framed thigh-up at about 1.3 m.
// FS01 fixes held here: (1) the body frame turns with the painted three-quarter body, so the hand's chirality comes from `side`, never a
// mirror; (2) the painted arm ends exactly on the 3D wrist (`Arm.exact`, hand-drawing section 8); (5) the shot paints its mist before the
// figure only, and the 3D hands go on top un-fogged.

/** The kit body frame (`bodyFor`, front) turned `deg` about the vertical toward screen `side`, as the rig's `quarter` turns the painted body. */
export const turnedBody = (cam: YCam, def: CastDef, at: V3, deg: number, side: 'left' | 'right' = 'right'): Body => {
  const b = bodyFor(cam, def, at, 'front'), q = ((side === 'right' ? 1 : -1) * deg * Math.PI) / 180;
  const R = scale3(b.x, -1); // screen right on the ground
  return {...b, z: add3(scale3(b.z, Math.cos(q)), scale3(R, Math.sin(q))), x: add3(scale3(b.x, Math.cos(q)), scale3(b.z, Math.sin(q)))};
};

export type MidShot = {cell: MidCell; deg: number};
/** One close-shot figure: both hands placed in the turned body frame (`base` .. `base + 479` hand ids). */
export const midShot = (cam: YCam, def: CastDef, at: V3, deg: number, r: MidHand, l: MidHand, base: number, face: ExpressionId = 'neutral'): MidShot => {
  const body = turnedBody(cam, def, at, deg);
  const placed = [placeMidHand(body, 'right', r, base), placeMidHand(body, 'left', l, base + 240)];
  return {deg, cell: {face, view: 'front', cam, body, placed, hands: placed.map((q) => q.hand), props: [], box: [0, 0, 1080, 1920]}};
};

/** The painted figure with hand-less arms ending exactly on the 3D wrists. */
export const paintMidFigure = (p: Painter, m: MidShot, o: {face: ExpressionId; faceState?: Partial<FaceState>; fig?: Partial<FigPose>; t?: number}) => {
  const {cell} = m, def = cell.body.def;
  const [r, l] = cell.placed;
  return paintFigureAt(p, cell.cam, def, {
    at: cell.body.at, view: 'front', face: o.face, faceState: o.faceState, t: o.t ?? openEyesT(def.seed), shadow: false,
    fig: {quarter: 'right', quarterDeg: m.deg, rArm: {...midArm(cell, r), exact: true}, lArm: {...midArm(cell, l), exact: true}, ...o.fig},
  });
};

/** The 3D hands over the plate: hands in front of the torso, then those behind it with the kit's depth stand-ins for the painted body. */
export const MidHands = ({m}: {m: MidShot}) => {
  const h = midHands3D(m.cell);
  return (
    <>
      {h.behind.arms.length > 0 && <AbsoluteFill><Hands3D cam={m.cell.cam} arms={h.behind.arms} occluders={h.behind.occluders} /></AbsoluteFill>}
      {h.front.arms.length > 0 && <AbsoluteFill><Hands3D cam={m.cell.cam} arms={h.front.arms} /></AbsoluteFill>}
    </>
  );
};
