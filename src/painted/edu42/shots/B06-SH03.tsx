import type {ReactNode} from 'react';
import {paintFigureAt} from '../../kit/figure-at';
import {LANDMARKS} from '../../kit/hand-place';
import {Hands3D} from '../../kit/hand3d';
import {makePainter} from '../../kit/painter';
import type {Brush} from '../../BrushCanvas';
import type {V3} from '../../kit/space';
import {C, FAH} from '../looks';
import {rec} from '../measure';
import {cameraBetween, plate, smooth, span} from '../plate';
import {paintMug, paintSparkle} from '../props';
import {handArms, paintFootSet, paintSitUp, type SitHand} from '../situp';
import {MOUTH, MUG_DOWN} from './sit-hands';

// B06-SH03 (EDU-EP42-SCENE-R1, G1574-1731, 157 f): the ending (VD42-13). FOOT two-shot, (0.90, 0.70, 0.20) -> (0.60, 0.68, 0.20), yaw -90,
// f 1000, hy 700, slow ease-in-out through the hold. Ohm sits up in the red bag, eyes wide, frozen, his RIGHT hand clamped over his mouth to
// the last frame (from the P12 surprise_cover_mouth arm: kit 3D `relaxed` hand flat on the mouth, palm in, back to the lens, fingers across
// toward his left cheek). Fah kneels on his left (frame right) in profile facing him (kit P34 side, `happy`), leaning in to his ear, a soft
// sparkle; the half-full mug on the groundsheet at the B05 spot. **Staging deviation:** Fah's card at (-0.32, -0.16, -0.08), sitting back on
// her heels beside his hips (the sheet's (-0.10, 0, -0.05) put her 0.3 m nearer the lens than him and her head far above his ear).
const N = 157;
const NOOP = new Proxy({}, {get: () => () => undefined}) as Brush;
const cam = (f: number) => cameraBetween([0.90, 0.70, 0.20, -90, 1000, 700], [0.60, 0.68, 0.20, -90, 1000, 700], smooth(span(f, 0, N - 1)), 0.12);
const FAH_AT: V3 = [-0.32, -0.16, -0.08];
// fix batch 3 (user R3: the palm a little smaller): 0.85 of the kit size, the palm centre kept on the mouth
const CLAMP: SitHand = {gesture: 'relaxed', scale: 0.85, put: {landmark: LANDMARKS.palm, at: [MOUTH[0] + 0.05, MOUTH[1] + 0.005, MOUTH[2] - 0.01]}, f: [-1, 0.15, 0.05], b: [0.1, 0, 1]};
const paint = (p: Parameters<typeof paintSitUp>[0], f: number) => {
  const c = cam(f);
  paintFootSet(p, c, 52000);
  const out = paintSitUp(p, c, {face: 'shock', faceState: {eyes: 'wide', mouth: 'flat'}, t: f / 30 + 9.1, seed: 5201, r: CLAMP, rPole: [0.25, -1, 0.5], id: f === 0 ? 'B06-SH03 L0' : f === N - 1 ? 'B06-SH03 L156' : undefined});
  paintMug(p, c, 52400, MUG_DOWN, [0, 1, 0], 0.5);
  const fo = {at: FAH_AT, view: 'left' as const, pose: 'P34' as const, t: f / 30 + 1.7, seed: 4303, face: 'happy' as const, faceState: {mouth: 'smile' as const}, shadow: false as const, fig: {lean: -0.32}};
  const a0 = paintFigureAt(makePainter(NOOP, {t: 0, frame: 0}), c, FAH, fo), u0 = a0 ? (a0.chin - a0.headTop) / 0.425 : 0;
  // AN fix (batch 3): with the lean the pose's thigh targets left the arms hanging to the floor; both hands rest on her thighs in front of her
  const hands = a0 ? {rArm: {to: [a0.rShoulder[0] - 0.12 * u0, a0.rShoulder[1] + 0.34 * u0] as [number, number], via: [a0.rShoulder[0] + 0.02 * u0, a0.rShoulder[1] + 0.2 * u0] as [number, number], exact: true}, lArm: {to: [a0.lShoulder[0] - 0.14 * u0, a0.lShoulder[1] + 0.34 * u0] as [number, number], via: [a0.lShoulder[0], a0.lShoulder[1] + 0.2 * u0] as [number, number], exact: true}} : {};
  const a = paintFigureAt(p, c, FAH, {...fo, fig: {...fo.fig, ...hands}});
  if (a) {
    const px = a.chin - a.headTop;
    paintSparkle(p, 43240, [a.head[0] - 0.25 * px, a.chin - 0.2 * px], 0.15 * px, 3, f, 0.7);
    if (f === 0 || f === N - 1) rec(`B06-SH03 L${f}`, {'fah head x': Math.round(a.head[0]), 'fah head y': Math.round(a.head[1]), 'fah head px': Math.round(px), 'fah chin y': Math.round(a.chin), 'fah top y': Math.round(a.top)});
  }
  return out;
};
export const shot = {
  ...plate('B06-SH03', C.glow, (p, f) => { paint(p, f); }),
  Overlay: ({tl}: {tl: number}): ReactNode => {
    const f = Math.round(tl * 30), out = paint(makePainter(NOOP, {t: 0, frame: 0}), f);
    return out ? <Hands3D cam={cam(f)} arms={handArms(out.placed)} props={[]} /> : null;
  },
};
