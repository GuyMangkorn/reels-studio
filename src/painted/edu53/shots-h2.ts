import {createElement} from 'react';
import type {FigAnchors} from '../kit/cast';
import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import type {HandSide} from '../kit/hand-gestures';
import type {Frame3} from '../kit/hand-props';
import type {Prop3D} from '../kit/hand3d';
import {bodyAt, type Body} from '../kit/mid-hands';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {facePoint, paintTongueOut, TONGUE_FACES} from '../kit/tongue-out';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {EXPRESSIONS} from '../kit/expressions';
import {faceGeoOf, FORCED_SMILE, MINT, MOM, paintMomLines, paintStrangledSmile, paintTearLines, WELLNESS} from './cast53';
import {TheoryDoodle} from './e1-layers';
import {chatAt, viewersText, type LiveUIState} from './live-ui';
import type {LookDef} from './look';
import {
  BRUSH_CUP, COUNTER_Y, K, bodyFacing, chainOf, glassOccluder, glassOf, hand3dOf, keyOf, keyTrack, lens, hangOf, MINT_SIP, mittenChain, paintFig, paintForearm,
  paintGlassAt, paintJuiceGlass, TUBE_FLAT_AT, paintKitchen, paintMomExtras, placeKey, type ArmChain, type FigSpec, type HandKey, type KitchenOpts,
} from './set-kitchen';
import {KEY_HANG, KEY_SIP} from './shots-h1';
import {
  CAM_LIVE, hump, KITCHEN_PAPER, LEVEL, lin, MINT_LIVE, MINT_STOMP, mix, mixV, MOM_JUICER, MOM_TURNED_HEADING, orbit, seg, talking, type Shot53, type ShotFn,
} from './shots53';
import {paintTheatre, TH, GLASS_BASE, GLASS_H, theatreMap, type TheatreState} from './theatre';

// EDU-EP53-SHORT W5.2 hard batch H2 (Boss, 29 Nov 2026; EDU-EP53-BOARD-R2 shot blocks B03-SH01, SH03–SH06, B04-SH01, SH03, SH04). Each shot is a
// pure function of its local frame (`ShotFn`, direct-seekable). Every five-finger hand is `Hands3D` `handOnly` joined to a painted arm (user,
// 29 Nov 2026); the theatre cast keeps painted mittens. Mint's raised forearm is repainted in the sleeve colour `WELLNESS.top` (as in
// shots-h1.ts `mintLive` and set-kitchen.ts `paintMintLive`, fix R1-01).

// ------------------------------------------------------------------ shared helpers
/** A world direction in a body's hand frame (x outward for that side), for `HandKey.thumb`/`b`/`f`. */
const toBody = (b: Body, side: HandSide, w: V3): V3 => {
  const s = side === 'right' ? 1 : -1, d = (u: V3) => u[0] * w[0] + u[1] * w[1] + u[2] * w[2];
  return [s * d(b.x), d(b.y), d(b.z)];
};
const addF = (f: Frame3, k: number): Frame3 => ({...f, o: [f.o[0] + f.y[0] * k, f.o[1] + f.y[1] * k, f.o[2] + f.y[2] * k]});
/** The same lens with a picture-stage zoom folded into it (f and hy about the frame centre): used below 1, where scaling the canvas would show its edge. */
const zoomLens = (c: YCam, z: number): YCam => ({...c, f: c.f * z, hy: 960 + (c.hy - 960) * z});
/** Mom figure with any `fig` (walk, lean, head pitch), front extras when she faces the lens. */
const momFig = (p: Painter, c: YCam, s: Omit<FigSpec, 'def'>) => {
  const a = paintFig(p, c, {...s, def: MOM});
  if (a) paintMomLines(p, a, faceGeoOf(c, MOM, {at: s.at, heading: s.heading, view: s.view, fig: s.fig}), {...EXPRESSIONS[s.face ?? 'neutral'], ...s.faceState});
  const off = Math.abs(s.heading - (-(c.yaw * 180) / Math.PI));
  if (a && off < 60) paintMomExtras(p, a, camUnit(c, s.at), 'front');
  return a;
};
/** Repaint a raised forearm over the upper arm when the wrist is above the elbow: Mint in her sleeve colour (not the shade), Mom bare. */
const foreOver = (p: Painter, c: YCam, seed: number, a: ArmChain, who: 'mint' | 'mom', always = false) => {
  if (!always && a.W[1] <= a.E[1] + 0.03) return;
  if (who === 'mint') paintForearm(p, c, seed, a.E, a.W, WELLNESS.top);
  else paintForearm(p, c, seed, a.E, a.W, MOM.head.skin, 0.036, 0.028);
};

/** `new: cross-eyed` (B03-SH05): both irises pulled toward the nose by `k` 0..1, over a front `wide` kit eye (the eye white and the iris are
 *  repainted from the kit's lid curves, `head.ts` `lidAt`, so nothing of the old iris shows). Front view only. */
const paintCrossEyes = (p: Painter, a: FigAnchors, k: number, seed = 8600) => {
  const lk = (MINT.head as {look?: {eye?: string}}).look?.eye ?? 'almond';
  const hu = (lk === 'round' ? 0.16 : lk === 'hooded' ? 0.12 : lk === 'lidded' ? 0.135 : 0.145) * 1.3, hl = lk === 'round' ? 0.12 : lk === 'hooded' ? 0.075 : 0.08, tilt = lk === 'round' ? 0 : 0.025;
  for (const side of [-1, 1]) {
    const ex = side * 0.4, ey = 0.05, x = (u: number) => ex + side * (-0.21 + 0.42 * u), yc = (u: number) => ey - tilt * u + 0.01;
    const us = Array.from({length: 17}, (_, i) => i / 16);
    const up = us.map((u): Pt => [x(u), yc(u) - hu * Math.sin(Math.PI * u ** 0.85)]), lo = us.map((u): Pt => [x(u), yc(u) + hl * Math.sin(Math.PI * u ** 1.2)]);
    const toS = (q: Pt) => facePoint(a, q[0], q[1]);
    hardFill(p, seed + (side > 0 ? 0 : 10), '#ffffff', [...up, ...[...lo].reverse()].map(toS));
    const icx = ex - side * 0.105 * k, icy = ey + 0.01, r = 0.085;
    const yAt = (cv: Pt[], px: number) => cv.reduce((b, q) => (Math.abs(q[0] - px) < Math.abs(b[0] - px) ? q : b))[1];
    const clampIn = (px: number, py: number): Pt => { const xs = Math.min(Math.max(px, x(side > 0 ? 0 : 1)), x(side > 0 ? 1 : 0)); return [xs, Math.min(Math.max(py, yAt(up, xs)), yAt(lo, xs))]; };
    const iris = Array.from({length: 22}, (_, i) => { const t = (i / 22) * 2 * Math.PI; return clampIn(icx + r * Math.cos(t), icy + r * 1.05 * Math.sin(t)); });
    hardFill(p, seed + 1 + (side > 0 ? 0 : 10), '#4a3226', iris.map(toS));
    const pu = Array.from({length: 16}, (_, i) => { const t = (i / 16) * 2 * Math.PI; return clampIn(icx + 0.045 * Math.cos(t), icy + 0.047 * Math.sin(t)); });
    hardFill(p, seed + 2 + (side > 0 ? 0 : 10), '#1a120e', pu.map(toS));
    const cl = toS([icx + 0.025, icy - 0.03]), kk = facePoint(a, 0.01, 0)[0] - facePoint(a, 0, 0)[0];
    hardFill(p, seed + 3 + (side > 0 ? 0 : 10), '#ffffff', ell(cl[0], cl[1], 1.6 * kk, 1.6 * kk, 8));
    inkLine(p, seed + 4 + (side > 0 ? 0 : 10), up.map(toS), {closed: false, weight: 2.4 * kk, color: '#2b1f1a'});
    inkLine(p, seed + 5 + (side > 0 ? 0 : 10), lo.map(toS), {closed: false, weight: 0.8 * kk, color: '#7a5a48'});
  }
};

