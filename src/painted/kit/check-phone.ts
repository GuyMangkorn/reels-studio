import {BONE, H, shoulderPoint, type Arm, type CastDef, type FigPose} from './cast';
import {EXPRESSIONS} from './expressions';
import type {HandSide} from './hand-gestures';
import {dist3, elbowIK, forwardFor, mid3, norm3, orientHand, specHand, toneFromSkin} from './hand-place';
import {frameOf} from './hand-props';
import {blendHand, macroSkeleton} from './hands';
import {CHIN, HEAD_SPAN} from './head';
import {MID_HAND_SIZE} from './mid-hands';
import {add3, DEG, scale3, smoothstep, sub3, type V3} from './space';
import {camPoint, camUnit, type YCam} from './ycam';

export const CHECK_PHONE = {
  id: 'pick-up-check-put-down-phone',
  duration: 3.4,
  tableHeight: 0.89,
  beats: {reach: 0.17, grip: 0.24, read: 0.43, lower: 0.62, table: 0.79, release: 0.85},
} as const;

export type CheckPhoneOptions = {
  cam: YCam;
  cast: CastDef;
  at: V3;
  /** The working hand faces the camera in profile. */
  side: HandSide;
  /** Tabletop height above the actor's ground, in metres. */
  tableHeight?: number;
  duration?: number;
  t: number;
};

const HAND_SIZE = MID_HAND_SIZE * 1.055;
const GRIP_SCALE = HAND_SIZE / 1.45;
const PHONE_HALF_THICKNESS = 0.004;
const TABLE_ANGLE = 42 * DEG;
const UP: V3 = [0, 1, 0];

/** A standing action for a fixed, level profile camera. Place the table's near edge
 *  through contacts.tableEdge, perpendicular to contacts.tableInward. The phone's
 *  lower end then overhangs for pickup.
 */
