// EDU-EP56-LONG C01-S03-SH05 [1812, 1867), SET01-A, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C01-S03-SH05.md).
// Built by Boss G03 (30 Nov 2026). Jo inside at the front of the floor, P15 palms on the glass, scared; Tom at the rail waving (P07, the
// forearm swings about the elbow so the bone stays its length), laughing from f46. The hatch on top: its lid stands open on the hinge,
// swings down f32-36, the locking ring spins shut f36-44 (four lugs travel round, motion arcs), a plop ring at f44.
// Camera: SET01-A pushing z -3.20 -> -3.00 over f0-54. Order (set-boat.ts A): boat back, bubble back, Jo, bubble front, palm prints, hatch,
// cup on the eyelet, Tom, rail, foreground.
import {hardFill, inkLine, washAt} from '../../kit/draw';
import type {Painter, Pt} from '../../kit/painter';
import {poseFor} from '../../kit/poses';
import type {V3} from '../../kit/space';
import {camPoint, camPoly, camUnit, type YCam} from '../../kit/ycam';
import {paintBubbleBack, paintBubbleFront} from '../bubble';
import {circlePts, jo, TOM} from '../cast56';
import {paintCupAt} from '../props-top';
import {BUBBLE_DECK, DECK_CUP, DECK_EYELET, paintBoatBack, paintBoatFore, paintBoatRail, SET01, TOM_RAIL} from '../set-boat';
import {camLine, easeIn, easeOut, seg, type ShotFn56} from '../shots56';
import {deckLook56, GLASS_SHADOW56, joInside56, paintWho56} from './C01-S03-SH01';

const CAM0 = SET01.A, CAM1 = {...SET01.A, z: -3.0};
const JO_A = joInside56(-0.7);
const BRASS = '#d4a44a', BRASS_D = '#8a6420', INK_B = '#4a3410';
const HATCH: V3 = [BUBBLE_DECK[0], BUBBLE_DECK[1] + 1.17, BUBBLE_DECK[2]], HR = 0.28;

/** The hatch lid: `open` 1 = standing on its hinge (far edge), 0 = shut; `spin` radians of the locking ring; `plop` 0..1 the seal ring. */
const paintHatch = (p: Painter, c: YCam, open: number, spin: number, plop: number, S = 57600) => {
  const th = (100 * Math.PI / 180) * open;
  const lid = (w: number, u: number, lift = 0): V3 => [HATCH[0] + u, HATCH[1] + 0.04 + lift - (w - HR) * Math.sin(th), HATCH[2] + HR + (w - HR) * Math.cos(th)];
  const ring = (rr: number, lift: number) => Array.from({length: 36}, (_, i) => { const a = (i / 36) * Math.PI * 2; return lid(rr * Math.sin(a), rr * Math.cos(a), lift); });
  // rim (a short collar on the glass) under the lid
  const collar = camPoly(c, Array.from({length: 36}, (_, i) => { const a = (i / 36) * Math.PI * 2; return [HATCH[0] + HR * Math.cos(a), HATCH[1], HATCH[2] + HR * Math.sin(a)] as V3; }));
  if (collar.length > 2) { hardFill(p, S, BRASS_D, collar); inkLine(p, S + 1, collar, {weight: 2.5, color: INK_B, curve: 0, still: true}); }
  const under = camPoly(c, ring(HR, -0.04)), top = camPoly(c, ring(HR, 0.02));
  if (under.length > 2) hardFill(p, S + 2, BRASS_D, under);
  if (top.length > 2) { hardFill(p, S + 3, BRASS, top); inkLine(p, S + 4, top, {weight: 2.5, color: INK_B, curve: 0, still: true}); }
  // the locking ring's four lugs and a handle bar across the lid, turned by `spin`
  for (let i = 0; i < 4; i++) {
    const a = spin + (i * Math.PI) / 2, q = camPoint(c, lid(HR * 1.02 * Math.sin(a), HR * 1.02 * Math.cos(a), 0));
    if (q) { const r = Math.max(4, camUnit(c, HATCH) * 0.035); hardFill(p, S + 10 + i, '#f0cf7a', circlePts(q[0], q[1], r, r * 0.8, 10)); inkLine(p, S + 14 + i, circlePts(q[0], q[1], r, r * 0.8, 10), {weight: 1.5, color: INK_B, curve: 0, still: true}); }
  }
  const h0 = camPoint(c, lid(0.2 * Math.sin(spin), 0.2 * Math.cos(spin), 0.05)), h1 = camPoint(c, lid(-0.2 * Math.sin(spin), -0.2 * Math.cos(spin), 0.05));
  if (h0 && h1) inkLine(p, S + 20, [h0, h1], {closed: false, weight: Math.max(5, camUnit(c, HATCH) * 0.05), color: '#6a4a18', curve: 0, still: true});
  // motion arcs while it spins, the seal ring at the plop
  if (spin > 0 && spin < 3 * Math.PI) for (let k = 0; k < 2; k++) {
    const arc = camPoly(c, Array.from({length: 10}, (_, i) => { const a = spin - 0.9 + k * Math.PI + i * 0.09; return lid(HR * 1.25 * Math.sin(a), HR * 1.25 * Math.cos(a), 0.03) as V3; }));
    if (arc.length > 1) inkLine(p, S + 30 + k, arc, {closed: false, weight: 3, color: '#fff6d8', curve: 0.2, still: true});
  }
  if (plop > 0 && plop < 1) {
    const q = camPoint(c, HATCH)!, u = camUnit(c, HATCH), rr = u * HR * (1.1 + 0.9 * plop);
    inkLine(p, S + 40, circlePts(q[0], q[1] - 6, rr, rr * 0.32, 32), {weight: 2 + 5 * (1 - plop), color: '#ffffff', curve: 0, still: true});
    for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + (i - 1) * 0.6, d = u * HR * (1.1 + 0.6 * plop);
      inkLine(p, S + 41 + i, [[q[0] + d * Math.cos(a), q[1] - 10 + d * 0.8 * Math.sin(a)], [q[0] + (d + 22) * Math.cos(a), q[1] - 10 + (d + 22) * 0.8 * Math.sin(a)]], {closed: false, weight: 3.5 * (1 - plop) + 1, color: '#ffffff', curve: 0, still: true}); }
  }
};

