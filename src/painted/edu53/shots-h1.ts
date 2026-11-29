import {bodyFrame, type FigAnchors} from '../kit/cast';
import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import type {HandSide} from '../kit/hand-gestures';
import {bodyAt, type Body} from '../kit/mid-hands';
import type {Painter} from '../kit/painter';
import type {V3} from '../kit/space';
import {paintTongueOut, TONGUE_FACES} from '../kit/tongue-out';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {EXPRESSIONS} from '../kit/expressions';
import {faceGeoOf, FORCED_SMILE, GAG_FACE, MINT, MOM, paintCheeksPuffed, paintMomLines, paintTearLines, WELLNESS, type FaceGeo} from './cast53';
import {chatAt, viewersText, type LiveUIState} from './live-ui';
import type {LookDef} from './look';
import {
  bodyFacing, chainOf, glassOccluder, glassOf, hand3dOf, keyOf, keyTrack, hangOf, MINT_SIP, mittenChain, paintFig, paintForearm, paintJuiceGlass,
  lens, paintKitchen, paintMintFar, paintMittenGlass, paintMomExtras, paintMomJuicer, paintPhone, paintRig, placeKey, type ArmChain, type FigSpec, type HandKey,
} from './set-kitchen';
import {
  CAM_LIVE, CAM_RING_END, hump, KITCHEN_PAPER, LEVEL, lin, labelOn, MINT_LIVE, MINT_STOMP, MINT_STOMP_HEADING, mix, mixV, MOM_JUICER, MOM_TURNED_HEADING,
  orbit, mixLens, seg, talking, type Shot53, type ShotFn,
} from './shots53';

// EDU-EP53-SHORT W5.2 hard batch H1 (Boss, 29 Nov 2026; EDU-EP53-BOARD-R2 shot blocks B01-SH01–SH03, B02-SH01, SH02, SH04–SH06). Each shot is a
// pure function of its local frame (`ShotFn`). Five-finger hands (Mint in the live view and CAM-TASTE, Mom's sip) are `Hands3D` `handOnly`
// joined to painted arms; the figures at 2 m and more (B02-SH01, SH04, SH05) keep painted mittens (user, 29 Nov 2026). Reusable for H2/E1:
// `mintLive` (any CAM-LIVE frame of Mint at MINT-LIVE with keyed hands, face overlays, glass and UI), the hand keys below (SIP, AWAY, OUT,
// TOAST, THUMBS, HANG), `momTurned` (Mom at MOM-TURNED with a five-finger sip or mitten arms), `squeezeTwist`, `mintWalk`.

// ------------------------------------------------------------------ hand keys (body frame of a world-facing body; board positions = grip / palm points)
const LIVE_BODY = bodyFacing(MINT, MINT_LIVE, 0);
/** The look-frame sip (LF-LIVE, approved): grip at the lips, glass tilted 35 deg toward her. */
export const KEY_SIP: HandKey = keyOf(LIVE_BODY, 'right', MINT_SIP, 7000);
/** B01-SH01 end: 0.03 m down and 0.025 m off the lips. */
export const KEY_SIP_OFF: HandKey = {...KEY_SIP, at: [KEY_SIP.at[0], KEY_SIP.at[1] - 0.03, KEY_SIP.at[2] + 0.025]};
/** B01-SH02 end: held away, upright, back of the hand to the lens (CAM-TASTE), fingers toward her midline. */
export const KEY_AWAY: HandKey = {gesture: 'grip', lm: 'grip', at: [-0.09, 1.23, 0.6], thumb: [0, 1, 0], b: [0.25, 0, 1], pole: [0.45, -1, 0.1]};
/** B01-SH03: held out to her right side, elbow soft. */
// R3-02: pole [0.25, -1, 0.1] (was [0.8, -1, -0.15]: with the grip 0.16 m from the shoulder the elbow went out level with the shoulder, a raised
// chicken wing); the elbow now hangs down by the ribs under the held glass
export const KEY_OUT: HandKey = {gesture: 'grip', lm: 'grip', at: [-0.24, 1.15, 0.55], thumb: [0, 1, 0], b: [0.45, 0, 1], pole: [0.25, -1, 0.1]};
/** B02-SH02: the toast beside the face, below the eye line. */
export const KEY_TOAST: HandKey = {gesture: 'grip', lm: 'grip', at: [-0.18, 1.36, 0.62], thumb: [0, 1, 0], b: [0.3, 0, 1], pole: [0.45, -1, 0.15]};
/** Mint's resting LEFT hand (LF-LIVE, approved). */
export const KEY_HANG: HandKey = keyOf(LIVE_BODY, 'left', hangOf(LIVE_BODY.def), 7240, 'palm');
/** B02-SH02 LEFT thumbs-up beside the chin (thumb up, back outward: shows the edge). */
export const KEY_THUMBS: HandKey = {gesture: 'thumbs-up', lm: 'palm', at: [0.2, 1.26, 0.62], thumb: [0, 1, 0], b: [1, 0, 0.3], pole: [0.5, -1, 0.1]};
/** B01-SH03 LEFT fan: rising (fingers forward, palm down) to beside the mouth (palm to the lens, fingers up). */
const KEY_FAN_MID: HandKey = {gesture: 'open-spread', lm: 'palm', at: [0.15, 1.08, 0.62], f: [0.15, 0, 1], b: [0.2, 1, 0], pole: [0.4, -1, 0.3]};
const KEY_FAN: HandKey = {gesture: 'open-spread', lm: 'palm', at: [0.17, 1.32, 0.64], f: [0.1, 1, 0.05], b: [0.05, 0.1, -1], pole: [0.35, -1, 0.45]};

