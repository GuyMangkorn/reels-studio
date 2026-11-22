import type {Painter, Pt} from '../kit/painter';
import {PHONE_BOXES} from './phone';
import {mixPt, paintWallScribe, REST, scribeMouth, wallCam} from './wall';

// The "เป็นอะไร" bubble after the phone (B01-SH02 f58–70 slide, then bound to the wall camera; B01-SH03 fades it f80–88). Its resting place
// is a wall point beside the scribe's mouth (measured on the B01-SH02 f70 frame), so the cut to B01-SH03 keeps it on the same spot of the wall.

const NOOP = {brush: new Proxy({}, {get: () => () => undefined}), flat: () => undefined, layer: () => NOOP, inkStill: () => undefined, ink: () => undefined} as unknown as Painter;

/** B01-SH02 wall camera at shot-local L (view (762, 490) -> (722, 490), s 0.74 -> 0.77 over L 0–24, linear). */
export const b01sh02Cam = (L: number, frames = 24) => { const u = L / frames; return {view: [762 - 40 * u, 490] as Pt, s: 0.74 + 0.03 * u}; };
/** B01-SH03 wall camera at shot-local L (view (1240, 560) -> (1220, 600), s 1.30 -> 1.45 over L 0–28, linear). */
export const b01sh03Cam = (L: number, frames = 28) => { const u = L / frames; return {view: [1240 - 20 * u, 560 + 40 * u] as Pt, s: 1.3 + 0.15 * u}; };

/** Bubble size after the slide (screen px at s 0.77, the B01-SH02 f70 scale) and its gap to the mouth. */
const W = 240, H = 80, GAP = 46;
/** The bubble's resting box in WALL px: right edge GAP screen px left of the scribe's mouth at f70, centred 34 px above it. */
export const bubbleWallBox = (() => {
  const c = b01sh02Cam(22), xf = wallCam(c.view, c.s);
  const m = scribeMouth(paintWallScribe(NOOP, xf, {pose: REST, pen: 'ear'}));
  const sc: [number, number, number, number] = [m[0] - GAP - W, m[1] - 34 - H / 2, m[0] - GAP, m[1] - 34 + H / 2];
  const toWall = (q: Pt): Pt => [c.view[0] + (q[0] - 540) / c.s, c.view[1] + (q[1] - 490) / c.s];
  const a = toWall([sc[0], sc[1]]), b = toWall([sc[2], sc[3]]), mw = toWall(m);
  return {box: [a[0], a[1], b[0], b[1]] as [number, number, number, number], mouth: mw};
})();

/** Screen box and tail target of the bubble through wall camera (view, s). */
export const bubbleOnWall = (view: Pt, s: number) => {
  const xf = wallCam(view, s), [x0, y0, x1, y1] = bubbleWallBox.box, a = xf.pt([x0, y0]), b = xf.pt([x1, y1]);
  return {box: [a[0], a[1], b[0], b[1]] as [number, number, number, number], mouth: xf.pt(bubbleWallBox.mouth)};
};

/** The phone-spot box of the boss bubble on B01-SH01's last frame (picture push s 1.06 about (540, 560)). */
export const PHONE_SPOT: [number, number, number, number] = (() => {
  const [x0, y0, x1, y1] = PHONE_BOXES.bossBubble, s = 1.06, f = (x: number, y: number): Pt => [540 + (x - 540) * s, 560 + (y - 560) * s];
  const a = f(x0, y0), b = f(x1, y1);
  return [a[0], a[1], b[0], b[1]];
})();

export const mixBox = (a: readonly number[], b: readonly number[], u: number): [number, number, number, number] =>
  [0, 1, 2, 3].map((i) => a[i] + (b[i] - a[i]) * u) as [number, number, number, number];
export {mixPt};
