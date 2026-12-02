// EDU-EP56-LONG C06-S03-SH01 [15847, 15986), SET04-C, Z6, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S03-SH01.md).
// Boss G13 (30 Nov 2026). L114: the floor rises into the lamp light (the lens sinks with the bubble, eye 0.62 -> 0.20 over f0-58, so the
// ooze climbs the frame and comes out of the dark as the lamp reaches it); by f58 a fist-sized porous mound (A6 `paintXeno`, 0.10 m)
// sits on the ooze 0.9 m from the lens at the push end (A6 `XENO-LOW`: eye 0.20). Push z 3.0 -> 2.6 over the whole shot. The gauge
// `10,800 ม.` is the Editor's Hud56. The bubble hangs 0.5-0.8 m above the floor, its glass and lamp at the top right.
// Shared with every G13 SET04 shot: `floorBack`, `floorFront`, `floorC`, `floorAtYaw`, `Z6`, `HOVER`.
import {washAt} from '../../kit/draw';
import type {Painter, Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import type {YCam} from '../../kit/ycam';
import {bubbleOf, logDisc, paintBubbleBack, paintBubbleFront, paintLampPool} from '../bubble';
import {circle3, figure56, type Fig56, filler, jo, JO_TEE} from '../cast56';
import {paintParticles, paintWater, ZONES} from '../column';
import {unproject} from '../creatures-c0203';
import {paintXeno} from '../creatures-c0506';
import {FLOOR_BUBBLE, paintFloor, paintSilt, SET04_C} from '../set-floor';
import {easeIO, mix, seg, type Pic56} from '../shots56';

export const Z6 = ZONES.Z6;
/** Bubble centre 0.5 m above its landing spot (C06-S03-SH03 sheet: "still hovering 0.5 m above the floor"). */
export const HOVER: V3 = [FLOOR_BUBBLE[0], FLOOR_BUBBLE[1] + 0.5, FLOOR_BUBBLE[2]];
export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const r2 = (n: number) => Math.round(n * 100) / 100;
/** SET04-C turned 20 deg to the left of the brief's yaw 0: at yaw 0 the bubble (and Jo's legs through it) fill the right two thirds of a
 *  floor close; turned, the glass stays a lit edge on the right and the floor subject has the frame. Level camera, so `floorAtYaw` works. */
export const floorC = (z: number, y = SET04_C.y, yawDeg = -20): YCam => ({...SET04_C, y, z, yaw: (yawDeg * Math.PI) / 180});
/** The floor point a level camera (any yaw) sees at screen x `sx`, `d` m ahead (screen y = hy + f * c.y / d). */
export const floorAtYaw = (c: YCam, sx: number, d: number): V3 => { const q = unproject(c, [sx, c.hy + (c.f * c.y) / d], d); return [q[0], 0, q[2]]; };
const look = (o: V3) => bubbleOf('Z6', {lampOn: true, o, noFrontBand: true});
/**
 * SET04 plate behind the bubble: Z6 water, the ooze, the lamp pool (`pool` 0..1), lit silt in the water, the floor's own light under a
 * hovering bubble, then the bubble back. `dark` 0..1 lays the black over the floor before the lamp reaches it.
 */
export const floorBack = (p: Painter, c: YCam, t: number, o: V3, x: {pool?: number; mound?: boolean; dark?: number; n?: number; bubble?: boolean} = {}) => {
  const pool = x.pool ?? 1, lift = o[1] - FLOOR_BUBBLE[1];
  paintWater(p, Z6);
  paintFloor(p, c, t, 57800, {mound: x.mound ?? true});
  if (lift > 0.05) { // the lamp's light on the ooze under a hovering bubble: a lit ellipse apart from the glass (reads as the gap)
    const F = filler(p, c, 58090);
    F.w(0, '#b9b09c', Math.round(70 * pool), circle3([o[0], 0.006, o[2]], 1.5, 'y', 36));
    F.w(1, '#d8cfbb', Math.round(55 * pool), circle3([o[0], 0.008, o[2]], 0.8, 'y', 30));
  }
  if ((x.dark ?? 0) > 0.01) washAt(p, 58095, '#050507', Math.round(235 * (x.dark ?? 0)), [[-40, 300], [1960, 300], [1960, 1120], [-40, 1120]], 0.05, 0.3);
  paintLampPool(p, c, o, 2.5, '#fff0d6', 90 * pool);
  paintParticles(p, c, Z6, {n: x.n ?? 110, t, box: [[-4, 0.1, -6], [4, 3.5, Math.min(2.8, c.z - 0.5)]], lit: {at: add(o, [0, 1.1, 0]), reach: 2.5, col: '#efe6d2'}});
  return x.bubble === false ? {x: 0, y: 0, r: 0} : paintBubbleBack(p, c, look(o));
};
/** Jo standing inside the bubble at J-STAND (offset from the bubble centre `o`), lamp-tinted as LF56-06; `x` overrides pose, face, place, fig. */
export const JO6 = jo(JO_TEE.lamp);
export const joAt = (o: V3, dx = -0.45, dz = 0.1): V3 => [o[0] + dx, o[1] - 0.85, o[2] + dz];
export const joInside = (p: Painter, c: YCam, o: V3, t: number, x: Partial<Fig56> & {S?: number; log?: (q: object) => void} = {}) =>
  figure56(p, c, {def: JO6, at: joAt(o), pose: 'P01', face: 'neutral', t, shadow: '#2a241c', tint: {to: '#3a2414', u: 0.08}, ...x}, x.S ?? 57900, x.log);
/** The bubble's front glass; once it rests on the ooze, the silt ring over the glass bottom (LF56-06 order). */
export const floorFront = (p: Painter, c: YCam, o: V3, sheen?: [number, number]) => {
  paintBubbleFront(p, c, sheen ? {...look(o), sheenFrom: sheen[0], sheenTo: sheen[1]} : look(o));
  if (o[1] - FLOOR_BUBBLE[1] < 0.02) paintSilt(p, c, o);
};

const N = 139;
/** The mound 0.9 m ahead of the lens at the push end (z 2.6, eye 0.20), a little left of centre, away from the glass on the right. */
const MOUND = floorAtYaw(floorC(2.6, 0.2), 860, 0.9);

export const shot = (local: number): Pic56 => {
  const t = local / 30, sink = seg(local, 0, 58), c = floorC(mix(3.0, 2.6, easeIO(local / (N - 1))), mix(0.62, 0.2, sink));
  const o: V3 = add(HOVER, [0, mix(0.32, 0.2, local / (N - 1)), 0]), lamp = seg(local, 6, 58);
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (q: object) => Object.assign(L, q);
    logDisc(log, floorBack(p, c, t, o, {pool: mix(0.45, 1, lamp), mound: false, dark: 1 - lamp}));
    joInside(p, c, o, t, {face: 'tired', tint: {to: '#2a2018', u: 0.35}, S: 57900});
    const m = paintXeno(p, c, MOUND, 0.1, {lit: mix(0.15, 1, lamp)});
    if (m) log({mound: {base: m.base.map(Math.round) as Pt, w: Math.round(m.w), h: Math.round(m.h)}});
    floorFront(p, c, o);
    return {...L, camZ: r2(c.z), eye: r2(c.y), lamp: r2(lamp)};
  }};
};