// ------------------------------------------------------------------ Mint at MINT-LIVE (CAM-LIVE and the film-camera close)
export type MintLiveFrame = {
  cam: YCam; r: HandKey; l: HandKey; level: number; face: FigSpec['face']; faceState?: FigSpec['faceState']; fig?: FigSpec['fig'];
  /** 0..1 cheeks-puffed, tear lines; tongue out 0..1 (kit `lek`). */ puff?: number; tears?: number; tongue?: number;
  /** Heading 0 = square to CAM-LIVE; the film camera close (CAM-TASTE) passes `facing` so the body turns with the world. */ facing?: boolean;
  ring?: boolean; ui?: LiveUIState; zoom?: number; label: boolean; noJug?: boolean;
};
const turnOf = (c: YCam, heading: number) => {
  // front three-quarter turn (radians, signed as `paintTongueOut`: negative = toward screen left) of a figure at `heading` seen by `c`
  const off = heading - (-(c.yaw * 180) / Math.PI);
  return Math.abs(off) < 15 ? 0 : (Math.sign(off) * Math.min(75, Math.abs(off)) * Math.PI) / 180;
};
export const mintLive = (m: MintLiveFrame): LookDef => {
  const body = LIVE_BODY, c = m.cam;
  const r = placeKey(body, 'right', m.r, 7000), l = placeKey(body, 'left', m.l, 7240), gf = glassOf(r.hand);
  const rc: ArmChain = {...chainOf(r), over: true}, lc: ArmChain = {...chainOf(l), over: true};
  const turn = m.facing ? turnOf(c, 0) : 0;
  const paint = (p: Painter) => {
    paintKitchen(p, c, {lamp: false, noJug: m.noJug});
    const a = paintFig(p, c, {def: MINT, at: MINT_LIVE, heading: 0, ...(m.facing ? {} : {view: 'front' as const}), face: m.face, faceState: m.faceState, fig: m.fig, r: rc, l: lc});
    if (a) faceOverlays(p, a, m, turn, faceGeoOf(c, MINT, {at: MINT_LIVE, ...(m.facing ? {heading: 0} : {view: 'front' as const}), fig: m.fig}));
    if (m.ring !== false && a) { const hr = (a.chin - a.headTop) * 0.5; washAt(p, 7900, '#fff4e2', 40, ell(a.head[0], a.head[1] + hr * 0.1, hr * 0.8, hr * 0.85, 22), 0.4, 0.05); }
    for (const [k, q] of [[0, r], [1, l]] as const) if (q.hand.wrist[1] > q.E[1] + 0.03) paintForearm(p, c, 7580 + k * 4, q.E, q.hand.wrist, WELLNESS.top);
    paintJuiceGlass(p, c, 7600, gf, m.level);
  };
  return {paper: KITCHEN_PAPER, label: m.label, paint, ui: m.ui, zoom: m.zoom, hands: {cam: c, arms: [...hand3dOf(rc), ...hand3dOf(lc)], occluders: [glassOccluder(gf)]}};
};
const faceOverlays = (p: Painter, a: FigAnchors, m: {puff?: number; tears?: number; tongue?: number}, turn: number, geo: FaceGeo) => {
  if (m.tongue && m.tongue > 0.02) paintTongueOut(p, a, {variant: 'lek', out: m.tongue, ...(turn ? {quarter: turn < 0 ? 'left' : 'right', quarterDeg: Math.abs(turn * 180 / Math.PI)} : {})});
  paintCheeksPuffed(p, a, MINT.head.skin, m.puff ?? 0, turn);
  paintTearLines(p, a, m.tears ?? 0, geo);
};

