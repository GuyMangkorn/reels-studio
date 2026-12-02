// EDU-EP56-LONG C03-S02-SH03 [5623, 5808), SET02-B, Z3, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C03-S02-SH03.md).
// Boss G06 (30 Nov 2026). L044 "ตามมาด้วยอะไรยาว ๆ ลอยผ่านหน้าฟองแก้ว… ผ่าน… ผ่าน… ยังไม่จบ": the siphonophore (A4 `paintSiphonophore`, stem
// 0.03 m, 40 m of chain) passes in front of the bubble at z 5.2 (3.8 m from the lens), low across the glass below Jo's face. Its head
// enters at the left edge at f0 moving briskly (bells pulsing hard), coasts, and leaves the right edge by f70; from there the chain keeps
// sliding right with both ends off frame to the end. The camera trucks x 2.20 -> 4.20 with it. Jo stays at J-LEAN in P02 (SH02 -> SH05 continuity), surprised, eyes on the head.
// Head position is relative to the camera: rel(f) = r0 + A (1 - e^(-f/tau)) + v1 f (closed form, seek-safe).
import {logDisc, paintBubbleBack, paintBubbleFront, paintCup, SET02} from '../bubble';
import {figure56, jo, JO_TEE} from '../cast56';
import {ZONES} from '../column';
import {paintSiphonophore} from '../creatures-c0203';
import {camPoint} from '../../kit/ycam';
import {easeIO, mix, type Pic56} from '../shots56';
import {J_LEAN as J_GLASS, joFace, joRim, LOOK_Z3, z3Water} from './C03-S02-SH01';

const N = 185, R0 = -3.05, A = 7.87, TAU = 60, V1 = 0.01, Y = -0.1, Z = 5.2;
/** Head x relative to the camera x (m) at shot-local frame f. */
export const siphRel03 = (f: number) => R0 + A * (1 - Math.exp(-f / TAU)) + V1 * f;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.B, x: mix(2.2, 4.2, easeIO(local / (N - 1)))};
  const head: [number, number, number] = [c.x + siphRel03(local), Y, Z];
  // bells beat hard while the head jets in, then settle to a slow beat
  const jet = Math.exp(-local / 40), pulse = 0.5 + 0.5 * Math.sin(6.2832 * t * (0.8 + 1.4 * jet));
  return {paper: ZONES.Z3.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    z3Water(p, c, t, {box: [[-8, -5, -14], [10, 5, 4]]});
    logDisc(log, paintBubbleBack(p, c, LOOK_Z3));
    joRim(p, c, J_GLASS);
    const hq = camPoint(c, head, 0.3), fq = camPoint(c, [J_GLASS[0], 0.65, J_GLASS[2]], 0.3);
    const lx = hq && fq ? Math.max(-1, Math.min(1, (hq[0] - fq[0]) / 300)) : 1;
    figure56(p, c, {def: jo(JO_TEE.black), at: J_GLASS, pose: 'P02', face: 'surprised', t, tint: {to: '#0b1024', u: 0.35},
      fig: {face: joFace('surprised', [lx, 0.4])}}, 57010, log);
    paintBubbleFront(p, c, LOOK_Z3); paintCup(p, c, [0, 0, 0], 1, 56300, 0.6, t);
    const s = paintSiphonophore(p, c, head, {t, pulse});
    return {...L, head: s.head?.map(Math.round) ?? 'off', parts: s.parts, rel: Math.round(siphRel03(local) * 100) / 100, camX: Math.round(c.x * 100) / 100};
  }};
};
