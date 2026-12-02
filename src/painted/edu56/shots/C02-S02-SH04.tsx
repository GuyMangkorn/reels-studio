// EDU-EP56-LONG C02-S02-SH04 [3384, 3506), SET02-A, Z2, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C02-S02-SH04.md).
// Boss G04 (30 Nov 2026). Over-the-top mourning: Jo drops from standing to the P34 kneel on the floor disc over f0-10 (A1 `kneelDrop56`,
// fix R1 F02: profile facing screen right, both legs whole on every frame, knees on the disc), head bowed (`slump`), crying with tears; from f4 his shoulders bob with the sobs (a small `rise` beat),
// settled by f10. Push z 3.40 -> 3.15. L028.
import {bubbleOf, J_STAND, logDisc, paintBubbleBack, paintBubbleFront, paintCup, SET02} from '../bubble';
import {jo, JO_TEE} from '../cast56';
import {paintParticles, paintShafts, paintWater, ZONES} from '../column';
import {kneelDrop56, paintPosed56} from '../poses56';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {gradeWash} from './C02-S01-SH03';

const N = 122, LOOK = bubbleOf('Z2');

export const shot = (local: number): Pic56 => {
  const t = local / 30, z = ZONES.Z2, c = {...SET02.A, z: mix(3.4, 3.15, easeIO(local / (N - 1)))};
  const k = seg(local, 0, 10), slump = seg(local, 2, 12), sob = seg(local, 4, 10) * Math.max(0, Math.sin(t * 9)) * 0.012;
  return {paper: z.top, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintWater(p, z); paintShafts(p, 0.5, t);
    paintParticles(p, c, z, {n: 120, t});
    logDisc(log, paintBubbleBack(p, c, LOOK));
    const pl = {c, def: jo(JO_TEE.black), at: J_STAND}, kn = kneelDrop56(pl, {k, slump});
    const posed = {...kn, fig: {...kn.fig, rise: sob}};
    paintPosed56(p, pl, posed, {face: 'crying', S: 57060, t, shadow: '#1d3f66', tint: {to: '#3f8fbf', u: 0.12}}, log);
    paintBubbleFront(p, c, LOOK); paintCup(p, c, [0, 0, 0], 1, 56300, 0.2, t);
    gradeWash(p, '#2f6f9a', 14, 56990);
    return {...L, k: Math.round(k * 100) / 100, camZ: Math.round(c.z * 100) / 100};
  }};
};
