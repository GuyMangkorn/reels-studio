import {createElement} from 'react';
import {hardFill, ell} from '../../kit/draw';
import {ramp, type Painter, type Pt} from '../../kit/painter';
import {POSES} from '../cast';
import {paintFlake, type FlakeOut} from '../flake';
import {MEASURE} from '../measure';
import {MODERN} from '../phone';
import {Bubble} from '../overlay35';
import {defineEp35Plate} from '../plate';
import {EG, type Xf} from '../style';
import {addPose, EAR, flakeRest, idle, mixPose, paintCrew, paintStandOnly, paintWallGround, paintWallScribe, reachPen, REST, STAND, wallCam, WRITE, type ScribeState} from '../wall';
import {b01sh03Cam, bubbleOnWall} from '../wall-bubble';

// SCENES-R1.7. The scribe lifts the reed, the flake lands at f85, and row 1 writes from f88.

const NOOP = {brush: new Proxy({}, {get: () => () => undefined}), flat: () => undefined, layer: () => NOOP, inkStill: () => undefined, ink: () => undefined} as unknown as Painter;

/** Flake drop offset (wall px above its rest) and vertical squash at scene frame f. */
const flakeFall = (f: number): {dy: number; sy: number} => {
  if (f < 79) return {dy: Infinity, sy: 1};
  if (f < 85) { const k = (f - 79) / 6; return {dy: 560 * (1 - k * k), sy: 1}; }
  return {dy: 0, sy: f === 85 ? 0.8 : f === 86 ? 0.92 : 1};
};
/** Write-on progress of row 1 (f93–104, linear). */
const writeU = (f: number) => Math.max(0, Math.min(1, (f - 93) / 11));

const flakeOpts = (xf: Xf, f: number) => {
  const r = flakeRest(), c = xf.pt([r.cx, r.cy]);
  return {cx: c[0], cy: c[1], w: STAND.w * xf.k, rows: f >= 93 ? 1 : 0, blackU: f >= 93 ? Math.max(0.002, writeU(f)) : undefined, allRows: false, id: 9, edge: true};
};
/** The pen-tip target at f: the ink tip while writing, the row's first stroke otherwise (a dry flake pass). */
const inkTip = (xf: Xf, f: number): Pt => {
  const o = flakeOpts(xf, Math.max(93, f));
  return paintFlake(NOOP, {...o, rows: 1, blackU: Math.max(0.002, writeU(Math.max(93, f)))}).blackTip ?? [o.cx, o.cy];
};

const writingPose = (f: number) => ({
  ...WRITE,
  a: {...WRITE.a, handF: -64 + 46 * ramp(f, 93, 99)},
});
const writingReach = (xf: Xf, f: number, target: Pt) => reachPen(NOOP, xf, writingPose(f), target, 'plain', 0.025).pose;

const scribeAt = (xf: Xf, f: number): ScribeState => {
  if (f < 79) return {pose: mixPose(REST, EAR, ramp(f, 76, 79)), pen: 'ear'};
  if (f < 83) return {pose: EAR, pen: 'hand'};
  if (f < 93) {
    const ink = inkTip(xf, 93);
    const touch = writingReach(xf, 93, ink);
    const hover = writingReach(xf, 93, [ink[0] + 6, ink[1] - 14]);
    // the fist drops to the waist first (f83–86, never past the eyes), then reaches for the flake (f86–91)
    const down = mixPose(EAR, hover, 0);
    down.a = {...down.a, armF: -15, foreF: 105, handF: 0};
    return {pose: f < 86 ? mixPose(EAR, down, ramp(f, 83, 86)) : f < 91 ? mixPose(down, hover, ramp(f, 86, 91)) : mixPose(hover, touch, (f - 90) / 3), pen: 'hand'};
  }
  return {pose: writingReach(xf, f, inkTip(xf, f)), pen: 'hand'};
};

export const paintB01SH03 = (p: Painter, L: number) => {
  const f = 76 + L, c = b01sh03Cam(L, 30), xf = wallCam(c.view, c.s);
  paintWallGround(p, xf);
  paintCrew(p, xf, {pose: (i) => addPose(POSES.stand, idle(L + 25, i))});
  paintStandOnly(p, xf);
  // the hero flake: falling, squashed on landing, then written
  const fall = flakeFall(f);
  let fl: FlakeOut | undefined;
  if (Number.isFinite(fall.dy)) {
    const o = flakeOpts(xf, f), r = flakeRest(), bottom = xf.pt([r.cx, r.bottom]);
    p.brush.push();
    p.brush.translate(bottom[0], bottom[1]); p.brush.scale(1, fall.sy); p.brush.translate(-bottom[0], -bottom[1]);
    p.brush.translate(0, -fall.dy * xf.k);
    fl = paintFlake(p, o);
    p.brush.pop();
    if (f >= 85) MEASURE['B01-SH03-flake'] = {frame: f, bottom: Math.round(fl.box[3] * fall.sy + bottom[1] * (1 - fall.sy)), standTop: Math.round(xf.pt([r.cx, r.bottom])[1]), sy: fall.sy, w: Math.round(fl.box[2] - fl.box[0])};
  }
  // Dust puff at the flake's feet, f87–98: six small plaster puffs spreading out and fading
  if (f >= 87 && f < 98) {
    const r = flakeRest(), b = xf.pt([r.cx, r.bottom]), k = (f - 87) / 11, q = p.layer(1 - k, 0);
    for (let i = 0; i < 6; i++) {
      const s = i < 3 ? -1 : 1, d = (18 + 10 * (i % 3)) * (0.4 + k) * xf.k, rr = (5 + 2 * (i % 3)) * (0.6 + k) * xf.k;
      hardFill(q, 37200 + i, '#e6d6b4', ell(b[0] + s * (STAND.w * 0.45 * xf.k + d), b[1] - 4 * xf.k - 10 * k * xf.k * (1 + (i % 3)), rr, rr * 0.8, 10));
    }
  }
  const st = scribeAt(xf, f);
  const sc = paintWallScribe(p, xf, st, 'B01-SH03-SCRIBE');
  if (st.pen !== 'hand') return;
  const tip = sc.at('pen', [0, 120 * 0.7]);
  const hand = sc.pivots.handF;
  MEASURE['B01-SH03-pen'] = {frame: f, tipX: Math.round(tip[0]), tipY: Math.round(tip[1]), handY: Math.round(hand[1]), inkTip: fl?.blackTip ? fl.blackTip.map(Math.round).join(',') : 'none',
    tipToInk: fl?.blackTip ? Number(Math.hypot(tip[0] - fl.blackTip[0], tip[1] - fl.blackTip[1]).toFixed(2)) : -1};
};

export default defineEp35Plate('B01-SH03', {
  paper: EG.ground,
  paint: paintB01SH03,
  overlay: (L) => {
    const f = 76 + L, a = 1 - ramp(f, 85, 93);
    if (a <= 0) return null;
    const c = b01sh03Cam(L, 30), b = bubbleOnWall(c.view, c.s), sc = (b.box[3] - b.box[1]) / 85;
    return createElement(Bubble, {box: b.box, text: 'เป็นอะไร', fill: MODERN.grey, color: MODERN.ink, r: 36 * sc, opacity: a,
      tail: {to: [b.box[2] + (b.mouth[0] - b.box[2]) * 0.75, b.box[3] - 20 * sc + (b.mouth[1] - b.box[3] + 20 * sc) * 0.75], w: 30 * sc}});
  },
});
