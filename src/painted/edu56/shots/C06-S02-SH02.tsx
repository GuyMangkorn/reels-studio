// EDU-EP56-LONG C06-S02-SH02 [14990, 15039), SET02-A, Z6 lamp, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S02-SH02.md).
// Boss G12 (30 Nov 2026). L108: Jo at J-STAND reaches toward the glass (fix R1 F07: his LEFT arm out to screen right, clear of the torso, elbow soft, `paintOpenHand56` palm to the
// lens, thumb up; the earlier P16 reach at the lens read as a ball on the chest; RIGHT arm hangs),
// hungry and happy, talking "กุ้ง! กุ้งทะเลลึก!" f4-43. The amphipods that landed in SH01 sit on the outside of the front glass
// (`glassAmphsA`, also SH04), skittering a little, around him and clear of his face and of the caption band. Push z 3.40 -> 3.25.
// Exports `glassAmphsA` (amphipods on the SET02-A front glass; `look` turns every one to a picture point).
import {armBones, shoulderPoint, type Arm} from '../../kit/cast';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Painter, Pt} from '../../kit/painter';
import {poseFor} from '../../kit/poses';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {J_STAND, logDisc, SET02} from '../bubble';
import {glassAt, paintAmphipodPx} from '../creatures-c0506';
import {paintOpenHand56, paintPosed56} from '../poses56';
import {easeIO, hashU, mix, type Pic56} from '../shots56';
import {JO6, JO_LAMP6, kit6, talk6, z6Back, z6Front, Z6} from './C06-S01-SH03';

/** Picture points (SET02-A at its start: disc centre (842, 540), r 507) where amphipods sit on the front glass: two rings at 0.55 and 0.8 r,
 *  away from Jo's head and body (x 520-880, y < 720) and above the caption band (y < 820). Each is lifted onto the glass with A6 `glassAt`,
 *  so they move with the camera. */
const SPOTS: Pt[] = Array.from({length: 26}, (_, i): Pt => {
  const r = 507 * (i % 2 ? 0.8 : 0.55) * (1 + 0.06 * hashU(i, 21)), a = (i / 26) * 2 * Math.PI + 0.2 * hashU(i, 23);
  return [842 + r * Math.cos(a), 540 + r * Math.sin(a)];
}).filter(([x, y]) => y < 820 && !(x > 520 && x < 880 && y < 720)).slice(0, 18);
const REF_A = SET02.A;
/** Amphipods on the SET02-A front glass (paint after the bubble front). `look` (picture px) turns them all to face it with `turn` 0..1;
 *  otherwise each keeps its own heading and skitters in place. `len` is in metres (picture-stage 8.5 cm, about 50 px here: real 4-5 cm read 27 px). */
export const glassAmphsA = (p: Painter, c: YCam, t: number, o: {look?: Pt; turn?: number; len?: number; still?: boolean} = {}) => {
  let drawn = 0;
  SPOTS.forEach((s, i) => {
    const v = glassAt(REF_A, s);
    const q = v ? camPoint(c, v) : null;
    if (!v || !q) return;
    const hop = o.still ? 0 : 0.012 * Math.sin(t * (3 + hashU(i, 2)) + i), at: Pt = [q[0] + hop * camUnit(c, v), q[1]];
    const own = {dir: hashU(i, 5) > 0 ? 1 : -1, ang: 0.6 * hashU(i, 9)};
    let dir = own.dir, ang = own.ang;
    if (o.look && (o.turn ?? 0) > 0) {
      const vx = o.look[0] - at[0], vy = o.look[1] - at[1], d = vx >= 0 ? 1 : -1, a = Math.atan2(vy, Math.abs(vx)) * d;
      if ((o.turn ?? 0) >= 0.5) { dir = d; ang = mix(d === own.dir ? own.ang : 0, a, Math.min(1, ((o.turn ?? 0) - 0.5) * 2)); }
    }
    paintAmphipodPx(p, at, camUnit(c, v, 0.08) * (o.len ?? 0.085), {dir, ang, t, step: o.still ? 0 : 3, lit: 1, S: 64900 + i * 100});
    drawn++;
  });
  return drawn;
};

const N = 49;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.A, z: mix(3.4, 3.25, easeIO(local / (N - 1)))};
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    logDisc(log, z6Back(p, c, t));
    const g = camPoint(c, J_STAND)!, u = camUnit(c, J_STAND), base = poseFor('P01', JO6, g, u, 'front');
    // LEFT arm (screen right): both segments one bone, upper arm out and down, forearm out and slightly up
    const [b1, b2] = armBones(JO6), sh = shoulderPoint(JO6, g, u, {view: 'front'}, 'l'), reach = 0.006 * Math.sin(t * 7) * u;
    const via: Pt = [sh[0] + b1 * u * Math.cos(0.42), sh[1] + b1 * u * Math.sin(0.42)];
    const to: Pt = [via[0] + b2 * u * Math.cos(-0.18) * 0.99 + reach, via[1] + b2 * u * Math.sin(-0.18) * 0.99];
    const lArm: Arm = {to, via, exact: true, noHand: true};
    const posed = kit6('P01', {...base, lArm}, {mouth: 'shout', open: 0.3 + talk6(local, 4, 43, 0.6)});
    paintPosed56(p, {c, def: JO6, at: J_STAND}, {...posed, held: (q) => {
      paintOpenHand56(q, 57800, to, -0.22, 1.55 * u, mittenThumbSide('left', 'palm'), JO6.head.skin);
    }}, {face: 'happy', S: 57100, t, ...JO_LAMP6}, log);
    log({armL: {sh: sh.map(Math.round), via: via.map(Math.round), to: to.map(Math.round)}});
    log({cup: z6Front(p, c)});
    const n = glassAmphsA(p, c, t);
    return {...L, amphs: n, camZ: Math.round(c.z * 100) / 100};
  }};
};
