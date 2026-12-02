import {type CastDef, type FigPose, shoulderPoint} from '../kit/cast';
import {hardFill, inkLine, washAt} from '../kit/draw';
import type {ExpressionId} from '../kit/expressions';
import {paintFigureAt} from '../kit/figure-at';
import {hash} from '../kit/hash';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import {PEOPLE} from '../kit/people';
import type {AnyPoseId} from '../kit/poses';
import type {V3} from '../kit/space';
import {dress} from '../kit/wardrobe';
import {camPoint, camPoly, camUnit, type YCam} from '../kit/ycam';

// EDU-EP56-LONG cast, landscape lens and shared geometry helpers (Film W3.1 look pass + spike SP56-1, 30 Nov 2026; EDU-EP56-BRIEF-R1
// "Cast", "Technical handoff"). One home: the bubble, the column, the sets and the look stills import from here; Boss hardens at W5.2.
// JO: `man-spiky + new: red-photo-tee` (the kit `park-casual` cut recoloured: bright red crew tee, khaki knee shorts, black sandals = black
// shoes with a skin-coloured sock; the cap dropped). The tee colour is a per-zone input (light arc: red / maroon / near-black / red under the lamp).
// TOM: `man-buzz + park-casual` as filed (mustard tee, denim shorts, blue cap).
// Boss A0 (W5.2, 30 Nov 2026; EDU-EP56-BOARD-R2 "Boss batches"): hardened in place, owner A0 only. B56-01 Long frame constants
// (`CAPTION_BAND56`, `FALL56`, `SHAFTS56`, `FLASH56`), B56-03 tee stages (`TeeStage`, `teeOf`), the figure helper `figure56` and
// `shoulder56` moved here from look.tsx so shot files share them. A later batch that needs a change here returns it, never edits.

/** The first 16:9 painted deliverable: 1920 x 1080. */
export const W56 = 1920, H56 = 1080;
/** B56-01 caption band of the Long frame (EDU-EP56-BOARD-R2 "Projection"): no face, cup or hero creature inside it; feet and the bubble's
 *  lower rim may be. Editor's SP56-3 may move it; this is the one home. */
export const CAPTION_BAND56 = {x0: 240, x1: 1680, y0: 860, y1: 1010} as const;
/** Options for kit `fallMarks`/`Fall` in this frame (the kit default caption band [860, 1248] is the portrait one). */
export const FALL56 = {width: 1920, height: 1080, captionBand: [860, 1010] as [number, number]};
/** Kit `Shafts` fades out above the band; kit `Flash` spans the full width (its default 1080 is portrait). */
export const SHAFTS56 = {fadeY: 820} as const;
export const FLASH56 = {fadeY: 860, width: 1920} as const;

const spiky = PEOPLE['man-spiky'];
const park = dress(spiky, 'park-casual');
/** Jo's tee per light-arc zone (brief "Light arc per depth zone"). `lamp`: the red the lamp gives back from L057 (same key as `red`). */
export const JO_TEE = {red: '#c8302c', maroon: '#4a2a2e', black: '#2a2226', lamp: '#c8302c'} as const;
/** B56-03 tee stage by line (EDU-EP56-BOARD-R2 "Cast and continuity"): red C01 to L024, maroon L025, near-black L027-L055, lamp red from L057. */
export type TeeStage = keyof typeof JO_TEE;
/** The tee colour between two stages, `u` 0..1 (an in-shot step such as L025 or the lamp at L057); `teeOf('red')` is the plain key. */
export const teeOf = (from: TeeStage, to: TeeStage = from, u = 0) => mixColor(JO_TEE[from], JO_TEE[to], Math.min(1, Math.max(0, u)));
export const jo = (tee: string = JO_TEE.red): CastDef => ({...park, outfit: {...park.outfit, shirt: tee, sleeve: tee, pants: '#b8a27a', shoes: '#1e1b1a',
  shorts: {sock: spiky.head.skin}, gear: undefined}});
export const TOM: CastDef = dress(PEOPLE['man-buzz'], 'park-casual');

const deg = (d: number) => (d * Math.PI) / 180;
/**
 * Kit yaw camera centred for 1920 wide (B56-01: `cx: 420` on the 1080-wide formula, `exists-unintegrated` until this module; the
 * picture centre is x 960). `f` px per metre at 1 m depth, `hy` 540.
 */
export const lens56 = (x: number, y: number, z: number, yaw: number, f = 1300, pitch = 0, hy = 540): YCam =>
  ({x, y, z, yaw: deg(yaw), pitch: deg(pitch), f, hy, cx: 420, near: 0.05});

