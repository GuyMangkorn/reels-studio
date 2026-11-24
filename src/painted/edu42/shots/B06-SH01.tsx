import {paintFigureAt} from '../../kit/figure-at';
import {ell, washAt} from '../../kit/draw';
import {makePainter} from '../../kit/painter';
import type {Brush} from '../../BrushCanvas';
import type {V3} from '../../kit/space';
import {camUnit} from '../../kit/ycam';
import {paintDoorBags, paintDoorSet} from '../door';
import {C, FAH} from '../looks';
import {rec} from '../measure';
import {cameraBetween, plate, smooth, span} from '../plate';
import {paintSparkle, paintToothbrushPx, paintTowelPx} from '../props';

// B06-SH01 (EDU-EP42-SCENE-R1, G1453-1519, 66 f): Fah back in the doorway. DOOR, (0.10, 0.55, 0.85) -> (0.10, 0.55, 0.55), yaw 0, f 1000,
// hy 780, ease-in-out. Fah kneels in the open doorway at (0.10, 0, -0.62) facing in (kit P34 front, `happy`), backlit by the mist and sun,
// cream towel over her LEFT shoulder (screen right), toothbrush upright in her RIGHT fist (screen left) at her chest; a minty sparkle on her
// teeth from L17 (brighter, not fading). The cup is not with her. Ohm's red bag in the near lower frame.
const N = 66;
const NOOP = new Proxy({}, {get: () => () => undefined}) as Brush;
const AT: V3 = [0.10, 0, -0.62];
export const shot = plate('B06-SH01', C.glow, (p, f) => {
  const c = cameraBetween([0.10, 0.55, 0.85, 0, 1000, 780], [0.10, 0.55, 0.55, 0, 1000, 780], smooth(span(f, 0, N - 1)), 0.12);
  paintDoorSet(p, c, {zip: 1, open: 1, f: f + 600, seed: 48000});
  const u = camUnit(c, AT);
  const o = {at: AT, view: 'front' as const, pose: 'P34' as const, t: f / 30 + 3, seed: 4302, face: 'happy' as const, faceState: {mouth: 'grin' as const}, shadow: false as const, tint: {to: '#8a5a3a', u: 0.12}};
  const a0 = paintFigureAt(makePainter(NOOP, {t: 0, frame: 0}), c, FAH, o);
  if (a0) {
    // RIGHT arm (screen left): fist at the chest holding the brush up, elbow down beside the ribs; LEFT arm (screen right) hangs on the thigh
    const rTo: [number, number] = [a0.rShoulder[0] + 0.07 * u, a0.rShoulder[1] + 0.2 * u], rVia: [number, number] = [a0.rShoulder[0] - 0.04 * u, a0.rShoulder[1] + 0.2 * u];
    const a = paintFigureAt(p, c, FAH, {...o, fig: {rArm: {to: rTo, via: rVia, exact: true}}});
    if (a) {
      paintTowelPx(p, 43200, a.lShoulder, [(a.lShoulder[0] + a.rShoulder[0]) / 2, (a.lShoulder[1] + a.rShoulder[1]) / 2], u); // fix batch 2: draped cloth
      paintToothbrushPx(p, 43210, a.rHand, u, 0.15);
      // back light: a warm rim round the head and shoulders from the bright doorway
      washAt(p, 43220, '#fff3cf', 70, ell(a.head[0], a.head[1] - 0.02 * u, 0.2 * u, 0.22 * u, 18), 0.6, 0.3);
      // fix batch 1: the kit `grin` (white upper teeth) instead of the closed D smile; the sparkle sits on the teeth strip. Head units: top
      // -1.17 K, chin +1.22 K about the head centre (kit head.ts CHIN), the grin's teeth measured at +0.15 K below the head centre (L40: 480 px), x +-0.3 K.
      const px = a.chin - a.headTop, K = px / 2.39, teeth: [number, number] = [a.head[0], a.head[1] + 0.15 * K];
      // fix batch 2: on from L17 (G1470) at full count, ring 0.14 -> 0.2 K, twinkles 0.75 -> 1.3
      if (f >= 17) paintSparkle(p, 43230, [teeth[0], teeth[1] - 0.01 * K], 0.2 * K, 3, f, 1.3);
      if (f === 0 || f === 40 || f === N - 1) rec(`B06-SH01 L${f}`, {'fah top y': Math.round(a.top), 'fah bottom y': Math.round(a.bottom), 'fah px': Math.round(a.bottom - a.top), 'fah head px': Math.round(px), 'fah chin y': Math.round(a.chin), 'head y': Math.round(a.head[1]), 'head top y': Math.round(a.headTop), 'teeth y': Math.round(teeth[1]), 'K': Math.round(K)});
    }
  }
  paintDoorBags(p, c, 48100);
});
