// EDU-EP56-LONG C01-S04-SH02 [1971, 2211), SET01-H, HARD hero (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C01-S04-SH02.md).
// Built by Boss G03 (30 Nov 2026). From above the rail: the bubble sits on the deck edge (f0), hops the rail by itself (f12, a ballistic
// arc whose bottom clears the rail top; it passes close under the lens), hits the sea at f36 (splash), sinks (fully under by f70, still
// readable at f104 with Tom waving small at the top) and the dark below swallows the lower frame by f220.
// Camera (the full 3D hero move): starts on SET01-H as A2 measured it (-0.6, 3.8, -1.6, pitch -62, f 1000) and cranes down to y 3.2 while
// pulling back outboard to z -3.2 and tilting up to pitch -54 (f 850) to follow the splash out from the hull: the board's crane 3.80 -> 3.20
// alone keeps the sinking bubble under the caption band (probe out/edu56/g03-cam3.ts). Submerged depth is drawn at 0.75 of the real depth
// (refraction), and the sea's wash covers the part of the bubble below the waterline, thicker with depth.
// Order (set-boat.ts H): high plate, Tom, (bubble while it is inboard of the rail), rail, (bubble once outboard), splash, dark.
import {washAt} from '../../kit/draw';
import {mixColor, type Pt} from '../../kit/painter';
import {poseFor} from '../../kit/poses';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, mixYCam, type YCam} from '../../kit/ycam';
import {paintBubbleBack, paintBubbleFront} from '../bubble';
import {circlePts, jo, TOM, W56} from '../cast56';
import {paintCupAt} from '../props-top';
import {BUBBLE_DECK, DECK_CUP, DECK_EYELET, paintBoatHigh, paintBoatRailHigh, paintBoatSplash, SEA56, SET01} from '../set-boat';
import {clamp01, easeIO, easeOut, mix, seg, type ShotFn56} from '../shots56';
import {deckLook56, paintWho56} from './C01-S03-SH01';

const D = Math.PI / 180;
const CAM0: YCam = {...SET01.H, pitch: -54 * D}, CAM1: YCam = {...SET01.H, y: 3.2, z: -3.4, pitch: -48 * D, f: 760};
const SEA_Y = -1.6, TOM_H: V3 = [0.9, 0, 0.3];
/** Jo's feet in the bubble: 0.45 m to the side so the hatch on top (seen from above, drawn by `paintBubbleBack`) does not sit on his head. */
const JO_OFF: V3 = [0.45, -0.85, 0.05];
const EYE_OFF: V3 = [DECK_EYELET[0] - BUBBLE_DECK[0], DECK_EYELET[1] - BUBBLE_DECK[1], DECK_EYELET[2] - BUBBLE_DECK[2]];
const CUP_OFF: V3 = [DECK_CUP[0] - BUBBLE_DECK[0], DECK_CUP[1] - BUBBLE_DECK[1], DECK_CUP[2] - BUBBLE_DECK[2]];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

/** The bubble centre (real world) at shot-local frame `f`. */
const centreAt = (f: number): V3 => {
  if (f < 12) return [BUBBLE_DECK[0], BUBBLE_DECK[1] + 0.03 * Math.sin(Math.max(0, f - 6) * 1.6), BUBBLE_DECK[2]]; // a little rock before the hop
  if (f < 36) { const s = (f - 12) / 24; return [BUBBLE_DECK[0], mix(1.2, -0.4, s) + 4 * 1.85 * s * (1 - s), mix(BUBBLE_DECK[2], -1.6, s)]; }
  if (f < 70) { const s = seg(f, 36, 70, easeOut); return [BUBBLE_DECK[0], mix(-0.4, -2.6, s), mix(-1.6, -1.8, s)]; }
  const s = (f - 70) / 150; return [BUBBLE_DECK[0], mix(-2.6, -3.1, s), mix(-1.8, -2.2, s)];
};
/** Where the camera sees it: below the sea the depth shows at 0.75 (refraction). */
const seen = (v: V3): V3 => (v[1] < SEA_Y ? [v[0], SEA_Y + (v[1] - SEA_Y) * 0.75, v[2]] : v);

