// EDU-EP56-LONG C02-S02-SH07 [3945, 4034), SET02-A, Z2, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C02-S02-SH07.md).
// Boss G04 (30 Nov 2026). Jo looks round, baffled: kit P06 palms up, suspicious, cut-on-turn front (f0-3) -> back (f4-21, looking behind
// him at the blue) -> front (f22 on), palms still up. Push z 3.40 -> 3.30. L032.
import {bubbleOf, J_STAND, logDisc, paintBubbleBack, paintBubbleFront, paintCup, SET02} from '../bubble';
import {figure56, jo, JO_TEE} from '../cast56';
import {paintParticles, paintWater, ZONES} from '../column';
import {easeIO, mix, type Pic56} from '../shots56';
import {gradeWash} from './C02-S01-SH03';

const N = 89, LOOK = bubbleOf('Z2');

export const shot = (local: number): Pic56 => {
  const t = local / 30, z = ZONES.Z2, c = {...SET02.A, z: mix(3.4, 3.3, easeIO(local / (N - 1)))};
  const view = local >= 4 && local < 22 ? 'back' : 'front';
  return {paper: z.top, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintWater(p, z);
    paintParticles(p, c, z, {n: 120, t});
    logDisc(log, paintBubbleBack(p, c, LOOK));
    figure56(p, c, {def: jo(JO_TEE.black), at: J_STAND, pose: 'P06', face: 'suspicious', view, t, shadow: '#1d3f66', tint: {to: '#3f8fbf', u: 0.12}}, 56040, log);
    paintBubbleFront(p, c, LOOK); paintCup(p, c, [0, 0, 0], 1, 56300, 0.25, t);
    gradeWash(p, '#2a5f8f', 40, 56990);
    return {...L, view, camZ: Math.round(c.z * 100) / 100};
  }};
};