// ------------------------------------------------------------------ Mint at MINT-LIVE (B04-SH03, SH04)
const LIVE_BODY = bodyFacing(MINT, MINT_LIVE, 0);
/** Glass at the chest (B04-SH03 "chest (−0.12, 1.20, 0.62)"): back of the hand to the lens, fingers toward her midline, elbow down by the ribs. */
const KEY_CHEST: HandKey = {gesture: 'grip', lm: 'grip', at: [-0.12, 1.2, 0.62], thumb: [0, 1, 0], b: [0.25, 0, 1], pole: [0.45, -1, 0.05]};
/** The empty curl after the pluck (B04-SH04): the grip shape held empty where the glass was, a little loosened (`cupped` read as an open palm, h2-v2). */
const KEY_CURL: HandKey = {...KEY_CHEST, at: [-0.12, 1.19, 0.6], b: [0.35, -0.1, 1]};
/** `new: frozen-smile`: the on-air smile held stiff as a mask (closed grin), eyes wide and watering, worried brows. */
export const FROZEN_SMILE = {...FORCED_SMILE, mouth: 'grin' as const, eyes: 'wide' as const, brow: 'worry' as const, tears: 0, look: [0, 0] as Pt};
const mintAtLive = (p: Painter, c: YCam, r: ArmChain, l: ArmChain, face: FigSpec['face'], faceState: FigSpec['faceState'], tears: number, ring = true) => {
  const a = paintFig(p, c, {def: MINT, at: MINT_LIVE, heading: 0, view: 'front', face, faceState, r, l});
  if (a) {
    paintTearLines(p, a, tears, faceGeoOf(c, MINT, {at: MINT_LIVE, view: 'front'}));
    if (ring) { const hr = (a.chin - a.headTop) * 0.5; washAt(p, 7900, '#fff4e2', 40, ell(a.head[0], a.head[1] + hr * 0.1, hr * 0.8, hr * 0.85, 22), 0.4, 0.05); }
  }
  foreOver(p, c, 7580, r, 'mint'); foreOver(p, c, 7584, l, 'mint');
  return a;
};

// ------------------------------------------------------------------ B03-SH01 [796,862): the narrator answers Mom
const MOM_BODY = bodyFacing(MOM, MOM_JUICER, MOM_TURNED_HEADING);
const KEY_MOM_CHEST_110: HandKey = {gesture: 'grip', lm: 'grip', at: [-1.03, 1.1, 0.3], thumb: [0, 1, 0], b: [0.25, 0, 1], pole: [0.45, -1, -0.2]};
const camMomSh01 = (f: number) => { const e = seg(f, 0, 65); return orbit([-1.05, 1.3, 0.14], mix(-24, -32, e), mix(1.25, 1.15, e), 1.35, -3, 1400, 760); };
// LEFT hand: pointing screen right (toward Mint, off frame) with the back to the lens, sagging to relaxed at the waist (hand line).
const pointKey = (c: YCam, at: V3, gesture: 'point' | 'relaxed', fW: V3): HandKey => {
  const toCam: V3 = [c.x - at[0], 0, c.z - at[2]], L = Math.hypot(toCam[0], toCam[2]) || 1;
  return {gesture, lm: 'palm', at, f: toBody(MOM_BODY, 'left', fW), b: toBody(MOM_BODY, 'left', [toCam[0] / L, 0.1, toCam[2] / L]), pole: [0.3, -1, -0.3]};
};
/** R1-05: the point with the arm behind it (B03-SH01, and B02-SH07 in shots-e1.ts): upper arm down by her side, elbow below and behind the hand,
 *  forearm level toward Mint (off frame right), then the fingers set along the solved forearm so the index continues the forearm line (the old
 *  key solved a vertical forearm with the hand bent 97 deg; a straight arm left the frame at this 1.2 m lens). `POINT_OFF` = palm from the shoulder. */
