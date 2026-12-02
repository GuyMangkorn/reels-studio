// EDU-EP56-LONG C01-S02-SH04 [912, 1007), SET02-B, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C01-S02-SH04.md). Boss G02
// (30 Nov 2026). Underwater wide, Z1, no bubble: the phone in its magic case sinks slowly at the Oᵇ origin, tumbling, a sparkle ring wrapping
// the case; the camera dollies z 9.0 -> 8.5 and follows it down. The `เรื่องสมมุติ` pulse at f9 is the Hud56 overlay's (A7), not drawn here. L008.
// Fix R1 F12: the phone (true size about 22 px) is enlarged to hero size on the same sight line; sparkle ring, halo and air bubbles round it.
import {circlePts, paintHalo} from '../cast56';
import {paintParticles, paintShafts, paintWater, ZONES} from '../column';
import {paintPhone, paintSparkle} from '../props-top';
import {hardFill, inkLine} from '../../kit/draw';
import {camPoint, camUnit} from '../../kit/ycam';
import {h01} from '../cast56';
import {SET02} from '../bubble';
import {easeIO, mix, type Pic56} from '../shots56';

const N = 95, SINK = 0.12; // m/s: slow, a held phone in its case drifting down
/** Fix R1 F12: the hero phone is drawn this much nearer the lens on the same sight line (same picture spot, bigger): about 130 px long. */
const HERO = 5.8;

export const shot = (local: number): Pic56 => {
  const t = local / 30, z = ZONES.Z1, y = -SINK * t, u = easeIO(local / (N - 1));
  // the camera follows the phone down (same drop) and dollies in 0.5 m
  const c = {...SET02.B, y: SET02.B.y + y, z: mix(9.0, 8.5, u)};
  return {paper: z.bottom, paint: (p) => {
    paintWater(p, z);
    paintShafts(p, 1, t);
    paintParticles(p, c, z, {n: 140, t, rise: 0.25, box: [[-6, -4 + y, -10], [8, 4 + y, 6]]});
    const at: [number, number, number] = [0, y, 0], q = camPoint(c, at)!, px = camUnit(c, at);
    // soft lift round the phone so the small case reads against the water
    paintHalo(p, 59500, q, px * 0.9, '#fff6c8', 90, 5);
    const near: [number, number, number] = [c.x + (at[0] - c.x) / HERO, c.y + (at[1] - c.y) / HERO, c.z + (at[2] - c.z) / HERO];
    const ph = paintPhone(p, c, {at: near, roll: 25 + 40 * Math.sin(t * 0.9), pitch: 20 * Math.sin(t * 0.7 + 1), yaw: 25 * Math.sin(t), screen: 'off'}, 59000);
    paintSparkle(p, q, px * 0.55, t * 0.6, 9, 59100);
    paintSparkle(p, q, px * 0.3, t * 0.9 + 0.5, 5, 59140);
    // air bubbles leaving the case and rising
    for (let i = 0; i < 9; i++) {
      const life = ((t * 0.9 + h01(59600 + i)) % 1), bx = q[0] + (h01(59610 + i) - 0.5) * px * 0.12 + Math.sin(life * 6 + i) * px * 0.03;
      const by = q[1] - px * 0.1 - life * px * 1.2, r = Math.max(2, px * (0.012 + 0.012 * h01(59620 + i)));
      hardFill(p, 59630 + i, '#e9fbff', circlePts(bx, by, r, r, 10));
      inkLine(p, 59650 + i, circlePts(bx, by, r, r, 10), {weight: 1.2, color: '#8fd8e6', curve: 0, still: true});
    }
    return {phone: q.map(Math.round), phonePx: ph ? Math.round(ph.px * 2) : null, camZ: Math.round(c.z * 100) / 100};
  }};
};
