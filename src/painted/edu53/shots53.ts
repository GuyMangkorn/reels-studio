import type {V3} from '../kit/space';
import type {YCam} from '../kit/ycam';
import type {LookDef} from './look';
import {lens} from './set-kitchen';

// EDU-EP53-SHORT W5.2 shared shot interface (Boss batch H1, 29 Nov 2026; EDU-EP53-BOARD-R2, VOICE-R1 1872 frames; fix round 5: +36 f in B04-SH02, 1908 frames). Later passes (H2 `boss`,
// E1 `boss-apply`) import this module and the H1 shot functions and do not edit them: the shot table (BOARD-R2 shot map), the batches, the
// clocks (eased segments, talk flaps), the board's lenses (orbit formula, CAM-LIVE), the places and the label. A shot is a pure function of
// its local frame returning a `LookDef` (look.tsx), so every frame is direct-seekable; `shots-index.tsx` renders it.

export const SHOTS53 = [
  ['B01-SH01', 0, 39], ['B01-SH02', 39, 88], ['B01-SH03', 88, 188], ['B01-SH04', 188, 285], ['B02-SH01', 285, 359], ['B02-SH02', 359, 408],
  ['B02-SH03', 408, 442], ['B02-SH04', 442, 496], ['B02-SH05', 496, 593], ['B02-SH06', 593, 689], ['B02-SH07', 689, 796], ['B03-SH01', 796, 862],
  ['B03-SH02', 862, 942], ['B03-SH03', 942, 1109], ['B03-SH04', 1109, 1228], ['B03-SH05', 1228, 1295], ['B03-SH06', 1295, 1393],
  ['B04-SH01', 1393, 1528], ['B04-SH02', 1528, 1652], ['B04-SH03', 1652, 1743], ['B04-SH04', 1743, 1908],
] as const;
export type Shot53 = (typeof SHOTS53)[number][0];
/** BOARD-R2 "Boss batches". */
export const H1_53: Shot53[] = ['B01-SH01', 'B01-SH02', 'B01-SH03', 'B02-SH01', 'B02-SH02', 'B02-SH04', 'B02-SH05', 'B02-SH06'];
export const H2_53: Shot53[] = ['B03-SH01', 'B03-SH03', 'B03-SH04', 'B03-SH05', 'B03-SH06', 'B04-SH01', 'B04-SH03', 'B04-SH04'];
export const E1_53: Shot53[] = ['B01-SH04', 'B03-SH02', 'B02-SH03', 'B02-SH07', 'B04-SH02'];
export const rangeOf = (shot: Shot53) => { const [, start, end] = SHOTS53.find(([id]) => id === shot)!; return {start, end, n: end - start}; };
/** A shot: its local frame (0 … n-1) → the picture. */
export type ShotFn = (local: number) => LookDef;

// ------------------------------------------------------------------ clocks
export const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
export const easeIO = (t: number) => { const u = clamp01(t); return u * u * (3 - 2 * u); };
/** Eased progress of `local` through [a, b] (in-out by default). */
export const seg = (local: number, a: number, b: number, e: (t: number) => number = easeIO) => e((local - a) / (b - a || 1));
export const lin = (t: number) => clamp01(t);
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const mixV = (a: V3, b: V3, u: number): V3 => [mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], u)];
/** 0 → 1 → 0 over [a, b] (sine hump). */
export const hump = (local: number, a: number, b: number) => (local <= a || local >= b ? 0 : Math.sin((Math.PI * (local - a)) / (b - a)));
/** Talk flap: open on alternate 4-frame beats inside the VO spans (local frames). */
export const talking = (local: number, spans: [number, number][]) => spans.some(([a, b]) => local >= a && local < b) && Math.floor(local / 4) % 2 === 0;
/** `เรื่องสมมุติ` from global 88 (B01-SH03 local 0) to the end (BOARD-R2 Cast and continuity). */
export const labelOn = (global: number) => global >= 88;

// ------------------------------------------------------------------ lenses (BOARD-R2 Shared: staging frame)
/** Board orbit line: camera = pivot + r · (−sin yaw, 0, cos yaw), y = eye. */
export const orbit = (pivot: V3, yawDeg: number, r: number, eye: number, pitchDeg: number, f: number, hy: number): YCam => {
  const a = (yawDeg * Math.PI) / 180;
  return lens(pivot[0] - r * Math.sin(a), eye, pivot[2] + r * Math.cos(a), yawDeg, f, hy, pitchDeg);
};
/** Every field of two lenses eased together (B02-SH01 "every field eased together"). */
export const mixLens = (a: YCam, b: YCam, u: number): YCam => ({x: mix(a.x, b.x, u), y: mix(a.y, b.y, u), z: mix(a.z, b.z, u), yaw: mix(a.yaw, b.yaw, u), f: mix(a.f, b.f, u), hy: mix(a.hy, b.hy, u), pitch: mix(a.pitch ?? 0, b.pitch ?? 0, u), near: a.near});
/** CAM-LIVE (brief VD53-02): fixed at the phone. */
export const CAM_LIVE = lens(0.05, 1.42, 1.6, 0, 1500, 640, -2);
/** CAM-RING end = the approved LF-KITCHEN lens. */
export const CAM_RING_END = lens(-1.3, 1.55, 3.4, 20, 1150, 1060, -6);

// ------------------------------------------------------------------ places (BOARD-R2 Cast and continuity, look-pass overrides)
export const MINT_LIVE: V3 = [0.05, 0, 0.45];
export const MINT_STOMP: V3 = [-0.55, 0, 0.42];
export const MOM_JUICER: V3 = [-1.15, 0, 0.14];
/** Mint at MINT-STOMP faces Mom's side as a front three-quarter (heading -60: facing -x turned 30 deg toward the room). */
export const MINT_STOMP_HEADING = -60;
/** MOM-TURNED heading: facing +x turned toward the room. Board 45; 40 keeps her at or under 45 deg off the CAM-TWO lens (B02-SH05 acceptance). */
export const MOM_TURNED_HEADING = 40;
export const KITCHEN_PAPER = '#efe6d6';
/** Glass levels (BOARD-R2 "The glass"). */
// R5-01: Mint's second sip is seen in B04-SH02 (0.7 -> 0.6), so B04-SH03 and B04-SH04 start at `afterMint2` and Mom's sip lands lower.
export const LEVEL = {full: 0.9, afterMom1: 0.8, afterMom2: 0.7, afterMint2: 0.6, afterMom3: 0.5} as const;
