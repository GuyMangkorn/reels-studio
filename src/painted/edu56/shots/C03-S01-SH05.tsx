// EDU-EP56-LONG C03-S01-SH05 [5065, 5221), SET02-B, Z3, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C03-S01-SH05.md).
// Boss G05 (30 Nov 2026). The bubble on the left, Jo still pressed to its right wall (A1 `faceSquash56`, small at 9 m: continuity from
// SH04 into SH06), happy -> worried at f100. The critter (SH04's, facing right through `paintCritterFacing`) swims back into its friends
// at the right f0-60, turns to face the bubble f64-70 and hovers; f52 the group blinks in sequence left to right (the wave starts
// 0.55 s early so f52 is its middle) (A4 `paintGlowField`
// `sweep`), the critter blinking when the wave reaches it; f122 a quicker second ripple (cue -a, "laughing at him"). Truck x 2.20 -> 2.50.
// L040. The friends live right of the bubble only (A4 `GLOW_FIELD_B`, picture x 880-1880), so one call after the bubble is enough.
import {bubbleOf, GLASS_X, logDisc, paintBubbleBack, paintBubbleFront, SET02} from '../bubble';
import {jo, JO_TEE} from '../cast56';
import {paintParticles, paintWater, ZONES} from '../column';
import {blinkAt, GLOW_FIELD_B, paintGlowField, type GlowFlash} from '../creatures-c0203';
import {faceSquash56, paintPosed56} from '../poses56';
import {easeIO, easeOut, mix, seg, type Pic56} from '../shots56';
import {flashBloom} from './C03-S01-SH02';
import {paintCritterFacing} from './C03-S01-SH04';
import type {V3} from '../../kit/space';

const N = 156, LOOK = bubbleOf('Z3', {glassOp: 70});
const SWEEP = 0.12, CX1 = 4.2;
const FLASH: GlowFlash[] = [{at: 52 / 30 - 0.55, dur: 0.5, sweep: SWEEP}, {at: 122 / 30 - 0.35, dur: 0.3, sweep: SWEEP * 0.6}];
/** When each sweep reaches the critter's x (A4 `paintGlowField`: start + (x - ref.x + 4) * sweep). */
const BLINKS = FLASH.map((f) => f.at + (CX1 - GLOW_FIELD_B.ref.x + 4) * (f.sweep ?? 0) + 0.1);

export const shot = (local: number): Pic56 => {
  const t = local / 30, z = ZONES.Z3, c = {...SET02.B, x: mix(2.2, 2.5, easeIO(local / (N - 1)))};
  const go = seg(local, 0, 60, easeOut), turn = seg(local, 64, 70);
  const crit: V3 = [mix(2.6, CX1, go), 0.3 + 0.04 * Math.sin(t * 1.3), 5.6];
  return {paper: z.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintWater(p, z);
    paintParticles(p, c, z, {n: 110, t, box: [[-8, -5, -14], [10, 5, 4]]});
    const d = paintBubbleBack(p, c, LOOK);
    logDisc(log, d);
    const wall = (y: number) => d.x + Math.sqrt(Math.max(0, d.r * d.r - (y - d.y) ** 2));
    const pl = {c, def: jo(JO_TEE.black), at: [GLASS_X, -0.85, 0] as V3}, posed = faceSquash56(pl, {wall, k: 1});
    paintPosed56(p, pl, posed, {face: local < 100 ? 'happy' : 'worried', S: 56040, t, tint: {to: '#0b1024', u: 0.3}}, log);
    paintBubbleFront(p, c, LOOK);
    posed.over?.(p);
    const field = {...GLOW_FIELD_B, layer: 'all' as const}, g = paintGlowField(p, c, t, {field, n: 90, flash: FLASH});
    const bloom = flashBloom(p, c, t, field, 90, FLASH);
    const q = paintCritterFacing(p, c, crit, 0.3, -1 + 2 * turn, 56800, blinkAt(t, BLINKS));
    return {...L, field: g, bloom, critter: q?.map(Math.round), critX: Math.round(crit[0] * 100) / 100, camX: Math.round(c.x * 100) / 100};
  }};
};
