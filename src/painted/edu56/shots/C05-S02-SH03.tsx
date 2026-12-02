// EDU-EP56-LONG C05-S02-SH03 [11964, 12088), SET02-D, Z5 lamp, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C05-S02-SH03.md).
// Boss G10 (30 Nov 2026). L088 "ต้อม… แกตัวเล็กลงนะ ผอมลงป่ะเนี่ย": the tiny cup on its string (scale 0.5, the smeared word: G09 `paintCupD`)
// close; Jo behind the glass at (0.0, floor, 0.5) (J-STAND moved toward the cup's side), lowered to the cup's level (kit `poseMix` P01 -> P35 at 0.55, as G09 C04-S05-SH03) with his face
// close behind it, looking at it tenderly: sad at f0, warming to happy over f4-16, talking f4-118. Softer behind the glass (tint 0.4).
// Snow drifts outside (A6 field `D`, fewer). Camera SET02-D on the cup's line, 0.50 -> 0.42 m (G09 `camD`), inOutSine.
import type {Pt} from '../../kit/painter';
import {poseMix} from '../../kit/poses';
import {camPoint, camUnit} from '../../kit/ycam';
import {camK, J_CUP, logDisc} from '../bubble';
import type {V3} from '../../kit/space';
import {SNOW_FIELD} from '../creatures-c0506';
import {paintPosed56} from '../poses56';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {cupCentre, paintCupD} from './C04-S05-SH02';
import {JO5, kitPose56, LOOK5, talkOpen56, Z5, z5Back, z5Front, type Snow5} from './C05-S01-SH02';

const N = 124;
/** Jo's mark: from J-STAND 0.45 m toward the front glass on the cup's side, so his lowered face is close behind the glass by the cup. */
const AT: V3 = J_CUP;
const SNOW: Snow5 = {field: SNOW_FIELD.D, n: 60, S: 61200};

export const shot = (local: number): Pic56 => {
  const t = local / 30, dist = mix(0.85, 0.75, easeIO(local / (N - 1))), c = camK(dist);
  const warm = seg(local, 4, 16), open = talkOpen56(local, 4, 118, 0.45);
  const sway = 0.005 * Math.sin(t * 1.7), bob = 0.006 * Math.sin(t * 2.3 + 1);
  return {paper: Z5.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    const b = z5Back(p, c, t, [SNOW], LOOK5, 100);
    logDisc(log, b.disc);
    const g = camPoint(c, AT)!, u = camUnit(c, AT), body = poseMix('P01', 'P35', 0.55, JO5, g, u, 'front');
    const look: Pt = [0.6, 0.45];
    const face = warm < 0.5 ? {brow: 'worry' as const, eyes: 'half' as const, look, mouth: open > 0 ? 'talk' as const : 'frown' as const, open}
      : {brow: 'up' as const, eyes: 'dot' as const, look, mouth: open > 0 ? 'talk' as const : 'smile' as const, open};
    const a = paintPosed56(p, {c, def: JO5, at: AT}, kitPose56('P01', 'front', {crouch: body.crouch, rArm: body.rArm, lArm: body.lArm, nod: [0, 0], headCock: 8 * warm}, face),
      {face: warm < 0.5 ? 'sad' : 'happy', S: 56040, t, tint: {to: '#2a1a10', u: 0.15}}, log);
    // F17: nothing wider than half the eye spacing crosses his face
    const K = a ? (a.chin - a.headTop) / 2.39 : 0, avoid = a ? {at: a.head as Pt, r: 1.25 * K, max: 0.18 * K} : undefined;
    const fr = z5Front(p, c, t, [{...SNOW, avoid}], {...LOOK5, sheenFrom: 345, sheenTo: 375}, false);
    const cup = paintCupD(p, c, cupCentre(0.5, sway, bob), 0.5, 1);
    return {...L, snowFront: fr.snowFront, cupTop: cup.top.map(Math.round), cupBot: cup.bot.map(Math.round), cupH: Math.round(cup.h), gap: cup.gap, warm: Math.round(warm * 100) / 100, dist: Math.round(dist * 100) / 100};
  }};
};