export const POINT_OFF: V3 = [0.34, -0.13, 0.04];
const pointAlongArm = (c: YCam): HandKey => {
  const S = placeKey(MOM_BODY, 'left', pointKey(c, [-0.82, 1.22, 0.06], 'point', [0.91, 0.12, 0.3]), 7340).S;
  const at: V3 = [S[0] + POINT_OFF[0], S[1] + POINT_OFF[1], S[2] + POINT_OFF[2]];
  const k0 = {...pointKey(c, at, 'point', [0.91, 0.12, 0.3]), pole: [0.1, -1, -0.6] as V3}, q = placeKey(MOM_BODY, 'left', k0, 7340);
  const fa: V3 = [q.hand.wrist[0] - q.E[0], q.hand.wrist[1] - q.E[1], q.hand.wrist[2] - q.E[2]], L = Math.hypot(...fa);
  return {...k0, f: toBody(MOM_BODY, 'left', [fa[0] / L, fa[1] / L, fa[2] / L])};
};
const b03sh01: ShotFn = (f) => {
  const c = camMomSh01(f);
  // R3-02: the point sags to the arm at rest (was a `relaxed` palm keyed at 1.10 m, above her 1.06 m shoulder: the hand ended beside the
  // shoulder with the forearm hanging under it)
  const pt0 = pointAlongArm(c), pt1 = keyOf(MOM_BODY, 'left', hangOf(MOM), 7340, 'palm');
  const lk = keyTrack(f, [[37, pt0], [62, pt1]]);
  const r = placeKey(MOM_BODY, 'right', KEY_MOM_CHEST_110, 7300), l = placeKey(MOM_BODY, 'left', lk, 7340);
  const rc: ArmChain = {...chainOf(r), over: true}, lc: ArmChain = {...chainOf(l), over: true}, gf = addF(glassOf(r.hand), 0.025); // R1-16 lower-third grip, as B02-SH06's end
  const up = seg(f, 37, 45), tilt = seg(f, 57, 63);
  const faceState = f < 25 ? {eyes: 'dot' as const, mouth: 'smirk' as const, brow: 'flat' as const, look: [0.6, 0] as Pt}
    : f < 37 ? {eyes: 'dot' as const, mouth: 'flat' as const, brow: 'flat' as const, look: [0.6, 0] as Pt}
    : {eyes: 'wide' as const, mouth: 'o' as const, open: 0.25, brow: 'up' as const, look: [mix(0.6, 0.3, up), mix(0, -1, up)] as Pt};
  // doodle: settled at the upper right edge, swells and bursts on "รสมิ้นต์" (37), gone by 41
  const pop = f < 37 ? 1 : f < 39 ? 1 + 0.15 * (f - 36) : 0, fade = f < 37 ? 1 : f < 41 ? 1 - (f - 37) / 4 : 0;
  return {paper: KITCHEN_PAPER, label: true, paint: (p) => {
    paintKitchen(p, c, {});
    momFig(p, c, {at: MOM_JUICER, heading: MOM_TURNED_HEADING, face: f < 37 ? 'smug' : 'surprised', faceState, r: rc, l: lc, fig: {headCock: -6 * tilt, headPitch: -0.22 * tilt}});
    foreOver(p, c, 7380, rc, 'mom'); foreOver(p, c, 7384, lc, 'mom');
    paintJuiceGlass(p, c, 7390, gf, LEVEL.afterMom1);
    // Mint's shoulder at screen right (as B02-SH06's end)
    const sh = ell(1083 + 190, 1480, 200, 640, 28); hardFill(p, 7395, WELLNESS.top, sh); inkLine(p, 7396, sh, {weight: 1.6, color: '#141414'});
    if (f < 41) {
      if (f >= 37) for (let i = 0; i < 8; i++) { const t = (i * Math.PI) / 4, r0 = 120 + 40 * (f - 37), r1 = r0 + 40; inkLine(p, 8750 + i, [[940 + Math.cos(t) * r0, 430 + Math.sin(t) * r0], [940 + Math.cos(t) * r1, 430 + Math.sin(t) * r1]], {weight: 3, color: '#ffffff', closed: false}); }
    }
  }, hands: {cam: c, arms: [...hand3dOf(rc), ...hand3dOf(lc)], occluders: [glassOccluder(gf)]},
    // E1: B02-SH07's ink doodle (e1-layers.tsx) replaces H2's stand-in; it swells and bursts on the mint word (37)
    overlay: f < 41 ? createElement(TheoryDoodle, {cx: 905, cy: 430, k: 1.25 * pop, o: fade}) : undefined};
};

// ------------------------------------------------------------------ B03-SH03 [942,1109): the test glass
const TH_BASE = {lift: 0.6, full: 0.3, castScale: 1.45, sweetX: 735};
const GLASS_X = 600;
const b03sh03: ShotFn = (f) => {
  const e = seg(f, 0, 166), win = {cx: mix(540, 500, e), cy: mix(1080, 1100, e), zoom: mix(1.6, 1.75, e)};
  // Sour: off the window until "อมนาที" (92), hops in 92–100 (arc), leans to the rim and drinks 100–106, steps back 106–110, swishes 108–124,
  // swallows 124–132, grimace by 140, tinge 124–162
  const hop = seg(f, 92, 100, lin), sx = f < 92 ? null : f < 100 ? mix(120, 470, hop) : f < 106 ? 470 : mix(470, 420, seg(f, 106, 110));
  const hopDy = f >= 92 && f < 100 ? -70 * Math.sin(Math.PI * hop) : 0;
  const swish = f >= 108 && f < 124 ? 6 * Math.sin((2 * Math.PI * (f - 108)) / 10) : 0;
  const drink = f >= 100 && f < 106, lean = drink ? 0.45 * hump(f, 99, 107) / 1 : 0;
  const M = theatreMap(win), S = TH_BASE.castScale;
  const rimY = GLASS_BASE - GLASS_H + 2;
  const rim: [Pt, Pt] | undefined = drink ? [M([GLASS_X - 62, rimY + 4]), M([GLASS_X - 40, rimY - 2])] : undefined;
  const mood = f < 100 ? 'grin' as const : f < 108 ? 'puff' as const : f < 124 ? 'puff' as const : f < 132 ? 'puff' as const : 'grimace' as const;
  const puff = f < 100 ? 0 : f < 108 ? seg(f, 100, 106) : f < 124 ? 1 : 1 - seg(f, 124, 132);
  const s: TheatreState = {win, ...TH_BASE, sweetSpot: 0, sweetOff: true, sourX: sx, bitterX: null, sourSpot: 0.45, sourDy: hopDy + swish,
    sour: {legs: f >= 92 && f < 100 ? 'stride' : 'stand', lean: f >= 92 && f < 100 ? 0.2 : lean, rim, mood: f >= 132 ? 'grimace' : mood, puff, tinge: seg(f, 124, 162, lin), look: [1, 0]},
    glass: {x: GLASS_X, spot: seg(f, 3, 7), rise: seg(f, 64, 76)}};
  void S;
  return {paper: TH.house, label: true, paint: (p) => paintTheatre(p, s)};
};

// ------------------------------------------------------------------ B03-SH04 [1109,1228): the tongue theatre
const b03sh04: ShotFn = (f) => {
  const w = seg(f, 42, 60), win = {cx: mix(560, 520, w), cy: mix(1040, 1010, w), zoom: mix(1.3, 1.1, w)};
  // R1-07: they march in over 42–60 (behind the left curtain at 42) and both are inside the curtains from 60, then drag on to 98
  const bitterAt = f < 60 ? mix(60, 255, seg(f, 42, 60, lin)) : mix(255, 295, seg(f, 60, 98, lin));
  const sourX = f < 42 ? null : bitterAt + 205, bitterX = f < 42 ? null : bitterAt;
  const walk = f >= 42 && f < 98 ? (f - 42) / 14 : undefined;
  const sit = f < 98 ? 0 : 0.5 + 0.5 * seg(f, 98, 110);
  const s: TheatreState = {win, ...TH_BASE, sweetSpot: mix(1, 0.35, seg(f, 3, 36)), sourX, bitterX, bitterSit: sit,
    sour: walk !== undefined ? {walk, lean: 0.3} : {legs: 'stand', lean: 0.05, mood: 'grin', look: [1, 0]}};
  return {paper: TH.house, label: true, paint: (p) => paintTheatre(p, s)};
};

