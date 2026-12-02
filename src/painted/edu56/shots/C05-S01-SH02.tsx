// EDU-EP56-LONG C05-S01-SH02 [10611, 10805), SET02-A, Z5 lamp, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C05-S01-SH02.md).
// Boss G10 (30 Nov 2026). L079: 4 km, two degrees outside. Jo at J-LEAN (G06's SET02-A mark: head clear of the hatch on the push) hugging
// himself (A1 `hugShirt56`, kit P42) and shivering the whole shot (kit `shiver` frequencies 6.25 / 9.4 Hz, as G07 C04-S01-SH03), scared;
// teeth chatter f57-90 (clench mouth opening and closing, cue -a). f115: his breath fogs the inside of the front glass beside and below his
// mouth (a soft pale patch on the glass that grows f107-123 and slowly fades, cue -b). Tiny cup on its string (scale 0.5 since C04-S05-SH02).
// No snow yet (it starts in SH03). Push z 3.40 -> 3.25, inOutSine.
// Also exports the G10 Z5 helpers for C05-S01/S02: `Z5`, `LOOK5`, `JO5`, `JO_LAMP5`, `z5Back`, `z5Front`, `kitPose56`, `talkOpen56`.
import {washAt} from '../../kit/draw';
import type {FaceState} from '../../kit/head';
import {hairFront} from '../../kit/hair';
import type {Painter, Pt} from '../../kit/painter';
import type {AnyPoseId} from '../../kit/poses';
import type {FigPose} from '../../kit/cast';
import type {V3} from '../../kit/space';
import {camPoint, type YCam} from '../../kit/ycam';
import {bubbleOf, LAMP, logDisc, paintBubbleBack, paintBubbleFront, paintCup, paintLampPool, SET02, type BubbleLook} from '../bubble';
import {circlePts, jo, JO_TEE} from '../cast56';
import {paintParticles, paintWater, ZONES} from '../column';
import {paintSnow, type SnowField, type SnowOpts} from '../creatures-c0506';
import {hugShirt56, paintPosed56, type Posed56, type View56} from '../poses56';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {J_LEAN} from './C03-S02-SH01';

export const Z5 = ZONES.Z5;
/** Z5 bubble, lamp on; `LOOK5A` moves the sheen crescent to the upper right, off Jo's face in SET02-A (as G06 `LOOK_Z3A`). */
export const LOOK5: BubbleLook = bubbleOf('Z5', {lampOn: true});
export const LOOK5A: BubbleLook = bubbleOf('Z5', {lampOn: true, sheenFrom: 298, sheenTo: 336});
export const JO5 = jo(JO_TEE.lamp);
/** `outline` with the hands' footprint cut out from below, by horizontal rows: one polygon, notched around the union of the capsules. */
const notched = (outline: Pt[], h: {segs: [Pt, Pt][]; r: number}): Pt[] => {
  const ys = outline.map((q) => q[1]), y0 = Math.min(...ys), y1 = Math.max(...ys), left: Pt[] = [], right: Pt[] = [], inL: Pt[] = [], inR: Pt[] = [], top: Pt[] = [];
  for (let y = y0 + 1; y < y1; y += 2) {
    const xs: number[] = [];
    outline.forEach((a, i) => { const b = outline[(i + 1) % outline.length]; if ((a[1] - y) * (b[1] - y) < 0) xs.push(a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1])); });
    if (xs.length < 2) continue;
    const wl = Math.min(...xs), wr = Math.max(...xs);
    let hl = Infinity, hr = -Infinity;
    for (const [a, b] of h.segs) for (let i = 0; i <= 24; i++) {
      const px = a[0] + ((b[0] - a[0]) * i) / 24, py = a[1] + ((b[1] - a[1]) * i) / 24, d = h.r * h.r - (y - py) ** 2;
      if (d > 0) { hl = Math.min(hl, px - Math.sqrt(d)); hr = Math.max(hr, px + Math.sqrt(d)); }
    }
    if (hr < hl) { if (inL.length) break; left.push([wl, y]); right.push([wr, y]); continue; }
    left.push([wl, y]); right.push([wr, y]);
    inL.push([Math.max(wl, Math.min(wr, hl)), y]); inR.push([Math.max(wl, Math.min(wr, hr)), y]);
  }
  if (inL.length) top.push(inL[0], inR[0]);
  return [...right, ...inR.slice().reverse(), ...top.slice().reverse(), ...inL, ...left.slice().reverse()];
};
/** Sick green on Jo's face skin only (F16): one even flat tint over the face window under the spiky hairline, so none lands on hair.
 *  The window is rebuilt from the kit's `hairFront('spiky')` and head egg (as `head.ts` `faceWindow`, which is not exported) and placed
 *  from the rig anchors (AN17). `cock` = the pose's head cock (deg). `hands` = hands and forearms across the lower face, as picture
 *  segments of radius `r` that stay untinted. `k` 0..1. */
