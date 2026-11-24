import type {ReactNode} from 'react';
import {Hands3D} from '../../kit/hand3d';
import {makePainter} from '../../kit/painter';
import type {Brush} from '../../BrushCanvas';
import type {V3} from '../../kit/space';
import {camPoint, camUnit} from '../../kit/ycam';
import {C} from '../looks';
import {rec} from '../measure';
import {cameraBetween, plate, slide, smooth, span} from '../plate';
import {MUG, paintMug, paintPour, paintThermosHeld} from '../props';
import {MOUTH_UP, handArms, paintFootSet, paintSitUp, sitPt} from '../situp';
import {H, MUG_DOWN, gripAt, gripCentre, sideDir} from './sit-hands';

// B05-SH03 (EDU-EP42-SCENE-R1, G1235-1316, 81 f): "black coffee, then: cover it up" (VD42-11). FOOT, (0.65, 0.62, 0.25) -> (0.55, 0.62, 0.30),
// yaw -90, f 1000, hy 700, ease-in-out. Ohm holds the dented enamel mug in his LEFT fist (screen right) and the steel thermos in his RIGHT
// (screen left); L0-L5 both come up; L5-L27 he tips the thermos in over the mug (spout down at L9) and the black coffee rises 0 -> half
// (stream L8-L26); L27-L33 the thermos comes back upright and rests on his lap; L35-L43 the mug up to his lips, a confident sip L43-L49 (the mug
// tilted toward him), "ah" L49-L54; L54-L79 he sets it down half-full on the groundsheet in front of his left hip (MUG_DOWN), touching at L79.
// No cloud, no wisp, no grimace. Hands: kit 3D five-finger (close shot); the props are painted on the canvas behind the fingers.
const N = 81, MR = MUG.r, TR = 0.04;
const add3 = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const NOOP = new Proxy({}, {get: () => () => undefined}) as Brush;
const cam = (f: number) => cameraBetween([0.65, 0.62, 0.25, -90, 1000, 700], [0.55, 0.62, 0.30, -90, 1000, 700], smooth(span(f, 0, N - 1)), 0.12);
const MUG_POUR: V3 = sitPt(H, 0.32, 0.36, -0.1), MUG_LOW: V3 = sitPt(H, 0.26, 0.24, -0.12), MUG_SIP: V3 = sitPt(H, 0.2, MOUTH_UP - 0.07, 0.0);
const MUG_REST: V3 = [MUG_DOWN[0], MUG_DOWN[1] + MUG.h * 0.5, MUG_DOWN[2]];
const TH_POUR: V3 = sitPt(H, 0.3, 0.52, 0.1), TH_LOW: V3 = sitPt(H, 0.24, 0.3, 0.14), TH_LAP: V3 = sitPt(H, 0.3, 0.3, 0.16);
/** Per-frame staging: grip centres (world), thermos tilt (rad, top inward), mug tilt toward the face (rad), coffee level 0..1. */
const stage = (f: number) => {
  const up = smooth(span(f, 0, 5)), tilt = 1.75 * smooth(span(f, 5, 9)) * (1 - smooth(span(f, 26, 31)));
  const sip = smooth(span(f, 35, 43)) * (1 - smooth(span(f, 50, 58))), down = smooth(span(f, 56, 79));
  let mug = slide(MUG_LOW, MUG_POUR, up);
  if (f >= 35) mug = f < 56 ? slide(MUG_POUR, MUG_SIP, sip) : slide(slide(MUG_POUR, MUG_SIP, sip), MUG_REST, down);
  const th = f < 27 ? slide(TH_LOW, TH_POUR, up) : slide(TH_POUR, TH_LAP, smooth(span(f, 27, 33)));
  const level = 0.5 * smooth(span(f, 8, 26)), mugTilt = 0.6 * smooth(span(f, 41, 45)) * (1 - smooth(span(f, 48, 52)));
  return {mug, th, tilt, level, mugTilt, pouring: f >= 8 && f <= 26};
};
const paint = (p: Parameters<typeof paintSitUp>[0], f: number) => {
  const c = cam(f), s = stage(f);
  paintFootSet(p, c, 52000);
  const ah = f >= 49 && f < 54, sipping = f >= 43 && f < 49;
  const out = paintSitUp(p, c, {
    face: ah ? 'happy' : 'smug', faceState: sipping ? {mouth: 'flat' as const, eyes: 'half' as const} : ah ? {mouth: 'gape' as const, eyes: 'shut' as const} : {mouth: 'flat' as const}, t: f / 30 + 4.1, seed: 5201,
    r: gripAt(s.th, TR, s.tilt), l: gripAt(s.mug, MR, -0.25), rPole: [0.6, -1, 0.2], lPole: [0.7, -0.9, -0.1],
    id: f === 0 ? 'B05-SH03 L0' : f === N - 1 ? 'B05-SH03 L80' : undefined,
  });
  if (!out) return null;
  const [r, l] = out.placed, mc = gripCentre(l, MR), tc = gripCentre(r, TR);
  const mugAx = sideDir(out.body, 'left', [0, Math.cos(s.mugTilt), -Math.sin(s.mugTilt)]), base: V3 = [mc[0] - mugAx[0] * MUG.h * 0.5, mc[1] - mugAx[1] * MUG.h * 0.5, mc[2] - mugAx[2] * MUG.h * 0.5];
  const thAx = sideDir(out.body, 'right', [-Math.sin(s.tilt), Math.cos(s.tilt), 0]);
  const spout = paintThermosHeld(p, c, 52300, tc, thAx, s.tilt > 0.6);
  // fix batch 1: the pour leaves the lower lip of the thermos mouth along its axis and lands on the coffee surface behind the near wall
  const lip = camPoint(c, add3(add3(tc, thAx, 0.14), [0, -1, 0], 0.03)), ax2 = camPoint(c, add3(tc, thAx, 0.24)), mouth = camPoint(c, add3(tc, thAx, 0.14));
  const lv = camPoint(c, [base[0] + mugAx[0] * MUG.h * Math.max(0.1, s.level), base[1] + mugAx[1] * MUG.h * Math.max(0.1, s.level), base[2] + mugAx[2] * MUG.h * Math.max(0.1, s.level)]);
  const pour = s.pouring && spout && lip && ax2 && mouth && lv ? () => paintPour(p, 52500, lip, lv, Math.max(3, 0.013 * camUnit(c, base)), [ax2[0] - mouth[0], ax2[1] - mouth[1]], f) : undefined;
  paintMug(p, c, 52400, base, mugAx, s.level, false, pour);
  if (pour && (f === 10 || f === 16 || f === 22) && lip && lv) rec(`B05-SH03 L${f}`, {'pour lip w px': +Math.max(3, 0.013 * camUnit(c, base)).toFixed(1), 'pour drop px': Math.round(lv[1] - lip[1]), 'pour run px': Math.round(lv[0] - lip[0])});
  if (f === 79 || f === 26) rec(`B05-SH03 L${f}`, {'mug base y (m)': +base[1].toFixed(3), 'level': +s.level.toFixed(2)});
  return out;
};
export const shot = {
  ...plate('B05-SH03', C.glow, (p, f) => { paint(p, f); }),
  Overlay: ({tl}: {tl: number}): ReactNode => {
    const f = Math.round(tl * 30), out = paint(makePainter(NOOP, {t: 0, frame: 0}), f);
    return out ? <Hands3D cam={cam(f)} arms={handArms(out.placed)} props={[]} /> : null;
  },
};