// ------------------------------------------------------------------ B03-SH05 [1228,1295): the selfie panic
const MINT_PANIC: V3 = [-0.38, 0, 0.55];
// x -0.85 (board -0.80): at -0.80 Mint's head hid half of Mom's face (h2-v1), at -0.90 she left the frame (h2-v2)
const MOM_BEHIND: V3 = [-0.85, 0, 0.05];
const MOM_BEHIND_HEADING = 35;
const MOM_B_BODY = bodyFacing(MOM, MOM_BEHIND, MOM_BEHIND_HEADING);
const KEY_MB_SIP: HandKey = keyOf(MOM_B_BODY, 'right', MINT_SIP, 7300);
const KEY_MB_LOW: HandKey = {gesture: 'grip', lm: 'grip', at: bodyAt(MOM_B_BODY, [0.08, 1.05, 0.2]), thumb: [0, 1, 0], b: [0.25, 0, 1], pole: [0.45, -1, -0.2]};
const camSelfie = (f: number) => { const t = f / 30, d = 0.6 * Math.sin(2 * Math.PI * 0.4 * t), e = 0.6 * Math.sin(2 * Math.PI * 0.4 * t + 1.3); return lens(-0.44, 1.42, 1.05, -2 + d, 1100, 600, e); };
const b03sh05: ShotFn = (f) => {
  const c = camSelfie(f);
  const mr = placeKey(MOM_B_BODY, 'right', keyTrack(f, [[3, KEY_MB_LOW], [14, KEY_MB_SIP], [32, KEY_MB_SIP], [50, KEY_MB_LOW]]), 7300);
  const mrc: ArmChain = {...chainOf(mr), over: true}, gf = glassOf(mr.hand);
  const ml = mittenChain(MOM_B_BODY, 'left', [-0.6, 0.9, 0.0], [0.2, -1, -0.3]);
  const mb = bodyFacing(MINT, MINT_PANIC, 0);
  const rArm = mittenChain(mb, 'right', [-0.6, 1.24, 0.93], [0.4, -1, 0.1]), lArm = mittenChain(mb, 'left', bodyAt(mb, [-0.19, 0.74, 0.04]), [0.3, -1, 0.1]);
  const cross = seg(f, 0, 8), panic = seg(f, 10, 18);
  return {paper: KITCHEN_PAPER, label: true, ui: {viewers: '', chat: [], selfie: true} as LiveUIState, paint: (p) => {
    paintKitchen(p, c, {});
    momFig(p, c, {at: MOM_BEHIND, heading: MOM_BEHIND_HEADING, face: 'neutral', faceState: f >= 14 && f < 32 ? {eyes: 'shut', mouth: 'flat', look: [0, 0]} : {eyes: 'half', mouth: 'smirk', brow: 'flat', look: [0.6, 0]}, r: mrc, l: ml});
    foreOver(p, c, 7380, mrc, 'mom');
    paintJuiceGlass(p, c, 7390, gf, mix(LEVEL.afterMom1, LEVEL.afterMom2, seg(f, 14, 32)));
    // depth: Mom a little softer behind Mint (a light wash of the room colour over her)
    washAt(p, 7398, '#efe6d6', 38, [[0, 380], [380, 380], [380, 1500], [0, 1500]], 0.05, 0.05);
    const a = paintFig(p, c, {def: MINT, at: MINT_PANIC, heading: 0, view: 'front', face: 'scared', faceState: {...TONGUE_FACES.lek, eyes: 'wide', brow: panic > 0.5 ? 'up' : 'worry', tears: 0, look: [0, 0.2]}, r: rArm, l: lArm});
    if (a) { paintTongueOut(p, a, {variant: 'lek', out: 1}); paintCrossEyes(p, a, cross); }
    // R3-02: the selfie forearm in perspective (the kit draws the arm one width end to end, a rubber tube toward the lens): elbow cap at the
    // figure's scale, widening to the wrist 0.12 m from the lens
    const sP: V3 = [rArm.S[0] + 0.15 * (rArm.E[0] - rArm.S[0]), rArm.S[1] + 0.15 * (rArm.E[1] - rArm.S[1]), rArm.S[2] + 0.15 * (rArm.E[2] - rArm.S[2])];
    paintForearm(p, c, 7588, rArm.E, sP, WELLNESS.top, 0.044, 0.04, true);
    paintForearm(p, c, 7584, rArm.E, rArm.W, WELLNESS.top);
  }, hands: {cam: c, arms: hand3dOf(mrc), occluders: [glassOccluder(gf)]}};
};