export const paintGreenFace5 = (p: Painter, a: {head: number[]; headTop: number; chin: number}, k: number,
  o: {cock?: number; hands?: {segs: [Pt, Pt][]; r: number}; S?: number} = {}) => {
  if (k <= 0.01) return;
  const [hx, hy] = a.head, K = (a.chin - a.headTop) / 2.39, cock = ((o.cock ?? 0) * Math.PI) / 180;
  const faceAt = (g: number): Pt => { const s = Math.sin(g); return [Math.cos(g) * (1 - 0.07 * Math.max(0, s)), s < 0 ? 1.05 * s : 1.22 * s]; };
  const angle = (v: number) => Math.asin(Math.max(-1, Math.min(1, v < 0 ? v / 1.05 : v / 1.22)));
  const inside = ([u, v]: Pt) => v > -1 && Math.abs(u) < Math.abs(faceAt(angle(v))[0]) - 0.005;
  // hairline: the longest run of hair-cap points inside the face, screen right to left
  const hair = hairFront('spiky').hair[0], n = hair.length, start = hair.findIndex((q) => !inside(q));
  let line: Pt[] = [], cur: Pt[] = [];
  for (let j = 1; j <= n; j++) {
    const q = hair[(Math.max(0, start) + j) % n];
    if (inside(q)) cur.push(q);
    else { if (cur.length > line.length) line = cur; cur = []; }
  }
  if (cur.length > line.length) line = cur;
  if (line[0][0] < line[line.length - 1][0]) line = line.slice().reverse();
  const aL = Math.PI - angle(line[line.length - 1][1]), aR = angle(line[0][1]);
  const win: Pt[] = [...line.map(([u, v]): Pt => [u, v - 0.02]), ...Array.from({length: 49}, (_, i): Pt => { const q = faceAt(aL + ((aR - aL) * i) / 48); return [q[0] * 0.97, q[1] * 0.98]; })];
  const full = win.map(([u, v]): Pt => {
    const x = u * K, y = v * K;
    return [hx + x * Math.cos(cock) - y * Math.sin(cock), hy + x * Math.sin(cock) + y * Math.cos(cock)];
  });
  const poly = o.hands ? notched(full, o.hands) : full;
  const {brush} = p;
  brush.seed(o.S ?? 59960);
  brush.noStroke();
  brush.noFill();
  brush.wash('#4cc23c', 82 * k * p.alpha);
  brush.polygon(poly);
  brush.noWash();
};
export const JO_LAMP5 = {shadow: '#3a2a1c', tint: {to: '#3a2414', u: 0.08}};
/** Marine snow for one shot: A6 field, density 0..1 (stable members), count, seed. Back and front layers share the same members. */
export type Snow5 = {field: SnowField; density?: number; n?: number; S?: number; size?: number; minPx?: number; avoid?: SnowOpts['avoid']};

/** Z5 plate: water ramp, lamp pool, a few slow specks, the back snow layer and the bubble's back half (returns the picture disc).
 *  `dim` 0..1 lays a black veil over the open water before the pool (the C05-S02 "tiny bubble in black" wides). */