export const shot: ShotFn56 = (f) => {
  const c = camLine(CAM0, CAM1, f, 0, 54);
  const open = 1 - seg(f, 32, 36, easeIn), spin = f < 36 ? 0 : 3 * Math.PI * seg(f, 36, 44, easeOut), plop = f >= 44 ? seg(f, 44, 52, easeOut) : 0;
  // Tom's wave: the P07 forearm swings +-0.35 rad about the elbow (about 1.6 waves a second), bigger while he laughs
  const g = camPoint(c, TOM_RAIL)!, u = camUnit(c, TOM_RAIL), pf = poseFor('P07', TOM, g, u, 'front');
  const arm = pf.rArm!, via = arm.via!, sw = (f >= 46 ? 0.45 : 0.35) * Math.sin((f / 30) * Math.PI * 2 * 1.6);
  const dx = arm.to[0] - via[0], dy = arm.to[1] - via[1], to: Pt = [via[0] + dx * Math.cos(sw) - dy * Math.sin(sw), via[1] + dx * Math.sin(sw) + dy * Math.cos(sw)];
  const laugh = f >= 46;
  const out: Record<string, unknown> = {};
  return {paper: '#86aed3', log: {open: Math.round(open * 100) / 100, spin: Math.round(spin * 10) / 10}, paint: (p) => {
    paintBoatBack(p, c);
    const look = deckLook56();
    const d = paintBubbleBack(p, c, look);
    const a = paintWho56(p, c, {def: jo(), at: JO_A, pose: 'P15', face: 'scared', shadow: GLASS_SHADOW56}, 57450, out, 'jo');
    paintBubbleFront(p, c, look);
    // palms pressed on the glass: a misted print round each hand
    const uj = camUnit(c, JO_A);
    if (a) for (const [i, h] of [a.rHand, a.lHand].entries()) {
      washAt(p, 57470 + i, '#f4fbff', 120, circlePts(h[0], h[1], uj * 0.085, uj * 0.1, 16), 0.1, 0.1);
      inkLine(p, 57474 + i, circlePts(h[0], h[1], uj * 0.1, uj * 0.115, 20), {weight: 2, color: '#ffffff', curve: 0, still: true});
    }
    paintHatch(p, c, open, spin, plop);
    paintCupAt(p, c, DECK_CUP, {from: DECK_EYELET});
    paintWho56(p, c, {def: TOM, at: TOM_RAIL, pose: 'P07', face: laugh ? 'laugh' : 'happy', fig: {rArm: {...arm, to}, nod: laugh ? [0, 0.04 * Math.sin(f * 1.4)] : [0, 0]}}, 57400, out, 'tom');
    paintBoatRail(p, c);
    paintBoatFore(p);
    return {...out, bubble: {x: Math.round(d.x), y: Math.round(d.y), r: Math.round(d.r)}, hatch: camPoint(c, HATCH)?.map(Math.round), tomArm: {via: via.map(Math.round), to: to.map(Math.round), len: Math.round(Math.hypot(dx, dy))}};
  }};
};