// ------------------------------------------------------------------ B03-SH06 [1295,1393): she cannot wait
// R2-01 (BOARD-R3): two set-ups in one shot, hard cut at local 71 (the scratch). Part a (0-70) Mint front-on at MINT-PANIC, no turn, the phone kept
// in her RIGHT grip at the hip, LEFT arm hanging; part b (71-97) CAM-BRUSH insert, no body: her RIGHT forearm (painted sleeve) and the Hands3D hand
// enter from screen left, grab the cup brush and yank it up. The turn-and-reach on the full figure (R1-06) failed AN06/AN13 twice and is gone.
export const B03SH06_CUT = 71;
const camMint = (f: number) => { const e = seg(f, 0, 70); return orbit([-0.3, 1.3, 0.55], mix(12, 16, e), mix(1.4, 1.28, e), 1.42, -4, 1400, 760); };
const CAM_BRUSH = lens(0.48, 1.12, 0.38, -8, 1400, 860, -10);
const PANIC_BODY = bodyFacing(MINT, MINT_PANIC, 0);
const PHONE_HOLD: HandKey = {gesture: 'grip', lm: 'grip', at: bodyAt(PANIC_BODY, [0.2, 0.86, 0.06]), thumb: [0, 0.15, 1], b: [1, 0, 0.1], pole: [0.4, -1, -0.2]};
const PANIC_LHANG: HandKey = {gesture: 'relaxed', lm: 'palm', at: bodyAt(PANIC_BODY, [-0.2, 0.84, 0.04]), f: [0.04, -1, 0.1], b: [0.3, 0, 0.95]};
/** Off-frame lunge body for the insert (estimate, not drawn): one step toward the counter, facing the tumbler, so her RIGHT shoulder is the near one. */
// R3-02: 0.06 m nearer the brush along her facing (the episode arm bones are 0.06 m shorter than the kit solve; from [-0.12, 0, 0.1] the grip
// stretched the forearm to 1.07 x BONE). Only her arm is in the picture.
const LUNGE_BODY = bodyFacing(MINT, [-0.078, 0, 0.058], 135);
/** The cup brush through the grab: at rest (lean 15 deg toward +x) until the yank, then lifted 0.06 m and tipped toward her (92-97). */
const brushPoseAt = (f: number): {base: V3; dir: V3} => {
  const u = seg(f, 92, 97), lx = mix(15, 8, u) * Math.PI / 180, lz = mix(0, 6, u) * Math.PI / 180;
  const dir: V3 = [Math.sin(lx), Math.cos(lx) * Math.cos(lz), Math.sin(lz)], n = Math.hypot(...dir);
  return {base: [BRUSH_CUP[0], COUNTER_Y + 0.015 + 0.06 * u, BRUSH_CUP[2]], dir: [dir[0] / n, dir[1] / n, dir[2] / n]};
};
const GRIP_S = 0.125;
const b03sh06a: ShotFn = (f) => {
  const c = camMint(f);
  const r = placeKey(PANIC_BODY, 'right', PHONE_HOLD, 7000), l = placeKey(PANIC_BODY, 'left', PANIC_LHANG, 7240);
  const rc: ArmChain = chainOf(r), lc: ArmChain = chainOf(l);
  const pout = f < 52, talkRub = f >= 3 && f < 51 && Math.floor(f / 6) % 2 === 0;
  // eyes snap to the brush (screen right) at 52; brows drop and the mouth clenches 62-68 (she has decided)
  const faceState = pout ? {eyes: 'half' as const, brow: 'worry' as const, mouth: talkRub ? 'wavy' as const : 'frown' as const, look: [0, 0.3] as Pt}
    : f < 62 ? {eyes: 'wide' as const, brow: 'flat' as const, mouth: 'flat' as const, look: [1, 0] as Pt}
    : {eyes: 'wide' as const, brow: f < 66 ? 'flat' as const : 'angry' as const, mouth: f < 65 ? 'flat' as const : 'clench' as const, look: [1, 0.05] as Pt};
  return {paper: KITCHEN_PAPER, label: true, paint: (p) => {
    paintKitchen(p, c, {});
    paintFig(p, c, {def: MINT, at: MINT_PANIC, heading: 0, view: 'front', face: pout ? 'sad' : 'angry', faceState, r: rc, l: lc});
  }, hands: {cam: c, arms: [...hand3dOf(rc), ...hand3dOf(lc)], props: [{id: 'phone', frame: addF(glassOf(r.hand), 0.06)}]}};
};
const b03sh06b: ShotFn = (f) => {
  const c = CAM_BRUSH, bp = brushPoseAt(f), D = bp.dir;
  const G: V3 = [bp.base[0] + D[0] * GRIP_S, bp.base[1] + D[1] * GRIP_S, bp.base[2] + D[2] * GRIP_S];
  // the hand arrives along the picture from screen left (fingers screen right, wrist about 0.07 m left of the handle as the board's W90), back of
  // the hand to the lens, palm on the handle's far side, thumb up along the handle (hand line: back shows, fingers screen right, thumb screen up)
  const fn = Math.hypot(0.95, 0.05, 0.3), fore: V3 = [0.95 / fn, -0.05 / fn, -0.3 / fn], back: V3 = [0.3, 0, 0.95];
  const B = (w: V3) => toBody(LUNGE_BODY, 'right', w);
  const off = (k: number, dy = 0): V3 => [G[0] - fore[0] * k + back[0] * 0.03, G[1] - fore[1] * k + dy, G[2] - fore[2] * k + back[2] * 0.03];
  const open = (at: V3, g: 'relaxed' | 'cupped'): HandKey => ({gesture: g, lm: 'palm', at, f: B(fore), b: B(back), pole: [0.3, -1, -0.4]});
  // a closed fist round the thin handle (the glass `grip` left the thumb standing up like a thumbs-up, r3-a1): knuckle line vertical, index on
  // top, the thumb over it; the handle runs through the curl just behind the palm centre
  const grip: HandKey = {gesture: 'fist', lm: 'palm', at: [G[0] + back[0] * 0.02, G[1], G[2] + back[2] * 0.02], f: B(fore), b: B(back), pole: [0.3, -1, -0.4]};
  const rk = keyTrack(f, [[76, open(off(0.5, 0.05), 'relaxed')], [84, open(off(0.09, 0.01), 'cupped')], [88, open(off(0.015), 'cupped')], [92, grip]]);
  const r = placeKey(LUNGE_BODY, 'right', rk, 7000), rc: ArmChain = chainOf(r);
  return {paper: KITCHEN_PAPER, label: true, paint: (p) => {
    paintKitchen(p, c, {brushPose: bp} as KitchenOpts);
    paintForearm(p, c, 7580, rc.E, rc.W, WELLNESS.top);
  }, hands: {cam: c, arms: hand3dOf(rc)}};
};
const b03sh06: ShotFn = (f) => (f < B03SH06_CUT ? b03sh06a(f) : b03sh06b(f));

