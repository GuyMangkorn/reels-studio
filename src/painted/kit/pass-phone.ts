import {BONE, H, shoulderPoint, type Arm, type CastDef, type FigPose} from './cast';
import {EXPRESSIONS} from './expressions';
import type {HandSide} from './hand-gestures';
import {dist3, elbowIK, forwardFor, mid3, norm3, orientHand, specHand, toneFromSkin} from './hand-place';
import {frameOf} from './hand-props';
import {blendHand} from './hands';
import {CHIN, HEAD_SPAN} from './head';
import {MID_HAND_SIZE} from './mid-hands';
import {add3, DEG, scale3, smoothstep, sub3, type V3} from './space';
import {camPoint, camUnit, type YCam} from './ycam';

export const PASS_PHONE = {
  id: 'give-receive-phone',
  duration: 3.2,
  spacing: 1.12,
  beats: {meet: 0.37, reach: 0.43, receive: 0.49, transfer: 0.51, releaseStart: 0.53, release: 0.59, carry: 0.86},
} as const;

export type PassPhoneOptions = {
  /** Fixed, level profile camera. Both people use the hands nearest the lens. */
  cam: YCam;
  giver: CastDef;
  receiver: CastDef;
  /** Ground midpoint between the two people, in metres. */
  at: V3;
  /** Direction from giver to receiver. */
  direction: 'left' | 'right';
  spacing?: number;
  duration?: number;
  t: number;
};

const CARRY_DISTANCE = 0.36;
const UP: V3 = [0, 1, 0];