// ------------------------------------------------------------------ shared kitchen pieces
/** Mom's `squeeze-orange` twist (-1..1): one out-and-back twist of the half per [a, a + 12) window. */
export const squeezeTwist = (local: number, starts: number[]) => { for (const a of starts) if (local >= a && local < a + 12) return Math.sin((2 * Math.PI * (local - a)) / 12); return 0; };
const UI_SH01: LiveUIState = {viewers: '312', chat: ['อรุณสวัสดิ์ค่า', 'น้ำส้มน่ากินจัง']};

// ------------------------------------------------------------------ B01-SH01 [0,39): frame 0 mid-sip, eyes snapping open
const b01sh01: ShotFn = (f) => mintLive({
  cam: CAM_LIVE, zoom: mix(1, 1.04, lin(f / 38)), label: false, ui: UI_SH01, level: LEVEL.full,
  r: keyTrack(f, [[28, KEY_SIP], [38, KEY_SIP_OFF]]), l: KEY_HANG,
  face: 'surprised', faceState: {eyes: 'wide', brow: 'worry', browTo: 'angry', browMix: seg(f, 0, 18), mouth: 'flat', look: [0, 0]}, puff: 0.35 * seg(f, 28, 38),
});

// ------------------------------------------------------------------ B01-SH02 [39,88): CAM-TASTE, the gag face complete by local 18
const camTaste = (f: number) => orbit([0, 1.36, 0.5], -20, mix(0.75, 0.68, seg(f, 0, 38)), 1.4, -2, 1300, 720);
const b01sh02: ShotFn = (f) => mintLive({
  cam: camTaste(f), facing: true, ring: false, label: false, noJug: true, level: LEVEL.full,
  r: keyTrack(f, [[0, KEY_SIP_OFF], [16, KEY_AWAY]]), l: KEY_HANG,
  face: 'disgusted', faceState: f < 5 ? {eyes: 'wide', brow: 'angry', mouth: 'flat', look: [0, 0]} : {...GAG_FACE, squint: seg(f, 5, 18)},
  puff: mix(0.35, 1, seg(f, 0, 18)), fig: {rise: 0.03 * seg(f, 5, 17)},
});

// ------------------------------------------------------------------ B01-SH03 [88,188): "แหวะ! อย่างกับกินยา!" on air, label on
const CHAT_SH03: [number, string][] = [[-99, 'อรุณสวัสดิ์ค่า'], [-98, 'น้ำส้มน่ากินจัง'], [30, 'เอ๊ะ'], [45, '555555'], [62, 'หน้าเป็นไรอะ']];
const b01sh03: ShotFn = (f) => {
  const back = seg(f, 0, 9) * (1 - 0.5 * seg(f, 70, 99));
  const tongue = seg(f, 0, 4) * (1 - seg(f, 59, 63));
  return mintLive({
    cam: CAM_LIVE, zoom: mix(1.04, 1, seg(f, 0, 99)), label: labelOn(88 + f), level: LEVEL.full, noJug: true,
    r: keyTrack(f, [[0, KEY_AWAY], [9, KEY_OUT]]), l: keyTrack(f, [[4, KEY_HANG], [7, KEY_FAN_MID], [10, KEY_FAN], [13, KEY_FAN_MID], [16, KEY_HANG]]),
    face: 'disgusted', faceState: f < 62 ? {...TONGUE_FACES.lek, tears: 0} : {brow: 'worry', eyes: 'half', squint: 0.6, mouth: 'wavy', tears: 0, look: [0, 0]},
    tongue, tears: f < 62 ? 0.3 : mix(0.5, 0.9, seg(f, 62, 96)), fig: {rise: 0.012 * back, crouch: 0.04 * back},
    ui: {viewers: viewersText(mix(312, 1200, seg(f, 15, 62))), ...chatAt(f, CHAT_SH03), hearts: 8, heartT: (f - 15) / 30},
  });
};

