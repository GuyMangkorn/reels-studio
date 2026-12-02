// EDU-EP56-LONG C04-S05-SH06 [10447, 10564), SET02-B, Z4, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C04-S05-SH06.md).
// Boss G09 (30 Nov 2026). L078: wide hold, the small lit bubble sinks on into black. Slow dolly back z 9.0 -> 9.8 while the bubble drops
// 0.5 m in the frame (the lens no longer keeps pace), the particles stream up, and the open water goes black round the lamp pool (`sinkBack`
// dim 0 -> 1 f0-100: the water ramp goes to black, the warm pool tightens 3.0 -> 2.4 m, then hold). Jo stays small inside, standing still (P01, worried, no action; continuity only). Tiny cup.
import {logDisc, SET02} from '../bubble';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {r2} from './C04-S03-SH02';
import {joAt, sinkBack, sinkFront} from './C04-S05-SH01';

const N = 117;

export const shot = (local: number): Pic56 => {
  const t = local / 30, k = easeIO(local / (N - 1)), drop = 0.5 * k;
  // the bubble sinking below a lens that is not keeping pace = the lens rising past it
  const c = {...SET02.B, z: mix(9.0, 9.8, k), y: SET02.B.y + drop};
  const dark = seg(local, 0, 100);
  return {paper: '#020204', paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    logDisc(log, sinkBack(p, c, t, 0.55, 110, dark));
    joAt(p, c, {pose: 'P01', face: 'worried', t, faceState: {look: [0, -0.4]}}, 56040, log);
    log({cup: sinkFront(p, c, 0.5)});
    return {...L, dark: r2(dark), drop: r2(drop), camZ: r2(c.z)};
  }};
};
