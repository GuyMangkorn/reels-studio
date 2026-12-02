// EDU-EP56-LONG C01-S03-SH01 [1434, 1519), SET01-B, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C01-S03-SH01.md).
// Built by Boss G03 (30 Nov 2026). Deck wide out to sea: the bubble on deck by the rail, Jo inside with his back to us leaning forward to
// look over the rail at the water (worried, L012 is his line; no face shows): back three-quarter toward screen left, the upper body tipping
// forward-left about the hip with the head down, Tom beside it on the right, happy. f39 Jo leans further.
// Camera: SET01-B trucking x 1.60 -> 1.30 over f0-84 (in-out). Draw order for B (set-boat.ts): sea, rail (behind the figures), Tom (farther
// than the bubble), bubble back, cup on its eyelet (far side, seen through the glass), Jo, bubble front.
// The small helpers at the top are shared by G03's SET01 shots (C01-S03-SH04/SH05, C01-S04-SH01/SH02) so they draw the deck bubble and
// figures the same way.
import type {CastDef, FigAnchors, FigPose} from '../../kit/cast';
import type {ExpressionId} from '../../kit/expressions';
import {paintFigureAt} from '../../kit/figure-at';
import type {FaceState} from '../../kit/head';
import type {Painter, Pt} from '../../kit/painter';
import type {AnyPoseId} from '../../kit/poses';
import type {V3} from '../../kit/space';
import type {YCam} from '../../kit/ycam';
import {bubbleOf, paintBubbleBack, paintBubbleFront, type BubbleLook} from '../bubble';
import {jo, TOM} from '../cast56';
import {paintCupAt} from '../props-top';
import {BUBBLE_DECK, DECK_CUP, DECK_EYELET, paintBoatRail, paintBoatSeaward, SET01, TOM_RAIL} from '../set-boat';
import {camLine, easeIO, seg, type ShotFn56} from '../shots56';

// ------------------------------------------------------------------ G03 shared helpers (SET01 deck shots)
/** A figure for the deck shots, with a face state (talking mouth, look) that cast56's `figure56` does not pass. */
export type Who56 = {def: CastDef; at: V3; pose: AnyPoseId; face: ExpressionId; view?: FigPose['view']; fig?: Partial<FigPose>;
  faceState?: Partial<FaceState>; tint?: {to: string; u: number}; shadow?: string | false; t?: number};
const r0 = (n: number) => Math.round(n), rp = (q: Pt): Pt => [r0(q[0]), r0(q[1])];
/** Paints `w` and stores its measured anchors in `out[name]` (head, face height, hands, shoulders) for the QA probe. */
export const paintWho56 = (p: Painter, c: YCam, w: Who56, S: number, out: Record<string, unknown>, name: string): FigAnchors | null => {
  const a = paintFigureAt(p, c, w.def, {at: w.at, view: w.view ?? 'front', pose: w.pose, face: w.face, faceState: w.faceState, t: w.t ?? 0, seed: S,
    shadow: w.shadow === false ? false : {color: w.shadow ?? '#3b3226', op: 60}, tint: w.tint, fig: w.fig});
  if (a) out[name] = {top: r0(a.top), bottom: r0(a.bottom), h: r0(a.bottom - a.top), headTop: r0(a.headTop), chin: r0(a.chin), head: rp(a.head),
    rHand: rp(a.rHand), lHand: rp(a.lHand), rShoulder: rp(a.rShoulder), lShoulder: rp(a.lShoulder)};
  return a;
};
/** Mouth while a line plays (shot-local frames `a`..`b`): open on 5 frames of every 8, the expression's own mouth between. */
export const talk56 = (f: number, a: number, b: number): Partial<FaceState> => (f >= a && f <= b && f % 8 < 5 ? {mouth: 'talk'} : {});
/** The Z0 bubble on deck (A0/A2 key) at `o` (default `BUBBLE_DECK`); the floor sits at `o.y - 0.85`. */
export const deckLook56 = (o: V3 = BUBBLE_DECK, extra: Partial<BubbleLook> = {}) => bubbleOf('Z0', {o, ...extra});
/** Glass-floor contact shadow colour for a figure inside the bubble. */
export const GLASS_SHADOW56 = '#5f8aa6';
/** Jo's feet inside the deck bubble: `dz` toward the cabin (+) or the rail (-) from the centre, `dx` along the deck. */
export const joInside56 = (dz = 0, dx = 0): V3 => [BUBBLE_DECK[0] + dx, BUBBLE_DECK[1] - 0.85, BUBBLE_DECK[2] + dz];

// ------------------------------------------------------------------ the shot
const CAM0 = SET01.B, CAM1: YCam = {...SET01.B, x: 1.3};

export const shot: ShotFn56 = (f) => {
  const c = camLine(CAM0, CAM1, f, 0, 84);
  // the lean: forward over the rail (head down, shoulders down), more from f39
  const k = 0.45 + 0.55 * seg(f, 18, 39, easeIO);
  const out: Record<string, unknown> = {};
  return {paper: '#86aed3', log: {lean: Math.round(k * 100) / 100}, paint: (p) => {
    paintBoatSeaward(p, c);
    paintBoatRail(p, c);
    paintWho56(p, c, {def: TOM, at: TOM_RAIL, pose: 'P01', face: 'happy', fig: {quarter: 'left', quarterDeg: 30}}, 57400, out, 'tom');
    const look = deckLook56();
    const d = paintBubbleBack(p, c, look);
    paintCupAt(p, c, DECK_CUP, {from: DECK_EYELET});
    paintWho56(p, c, {def: jo(), at: joInside56(-0.35, -0.05), pose: 'P01', face: 'worried', view: 'back', shadow: GLASS_SHADOW56,
      fig: {quarter: 'left', quarterDeg: 30, lean: -0.3 * k, headTilt: -0.5 * k, rise: -0.03 * k}}, 57450, out, 'jo');
    paintBubbleFront(p, c, look);
    return {...out, bubble: {x: r0(d.x), y: r0(d.y), r: r0(d.r)}};
  }};
};