// ------------------------------------------------------------------ B02-SH01 [285,359): the reveal through the ring light
const CAM_RING_START = lens(0.21, 1.45, 2.3, -4, 1300, 760, -3);
const b02sh01: ShotFn = (f) => {
  const c = mixLens(CAM_RING_START, CAM_RING_END, seg(f, 0, 73)), blink = f >= 30 && f < 34;
  return {paper: KITCHEN_PAPER, label: true, paint: (p) => {
    paintKitchen(p, c, {});
    paintMomJuicer(p, c, MOM_JUICER, squeezeTwist(f, [24, 48]));
    paintMintFar(p, c, MINT_LIVE, 'happy', {brow: 'worry', eyes: blink ? 'shut' : 'wide', look: [0.2, 0]});
    // R1-21: this shot's rig 2.5 cm left, so the phone starts clear of Mint's face
    paintRig(p, c, {dx: -0.025});
    paintPhone(p, c, -0.025);
  }};
};

// ------------------------------------------------------------------ B02-SH02 [359,408): "อื้ม… สดชื่นมากค่ะ" the fake save
const b02sh02: ShotFn = (f) => {
  const wob = f >= 28 && f < 38 && Math.floor(f / 3) % 2 === 0;
  const bob = 0.012 * hump(f, 12, 22);
  return mintLive({
    cam: CAM_LIVE, zoom: mix(1.06, 1.1, seg(f, 0, 48)), label: true, level: LEVEL.full, tears: 1,
    r: {...KEY_TOAST, at: [KEY_TOAST.at[0], KEY_TOAST.at[1] + bob, KEY_TOAST.at[2]]}, l: KEY_THUMBS,
    face: 'happy', faceState: {...FORCED_SMILE, mouth: wob ? 'wavy' : f >= 15 && f < 28 ? 'grin' : 'smile'},
    ui: {viewers: '1.9K', chat: ['จริงป่าว 555', 'น้ำตาคลอแล้ว'], hearts: 3, heartT: (f - 46) / 30},
  });
};

// ------------------------------------------------------------------ B02-SH04 [442,496): smile off, stomp to Mom
/** Mint's `walk` (kit walk phase on a profile or three-quarter body): `heading`, ground point, walk phase and stride; the glass at her chest
 *  in a mitten on the RIGHT arm (painted over the torso). Returns the anchors. */