/** Hand over one phone. Both hands grip the same stationary phone during the transfer hold. */
export const passPhoneAt = ({
  cam, giver, receiver, at, direction, spacing = PASS_PHONE.spacing, duration = PASS_PHONE.duration, t,
}: PassPhoneOptions) => {
  if (!Number.isFinite(duration) || duration <= 0) throw new RangeError('Phone handoff duration must be positive');
  if (!Number.isFinite(spacing) || spacing <= 2 * CARRY_DISTANCE) {
    throw new RangeError('Phone handoff spacing must be greater than 0.72 m');
  }
  const u = t / duration, beats = PASS_PHONE.beats;
  const dir = direction === 'right' ? 1 : -1;
  const forward: V3 = [dir * Math.cos(cam.yaw), 0, dir * Math.sin(cam.yaw)];
  const near: V3 = [-Math.sin(cam.yaw), 0, Math.cos(cam.yaw)];
  const local = (x: number, y: number, z = 0): V3 =>
    add3(at, add3(scale3(forward, x), add3([0, y, 0], scale3(near, z))));
  const project = (point: V3) => {
    const px = camPoint(cam, point);
    if (!px) throw new RangeError('Phone handoff is behind the near plane');
    return px;
  };

  const half = spacing / 2;
  const height = 0.9 * Math.min(giver.height, receiver.height) - 0.25;
  const offered = smoothstep(0.05, beats.meet, u);
  const carried = smoothstep(beats.release, beats.carry, u);
  const phoneCenter = (out: number, back: number) =>
    local((half - CARRY_DISTANCE) * (out + back - 1), height - 0.13 * (1 - out + back), 0.025);
  const phone = frameOf(phoneCenter(offered, carried), add3(forward, scale3(UP, 0.25)), add3(near, scale3(UP, 0.5)));
  const receiverReach = smoothstep(0.15, beats.reach, u);
  const giverReach = 1 - smoothstep(beats.release, 0.95, u);
  const receiverGrip = smoothstep(beats.reach, beats.receive, u);
  const giverGrip = 1 - smoothstep(beats.releaseStart, beats.release, u);

  const person = (cast: CastDef, sign: -1 | 1, reach: number, grip: number) => {
    const side: HandSide = dir * sign < 0 ? 'right' : 'left';
    const facing = scale3(forward, -sign);
    const groundWorld = local(sign * half, 0);
    const ground = project(groundWorld), unit = camUnit(cam, groundWorld);
    const [sx, sy] = shoulderPoint(cast, ground, unit, {view: side}, side === 'right' ? 'r' : 'l');
    const shoulder = local(sign * half + dir * (sx - ground[0]) / unit, (ground[1] - sy) / unit);
    const bone = BONE * (cast.armScale ?? 1);
    const hanging = add3(shoulder, add3(scale3(facing, 0.025), [0, -bone * 1.985, 0]));
    // Move between the parked grip and the common meeting point. A releasing
    // hand withdraws from that point while the other hand carries the phone.
    const target = sign === -1 ? phoneCenter(offered, 0) : phoneCenter(1, carried);
    const mirror = side === 'right' ? 1 : -1;
    const handForward = scale3(phone.y, -sign);
    const handBack = add3(scale3(phone.x, mirror * Math.cos(21.8 * DEG)), scale3(phone.z, -sign * Math.sin(21.8 * DEG)));
    // Fit on the 72 × 150 × 8 mm handset. Thumb and index come in from
    // opposite faces; the other three fingers stay outside the phone.
    const across = scale3(phone.x, mirror * 0.0649);
    const outward = scale3(phone.y, sign * (0.1287 + 0.037 * (1 - grip)));
    const depth = scale3(phone.z, sign * 0.0101);
    const gripWrist = add3(target, add3(across, add3(outward, depth)));
    const handSpec = {
      side, base: cast.seed + (sign === 1 ? 240 : 0), size: MID_HAND_SIZE, tone: toneFromSkin(cast.head.skin),
      forward: handForward, back: handBack, wrist: gripWrist,
    };
    const pinch = specHand({...handSpec, gesture: 'pinch'});
    const closed = {
      ...pinch,
      fingers: {
        index: {mcp: 33.5, pip: 60.3, dip: 61.4, abd: -46.1},
        middle: {mcp: 83, pip: 90, dip: 30},
        ring: {mcp: 87, pip: 93, dip: 25},
        little: {mcp: 91, pip: 96, dip: 24},
      },
      thumb: {cmc: 1.7, cmcAbd: 29.5, mcp: 26.4, ip: 50.2},
    };
    const open = specHand({...handSpec, gesture: 'relaxed'});
    const rest = forwardFor(side, facing, near);
    const turn = reach ** 0.64;
    const fingersForward = norm3(mid3(rest.forward, handForward, turn));
    const orientation = orientHand(fingersForward, mid3(rest.back, handBack, turn));
    const wrist = mid3(hanging, gripWrist, reach);
    const hand = {...blendHand(open, closed, smoothstep(0.15, 0.72, reach)), ...orientation, wrist};

    if (dist3(shoulder, wrist) >= 2 * bone) throw new RangeError(`Phone handoff wrist is out of reach for the ${sign === -1 ? 'giver' : 'receiver'}`);
    const relaxedPole = add3(scale3(facing, -0.7), add3([0, -1, 0], scale3(near, 0.25)));
    const holdPole = add3(scale3(fingersForward, -1.8), add3([0, -0.4, 0], scale3(near, 0.66)));
    const pole = mid3(relaxedPole, holdPole, reach);
    const elbow = elbowIK(shoulder, wrist, pole, bone, bone);
    const arm: Arm = {to: project(wrist), via: project(elbow), exact: true, noHand: true};
    const hd = H * (cast.headScale ?? 1), k = hd / HEAD_SPAN;
    const eye = local(sign * half - sign * (-0.08 * hd + 0.78 * k), cast.height - hd + (CHIN - 0.06) * k);
    const gaze = norm3(sub3(phone.o, eye));
    const face = {...EXPRESSIONS.neutral, look: [0.65, -gaze[1]] as [number, number]};
    const fig: FigPose = {
      view: side, ...(side === 'right' ? {rArm: arm} : {lArm: arm}),
      farArmUnder: true, roundedProfileChest: true, face, headCock: -sign * dir * (4 + 4 * reach),
    };
    return {
      ground, unit, fig, shoulder,
      arm: {hand, elbow, handOnly: true},
    };
  };

  const giving = person(giver, -1, giverReach, giverGrip);
  const receiving = person(receiver, 1, receiverReach, receiverGrip);
  return {
    giver: giving, receiver: receiving,
    arms: [giving.arm, receiving.arm],
    props: [{id: 'phone' as const, frame: phone}],
    owner: u < beats.transfer ? 'giver' as const : 'receiver' as const,
  };
};
