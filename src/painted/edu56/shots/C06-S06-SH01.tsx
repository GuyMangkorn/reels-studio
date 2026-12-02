// EDU-EP56-LONG C06-S06-SH01 [17580, 17722), SET04-C, Z6, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S06-SH01.md).
// Boss G14 (30 Nov 2026). L126: behind the bag a square light glows on the ooze. G13's SET04-C turned 20 deg left (`floorC`: the bubble is
// a lit glass edge at the right); truck x -0.6 -> -0.9 (in-out, f0-141) carries the camera past the bag, so the bag slides right of the
// phone and the light behind it comes clear. The phone (A2 `paintPhone`, magic case) is propped screen-up on a hummock 3.2 m out, straight behind the bag at f0, its
// lit screen tipped toward the lens so it reads as a straight-edged square, with a rectangular spill of light on the ooze round it (the
// only straight-edged light in the video). The light is low behind the bag at f0 and swells to full at f66 (cue -a, the hopeful twinkle).
// Shared with the other G14 shots: `PHONE_AT`, `PHONE_YAW`, `paintFloorPhone`, `BAG_C`.
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import type {YCam} from '../../kit/ycam';
import {logDisc} from '../bubble';
import {filler, paintHalo} from '../cast56';
import {paintBagAt} from '../props-floor';
import {paintPhone} from '../props-top';
import {FLOOR_BUBBLE} from '../set-floor';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {floorAtYaw, floorBack, floorC, floorFront, r2, Z6} from './C06-S03-SH01';

const N = 142;
/** The camera at the truck start (G13's turned SET04-C at z 3.0). */
const C0 = floorC(3.0);
/** The phone on the ooze, world: 3.2 m out from the truck-start lens, straight behind the bag at f0 (outside the glass: 1.6 m from the bubble). */
export const PHONE_AT: V3 = (() => { const q = floorAtYaw(C0, 880, 3.2); return [q[0], 0.035, q[2]]; })();
/** The phone's yaw so its screen faces the SET04-C lens (paintPhone yaw is the opposite sign of the camera's). */
export const PHONE_YAW = 20;
/** The bag in the SET04-C shots: 1.7 m out, just above the ooze, covering the phone at f0; the truck moves it about 110 px right of it. */
export const BAG_C: V3 = (() => { const q = floorAtYaw(C0, 905, 1.7); return [q[0], 0.04, q[2]]; })();

/**
 * The phone propped on the ooze, screen lit: a rectangular spill of light on the floor round it, then the phone itself (`pitch` tips the
 * screen up from facing the lens), its glow. `lit` 0..1. Returns the phone's picture centre and half-length.
 */
export const paintFloorPhone = (p: Painter, c: YCam, lit: number, o: {pitch?: number; S?: number} = {}) => {
  const S = o.S ?? 61000, F = filler(p, c, S), [x, , z] = PHONE_AT, a = (PHONE_YAW * Math.PI) / 180;
  const quad = (w: number, d: number): V3[] => [[-w, -d], [w, -d], [w, d], [-w, d]].map(([u, v]) => [x + u * Math.cos(a) + v * Math.sin(a), 0.004, z - u * Math.sin(a) + v * Math.cos(a)] as V3);
  F.w(0, '#cfe4ff', Math.round(70 * lit), quad(0.45, 0.4));
  F.w(1, '#e8f4ff', Math.round(95 * lit), quad(0.26, 0.22));
  F.w(2, '#ffffff', Math.round(80 * lit), quad(0.14, 0.12));
  const ph = paintPhone(p, c, {at: PHONE_AT, yaw: PHONE_YAW, pitch: o.pitch ?? 58, screen: lit > 0.15 ? 'on' : 'off', glow: lit}, S + 100);
  if (ph) paintHalo(p, S + 200, ph.centre, ph.px * (2.5 + 3.5 * Math.min(1, lit)), '#e8f4ff', 85 * lit, 5, 0.75);
  return ph;
};

export const shot = (local: number): Pic56 => {
  const t = local / 30, c: YCam = {...floorC(3.0), x: mix(-0.6, -0.9, easeIO(local / (N - 1)))}, o = FLOOR_BUBBLE;
  const lit = mix(0.3, 0.6, seg(local, 0, 56)) + 0.4 * seg(local, 58, 70);
  const bag: V3 = [BAG_C[0] + 0.03 * Math.sin(t * 0.6), BAG_C[1] + 0.015 * Math.sin(t * 0.8 + 1), BAG_C[2]];
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (q: object) => Object.assign(L, q);
    logDisc(log, floorBack(p, c, t, o, {n: 90}));
    const ph = paintFloorPhone(p, c, lit);
    if (ph) log({phone: {centre: ph.centre.map(Math.round), px: Math.round(ph.px)}});
    const b = paintBagAt(p, c, bag, t, 59600);
    if (b) log({bag: {centre: b.centre.map(Math.round), h: Math.round(b.h), bottom: Math.round(b.centre[1] + b.h / 2)}});
    floorFront(p, c, o);
    return {...L, camX: r2(c.x), lit: r2(lit)};
  }};
};
