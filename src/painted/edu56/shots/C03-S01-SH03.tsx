// EDU-EP56-LONG C03-S01-SH03 [4811, 4886), SET02-E, Z3, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C03-S01-SH03.md).
// Fix R2 (B2-06, VD56-19): SET02-E is now behind Jo OUTSIDE the front glass: the bubble's top arc, hatch and lamp cross the top of the frame
// and the right edge runs down the right third; the one cool rectangular-ish glow is in open water outside the silhouette. Jo at `J-BACK`,
// back view (`pointGlass56`): the RIGHT arm rises f0-6 from the shoulder to point at it, the LEFT palm flat on the back glass; the glow
// glints at f47 (cue -b). Push z 1.85 -> 1.78. L038. C04-S03-SH01 repeats this framing.
import {washAt} from '../../kit/draw';
import {mixColor, type Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint} from '../../kit/ycam';
import {bubbleOf, J_BACK, logDisc, paintBubbleBack, paintBubbleFront, SET02, silhouetteGap} from '../bubble';
import {jo, JO_TEE, paintHalo} from '../cast56';
import {paintParticles, paintWater, ZONES} from '../column';
import {paintGlowField, type Field} from '../creatures-c0203';
import {paintPosed56, pointGlass56} from '../poses56';
import {bump, easeIO, easeOut, mix, seg, type Pic56} from '../shots56';

const N = 75;
/** The one rectangular-ish glow (VD56-19: outside the silhouette by >= 40 px) and the palm's point on the back glass. */
export const AIM_E: V3 = [3.25, 1.05, -4];
/** Measured: at (-0.35, 0.50) the hand drew beside his cheek, so it is lower and further out, clear of the torso (reach 0.41 m). */
const PALM: V3 = [-0.62, 0.22, -0.95];
const FIELD_E: Field = {ref: SET02.E, x: [-40, 1960], y: [20, 1060], d: [4, 18], layer: 'all'};

export const shot = (local: number): Pic56 => {
  const t = local / 30, z = ZONES.Z3, c = {...SET02.E, z: mix(1.85, 1.78, easeIO(local / (N - 1)))};
  const k = seg(local, 0, 6, easeOut), tink = bump(local, 47, 6), look = bubbleOf('Z3', {glassOp: 70});
  return {paper: z.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintWater(p, z);
    paintParticles(p, c, z, {n: 90, t, box: [[-6, -4, -12], [6, 4, -1.3]]});
    paintGlowField(p, c, t, {field: FIELD_E, n: 70});
    // the one cool rectangular glow: halo, a pale rounded rectangle, a slow breath and the glint at f47
    const g = camPoint(c, AIM_E, 0.1);
    if (g) {
      const w = 22, h = 34, br = 0.85 + 0.15 * Math.sin(t * 3) + 0.4 * tink;
      paintHalo(p, 57200, g, 70 * br, '#9fdcff', 140 * Math.min(1, br), 5, 1.1);
      const rr: Pt[] = [[-w, -h + 6], [-w + 6, -h], [w - 6, -h], [w, -h + 6], [w, h - 6], [w - 6, h], [-w + 6, h], [-w, h - 6]].map(([x, y]) => [g[0] + x, g[1] + y]);
      washAt(p, 57210, mixColor('#bfe9ff', '#ffffff', 0.4 * tink), 235, rr, 0.02, 0.02);
      if (tink > 0.05) washAt(p, 57211, '#ffffff', 200 * tink, [[g[0] - 4, g[1] - 60 * tink], [g[0] + 4, g[1] - 60 * tink], [g[0] + 4, g[1] + 60 * tink], [g[0] - 4, g[1] + 60 * tink]], 0.02, 0.02);
      log({glow: g.map(Math.round), glowGap: Math.round(silhouetteGap(c, [g[0] - w, g[1] - h, g[0] + w, g[1] + h]))});
    }
    logDisc(log, paintBubbleBack(p, c, look));
    // a lighter patch of water beside his shoulder so the near-black tee keeps its outline (LF56-03 does the same)
    paintHalo(p, 56060, [720, 640], 320, '#3f5c9a', 80, 5);
    const pl = {c, def: jo(JO_TEE.black), at: J_BACK};
    paintPosed56(p, pl, pointGlass56(pl, {aim: AIM_E, palm: PALM, k}), {face: 'happy', S: 56070, t, tint: {to: '#0b1024', u: 0.16}}, log);
    paintBubbleFront(p, c, look);
    return {...L, k: Math.round(k * 100) / 100, camZ: Math.round(c.z * 100) / 100};
  }};
};
