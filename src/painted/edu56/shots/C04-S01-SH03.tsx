// EDU-EP56-LONG C04-S01-SH03 [7145, 7303), SET02-A, Z4 no lamp, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C04-S01-SH03.md).
// Boss G07 (30 Nov 2026). Total dark, lamp off: Jo sits on the floor disc hugging his knees (fix R1 F03: `floorHug56`, profile facing screen right, scared), shivering; the
// shiver grows from f4 (a fast small tremor of the whole card plus a head tremor, kit `shiver` frequencies 6.25 / 9.4 Hz). Two living
// lights drift past outside the glass and lay a faint cyan rim on him. Push z 3.40 -> 3.25. L055.
// Decision (value nearest the sheet, recorded in build-notes/boss-g07.md): Jo sits at `SIT56` (x 0.35, under the lamp chain), not at
// the brief's `J-SIT` (x -0.40): in C04-S01-SH04 he stands and pulls the chain with his RIGHT hand at 1.55 m, and from J-SIT the chain
// end (0.12, 0.70, 0.05) is 0.82 m from his right shoulder (reach 0.52 m). Under the chain he stands up into the reach without a step.
// The chain hangs beside his head in this shot already (the setup for SH04).
import {mixColor, type Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {bubbleOf, FLOOR_Y, logDisc, paintBubbleBack, paintBubbleFront, paintCup, SET02, type BubbleLook} from '../bubble';
import {jo, JO_TEE, paintRamp} from '../cast56';
import {paintGlow, paintParticles, ZONES} from '../column';
import {floorFoot56, floorHug56, paintPosed56} from '../poses56';
import {easeIO, mix, seg, type Pic56} from '../shots56';

/** Jo's seat for C04-S01-SH03/SH04: under the lamp chain (see the decision above). */
export const SIT56: V3 = [0.35, FLOOR_Y, 0.05];
/** The bubble with the lamp off in Z4: glass barely tinted, brass and rim pulled toward the dark. */
export const DARK_LOOK: BubbleLook = bubbleOf('Z4', {glass: '#1a2234', glassOp: 40, brass: '#5a4a2c', rim: '#4a5670', sheenOp: 40});
/** Jo in the dark: the tee near-black, the card pulled toward the night water so he reads as a dim shape at 640 px. */
export const DARK_TINT = {to: '#1a2840', u: 0.5};

/** Z4 with the lamp off: a dark ramp (lifted a little at the top so the glass edge reads), faint particles. */
export const paintDarkWater = (p: Painter, c: YCam, t: number) => {
  paintRamp(p, 56500, '#0c1322', '#03050a', '#060a14');
  paintParticles(p, c, ZONES.Z4, {n: 110, t, op: 40, col: '#4a5878'});
};
/** Living lights passing outside the glass: world start, velocity (m/s), radius (m), colour. Returns their picture points. */
export type Passer = {from: V3; v: V3; r: number; col: string};
export const paintPassers = (p: Painter, c: YCam, t: number, list: Passer[], S = 58600) => list.map((g, i) => {
  const at: V3 = [g.from[0] + g.v[0] * t, g.from[1] + g.v[1] * t + 0.03 * Math.sin(t * 2 + i), g.from[2] + g.v[2] * t];
  const q = camPoint(c, at, 0.2);
  if (q) paintGlow(p, q, Math.max(2, camUnit(c, at) * g.r), g.col, S + i * 12);
  return {at, q};
});

const N = 158;
const PASS: Passer[] = [
  {from: [-2.2, 0.4, -1.8], v: [0.55, 0.05, 0], r: 0.012, col: '#6ff3ff'},
  {from: [2.6, 0.45, 1.55], v: [-0.45, 0.02, 0], r: 0.01, col: '#6ff3ff'},
];

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.A, z: mix(3.4, 3.25, easeIO(local / (N - 1)))};
  // shiver: grows from f4 (amplitude 0.35 -> 1 by f40); fast small tremor (kit `shiver` frequencies)
  const amp = mix(0.35, 1, seg(local, 4, 40)), f1 = 2 * Math.PI * 6.25 * t, f2 = 2 * Math.PI * 9.375 * t;
  const def = jo(JO_TEE.black);
  // the feet stay on the SIT56 mark: the pelvis sits behind it (SH04 stands up over them)
  const at: V3 = [SIT56[0] - floorFoot56(def, 1) + 0.004 * amp * Math.sin(f1), SIT56[1], SIT56[2]];
  return {paper: '#03050a', paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintDarkWater(p, c, t);
    const g = paintPassers(p, c, t, [PASS[0]]);
    logDisc(log, paintBubbleBack(p, c, DARK_LOOK));
    // the faint cyan rim: Jo's card takes a cyan cast while a passing light is near him (strongest as it passes behind him)
    const j = camPoint(c, [SIT56[0], SIT56[1] + 0.5, SIT56[2]]), near = g.reduce((m, x) => (x.q && j ? Math.max(m, 1 - Math.abs(x.q[0] - j[0]) / 600) : m), 0);
    const pl = {c, def, at};
    paintPosed56(p, pl, floorHug56(pl, {nod: [0.03 * amp * Math.sin(f2), 0.04 - 0.02 * amp * Math.sin(f1 + 0.5)]}), {face: 'scared', S: 57100, t,
      tint: {to: mixColor(DARK_TINT.to, '#3f9fb8', 0.55 * near), u: DARK_TINT.u}, shadow: '#05070c'}, log);
    paintBubbleFront(p, c, DARK_LOOK);
    paintCup(p, c, [0, 0, 0], 1, 56300, 0.75);
    paintPassers(p, c, t, [PASS[1]], 58640);
    return {...L, amp: Math.round(amp * 100) / 100, camZ: Math.round(c.z * 100) / 100};
  }};
};
