import {washAt as kitWash} from '../kit/draw';
import type {Painter, Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import type {YCam} from '../kit/ycam';
import {wWash as kitWWash} from '../kit/world';

// EDU-EP41 washes with the opacity as a 0..1 fraction (fix r1, 27 Nov 2026). The kit's `washAt` / `wWash` take p5.brush's 0..255 fill alpha;
// the W3.1 episode code passed 0..1, so every wash (shade, haze, rim light, damp patch, grain) painted at under 1/255 and the frames read flat
// (viewer check STOP-M2, HEAD-M4, BUS-M2). Every edu41 module imports these instead of the kit functions.
export const washAt = (p: Painter, seed: number, color: string, opacity: number, pts: Pt[], bleed?: number, texture?: number) => kitWash(p, seed, color, opacity * 255, pts, bleed, texture);
export const wWash = (p: Painter, c: YCam, seed: number, color: string, op: number, pts: V3[], bleed?: number, tex?: number) => kitWWash(p, c, seed, color, op * 255, pts, bleed, tex);