export const mintWalk = (p: Painter, c: YCam, o: {at: V3; heading: number; view?: FigSpec['view']; walk?: number; stride?: number; face: FigSpec['face']; faceState?: FigSpec['faceState']; level: number; glassAt?: (b: Body) => V3; pose?: FigSpec['pose']}) => {
  const body = bodyFacing(MINT, o.at, o.heading), W = (o.glassAt ?? ((b: Body) => bodyAt(b, [0.05, 1.16, 0.24])))(body);
  const r: ArmChain = {...mittenChain(body, 'right', W, [0.5, -1, -0.2]), over: true, overFore: true};
  const a = paintFig(p, c, {def: MINT, at: o.at, heading: o.heading, view: o.view, face: o.face, faceState: o.faceState, pose: o.pose, r, fig: o.walk !== undefined ? {walk: o.walk, stride: o.stride ?? 1} : {}});
  paintMittenGlass(p, c, 7700, MINT, W, o.level);
  return {a, W, body};
};
const camTwo = (f: number) => { const e = seg(f, 0, 53); return orbit([-0.55, 1.15, 0.4], mix(8, 2, e), mix(2.4, 2.25, e), 1.4, -5, 1250, 760); };
// R1-04 (AN10): the kit swings the legs only on a profile body; with `facing` this lens drew a 75-degree three-quarter (lift only, legs
// together) for most of the path. The walk is drawn as a forced left profile 12–44 with footfalls at local 24 and 40 (walk phase 0.25 and
// 0.75: legs fully apart) and feet together at 16, 32 and 48. The ground travel is integrated from the kit's own profile leg formula
// (cast.ts, legs: thigh/shin swing 0.42 x stride, knee bend), so the foot carrying the weight stays on its floor spot; the step pauses a
// little at each footfall, which reads as the board's stomp.
const WALK_STRIDE = 0.5;
const walkPhase = (f: number) => 0.25 + (f - 24) / 32;
const walkStride = (f: number) => WALK_STRIDE * seg(f, 12, 16) * (1 - seg(f, 44, 48));
const MINT_LEG = (() => { const b = bodyFrame(MINT, {view: 'left'}), knee0 = (b.hip0 + 0.038) / 2; return {L1: b.hip0 - knee0, L2: knee0 - 0.038}; })();
/** Forward ankle offset and height below the hip of each profile leg (kit cast.ts formula, bend 0). */
const legAt = (ph: number, st: number) => [1, -1].map((s) => {
  const sw = 0.42 * Math.sin(ph + (s > 0 ? 0 : Math.PI)) * st, kb = Math.max(0, 0.6 * Math.sin(ph + (s > 0 ? 0 : Math.PI) + 1.2)) * st;
  return {x: MINT_LEG.L1 * Math.sin(sw) + MINT_LEG.L2 * Math.sin(sw - kb), y: MINT_LEG.L1 * Math.cos(sw) + MINT_LEG.L2 * Math.cos(sw - kb)};
});
/** Body travel (m, forward) from local 12 to `f`: the foot moving back under the body (the weight-bearing one; the kit's knee bend lags the
 *  swing, so the lower foot is not used) is held in place, so the body moves by minus its offset change. */
const walkTravel = (f: number) => {
  let d = 0, prev = legAt(2 * Math.PI * walkPhase(12), walkStride(12));
  const n = Math.max(0, Math.round((Math.min(f, 48) - 12) * 8));
  for (let i = 1; i <= n; i++) {
    const g = 12 + i / 8, cur = legAt(2 * Math.PI * walkPhase(g), walkStride(g)), k = cur[0].x - prev[0].x <= cur[1].x - prev[1].x ? 0 : 1;
    d -= cur[k].x - prev[k].x; prev = cur;
  }
  return d;
};
const WALK_TOTAL = walkTravel(48);
const b02sh04: ShotFn = (f) => {
  const c = camTwo(f);
  const heading = f < 3 ? 0 : f < 12 ? mix(0, -90, seg(f, 3, 12)) : f < 44 ? -90 : mix(-90, MINT_STOMP_HEADING, seg(f, 44, 50));
  // travel scaled to land exactly on MINT-STOMP (WALK_TOTAL is 0.62 m at this stride for the 0.60 m path; the scale only trims the rounding)
  const u = f <= 12 ? 0 : walkTravel(f) / WALK_TOTAL, at = mixV(MINT_LIVE, MINT_STOMP, u);
  const walking = f >= 12 && f < 48;
  return {paper: KITCHEN_PAPER, label: true, paint: (p) => {
    paintKitchen(p, c, {});
    paintMomJuicer(p, c, MOM_JUICER, squeezeTwist(f, [8]));
    mintWalk(p, c, {at, heading, view: f >= 12 && f < 44 ? 'left' : undefined, walk: walking ? walkPhase(f) : undefined, stride: walkStride(f), face: f < 3 ? 'happy' : 'angry', faceState: f < 3 ? {...FORCED_SMILE, mouth: f < 2 ? 'smile' : 'flat'} : {look: [-0.6, 0]}, level: LEVEL.full});
    paintRig(p, c, {}); paintPhone(p, c);
  }};
};