export const checkPhoneAt = ({
  cam, cast, at, side, t, tableHeight = CHECK_PHONE.tableHeight, duration = CHECK_PHONE.duration,
}: CheckPhoneOptions) => {
  if (!Number.isFinite(duration) || duration <= 0) throw new RangeError('Phone action duration must be positive');
  const u = t / duration, beats = CHECK_PHONE.beats;
  const lift = smoothstep(beats.grip, beats.read, u) - smoothstep(beats.lower, beats.table, u);
  const reach = smoothstep(0, beats.reach, u) - smoothstep(beats.release, 1, u);
  const grip = smoothstep(beats.reach, beats.grip, u) - smoothstep(beats.table, beats.release, u);
  const dir = side === 'right' ? 1 : -1;
  const forward: V3 = [dir * Math.cos(cam.yaw), 0, dir * Math.sin(cam.yaw)];
  const near: V3 = [-Math.sin(cam.yaw), 0, Math.cos(cam.yaw)];
  const local = (x: number, y: number, z = 0): V3 =>
    add3(at, add3(scale3(forward, x), add3([0, y, 0], scale3(near, z))));
  const project = (point: V3) => {
    const px = camPoint(cam, point);
    if (!px) throw new RangeError('Phone action is behind the near plane');
    return px;
  };

  const tableInward = add3(scale3(forward, Math.cos(TABLE_ANGLE)), scale3(near, Math.sin(TABLE_ANGLE)));
  const tableEdge = sub3(local(0.351, tableHeight, 0.06), scale3(tableInward, 0.01));
  const parked = local(0.351, tableHeight + PHONE_HALF_THICKNESS, 0.06);
  const reading = local(0.34, cast.height - 0.40, -0.08);
  const center = add3(parked, scale3(sub3(reading, parked), lift));
  const azimuth = TABLE_ANGLE - 85 * DEG * lift, tilt = 64 * DEG * lift;
  const longFlat = add3(scale3(forward, Math.cos(azimuth)), scale3(near, Math.sin(azimuth)));
  const upright = add3(scale3(longFlat, Math.cos(tilt)), scale3(UP, Math.sin(tilt)));
  const screen = add3(scale3(longFlat, -Math.sin(tilt)), scale3(UP, Math.cos(tilt)));
  // Cant the handset in its own plane as it rises, so the wrist follows the
  // forearm and the display still faces the actor.
  const cant = 30 * DEG * lift;
  const across = forwardFor(side, upright, scale3(screen, -1)).forward;
  const long = add3(scale3(upright, Math.cos(cant)), scale3(across, -Math.sin(cant)));
  const frame = frameOf(center, long, screen);

  const orientation = forwardFor(side, long, scale3(screen, -1));
  const spec = {side, ...orientation, size: HAND_SIZE, base: cast.seed, tone: toneFromSkin(cast.head.skin)};
  const gripping = specHand({...spec, gesture: 'hold-phone'});
  const sk = macroSkeleton(gripping);
  // Calibrated from the POV phone grip for this handset. Mirror the offset on the phone’s width axis.
  const alongPalm = add3(scale3(sk.toThumb, -0.004), scale3(sk.forward, 0.054));
  const acrossPhone = add3(scale3(frame.x, dir * 0.024), scale3(frame.y, 0.068));
  const gripCenter = add3(sk.palmCentre, scale3(add3(add3(alongPalm, scale3(screen, 0.017)), acrossPhone), GRIP_SCALE));
  const gripWrist = sub3(center, gripCenter);
  const open = specHand({...spec, gesture: 'relaxed', wrist: gripWrist});
  const thumb = {...gripping.thumb, cmc: 46, mcp: -22, ip: -22};
  const {index, middle, ring, little} = gripping.fingers;
  // Spread the fingers over the back of the handset and hook the edge lightly.
  const closed = {...gripping, wrist: gripWrist, thumb, fingers: {
    index: {...index, pip: 91, dip: 45},
    middle: {...middle, pip: 96, dip: 49},
    ring: {...ring, pip: 98, dip: 47},
    little: {...little, pip: 75, dip: 35},
  }};
  const fingers = blendHand(open, closed, grip);

  const ground = project(at), unit = camUnit(cam, at);
  const [sx, sy] = shoulderPoint(cast, ground, unit, {view: side}, side === 'right' ? 'r' : 'l');
  const shoulder = local(dir * (sx - ground[0]) / unit, (ground[1] - sy) / unit);
  const bone = BONE * (cast.armScale ?? 1);
  const hanging = add3(shoulder, add3(scale3(forward, 0.025), [0, -bone * 1.985, 0]));
  const [dx, dy, dz] = sub3(fingers.wrist, hanging);
  const wrist = add3(hanging, [dx * reach ** 1.5, dy * reach ** 0.65, dz * reach ** 1.5]);
  const restOrientation = forwardFor(side, forward, near);
  const relaxed = specHand({...spec, ...restOrientation, gesture: 'relaxed', wrist: hanging});
  const thumbAtReach = blendHand(relaxed, {...fingers, thumb}, reach).thumb;
  const handOrientation = orientHand(mid3(restOrientation.forward, orientation.forward, reach), mid3(restOrientation.back, orientation.back, reach));
  const hand = {...fingers, ...handOrientation, wrist, thumb: thumbAtReach};
  if (dist3(shoulder, wrist) >= 2 * bone) throw new RangeError('Phone wrist is out of reach at this table height');
  const pole = add3(scale3(forward, -0.75 + 1.3 * reach), add3([0, -1, 0], scale3(near, 0.65 * reach + 0.18)));
  const elbow = elbowIK(shoulder, wrist, pole, bone, bone);
  const arm: Arm = {to: project(wrist), via: project(elbow), exact: true, noHand: true};

  const hd = H * (cast.headScale ?? 1), k = hd / HEAD_SPAN;
  const eye = local(-0.08 * hd + 0.78 * k, cast.height - hd + (CHIN - 0.06) * k);
  const gaze = norm3(sub3(center, eye));
  const face = {...EXPRESSIONS.neutral, look: [0.65, -gaze[1]] as [number, number]};
  const fig: FigPose = {
    view: side, farArmUnder: true, roundedProfileChest: true, ...(side === 'right' ? {rArm: arm} : {lArm: arm}), face, headCock: dir * (14 - 7 * lift),
  };
  return {
    fig,
    ground, unit, arms: [{hand, elbow, handOnly: true}],
    props: [{id: 'phone' as const, frame}],
    contacts: {tableEdge, tableInward, table: parked, shoulder, eye},
  };
};
