// EDU-EP56-LONG C02-S02-SH03 [3265, 3384), SET02-A, Z2, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C02-S02-SH03.md).
// Boss G04 (30 Nov 2026). The tee near-black (B56-03 `black` from L027): Jo at J-STAND holds the hem out as evidence (A1 `holdHem56`, k 1),
// sad; at f101 he lifts it a bit higher (`lift` 0 -> 0.12, A1 note). Camera trucks x 0.30 -> 0.10. L027.
import {inkLine} from '../../kit/draw';
import {bubbleOf, J_STAND, logDisc, paintBubbleBack, paintBubbleFront, paintCup, SET02} from '../bubble';
import {jo, JO_TEE} from '../cast56';
import {paintParticles, paintShafts, paintWater, ZONES} from '../column';
import {holdHem56, paintPosed56} from '../poses56';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {gradeWash} from './C02-S01-SH03';

const N = 119, LOOK = bubbleOf('Z2');

export const shot = (local: number): Pic56 => {
  const t = local / 30, z = ZONES.Z2, c = {...SET02.A, x: mix(0.3, 0.1, easeIO(local / (N - 1)))};
  const lift = mix(0, 0.12, seg(local, 101, 113));
  return {paper: z.top, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintWater(p, z); paintShafts(p, 0.5, t);
    paintParticles(p, c, z, {n: 120, t});
    logDisc(log, paintBubbleBack(p, c, LOOK));
    const pl = {c, def: jo(JO_TEE.black), at: J_STAND}, hem = holdHem56(pl, {k: 1, lift, tee: JO_TEE.black});
    const fig = paintPosed56(p, pl, hem, {face: 'sad', S: 57060, t, shadow: '#1d3f66', tint: {to: '#3f8fbf', u: 0.12}}, log);
    // the pulled hem's lower edge catches the water light, so the dark cloth held out reads against the dark water
    const [r, l] = [hem.marks.rHand, hem.marks.lHand], sag: [number, number] = [(r[0] + l[0]) / 2, (r[1] + l[1]) / 2 + Math.abs(r[0] - l[0]) * 0.12];
    if (fig) inkLine(p, 57080, [r, sag, l], {closed: false, weight: 2.5, color: '#6f8fb0', curve: 0.4, still: true});
    paintBubbleFront(p, c, LOOK); paintCup(p, c, [0, 0, 0], 1, 56300, 0.2, t);
    gradeWash(p, '#2f6f9a', 14, 56990);
    return {...L, lift: Math.round(lift * 100) / 100, camX: Math.round(c.x * 100) / 100};
  }};
};
