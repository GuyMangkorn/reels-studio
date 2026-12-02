// EDU-EP56-LONG C05-S01-SH04 [10865, 10978), SET02-C, Z5 lamp, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C05-S01-SH04.md).
// Boss G10 (30 Nov 2026). L081: Jo close behind the front glass (C04-S01-SH05's mark (-0.2, -0.85, 0.75)), delighted (brows up, bright eyes),
// face tilted up to the flakes; from f4 the kit `tongue-out` (EDU-EP44 A03, calm `yai` variant: no tears, no flush) slides out over f0-4 (fully out at f4) and
// stays out to the end, so his line is spoken through it (value nearest the sheet: the sheet keys the tongue at f4, not after the question).
// Snow drifts down past the glass (A6 field `C`, back and front of the bubble). Tiny cup on its string. Push z 2.55 -> 2.45, inOutSine.
import {paintTongueOut} from '../../kit/tongue-out';
import {logDisc, SET02} from '../bubble';
import {SNOW_FIELD} from '../creatures-c0506';
import {paintPosed56} from '../poses56';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {JO5, JO_LAMP5, kitPose56, LOOK5, Z5, z5Back, z5Front, type Snow5} from './C05-S01-SH02';

const N = 113, AT: [number, number, number] = [-0.2, -0.85, 0.75];
const SNOW: Snow5 = {field: SNOW_FIELD.C, n: 150, S: 61200};
const LOOK = {...LOOK5, sheenFrom: 196, sheenTo: 232};

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.C, z: mix(2.55, 2.45, easeIO(local / (N - 1)))};
  const out = seg(local, 0, 4), bob = 0.004 * Math.sin(t * 5);
  return {paper: Z5.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    const b = z5Back(p, c, t, [SNOW], LOOK5);
    logDisc(log, b.disc);
    const face = out > 0.01 ? {brow: 'up' as const, eyes: 'dot' as const, mouth: 'gape' as const, open: 0.6, look: [0.15, -0.5] as [number, number]} : {look: [0.15, -0.5] as [number, number]};
    const a = paintPosed56(p, {c, def: JO5, at: AT}, kitPose56('P01', 'front', {nod: [0, 0.06], rise: bob}, face), {face: 'happy', S: 56090, t, tint: JO_LAMP5.tint}, log);
    if (a && out > 0.01) paintTongueOut(p, a, {variant: 'yai', out, seed: 59950});
    const fr = z5Front(p, c, t, [SNOW], LOOK);
    return {...L, cup: fr.cup, snow: b.snow, snowFront: fr.snowFront, tongue: Math.round(out * 100) / 100, camZ: Math.round(c.z * 100) / 100};
  }};
};
