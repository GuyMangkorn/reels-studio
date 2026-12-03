import {byAnchor} from '../../photo/kit/camera';
import {photoView} from '../../photo/kit/manifest';
import {stepBob} from '../../photo/kit/roll';
import {BBOX, ROLL_CONTACT} from './measures';

const BALL = photoView('dung-ball', 'front'), ROLL = photoView('beetle-dung-roll', 'side-R');
/** Ball centre in its PNG (bbox centre) and the bottom of its bbox (the floor contact). */
export const BALL_C = {x: BBOX.dungBall.x + BBOX.dungBall.w / 2, y: BBOX.dungBall.y + BBOX.dungBall.h / 2};
const BALL_BOTTOM = BBOX.dungBall.y + BBOX.dungBall.h - 1;

/** The rolling group: ball of diameter `d` (stage px) with its bbox bottom on `floor`; beetle body length `body`. */
export const rollingGroup = (opts: {d: number; body: number; floor: number}) => {
  const sBall = opts.d / BBOX.dungBall.w, sBeetle = opts.body / BBOX.beetleRoll.w, r = opts.d / 2;
  const cy = opts.floor - (BALL_BOTTOM - BALL_C.y) * sBall;
  /** Beetle placement at ball centre x `bx` and shot-local frame `l`; the hind-tarsus contact sits on the ball's circle. */
  const beetle = (bx: number, l: number, moving = true) => {
    const bob = moving ? stepBob(l) : 0;
    const contactY = opts.floor + bob - (ROLL.ground_y - ROLL_CONTACT.y) * sBeetle;
    const contactX = bx + Math.sqrt(Math.max(0, r * r - (contactY - cy) ** 2));
    return {...byAnchor(ROLL, sBeetle, ROLL_CONTACT, contactX, contactY), contact: {x: contactX, y: contactY}};
  };
  return {sBall, sBeetle, r, cy, beetle, ball: (bx: number) => byAnchor(BALL, sBall, BALL_C, bx, cy)};
};