// ------------------------------------------------------------------ B04-SH01 [1393,1528): brushing again
const MINT_SINK: V3 = [0.08, 0, 0.3];
const SINK_BODY = bodyFacing(MINT, MINT_SINK, 180);
const camSink = (f: number) => { const e = seg(f, 0, 134); return orbit([0.06, 1.3, 0.22], -90, mix(1.3, 1.18, e), 1.4, -4, 1350, 760); };
const BRUSH_AT: V3 = [0.12, 1.33, 0.12];
/** `new: brush-teeth`: RIGHT grip on the toothbrush handle, thumb along the handle toward the brush head (into the mouth, +z), back of the hand to the lens (+x). */
const brushKey = (dz: number): HandKey => ({gesture: 'grip', lm: 'grip', at: [BRUSH_AT[0], BRUSH_AT[1], BRUSH_AT[2] + dz], thumb: toBody(SINK_BODY, 'right', [0, 0.15, 1]), b: toBody(SINK_BODY, 'right', [1, 0.1, 0]), pole: [1, -0.6, -0.6]});
// pole forward-down (was back): with the elbow pulled back the near upper arm read as a long tube to a hip-high elbow (h2-v3)
// at 0.95 m (board 1.05 on a taller body estimate; her measured shoulder is 1.14): a hand just under the shoulder folded the arm to a hip-high elbow (h2-v4)
const BRUSH_LOW: HandKey = {gesture: 'grip', lm: 'grip', at: [0.2, 0.95, 0.04], thumb: toBody(SINK_BODY, 'right', [0, 0.3, 1]), b: toBody(SINK_BODY, 'right', [1, 0, 0]), pole: [0.5, -1, -0.1]};
const L_COUNTER: HandKey = {gesture: 'relaxed', lm: 'palm', at: [-0.06, 0.905, 0.03], f: toBody(SINK_BODY, 'left', [0.1, -0.15, -1]), b: [0, 1, 0], pole: [0.6, -1, 0.2]};
const L_WIPE: HandKey = {gesture: 'fist', lm: 'palm', at: [0.06, 1.33, 0.16], f: toBody(SINK_BODY, 'left', [1, 0.2, 0]), b: toBody(SINK_BODY, 'left', [0, 0, 1]), pole: [0.4, -1, 0]};
/** The toothbrush painted under the 3D hand (the fist covers the handle's middle): handle from the grip along the thumb axis, head into the mouth. */
const paintBrush = (p: Painter, c: YCam, g: V3, ax: V3, inMouth: boolean) => {
  const pt = (s: number): V3 => [g[0] + ax[0] * s, g[1] + ax[1] * s, g[2] + ax[2] * s];
  // in the mouth the handle stops at the lips (s 0.06; the head is inside the mouth, hidden) with foam at the lips; out of the mouth the whole brush shows
  const a = camPoint(c, pt(-0.07)), b = camPoint(c, pt(inMouth ? 0.06 : 0.14)), u = camUnit(c, g); if (!a || !b) return;
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, w = 0.007 * u;
  const q: Pt[] = [[a[0] + nx * w * 1.3, a[1] + ny * w * 1.3], [b[0] + nx * w * 0.8, b[1] + ny * w * 0.8], [b[0] - nx * w * 0.8, b[1] - ny * w * 0.8], [a[0] - nx * w * 1.3, a[1] - ny * w * 1.3]];
  hardFill(p, 8800, '#ff8fb0', q); inkLine(p, 8801, q, {weight: 1.1, color: '#b8506e'});
  const h = camPoint(c, pt(inMouth ? 0.065 : 0.14));
  if (h && !inMouth) { const blk = ell(h[0], h[1] + 0.006 * u, 0.018 * u, 0.008 * u, 10); hardFill(p, 8802, '#ffffff', blk); inkLine(p, 8803, blk, {weight: 0.8, color: '#8fa0aa'}); }
  if (h && inMouth) {
    [[-0.016, -0.004, 0.009], [0.006, 0.006, 0.01], [-0.004, 0.014, 0.007], [0.018, -0.008, 0.006]].forEach(([ddx, ddy, r], k) => {
      const e = ell(h[0] + ddx * u, h[1] + ddy * u, r * u, r * u * 0.85, 10); hardFill(p, 8805 + k * 2, '#fbfbf7', e); inkLine(p, 8806 + k * 2, e, {weight: 0.7, color: '#9fb0b8'});
    });
  }
};
const b04sh01: ShotFn = (f) => {
  const c = camSink(f);
  const scrub = f < 70 ? 0.02 * Math.sin((2 * Math.PI * f) / 5) : 0;
  const rk = keyTrack(f, [[70, brushKey(scrub)], [78, BRUSH_LOW]]);
  const lk = keyTrack(f, [[103, L_COUNTER], [108, L_WIPE], [114, L_WIPE], [120, L_COUNTER]]);
  const heading = mix(180, 135, seg(f, 116, 130)), body = bodyFacing(MINT, MINT_SINK, heading);
  const r = placeKey(SINK_BODY, 'right', rk, 7000), l = placeKey(SINK_BODY, 'left', lk, 7240);
  const rc: ArmChain = {...chainOf(r), over: true}, lc: ArmChain = f >= 103 && f < 120 ? {...chainOf(l), over: true} : {...chainOf(l)};
  const bend = 0.5 * seg(f, 70, 78) * (1 - seg(f, 97, 103));
  const opts: KitchenOpts = {brushOut: true, tubeFlat: [-0.66, 0.89, -0.115], tubeAxis: [0, 0, 1], tap: f >= 70 && f < 97 ? 1 : 0, tapZ: -0.18} as KitchenOpts;
  const gS = glassOf(r.hand), ax = gS.y, grip: V3 = addF(gS, 0.06).o;
  const faceState = f < 70 ? {eyes: 'half' as const, brow: 'angry' as const, mouth: 'clench' as const, look: [1, 0] as Pt}
    : f < 103 ? {eyes: 'shut' as const, brow: 'angry' as const, mouth: 'flat' as const, look: [0, 0.5] as Pt}
    : {eyes: 'wide' as const, brow: 'flat' as const, mouth: 'flat' as const, look: [-0.4, 0] as Pt};
  void body;
  return {paper: KITCHEN_PAPER, label: true, paint: (p) => {
    paintKitchen(p, c, opts);
    paintGlassAt(p, c, 7690, [0.2, 0.88, -0.2], LEVEL.afterMom2);
    paintFig(p, c, {def: MINT, at: MINT_SINK, heading, face: f < 103 ? 'angry' : 'neutral', faceState, r: rc, l: lc, fig: {bend}});
    paintBrush(p, c, grip, ax, f < 70);
    foreOver(p, c, 7580, rc, 'mint', true);
    if (f >= 103 && f < 120) foreOver(p, c, 7584, lc, 'mint', true);
  }, hands: {cam: c, arms: [...hand3dOf(rc), ...hand3dOf(lc)]}};
};