export const z5Back = (p: Painter, c: YCam, t: number, snow: Snow5[] = [], look: BubbleLook = LOOK5, pool = 110, dim = 0) => {
  paintWater(p, Z5);
  if (dim > 0.01) washAt(p, 59870, '#010205', 200 * dim, [[-20, -20], [1940, -20], [1940, 1100], [-20, 1100]], 0, 0);
  paintLampPool(p, c, [0, 0, 0], 3, '#fff0d6', pool);
  paintParticles(p, c, Z5, {n: 70, t, rise: 0.1, lit: {at: LAMP, reach: 3, col: '#fff0d6'}});
  const s = snow.map((f) => paintSnow(p, c, t, {...f, field: {...f.field, layer: 'back'}}));
  return {disc: paintBubbleBack(p, c, look), snow: s};
};
/** Tiny cup (scale 0.5) on its string, the bubble's front half, then the front snow layer. */
export const z5Front = (p: Painter, c: YCam, t: number, snow: Snow5[] = [], look: BubbleLook = LOOK5, cup = true) => {
  paintBubbleFront(p, c, look);
  const cu = cup ? paintCup(p, c, [0, 0, 0], 0.5, 56300, 0.12) : null;
  const s = snow.map((f) => paintSnow(p, c, t, {...f, field: {...f.field, layer: 'front'}}));
  return {cup: cu ? {top: cu.top.map(Math.round), bot: cu.bot.map(Math.round)} : null, snowFront: s};
};
/** A kit pose (any view) as a `Posed56`, so `paintPosed56` can carry a face override and log like the A1 poses. */
export const kitPose56 = (pose: AnyPoseId, view: View56 = 'front', fig: Partial<FigPose> = {}, faceState?: Partial<FaceState>): Posed56 =>
  ({pose, view, fig, faceState, arms: {}, marks: {}});
/** Talking mouth opening on dialogue frames a..b (5 of every 8 frames open, as G03's `talk56`); 0 outside. */
export const talkOpen56 = (local: number, a: number, b: number, amp = 0.55) => (local >= a && local <= b && local % 8 < 5 ? amp * (0.6 + 0.4 * Math.abs(Math.sin(local * 0.9))) : 0);

const N = 194, FOG = 115;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.A, z: mix(3.4, 3.25, easeIO(local / (N - 1)))};
  const f1 = 2 * Math.PI * 6.25 * t, f2 = 2 * Math.PI * 9.375 * t;
  const at: V3 = [J_LEAN[0] + 0.004 * Math.sin(f1), J_LEAN[1], J_LEAN[2]];
  const chatter = local >= 57 && local <= 90, fog = seg(local, FOG - 8, FOG + 8) * (1 - 0.6 * seg(local, FOG + 30, N - 1));
  return {paper: Z5.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    logDisc(log, z5Back(p, c, t, [], LOOK5A).disc);
    const pl = {c, def: JO5, at}, hug = hugShirt56(pl, {k: 0.3});
    const face: Partial<FaceState> = chatter ? {mouth: 'clench', open: local % 4 < 2 ? 0.25 : 0.05} : {};
    const a = paintPosed56(p, pl, {...hug, faceState: face, fig: {...hug.fig, nod: [0.03 * Math.sin(f2), (hug.fig.nod?.[1] ?? -0.1) + 0.02 * Math.sin(f1 + 0.5)]}},
      {face: 'scared', S: 56090, t, tint: JO_LAMP5.tint, shadow: JO_LAMP5.shadow}, log);
    const fr = z5Front(p, c, t, [], LOOK5A);
    // breath fog (F15): a soft patch on the front glass beside and below the mouth (alpha at most 0.35), clear of the eyes and mouth
    if (a && fog > 0.01) {
      const K = (a.chin - a.headTop) / 2.39, mx = a.head[0] + K * (1.5 + 0.2 * fog), my = a.chin - K * 0.15, r = K * (0.55 + 0.4 * fog), {brush} = p;
      // six flat rings of 0.067 alpha each: soft edge, at most 0.34 at the centre
      brush.seed(59900);
      brush.noStroke();
      brush.noFill();
      brush.wash('#eef6f8', 17 * fog * p.alpha);
      for (let i = 0; i < 6; i++) brush.polygon(circlePts(mx - i * K * 0.03, my + i * K * 0.02, r * (1 - i * 0.13), r * 0.7 * (1 - i * 0.13), 32));
      brush.noWash();
      L.fogAt = {at: [Math.round(mx), Math.round(my)], r: Math.round(r)};
    }
    const mouth = camPoint(c, [at[0], at[1] + 1.45, at[2]]);
    return {...L, cup: fr.cup, chatter, fog: Math.round(fog * 100) / 100, mouthW: mouth?.map(Math.round), camZ: Math.round(c.z * 100) / 100};
  }};
};