/** A world circle (centre, radius, plane-normal axis) as a polygon. */
export const circle3 = (c: V3, r: number, axis: 'x' | 'y' | 'z', n = 32, ry = r): V3[] => Array.from({length: n}, (_, i) => {
  const a = (i / n) * Math.PI * 2, u = r * Math.cos(a), v = ry * Math.sin(a);
  return axis === 'z' ? [c[0] + u, c[1] + v, c[2]] : axis === 'x' ? [c[0], c[1] + v, c[2] + u] : [c[0] + u, c[1], c[2] + v];
});
/** World-polygon fill helpers bound to one camera and seed base: `f` flat, `w` wash, `ink` a still ink line. */
export const filler = (p: Painter, c: YCam, S: number) => ({
  f: (s: number, col: string, pts: V3[]) => { const q = camPoly(c, pts); if (q.length >= 3) hardFill(p, S + s, col, q); return q; },
  w: (s: number, col: string, op: number, pts: V3[]) => { const q = camPoly(c, pts); if (q.length >= 3) washAt(p, S + s, col, op, q, 0.2, 0.3); return q; },
  ink: (s: number, pts: V3[], o: {color?: string; weight?: number; closed?: boolean} = {}) => { const q = camPoly(c, pts); if (q.length >= 2) inkLine(p, S + s, q, {curve: 0, still: true, ...o}); },
});

/** Vertical colour ramp over the whole frame (flat bands, top -> bottom through `via`). */
export const paintRamp = (p: Painter, S: number, top: string, bottom: string, via?: string, bands = 18, w = W56, h = H56) => {
  for (let i = 0; i < bands; i++) {
    const e = (i + 0.5) / bands, col = via ? (e < 0.5 ? mixColor(top, via, e * 2) : mixColor(via, bottom, e * 2 - 1)) : mixColor(top, bottom, e);
    hardFill(p, S + i, col, [[-20, (i * h) / bands - 2], [w + 20, (i * h) / bands - 2], [w + 20, ((i + 1) * h) / bands + 2], [-20, ((i + 1) * h) / bands + 2]]);
  }
};
/** A soft round glow: `rings` washes from the outer halo to the core. */
export const paintHalo = (p: Painter, S: number, [x, y]: Pt, r: number, col: string, peak = 120, rings = 5, squash = 1) => {
  for (let i = 0; i < rings; i++) {
    const k = 1 - i / rings, rr = r * (0.25 + 0.75 * k);
    washAt(p, S + i, col, peak * (0.18 + 0.5 * (1 - k)), circlePts(x, y, rr, rr * squash, 24), 0.1, 0.1);
  }
};
export const circlePts = (x: number, y: number, rx: number, ry = rx, n = 24): Pt[] =>
  Array.from({length: n}, (_, i) => [x + rx * Math.cos((i / n) * Math.PI * 2), y + ry * Math.sin((i / n) * Math.PI * 2)] as Pt);
/** Deterministic 0..1 per index (no Math.random). */
export const h01 = (n: number) => hash(n);

/** A posed kit figure for the EP56 sets (moved from look.tsx by A0): `at` is the feet point in world metres. */
export type Fig56 = {def: CastDef; at: V3; pose: AnyPoseId; face: ExpressionId; view?: 'front' | 'back' | 'left' | 'right'; fig?: Partial<FigPose>; tint?: {to: string; u: number}; shadow?: string; scale?: number; t?: number};
const r0 = (n: number) => Math.round(n);
/** Paints `f` on camera `c` and logs its measured anchors as `{[name]: {top, bottom, h, headTop, chin, face, head, rHand, lHand}}`. */
export const figure56 = (p: Painter, c: YCam, f: Fig56, S: number, log: (o: object) => void = () => undefined, name = 'jo') => {
  const a = paintFigureAt(p, c, f.def, {at: f.at, view: f.view ?? 'front', pose: f.pose, face: f.face, t: f.t ?? 0, seed: S, scale: f.scale,
    shadow: f.shadow ? {color: f.shadow, op: 60} : false, tint: f.tint, fig: f.fig});
  if (a) log({[name]: {top: r0(a.top), bottom: r0(a.bottom), h: r0(a.bottom - a.top), headTop: r0(a.headTop), chin: r0(a.chin), face: r0(a.chin - a.headTop), head: a.head.map(r0), rHand: a.rHand.map(r0), lHand: a.lHand.map(r0)}});
  return a;
};
/** Shoulder anchor in picture px of a front or profile figure standing at `at`. */
export const shoulder56 = (c: YCam, def: CastDef, at: V3, side: 'r' | 'l', view: 'front' | 'right' = 'front', fig: Partial<FigPose> = {}): Pt =>
  shoulderPoint(def, camPoint(c, at)!, camUnit(c, at), {face: {} as FigPose['face'], ...fig, view}, side);
