// EDU-EP56-LONG C05-S01-SH05 [10978, 11205), SET02-D, Z5 lamp, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C05-S01-SH05.md).
// Boss G10 (30 Nov 2026). L082, the wow: macro of the marine snow outside the glass (A6 field `D` from 0.32 m, n 130: soft pale flakes, specks and
// small fluffy clumps, drifting down past the lamp). One hero clump (A6 `paintSnowClump`) drifts in from the upper right, passes
// closest to the lens at f85 (0.3 m, picture about (1090, 380)) and sinks out to the left above the caption band (x -140, y 800 at f226). Jo behind the glass at J-STAND (softer, tint 0.4,
// as G09's SET02-D shots) still has his tongue out at f0; on f80-92 it pulls back in and his face drops from delighted to worried. Tiny cup
// (scale 0.5, the smeared word) on its string. Camera: SET02-D on the cup's line of sight, 0.60 -> 0.50 m (G09 `camD`), inOutSine.
import {paintTongueOut} from '../../kit/tongue-out';
import type {Pt} from '../../kit/painter';
import {J_STAND, logDisc} from '../bubble';
import {unproject} from '../creatures-c0203';
import {paintSnowClump, SNOW_FIELD} from '../creatures-c0506';
import {paintPosed56} from '../poses56';
import {easeIO, mix, mixP, seg, type Pic56} from '../shots56';
import {JO5, kitPose56, LOOK5, Z5, z5Back, z5Front, type Snow5} from './C05-S01-SH02';
import {camD} from './C04-S05-SH02';

const N = 227, CLOSE = 85;
/** Field `D` with the nearest flakes held back to 0.32 m. */
const SNOW: Snow5 = {field: {...SNOW_FIELD.D, d: [0.32, 3]}, n: 130, S: 61200};
/** Hero clump path in the picture (at 0.30 m from the lens) and its size (m). */
const PATH: [number, Pt][] = [[30, [1560, 120]], [CLOSE, [1090, 380]], [150, [640, 640]], [226, [-140, 800]]];
const CLUMP = 0.03;
const pathAt = (f: number): Pt => {
  let i = 0;
  while (i < PATH.length - 2 && f > PATH[i + 1][0]) i++;
  const [fa, a] = PATH[i], [fb, b] = PATH[i + 1];
  return mixP(a, b, Math.max(0, Math.min(1, (f - fa) / (fb - fa))));
};

export const shot = (local: number): Pic56 => {
  const t = local / 30, dist = mix(0.6, 0.5, easeIO(local / (N - 1))), c = camD(dist);
  const back = seg(local, CLOSE - 5, CLOSE + 7), out = 1 - back;
  // clump depth: 0.45 m far at entry, 0.30 m at the close pass, 0.42 m leaving
  const depth = local < CLOSE ? mix(0.45, 0.3, seg(local, 30, CLOSE)) : mix(0.3, 0.42, seg(local, CLOSE, 160));
  return {paper: Z5.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    const b = z5Back(p, c, t, [SNOW], LOOK5, 100);
    logDisc(log, b.disc);
    const face = out > 0.02 ? {brow: 'up' as const, eyes: 'dot' as const, mouth: 'gape' as const, open: 0.6, look: [0.6, 0.35] as Pt}
      : {brow: 'worry' as const, eyes: 'dot' as const, mouth: 'wavy' as const, look: [0.6, 0.35] as Pt};
    const a = paintPosed56(p, {c, def: JO5, at: J_STAND}, kitPose56('P01', 'front', {}, face), {face: 'happy', S: 56040, t, tint: {to: '#2a1a10', u: 0.4}}, log);
    if (a && out > 0.02) paintTongueOut(p, a, {variant: 'yai', out, seed: 59950});
    // F17: nothing wider than half the eye spacing (about 0.36 K, K = head half width) crosses his face
    const K = a ? (a.chin - a.headTop) / 2.39 : 0, avoid = a ? {at: a.head as Pt, r: 1.25 * K, max: 0.18 * K} : undefined;
    const fr = z5Front(p, c, t, [{...SNOW, avoid}], {...LOOK5, sheenFrom: 300, sheenTo: 335}, false);
    // Fix R2 (VD56-16): no cup here: at SET02-D it would fall inside the silhouette
    const cl = local >= PATH[0][0] ? paintSnowClump(p, c, unproject(c, pathAt(local), depth), CLUMP, {t, k: 1, S: 61050}) : null;
    return {...L, snowBack: b.snow, snowFront: fr.snowFront, clump: cl ? {at: cl.at.map(Math.round), r: Math.round(cl.r)} : null, tongue: Math.round(out * 100) / 100,
      dist: Math.round(dist * 100) / 100};
  }};
};
