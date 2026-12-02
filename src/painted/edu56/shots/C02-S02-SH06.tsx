// EDU-EP56-LONG C02-S02-SH06 [3762, 3945), SET02-B, Z2, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C02-S02-SH06.md).
// Boss G04 (30 Nov 2026). L031, VD56-06: three small reef fish (A4 `REEF_TRIO_B`: orange anthias, yellow tang, green chromis, 1.1-1.4 m from
// the lens) swim past right of the bubble; on each name its colour drains to blue-grey (column.ts `drained`, the whole fish) over 12 frames:
// orange f16, yellow f62, green f99; then a cool wash flattens the frame to monochrome blue by f173. Jo P01 worried in the bubble, near-black
// tee. Camera trucks x 2.20 -> 2.60 with the fish.
import {bubbleOf, J_STAND, logDisc, paintBubbleBack, paintBubbleFront, paintCup, SET02} from '../bubble';
import {figure56, jo, JO_TEE} from '../cast56';
import {drained, paintParticles, paintShafts, paintWater, ZONES} from '../column';
import {paintReefFish, REEF_TRIO_B} from '../creatures-c0203';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {gradeWash} from './C02-S01-SH03';

const N = 183, LOOK = bubbleOf('Z2');

export const shot = (local: number): Pic56 => {
  const t = local / 30, z = ZONES.Z2, c = {...SET02.B, x: mix(2.2, 2.6, easeIO(local / (N - 1)))};
  const step = seg(local, 16, 28) + seg(local, 62, 74) + seg(local, 99, 111), mono = seg(local, 111, 173);
  return {paper: z.top, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintWater(p, z); paintShafts(p, 0.5 * (1 - 0.6 * mono), t);
    paintParticles(p, c, z, {n: 150, t, box: [[-6, -4, -10], [8, 4, 8.6]]});
    logDisc(log, paintBubbleBack(p, c, LOOK));
    figure56(p, c, {def: jo(JO_TEE.black), at: J_STAND, pose: 'P01', face: 'worried', t, tint: {to: '#3f8fbf', u: 0.15}}, 56040, log);
    paintBubbleFront(p, c, LOOK); paintCup(p, c, [0, 0, 0], 1, 56300, 0.2, t);
    const fish = REEF_TRIO_B.map((f, i) => {
      const r = paintReefFish(p, c, f.at(t), f.len, {kind: f.kind, col: drained(f.name, step), dir: 1, t, phase: f.phase, S: 56800 + i * 30});
      return r ? [f.name, Math.round(r.nose[0]), Math.round(r.nose[1]), r.px] : null;
    });
    gradeWash(p, '#2a5f8f', 16 + 70 * mono, 56990);
    return {...L, fish, step: Math.round(step * 100) / 100, mono: Math.round(mono * 100) / 100, camX: Math.round(c.x * 100) / 100};
  }};
};