// ------------------------------------------------------------------ B04-SH03 [1652,1743): the strangled callback
const CHAT_B04: string[] = ['อีกแล้ว 555', '…'];
const b04sh03: ShotFn = (f) => {
  const c = CAM_LIVE, trem = f >= 28 ? 0.001 * Math.sin((2 * Math.PI * 8 * f) / 30) : 0;
  // R5-02: frame 0 is B04-SH02's end key (KEY_SIP, glass on the lips); held 2 frames, then one eased lowering to the chest over 2-20 (was 0-12)
  const rk0 = keyTrack(f, [[2, KEY_SIP], [20, KEY_CHEST]]), rk: HandKey = {...rk0, at: [rk0.at[0] + trem, rk0.at[1] + trem, rk0.at[2]]};
  const r = placeKey(LIVE_BODY, 'right', rk, 7000), l = placeKey(LIVE_BODY, 'left', KEY_HANG, 7240), gf = glassOf(r.hand);
  const rc: ArmChain = {...chainOf(r), over: true}, lc: ArmChain = {...chainOf(l), over: true};
  const frozen = f >= 28;
  // R1-08: from 28 the strangled smile (clenched teeth, corners up, inner brows up, B02-SH02-size tear lines), held unchanged through the
  // talk windows (she speaks through her teeth); the tremble stays on the glass hand
  const faceState = frozen ? {...FROZEN_SMILE, mouth: 'flat' as const, tears: 0.2} : f < 7 ? {eyes: 'half' as const, brow: 'worry' as const, mouth: 'flat' as const, look: [0, 0] as Pt} : {...FORCED_SMILE, mouth: 'smile' as const};
  return {paper: KITCHEN_PAPER, label: true, zoom: mix(1.22, 1.26, seg(f, 0, 90)), ui: {viewers: '6.1K', chatRight: true, ...chatAt(f, [[-99, 'อีกแล้ว 555'], [40, '…']])},
    paint: (p) => {
      paintKitchen(p, c, {lamp: false, tubeFlat: TUBE_FLAT_AT});
      const a = mintAtLive(p, c, rc, lc, 'happy', faceState, frozen ? 1 : 0.25);
      if (a && frozen) paintStrangledSmile(p, a);
      paintJuiceGlass(p, c, 7600, gf, LEVEL.afterMint2);
    }, hands: {cam: c, arms: [...hand3dOf(rc), ...hand3dOf(lc)], occluders: [glassOccluder(gf)]}};
};
void CHAT_B04;

// ------------------------------------------------------------------ B04-SH04 [1743,1908): Mom takes over, the hold
// R2-02 (BOARD-R3): Mom walks in to MOM-TAKE and stays there (no step back); after the pluck the glass goes up to her chin and never drops below
// it: sip 1 at her lips 45-57, beam at the lens with the glass at her chin, sip 2 from 116 to the last frame. Mint's emptied RIGHT arm drops to the
// kit hang 27-37 (the empty curl read as pointing); Mom's RIGHT arm hangs at her side (no hip fist); Mint keeps B04-SH03's strangled smile.
// x -0.40, z 0.24 (board -0.34, 0.27): at the board spot the painted heads overlapped by about 50 px (Mom's cheek under Mint's hair, r3-m1)
/** R3-02: 0.14 m nearer the lens (was z 0.24): on the episode arm bones her LEFT hand reaches Mint's glass with the elbow still bent (0.93 of the arm). */
const MOM_TAKE: V3 = [-0.4, 0, 0.38];
const MOM_TAKE_HEADING = 20;
const MOM_T_BODY = bodyFacing(MOM, MOM_TAKE, MOM_TAKE_HEADING);
const LEVEL_END = 0.35;
const TB = (w: V3) => toBody(MOM_T_BODY, 'left', w);
/** Glass at her chin: upright, back of the LEFT hand to the lens, elbow down at her ribs. R4-02 (user: "แม่อยู่หลังลูก ท่อนแขนมัน under หลังลูกได้"):
 *  the elbow hangs down and out on her LEFT side (pole outward and a little back, was inward and forward [-0.3, -1, 0.1], which folded the
 *  arm across her apron to keep it clear of Mint); where the upper arm passes behind Mint, Mint (painted after Mom) covers it. */
// keyed on the painted mouth (r3-m1: mouth at y 1.29 in the glass plane): with the hand on the glass's lower half (the hand on the glass's upper half, glass -0.02 on the grip, so the juice shows below the fist) the rim
// sits just under her chin, and at the lips the rim meets the mouth, tipped about 65 deg in the picture plane (rim to her mouth, base out to screen right: board 25 deg did not read as drinking at 360 px, r3-m3)
const KEY_MT_CHIN: HandKey = {gesture: 'grip', lm: 'grip', at: [-0.33, 1.17, 0.4], thumb: [0, 1, 0], b: TB([0.15, 0, 1]), pole: [0.2, -1, 0.3]};
/** Glass at her lips, tipped to drink (see above). */
const KEY_MT_LIPS: HandKey = {...KEY_MT_CHIN, at: [-0.28, 1.259, 0.38], thumb: TB([-0.9, 0.42, -0.1])};
/** Mint's RIGHT hand opening off the glass (the grip's spot, fingers loosened toward her midline), before the drop to the hang. */
const KEY_OPEN: HandKey = {gesture: 'relaxed', lm: 'palm', at: [-0.13, 1.17, 0.6], f: [-0.5, -0.4, 0.75], b: [0.35, 0, 0.95], pole: [0.45, -1, 0.05]};
const KEY_RHANG: HandKey = keyOf(LIVE_BODY, 'right', hangOf(LIVE_BODY.def), 7000, 'palm');
/** `new: tipped-juice-glass` (R2-02): the glass tipped to the mouth, with the juice lying level (horizontal on screen) and reaching the lower lip of
 *  the rim, so the sip reads at phone size; the axis-bound `paintJuiceGlass` keeps the juice on the base, away from the mouth, when tipped. */