export const shot: ShotFn56 = (f) => {
  const c = mixYCam(CAM0, CAM1, 0.8 * seg(f, 8, 46, easeIO) + 0.2 * seg(f, 46, 239, (t) => t));
  const real = centreAt(f), o = seen(real), sub = clamp01((SEA_Y - (real[1] - 1.2)) / 2.4); // 0 dry .. 1 fully under
  const depth = Math.max(0, SEA_Y - real[1]);
  // Tom's wave: P07, the forearm swings about the elbow (the bone keeps its length)
  const g = camPoint(c, TOM_H)!, u = camUnit(c, TOM_H), pf = poseFor('P07', TOM, g, u, 'front');
  const arm = pf.rArm!, via = arm.via!, sw = 0.4 * Math.sin((f / 30) * Math.PI * 2 * 1.5);
  const dx = arm.to[0] - via[0], dy = arm.to[1] - via[1], to: Pt = [via[0] + dx * Math.cos(sw) - dy * Math.sin(sw), via[1] + dx * Math.sin(sw) + dy * Math.cos(sw)];
  const dark = seg(f, 140, 220, easeIO);
  const out: Record<string, unknown> = {};
  return {paper: SEA56.far, log: {o: real.map((v) => Math.round(v * 100) / 100), sub: Math.round(sub * 100) / 100}, paint: (p) => {
    paintBoatHigh(p, c);
    paintWho56(p, c, {def: TOM, at: TOM_H, pose: 'P07', face: 'happy', fig: {rArm: {...arm, to}}}, 57400, out, 'tom');
    const bubble = () => {
      const look = deckLook56(o, {glass: mixColor('#eef8fb', SEA56.near, sub * 0.6)});
      const d = paintBubbleBack(p, c, look);
      paintWho56(p, c, {def: jo(), at: add(o, JO_OFF), pose: 'P29', face: 'smug', shadow: '#5f8aa6',
        tint: sub > 0 ? {to: SEA56.near, u: Math.min(0.55, 0.15 + depth * 0.1)} : undefined}, 57450, out, 'jo');
      paintBubbleFront(p, c, look);
      // the sea over the submerged part (the waterline is level in the picture at this distance)
      if (sub > 0) {
        const wl = camPoint(c, [o[0], SEA_Y, o[2] - 0.6])![1];
        const pts = circlePts(d.x, d.y, d.r * 1.02, d.r * 1.02, 48).map(([x, y]): Pt => [x, Math.max(y, Math.min(wl, d.y + d.r))]);
        washAt(p, 57480, SEA56.near, Math.min(200, 70 + depth * 35), pts, 0.05, 0.1);
      }
      // the cup on its string (deck eyelet side): hangs in the air, floats up off the eyelet under water
      const eye = add(o, EYE_OFF), cup = sub > 0.6 ? add(eye, [0.1, 0.38, -0.1]) : add(o, CUP_OFF);
      paintCupAt(p, c, cup, {from: eye, tint: sub > 0.6 ? Math.min(0.6, depth * 0.12) : 0});
      out.bubble = {x: Math.round(d.x), y: Math.round(d.y), r: Math.round(d.r)};
    };
    if (real[2] > 0) { bubble(); paintBoatRailHigh(p, c); } else { paintBoatRailHigh(p, c); bubble(); }
    if (f >= 36) { const s = camPoint(c, [real[0], SEA_Y, real[2]])!; paintBoatSplash(p, s, camUnit(c, [real[0], SEA_Y, real[2]]) * 1.25, seg(f, 36, 84, easeOut)); out.splash = s.map(Math.round); }
    // the dark below rises and swallows the lower frame
    if (dark > 0) for (let i = 0; i < 18; i++) {
      const top = mix(1100, 470, dark) + i * 22;
      washAt(p, 57700 + i, '#08192b', 30 * dark, [[-20, top], [W56 + 20, top - 12], [W56 + 20, 1100], [-20, 1100]], 0.1, 0.1);
    }
    return out;
  }};
};