// ------------------------------------------------------------------ Mom at MOM-TURNED (B02-SH05 → B03-SH01)
export type MomArms = {r?: ArmChain; l?: ArmChain};
/** Mom at a heading with arm chains (mittens or five-finger), front extras (grey temples, glasses up) when she faces the lens, back extras when away. */
export const paintMom = (p: Painter, c: YCam, at: V3, heading: number, o: {face: FigSpec['face']; faceState?: FigSpec['faceState']} & MomArms) => {
  const a = paintFig(p, c, {def: MOM, at, heading, face: o.face, faceState: o.faceState, r: o.r, l: o.l});
  if (a) paintMomLines(p, a, faceGeoOf(c, MOM, {at, heading}), {...EXPRESSIONS[o.face ?? 'neutral'], ...o.faceState});
  const off = Math.abs(heading - (-(c.yaw * 180) / Math.PI));
  if (a && off < 60) paintMomExtras(p, a, camUnit(c, at), 'front');
  if (a && off > 135) paintMomExtras(p, a, camUnit(c, at), 'back');
  return a;
};
const momHang = (b: Body, side: HandSide) => bodyAt(b, [(side === 'right' ? 1 : -1) * 0.19, 0.74, 0.04]);

// ------------------------------------------------------------------ B02-SH05 [496,593): "แม่! น้ำส้มบูดแล้วปะเนี่ย" the wrong guess
const camTwoClose = (f: number) => { const e = seg(f, 0, 96); return orbit([-0.85, 1.2, 0.28], mix(4, -2, e), mix(1.9, 1.75, e), 1.4, -4, 1300, 760); };
const GLASS_THRUST: V3 = [-0.85, 1.15, 0.4];
const b02sh05: ShotFn = (f) => {
  const c = camTwoClose(f);
  const momHeading = mix(180, MOM_TURNED_HEADING, seg(f, 0, 12));
  return {paper: KITCHEN_PAPER, label: true, paint: (p) => {
    paintKitchen(p, c, {noJug: true});
    const mb = bodyFacing(MOM, MOM_JUICER, momHeading);
    const wipe = f >= 4 && f < 24 ? Math.sin(((f - 4) / 20) * 4 * Math.PI) : 0;
    const lW = f >= 4 && f < 26 ? bodyAt(mb, [-0.07 + 0.04 * wipe, 0.95, 0.17]) : momHang(mb, 'left');
    const rReach = seg(f, 80, 93), rW = mixV(momHang(mb, 'right'), [GLASS_THRUST[0] - 0.035, GLASS_THRUST[1] + 0.045, GLASS_THRUST[2] - 0.01], rReach);
    if (f < 2) paintMomJuicer(p, c, MOM_JUICER, 0);
    else paintMom(p, c, MOM_JUICER, momHeading, {face: 'neutral', faceState: {look: [0.5, 0.2]}, r: {...mittenChain(mb, 'right', rW, [0.2, -1, -0.15]), over: true}, l: mittenChain(mb, 'left', lW, [0.2, -1, -0.1])});
    // Mint thrusts the glass (RIGHT mitten), LEFT on the hip (P09), whining
    const thrust = seg(f, 4, 14), bob = 0.02 * hump(f, 33, 41);
    const gW = (b: Body): V3 => { const w = mixV(bodyAt(b, [0.05, 1.16, 0.24]), GLASS_THRUST, thrust); return [w[0], w[1] + bob, w[2]]; };
    mintWalk(p, c, {at: MINT_STOMP, heading: MINT_STOMP_HEADING, face: 'angry', faceState: {mouth: talking(f, [[0, 96]]) ? 'shout' : 'frown', open: 0.6, look: [-0.6, 0]}, level: LEVEL.full, glassAt: gW, pose: 'P09'});
    // Mom's mitten closes on the glass's upper half over the glass (contact 93–96)
    if (rReach > 0.85) paintMittenOver(p, c, MOM.head.skin, rW);
    paintRig(p, c, {}); paintPhone(p, c);
  }};
};
/** A mitten repainted over a glass it closes on (the glass was painted after the arm). */
const paintMittenOver = (p: Painter, c: YCam, skin: string, W: V3) => {
  const dx = c.x - W[0], dz = c.z - W[2], L = Math.hypot(dx, dz) || 1, u = camUnit(c, W);
  const q = camPoint(c, [W[0] + (dx / L) * 0.035, W[1], W[2] + (dz / L) * 0.035]);
  if (q) { const e = ell(q[0], q[1], 0.04 * u, 0.033 * u, 14); hardFill(p, 7790, skin, e); inkLine(p, 7791, e, {weight: 0.8, color: '#7a5038'}); }
};