const paintTippedJuiceGlass = (p: Painter, c: YCam, seed: number, g: Frame3, h = 0.14, rB = 0.03, rT = 0.036) => {
  const ring = (y: number, r: number) => Array.from({length: 24}, (_, i) => { const a = (i / 24) * 2 * Math.PI; return camPoint(c, [g.o[0] + g.x[0] * Math.cos(a) * r + g.y[0] * y + g.z[0] * Math.sin(a) * r, g.o[1] + g.x[1] * Math.cos(a) * r + g.y[1] * y + g.z[1] * Math.sin(a) * r, g.o[2] + g.x[2] * Math.cos(a) * r + g.y[2] * y + g.z[2] * Math.sin(a) * r]); }).filter(Boolean) as Pt[];
  const rim = ring(h, rT), pts = [...ring(0, rB), ...rim].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  if (pts.length < 6 || rim.length < 6) return;
  const cr = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: Pt[] = [], up: Pt[] = [];
  for (const q of pts) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of [...pts].reverse()) { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  const hull = [...lo.slice(0, -1), ...up.slice(0, -1)];
  // the juice: the hull below the horizontal through the rim's centre (the juice runs to the lip at her mouth)
  const ys = rim.reduce((t, q) => t + q[1], 0) / rim.length, juice: Pt[] = [];
  hull.forEach((a, i) => { const b = hull[(i + 1) % hull.length], ia = a[1] >= ys, ib = b[1] >= ys;
    if (ia) juice.push(a); if (ia !== ib) { const t = (ys - a[1]) / (b[1] - a[1]); juice.push([a[0] + (b[0] - a[0]) * t, ys]); } });
  washAt(p, seed, '#e4eef2', 120, hull, 0.05, 0.1);
  if (juice.length > 2) { hardFill(p, seed + 1, K.juice, juice); washAt(p, seed + 2, K.juiceLit, 90, juice, 0.2, 0.2); }
  inkLine(p, seed + 3, hull, {weight: 1.2, color: '#7f98a4'});
  inkLine(p, seed + 4, rim, {weight: 1.0, color: '#7f98a4'});
};
const b04sh04: ShotFn = (f) => {
  const z = f < 3 ? 1 : f < 21 ? mix(1, 0.76, seg(f, 3, 21)) : mix(0.76, 0.78, seg(f, 22, 164)), c = zoomLens(CAM_LIVE, z);
  // Mint: frozen; RIGHT grip at the chest until the pluck, fingers open 23-27, the arm drops to hang 27-37
  const mr = placeKey(LIVE_BODY, 'right', keyTrack(f, [[23, KEY_CHEST], [27, KEY_OPEN], [37, KEY_RHANG]]), 7000), ml = placeKey(LIVE_BODY, 'left', KEY_HANG, 7240);
  const mrc: ArmChain = {...chainOf(mr), over: f < 30}, mlc: ArmChain = {...chainOf(ml), over: true};
  const mintGlass = glassOf(placeKey(LIVE_BODY, 'right', KEY_CHEST, 7000).hand);
  // Mom: walks in 3-21 from (-1.10, 0, +0.40) to MOM-TAKE, turning from walking (heading 75) to the lens (20), then stays
  const wu = seg(f, 3, 21, lin);
  const at = mixV([-1.1, 0, 0.4], MOM_TAKE, seg(f, 3, 21)), heading = mix(75, MOM_TAKE_HEADING, seg(f, 12, 21));
  const body = f < 21 ? bodyFacing(MOM, at, heading) : MOM_T_BODY;
  const pluckAt = addF(mintGlass, 0.04);
  const pluck: HandKey = {gesture: 'grip', lm: 'grip', at: addF(pluckAt, 0.06).o, thumb: toBody(MOM_T_BODY, 'left', mintGlass.y), b: toBody(MOM_T_BODY, 'left', [-0.2, 0, 1]), pole: [0.3, -1, -0.3]};
  const reachIn: HandKey = {...pluck, at: [pluck.at[0] - 0.12, pluck.at[1] - 0.03, pluck.at[2] - 0.08]};
  const lHang: HandKey = keyOf(body, 'left', hangOf(body.def), 7340, 'palm');
  const lk = keyTrack(f, [[8, lHang], [17, reachIn], [21, pluck], [25, pluck], [40, KEY_MT_CHIN], [45, KEY_MT_LIPS], [57, KEY_MT_LIPS], [62, KEY_MT_CHIN], [108, KEY_MT_CHIN], [116, KEY_MT_LIPS]]);
  const rk = keyOf(body, 'right', hangOf(body.def), 7300, 'palm');
  const l = placeKey(body, 'left', lk, 7340), r = placeKey(body, 'right', rk, 7300);
  const lc: ArmChain = {...chainOf(l), over: true}, rc: ArmChain = chainOf(r);
  const momHas = f >= 21;
  const gf = momHas ? addF(glassOf(l.hand), mix(-0.04, -0.02, seg(f, 25, 40))) : mintGlass;
  const level = f < 116 ? mix(LEVEL.afterMint2, LEVEL.afterMom3, seg(f, 45, 57)) : mix(LEVEL.afterMom3, LEVEL_END, seg(f, 116, 160, lin));
  const talk = talking(f, [[3, 45], [57, 104]]), sip = (f >= 45 && f < 57) || f >= 116;
  // sip: eyes shut in bliss, brows up (a gulp on sip 2: the mouth on the rim)
  const momFace = sip ? {eyes: 'shut' as const, mouth: 'flat' as const, brow: 'up' as const, look: [0, 0] as Pt}
    : f < 58 ? {eyes: 'dot' as const, mouth: talk ? 'talk' as const : 'smile' as const, open: 0.4, brow: 'up' as const, look: [0.5, 0.2] as Pt}
    : {eyes: 'dot' as const, mouth: talk ? 'talk' as const : 'grin' as const, open: 0.5, brow: 'up' as const, look: [0, 0] as Pt};
  const views = viewersText(mix(6100, 9900, seg(f, 58, 140)));
  const ui: LiveUIState = {viewers: views, chatRight: true, heartY: 780, ...chatAt(f, [[-99, 'อีกแล้ว 555'], [-98, '…'], [58, 'แม่!!'], [70, 'แม่ไลฟ์เลยค่ะ'], [84, 'ทีมแม่'], [104, 'แม่น่ารักกก'], [124, 'แม่!!!']]), hearts: 12, heartT: (f - 58) / 30};
  const occl = [glassOccluder(gf)];
  return {paper: KITCHEN_PAPER, label: true, ui, paint: (p) => {
    paintKitchen(p, c, {lamp: false, tubeFlat: TUBE_FLAT_AT});
    // Mom behind Mint (z 0.27 vs 0.45); her LEFT forearm passes in front of Mint at the pluck, so it is repainted after Mint
    momFig(p, c, {at, heading, face: 'happy', faceState: momFace, r: rc, l: lc, fig: f >= 3 && f < 21 ? {walk: wu * 1.5, stride: 0.8 * (1 - seg(f, 17, 21)), lean: 0.05 * seg(f, 12, 21)} : {lean: 0.05}});
    // R4-02: the raised forearm over her own upper arm is repainted before Mint, so Mint covers the elbow and arm where they pass behind her
    // back; only the reach to Mint's glass (wrist in front of Mint, z > 0.5) is repainted over Mint
    const front = lc.W[2] > 0.5;
    if (!front) foreOver(p, c, 7380, lc, 'mom');
    const ma = mintAtLive(p, c, mrc, mlc, 'happy', {...FROZEN_SMILE, mouth: 'flat' as const, tears: 0.2}, 1);
    if (ma) paintStrangledSmile(p, ma);
    if (front) foreOver(p, c, 7380, lc, 'mom', true);
    if (gf.y[1] < 0.8) paintTippedJuiceGlass(p, c, 7600, gf); else paintJuiceGlass(p, c, 7600, gf, level);
  }, hands: {cam: c, arms: [...hand3dOf(mrc), ...hand3dOf(mlc), ...hand3dOf(lc), ...hand3dOf(rc)], occluders: occl}};
};

export const h2Shots: Partial<Record<Shot53, ShotFn>> = {
  'B03-SH01': b03sh01, 'B03-SH03': b03sh03, 'B03-SH04': b03sh04, 'B03-SH05': b03sh05, 'B03-SH06': b03sh06, 'B04-SH01': b04sh01, 'B04-SH03': b04sh03, 'B04-SH04': b04sh04,
};
void MINT_STOMP; void KEY_SIP;
