import {paintFigureAt} from '../../kit/figure-at';
import {makePainter} from '../../kit/painter';
import type {Brush} from '../../BrushCanvas';
import type {V3} from '../../kit/space';
import {camPoint, camUnit} from '../../kit/ycam';
import {doorArch, paintDoorBags, paintDoorSet, paintReachHand} from '../door';
import {C, FAH} from '../looks';
import {rec} from '../measure';
import {cameraBetween, mix, plate, smooth, span} from '../plate';
import {paintCupPx} from '../props';

// B03-SH03 (EDU-EP42-SCENE-R1, G661-681, 20 f): the escape (zip). DOOR, (0.05, 0.50, 0.90) -> (0.15, 0.50, 0.85), yaw 0 -> -8, f 950, hy 780.
// Built as the accepted A06 fallback (`new: crawl-out`, two keys): key 1 L0-L8 Fah kneeling at the door (kit P34 kneel, back view), her LEFT
// hand (screen left in the back view) running the zip pull up and round the arch, the cup in her RIGHT hand at her hip; L8-L9 she pitches
// forward through the opening flap (lowered, leaning); key 2 from L10 she is gone, the flap dropping outward to L19, gold light and mist pouring
// in. Ohm's RIGHT mitten hand reaches after her from the frame's left edge L12-L19, a beat late.
const N = 20;
const NOOP = new Proxy({}, {get: () => () => undefined}) as Brush;
export const cam = (f: number) => cameraBetween([0.05, 0.50, 0.90, 0, 950, 780], [0.15, 0.50, 0.85, -8, 950, 780], smooth(span(f, 0, N - 1)), 0.12);
// sitting back on her heels (card 0.18 m low; the knees are behind Ohm's bag edge): the tent wall is only about 0.9 m high at the door
const AT: V3 = [0.10, -0.18, -0.5];
export const shot = plate('B03-SH03', C.glow, (p, f) => {
  const c = cam(f), zip = smooth(span(f, 0, 8)), open = f < 8 ? 0 : mix(0, 0.35, span(f, 8, 10)) + 0.65 * smooth(span(f, 10, 19));
  const door = paintDoorSet(p, c, {zip, open, f, seed: 48000});
  if (f < 10) {
    // L8-L9: she pitches forward and down through the flap (the card moves 0.2 m out and drops 0.15 m; the fallback's in-between)
    const go = span(f, 7.5, 9.5), at: V3 = [AT[0], -0.15 * go, AT[2] - 0.22 * go];
    const arch = doorArch(), pull = camPoint(c, arch[Math.round(zip * (arch.length - 1))]), u = camUnit(c, at);
    const o = {at, view: 'back' as const, pose: 'P34' as const, t: f / 30, seed: 4301, face: 'worried' as const, shadow: false as const, fig: {headYaw: 0, bend: 0.35 * go}};
    const a0 = paintFigureAt(makePainter(NOOP, {t: 0, frame: 0}), c, FAH, o);
    if (a0 && pull) {
      // AN: left arm up to the pull (screen left in the back view: the character's left), elbow out and down; right arm down at the hip with the cup
      const lTo: [number, number] = go > 0 ? [mix(pull[0], a0.lShoulder[0] - 0.05 * u, go), mix(pull[1], a0.lShoulder[1] + 0.1 * u, go)] : [pull[0] + 0.01 * u, pull[1] + 0.03 * u];
      const lVia: [number, number] = [(a0.lShoulder[0] + lTo[0]) / 2 - 0.08 * u, (a0.lShoulder[1] + lTo[1]) / 2 + 0.06 * u];
      const rTo: [number, number] = [a0.rShoulder[0] + 0.1 * u, a0.rShoulder[1] + 0.42 * u], rVia: [number, number] = [a0.rShoulder[0] + 0.12 * u, a0.rShoulder[1] + 0.22 * u];
      const a = paintFigureAt(p, c, FAH, {...o, fig: {...o.fig, lArm: {to: lTo, via: lVia, exact: true}, rArm: {to: rTo, via: rVia, exact: true}}});
      if (a) {
        paintCupPx(p, 43100, [a.rHand[0] + 0.01 * u, a.rHand[1] - 0.01 * u], u);
        if (f === 0) rec('B03-SH03 L0', {'fah top y': Math.round(a.top), 'fah bottom y': Math.round(a.bottom), 'fah px': Math.round(a.bottom - a.top), 'cup x': Math.round(a.rHand[0]), 'cup y': Math.round(a.rHand[1]), 'door x0': Math.round(Math.min(...door.map((q) => q[0]))), 'door x1': Math.round(Math.max(...door.map((q) => q[0])))});
      }
    }
  }
  paintDoorBags(p, c, 48100);
  paintReachHand(p, c, 48200, smooth(span(f, 12, 19)));
});
