// EDU-EP56-LONG C03-S02-SH06 [5938, 6161), SET02-C, Z3, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C03-S02-SH06.md).
// Boss G06 (30 Nov 2026). L047 (F008): close outside the glass on the chain parts (A4 `paintSiphonophore`, close spacing 0.15 m, stem
// 0.025 m, z 1.3, 1.25 m from the lens). Lens pitched -8 deg (as G04's SET02-C); the stem runs at y 0.42 (its own sway is +-0.1 m), under Jo's chin, so
// his face stays clear above it and the tentacles end above the caption band; the head and bells stay in frame right of his face
// (head x 0.08 -> 0.30). Bells idle with a small beat, then f132-f177 three hard pulses (2 Hz, "one crew rowing");
// the feeding parts hang still until f146, then curl their tentacles in turns (odd parts curled at f158, even parts next, alternating to
// the end, "another crew eating"). Jo stands behind the glass at J-STAND, dimmed (P01, surprised, eyes up on the parts). Truck x 0.30 -> -0.30.
import {J_STAND, logDisc, paintBubbleBack, paintBubbleFront, SET02} from '../bubble';
import {figure56, jo, JO_TEE} from '../cast56';
import {ZONES} from '../column';
import {paintSiphonophore} from '../creatures-c0203';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {joFace, joRim, LOOK_Z3, z3Water} from './C03-S02-SH01';

const N = 223;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.C, x: mix(0.3, -0.3, easeIO(local / (N - 1))), pitch: (-8 * Math.PI) / 180};
  const head: [number, number, number] = [0.08 + 0.03 * t, 0.42, 1.3];
  const row = local >= 132 && local < 177 ? 1 : 0;
  const pulse = row ? 0.5 - 0.5 * Math.cos(6.2832 * 2 * (t - 132 / 30)) : 0.25 + 0.15 * Math.sin(6.2832 * 0.6 * t);
  const eat = seg(local, 146, 158);
  const curl = (i: number) => eat * (0.5 + 0.5 * Math.cos(6.2832 * 0.67 * (t - 158 / 30) + (i % 2 ? 0 : Math.PI)));
  return {paper: ZONES.Z3.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    z3Water(p, c, t, {box: [[-6, -4, -10], [6, 4, 1.0]]});
    logDisc(log, paintBubbleBack(p, c, LOOK_Z3));
    joRim(p, c, J_STAND);
    figure56(p, c, {def: jo(JO_TEE.black), at: J_STAND, pose: 'P01', face: 'surprised', t, tint: {to: '#0b1024', u: 0.4},
      fig: {face: joFace('surprised', [0.3, -0.6])}}, 57010, log);
    paintBubbleFront(p, c, LOOK_Z3);
    const s = paintSiphonophore(p, c, head, {t, spacing: 0.15, stem: 0.025, pulse, curl});
    return {...L, head: s.head?.map(Math.round) ?? 'off', parts: s.parts, pulse: Math.round(pulse * 100) / 100, eat: Math.round(eat * 100) / 100, camX: Math.round(c.x * 100) / 100};
  }};
};
