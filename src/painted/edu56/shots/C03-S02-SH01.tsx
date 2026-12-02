// EDU-EP56-LONG C03-S02-SH01 [5304, 5505), SET02-C, Z3, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C03-S02-SH01.md).
// Boss G06 (30 Nov 2026). L042: a barreleye (A4 `paintBarreleye`, 0.15 m at z 1.75 as the brief's carry-over, drawn 1.4x, about 340 px, F19) glides left
// to right outside the glass, a little below Jo's chin so his face stays clear; the dome reads by f48, the green barrel eyes roll up at
// f138 and back by f158. Jo stands at J-STAND behind the glass, P01, neutral, then surprised from f40, his eyes following the fish.
// Camera trucks x -0.15 -> 0.15 with the fish. Also exports the C03-S02 Z3 helpers (`z3Water`, `joRim`, `joFace`) for SH02-SH07.
import {bubbleOf, J_STAND, logDisc, paintBubbleBack, paintBubbleFront, SET02} from '../bubble';
import {figure56, h01, jo, JO_TEE, paintHalo} from '../cast56';
import {paintGlow, paintParticles, paintWater, ZONES} from '../column';
import {paintBarreleye} from '../creatures-c0203';
import type {FaceState} from '../../kit/head';
import {EXPRESSIONS, type ExpressionId} from '../../kit/expressions';
import type {Painter, Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {easeIO, mix, seg, type Pic56} from '../shots56';

const N = 201;
/** Jo's lean mark for SET02-A (SH02-SH05): between J-STAND and J-GLASS, so his head clears the hatch and the frame top on the push. */
export const J_LEAN: V3 = [-0.35, -0.85, 0.4];
/** Z3 bubble glass (the zone keys). */
export const LOOK_Z3 = bubbleOf('Z3');
/** SET02-A with Jo at J-LEAN / J-STAND: the sheen crescent moved to the upper right, off his face and hair (VD56-02). */
export const LOOK_Z3A = bubbleOf('Z3', {sheenFrom: 298, sheenTo: 336});
/** Jo's Z3 grade (Film SP-B-Z3 / LF56-03: pulled toward the zone's deep blue). */
export const TINT_Z3 = {to: '#0b1024', u: 0.22};

/** Z3 water for the C03-S02 shots: zone ramp, far living lights (cyan / green, slow twinkle, kept out of the gauge box and the caption
 *  band), drifting particles. The lights are world points behind the bubble, so they parallax with every camera move. */
export const z3Water = (p: Painter, c: YCam, t: number, o: {n?: number; glows?: number; box?: [V3, V3]} = {}) => {
  const z = ZONES.Z3;
  paintWater(p, z);
  for (let i = 0; i < (o.glows ?? 34); i++) {
    const v: V3 = [-10 + h01(57400 + i) * 20, -4.5 + h01(57460 + i) * 9 + 0.04 * t, -16 + h01(57520 + i) * 12.5];
    const q = camPoint(c, v, 0.3);
    if (!q || q[1] > 850 || (q[0] > 1590 && q[1] < 380)) continue;
    const tw = 0.75 + 0.25 * Math.sin(6.2832 * (t * (0.15 + 0.2 * h01(57580 + i)) + h01(57640 + i)));
    paintGlow(p, q, Math.max(2, camUnit(c, v) * 0.012) * tw, i % 3 ? '#6ff3ff' : '#8dff9a', 56900 + i * 15);
  }
  paintParticles(p, c, z, {n: o.n ?? 110, t, box: o.box});
};
/** A lighter patch of water behind Jo so the near-black tee keeps its outline on Z3 (Film LF56-03). */
export const joRim = (p: Painter, c: YCam, at: V3, S = 56060) => {
  const q = camPoint(c, [at[0], at[1] + 1.05, at[2] - 0.15], 0.3);
  if (q) paintHalo(p, S, q, camUnit(c, at) * 0.6, '#3f5c9a', 42, 7, 1.3);
};
/** An expression preset with the eyes turned (`look` in the kit's face units) and, when `talk` = [f, a, b], a talking mouth on dialogue
 *  frames a..b (5 of every 8 frames open, as G03's `talk56`). */
export const joFace = (id: ExpressionId, look?: Pt, talk?: [number, number, number]): FaceState => ({...EXPRESSIONS[id], ...(look ? {look} : {}),
  ...(talk && talk[0] >= talk[1] && talk[0] <= talk[2] && talk[0] % 8 < 5 ? {mouth: 'talk' as const} : {})});

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.C, x: mix(-0.15, 0.15, easeIO(local / (N - 1)))};
  const fish: V3 = [mix(-0.85, 0.45, local / (N - 1)), 0.557, 1.75];
  const look = seg(local, 128, 138) * (1 - seg(local, 150, 158));
  const surprised = local >= 40;
  return {paper: ZONES.Z3.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    z3Water(p, c, t, {box: [[-6, -4, -10], [6, 4, 1.9]]});
    logDisc(log, paintBubbleBack(p, c, LOOK_Z3));
    joRim(p, c, J_STAND);
    // eyes on the fish: from the picture side of the fish relative to his face (kit look x -1..1)
    const fq = camPoint(c, fish, 0.3), hq = camPoint(c, [J_STAND[0], 0.65, J_STAND[2]], 0.3);
    const lx = fq && hq ? Math.max(-1, Math.min(1, (fq[0] - hq[0]) / 260)) : 0;
    figure56(p, c, {def: jo(JO_TEE.black), at: J_STAND, pose: 'P01', face: surprised ? 'surprised' : 'neutral', t, tint: TINT_Z3,
      fig: {face: joFace(surprised ? 'surprised' : 'neutral', [lx, 0.35])}}, 57010, log);
    paintBubbleFront(p, c, LOOK_Z3);
    const b = paintBarreleye(p, c, fish, 0.15, {t, look});
    return {...L, fish: b && {snout: b.snout.map(Math.round), dome: b.dome.map(Math.round), px: b.px}, look: Math.round(look * 100) / 100, camX: Math.round(c.x * 100) / 100};
  }};
};
