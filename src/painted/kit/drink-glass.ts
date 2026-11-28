import {BONE, H, shoulderPoint, type Arm, type CastDef, type FigPose} from './cast';
import {CHIN, HEAD_SPAN} from './head';
import {dist3, elbowIK, forwardFor, LANDMARKS, specHand, toneFromSkin} from './hand-place';
import type {HandSide} from './hand-gestures';
import {frameOf} from './hand-props';
import {blendHand} from './hands';
import {MID_HAND_SIZE} from './mid-hands';
import {add3, DEG, scale3, smoothstep, sub3, type V3} from './space';
import {camPoint, camUnit, type YCam} from './ycam';

export const DRINK_GLASS = {
  id: 'pick-up-drink-put-down',
  duration: 3,
  tableHeight: 0.88,
  // Normalised time. The hand closes while the glass is stationary at both ends.
  beats: {reach: 0.18, grip: 0.25, mouth: 0.45, lower: 0.57, table: 0.77, release: 0.82},
} as const;

export type DrinkGlassOptions = {
  cam: YCam;
  cast: CastDef;
  /** Ground point in world metres. Use a fixed, level profile camera. */
  at: V3;
  /** The working hand is nearest the camera. Right faces screen right, left faces screen left. */
  side: HandSide;
  /** Tabletop height in metres above the figure's ground. */
  tableHeight?: number;
  /** Seconds for the full action. */
  duration?: number;
  /** Shot-local seconds. */
  t: number;
};

const BOTTOM = 0.055, TOP = 0.06, RIM = 0.036, REACH = 0.39;

/** Standing profile action. The tabletop needs to extend under tableContact.
 *  Paint the figure with fig, and put arms and props in the same Hands3D layer.
 */
export const drinkGlassAt = ({cam, cast, at, side, t, tableHeight = DRINK_GLASS.tableHeight, duration = DRINK_GLASS.duration}: DrinkGlassOptions) => {
  if (!Number.isFinite(duration) || duration <= 0) throw new RangeError('Drinking duration must be positive');
  const u = t / duration, b = DRINK_GLASS.beats;
  const lift = smoothstep(b.grip, b.mouth, u) - smoothstep(b.lower, b.table, u);
  const reach = smoothstep(0, b.reach, u) - smoothstep(b.release, 1, u);
  const grip = smoothstep(b.reach, b.grip, u) - smoothstep(b.table, b.release, u);
  const dir = side === 'right' ? 1 : -1;
  const view = side;
  const forward: V3 = [dir * Math.cos(cam.yaw), 0, dir * Math.sin(cam.yaw)];
  const near: V3 = [-Math.sin(cam.yaw), 0, Math.cos(cam.yaw)];
  const local = (x: number, y: number): V3 => add3(at, add3(scale3(forward, x), [0, y, 0]));
  const project = (point: V3) => {
    const pixel = camPoint(cam, point);
    if (!pixel) throw new RangeError('Drinking action is behind the near plane');
    return pixel;
  };

  const hd = H * (cast.headScale ?? 1), k = hd / HEAD_SPAN;
  // Profile head centre and upper lip from drawFigure / paintHeadSide.
  const mouth = local(-0.08 * hd + (cast.head.sideDetail ? 0.83 : 0.93) * k, cast.height - hd + (CHIN - 0.625) * k);
  const tableContact = local(REACH, tableHeight);
  const restGlass = add3(tableContact, [0, BOTTOM, 0]);
  const angle = 42 * DEG * lift;
  const up: V3 = add3(scale3(forward, -Math.sin(angle)), [0, Math.cos(angle), 0]);
  const lipEdge: V3 = add3(scale3(forward, -Math.cos(angle) * RIM), [0, -Math.sin(angle) * RIM, 0]);
  const fromGlassToRim = add3(scale3(up, TOP), lipEdge);
  const sipGlass = sub3(mouth, fromGlassToRim);
  const glass = add3(restGlass, scale3(sub3(sipGlass, restGlass), lift));
  const glassFrame = frameOf(glass, up, near);

  const angleAtHand = angle + (1 - reach) * -Math.PI / 2;
  const thumb = add3(scale3(forward, -Math.sin(angleAtHand)), [0, Math.cos(angleAtHand), 0]);
  const orientation = forwardFor(side, thumb, near);
  const spec = {side, ...orientation, tone: toneFromSkin(cast.head.skin), size: MID_HAND_SIZE * (cast.armScale ?? 1), base: cast.seed};
  const closed = specHand({...spec, gesture: 'grip', put: {landmark: (sk) => LANDMARKS.grip(sk, 0.033), at: glass}});
  const unit = camUnit(cam, at), ground = project(at);
  const shoulderPx = shoulderPoint(cast, ground, unit, {view}, side === 'right' ? 'r' : 'l');
  const shoulder = local(dir * (shoulderPx[0] - ground[0]) / unit, (ground[1] - shoulderPx[1]) / unit);
  const bone = BONE * (cast.armScale ?? 1);
  const hanging = add3(shoulder, add3(scale3(forward, 0.025), [0, -bone * 1.985, 0]));
  const open = specHand({...spec, gesture: 'relaxed', wrist: closed.wrist});
  const fingers = blendHand(open, closed, grip);
  const [dx, dy, dz] = sub3(fingers.wrist, hanging);
  // Raise the wrist before advancing over the near edge. On withdrawal it clears the table before dropping.
  const wrist = add3(hanging, [dx * reach ** 1.5, dy * reach ** 0.7, dz * reach ** 1.5]);
  const hand = {...fingers, wrist};
  if (dist3(shoulder, hand.wrist) >= 2 * bone) throw new RangeError('Drinking wrist is out of reach at this table height');
  // At rest the elbow trails the wrist and the forearm hangs almost vertically.
  const pole = add3(scale3(forward, -0.75 + 1.3 * reach), add3([0, -1, 0], scale3(near, 0.18)));
  const elbow = elbowIK(shoulder, hand.wrist, pole, bone, bone);
  const arm: Arm = {to: project(hand.wrist), via: project(elbow), exact: true, noHand: true};
  const fig: Partial<FigPose> = side === 'right' ? {rArm: arm} : {lArm: arm};

  return {
    fig: {...fig, view, farArmUnder: true, roundedProfileChest: true}, ground, unit,
    arms: [{hand, elbow, handOnly: true}],
    props: [{id: 'glass' as const, frame: glassFrame}],
    contacts: {table: tableContact, bottom: sub3(glass, scale3(up, BOTTOM)), mouth, rim: add3(glass, fromGlassToRim), shoulder},
  };
};
