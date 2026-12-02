// EDU-EP56-LONG C06-S01-SH03 [14151, 14255), SET02-A, Z6 lamp, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S01-SH03.md).
// Boss G12 (30 Nov 2026). L102: Jo sits on the floor disc at J-SIT (fix R1 F05: `floorHug56`, profile facing screen right, head turned to the lens), crying (kit tears),
// pleading at the lens: the crying mouth opens and closes on the syllables f4-98, the head tips up to plead; f98 a small sniff (a quick
// head lift and drop, cue -a), then he holds. Tiny cup (scale 0.5, since C04-S05-SH02). Push z 3.40 -> 3.20, inOutSine.
// Also exports the G12 Z6 helpers for C06-S01/S02: `Z6`, `LOOK6`, `LOOK6A`, `JO6`, `JO_LAMP6`, `z6Back`, `z6Front`, `kit6`, `talk6`.
import type {FigPose} from '../../kit/cast';
import type {FaceState} from '../../kit/head';
import type {Painter} from '../../kit/painter';
import type {AnyPoseId} from '../../kit/poses';
import type {YCam} from '../../kit/ycam';
import {bubbleOf, J_SIT, LAMP, LAMP_REACH, logDisc, paintBubbleBack, paintBubbleFront, paintCup, paintLampPool, SET02, type BubbleLook} from '../bubble';
import {jo, JO_TEE} from '../cast56';
import {paintParticles, paintWater, ZONES} from '../column';
import {floorHug56, paintPosed56, type Posed56} from '../poses56';
import {bump, easeIO, mix, type Pic56} from '../shots56';

export const Z6 = ZONES.Z6;
/** Z6 bubble, lamp on; `LOOK6A` puts the sheen crescent upper right, off Jo's face in SET02-A (as G06/G10). */
export const LOOK6: BubbleLook = bubbleOf('Z6', {lampOn: true});
export const LOOK6A: BubbleLook = bubbleOf('Z6', {lampOn: true, sheenFrom: 298, sheenTo: 336});
export const JO6 = jo(JO_TEE.lamp);
export const JO_LAMP6 = {shadow: '#3a2a1c', tint: {to: '#3a2414', u: 0.08}};
/** Z6 plate: the darkest water, the lamp pool (reach 2.5 m, brief), slow lit specks, the bubble's back half. Returns the picture disc. */
export const z6Back = (p: Painter, c: YCam, t: number, look: BubbleLook = LOOK6A, far?: () => void) => {
  paintWater(p, Z6);
  far?.();
  paintLampPool(p, c, [0, 0, 0], LAMP_REACH.Z6 ?? 2.5, '#fff0d6', 100);
  paintParticles(p, c, Z6, {n: 70, t, rise: 0.12, lit: {at: LAMP, reach: 2.5, col: '#fff0d6'}});
  return paintBubbleBack(p, c, look);
};
/** Tiny cup (scale 0.5) on its string, then the bubble's front half. */
export const z6Front = (p: Painter, c: YCam, look: BubbleLook = LOOK6A, cup = true) => {
  paintBubbleFront(p, c, look);
  const cu = cup ? paintCup(p, c, [0, 0, 0], 0.5, 56300, 0.12) : null;
  return cu ? {top: cu.top.map(Math.round), bot: cu.bot.map(Math.round)} : null;
};
/** A kit pose as a `Posed56` (face override through `faceState`). */
export const kit6 = (pose: AnyPoseId, fig: Partial<FigPose> = {}, faceState?: Partial<FaceState>): Posed56 => ({pose, view: 'front', fig, faceState, arms: {}, marks: {}});
/** Talking mouth on dialogue frames a..b: open 5 of every 8 frames (as G03/G10), 0 outside. */
export const talk6 = (local: number, a: number, b: number, amp = 0.55) => (local >= a && local <= b && local % 8 < 5 ? amp * (0.6 + 0.4 * Math.abs(Math.sin(local * 0.9))) : 0);

const N = 104, SNIFF = 98;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.A, z: mix(3.4, 3.2, easeIO(local / (N - 1)))};
  // pleading: head tips up toward the lens while he talks; the sniff is a quick lift-and-drop of the head at f98
  const plead = local >= 4 && local <= 98 ? 1 : 0, sniff = bump(local, SNIFF + 1, 2);
  const nod: [number, number] = [0.01, -0.025 * plead - 0.03 * sniff + 0.012 * Math.sin(t * 5) * plead];
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    logDisc(log, z6Back(p, c, t));
    const open = local > SNIFF ? 0.12 : 0.25 + talk6(local, 4, 96, 0.5);
    const pl = {c, def: JO6, at: J_SIT};
    paintPosed56(p, pl, {...floorHug56(pl, {head: 'front', nod}), faceState: {mouth: 'shout', open, tears: 1}}, {face: 'crying', S: 57100, t, ...JO_LAMP6}, log);
    log({cup: z6Front(p, c)});
    return {...L, camZ: Math.round(c.z * 100) / 100, open: Math.round(open * 100) / 100};
  }};
};
