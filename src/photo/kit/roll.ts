import {EASE, sample, type Track} from './camera';

/**
 * Rolling ball and its pusher (Boss build list 5; NAT-EP01 B11-SH02, B12). Pure functions of the shot-local frame.
 * A ball of radius r moving along the floor turns by dx / r radians (clockwise on screen = positive CSS degrees), so a ball
 * rolling left turns counter-clockwise. The beetle keeps a fixed offset from the ball (its hind-tarsus contact on the ball's
 * equator) and bobs 2-3 px at 6 Hz so a static cutout reads as walking.
 */
export type BallPath = {x: Track | number; y: number; r: number};
export const ballState = (path: BallPath, frame: number): {x: number; y: number; rotDeg: number} => {
  const x = sample(path.x, frame), x0 = sample(path.x, 0);
  return {x, y: path.y, rotDeg: (((x - x0) / path.r) * 180) / Math.PI};
};

/** Step bob in stage px (amplitude `amp` either side, default 1.25 = 2.5 px peak to peak) at `hz` (default 6). */
export const stepBob = (frame: number, hz = 6, amp = 1.25, fps = 30): number => amp * Math.sin((2 * Math.PI * hz * frame) / fps);

/** Distance between a contact point and the ball's circle (0 = touching; + = gap, - = overlap). */
export const contactGap = (ball: {x: number; y: number; r: number}, contact: {x: number; y: number}): number =>
  Math.hypot(contact.x - ball.x, contact.y - ball.y) - ball.r;

/** Dotted path of B11-SH02: head position (stage x) as it draws from `x0` toward `target` over [from, until), then follows. */
export const pathHead = (frame: number, from: number, until: number, x0: number, target: number): number => {
  const u = Math.min(1, Math.max(0, (frame - from) / Math.max(1, until - from)));
  return x0 + (target - x0) * EASE.easeInOutQuad(u);
};

/** Rotation in CSS degrees of a ball that rolled from stage x `x0` to `x` (radius r): clockwise positive, so rolling left turns it counter-clockwise. */
export const rollDeg = (x: number, x0: number, r: number): number => (((x - x0) / r) * 180) / Math.PI;