// ------------------------------------------------------------------ B02-SH06 [593,689): Mom's calm sip (five-finger sip-front)
const MOM_BODY = bodyFacing(MOM, MOM_JUICER, MOM_TURNED_HEADING);
/** Mom's `sip-front` (Hands3D): the look-frame sip mirrored onto her body (grip at the lips, glass tilted toward her). */
export const KEY_MOM_SIP: HandKey = keyOf(MOM_BODY, 'right', MINT_SIP, 7300);
export const KEY_MOM_CHEST: HandKey = {gesture: 'grip', lm: 'grip', at: [-1.03, 1.0, 0.3], thumb: [0, 1, 0], b: [0.25, 0, 1], pole: [0.45, -1, -0.2]};
export const KEY_MOM_HANG: HandKey = keyOf(MOM_BODY, 'left', hangOf(MOM_BODY.def), 7340, 'palm');
const camMom = (f: number) => { const e = seg(f, 0, 95); return orbit([-1.15, 1.3, 0.14], mix(-30, -24, e), mix(1.3, 1.2, e), 1.35, -3, 1400, 760); };
const b02sh06: ShotFn = (f) => {
  const c = camMom(f);
  const r = placeKey(MOM_BODY, 'right', keyTrack(f, [[0, KEY_MOM_SIP], [7, KEY_MOM_SIP], [24, KEY_MOM_CHEST]]), 7300), l = placeKey(MOM_BODY, 'left', KEY_MOM_HANG, 7340);
  // R1-16: at the chest the fist holds the lower third (glass 0.025 m up in the grip), so the upper 60 % and the juice line show
  const g0 = glassOf(r.hand), gk = 0.025 * seg(f, 7, 24), rc: ArmChain = {...chainOf(r), over: true}, lc: ArmChain = chainOf(l);
  const gf = {...g0, o: [g0.o[0] + g0.y[0] * gk, g0.o[1] + g0.y[1] * gk, g0.o[2] + g0.y[2] * gk] as V3};
  const talk = talking(f, [[7, 92]]), smug = f >= 47;
  const faceState = f < 7 ? {eyes: 'half' as const, mouth: 'flat' as const, brow: 'flat' as const, look: [0, 0] as [number, number]}
    : f >= 26 && f < 29 ? {mouth: 'o' as const, open: 0.2, eyes: 'half' as const, look: [0.6, 0] as [number, number]}
    : {mouth: talk ? 'talk' as const : smug ? 'smirk' as const : 'flat' as const, open: 0.45, eyes: smug ? 'dot' as const : 'half' as const, brow: 'flat' as const, look: [0.6, 0] as [number, number]};
  return {paper: KITCHEN_PAPER, label: true, paint: (p) => {
    paintKitchen(p, c, {});
    paintMom(p, c, MOM_JUICER, MOM_TURNED_HEADING, {face: smug ? 'smug' : 'neutral', faceState, r: rc, l: lc});
    if (r.hand.wrist[1] > r.E[1] + 0.03) paintForearm(p, c, 7380, r.E, r.hand.wrist, MOM.head.skin, 0.036, 0.028);
    paintJuiceGlass(p, c, 7390, gf, mix(0.82, LEVEL.afterMom1, seg(f, 0, 24)));
    // Mint's shoulder: a soft lilac edge at screen right leaving the frame (board x 957 → 1083). Painting her whole figure at MINT-STOMP put
    // half her face in the edge at this lens (first W5.2 render), which pulled the eye off Mom; the board asks for a shoulder only.
    const x0 = mix(957, 1083, seg(f, 0, 95)), sh = ell(x0 + 190, 1480, 200, 640, 28);
    hardFill(p, 7395, WELLNESS.top, sh); inkLine(p, 7396, sh, {weight: 1.6, color: '#141414'});
  }, hands: {cam: c, arms: [...hand3dOf(rc), ...hand3dOf(lc)], occluders: [glassOccluder(gf)]}};
};

export const h1Shots: Partial<Record<Shot53, ShotFn>> = {
  'B01-SH01': b01sh01, 'B01-SH02': b01sh02, 'B01-SH03': b01sh03, 'B02-SH01': b02sh01, 'B02-SH02': b02sh02, 'B02-SH04': b02sh04, 'B02-SH05': b02sh05, 'B02-SH06': b02sh06,
};
