import {createElement} from 'react';
import type {FigAnchors} from '../kit/cast';
import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {bodyAt} from '../kit/mid-hands';
import type {Painter, Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {POINT_OFF} from './shots-h2';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {faceGeoOf, FORCED_SMILE, MINT, MOM, paintTearLines, WELLNESS} from './cast53';
import {Tubes, TheoryDoodle, Vignette} from './e1-layers';
import {chatAt, type LiveUIState} from './live-ui';
import type {LookDef} from './look';
import {
  bodyFacing, chainOf, COUNTER_Y, glassOccluder, glassOf, hand3dOf, lens, mittenChain, paintFig, paintForearm, paintJuiceGlass, paintKitchen,
  paintMittenGlass, paintPhone, paintRig, placeKey, keyTrack, mixKey, TUBE_FLAT_AT, type ArmChain, type FigSpec, type HandKey,
} from './set-kitchen';
import {KEY_HANG, KEY_SIP, KEY_THUMBS, KEY_TOAST, paintMom} from './shots-h1';
import {
  CAM_LIVE, hump, KITCHEN_PAPER, LEVEL, lin, MINT_LIVE, MINT_STOMP, MINT_STOMP_HEADING, mix, mixV, MOM_JUICER, MOM_TURNED_HEADING, orbit, seg, talking,
  type Shot53, type ShotFn,
} from './shots53';

// EDU-EP53-SHORT W5.2 easy batch E1 (Boss second pin, 29 Nov 2026; EDU-EP53-BOARD-R2 shot blocks B01-SH04, B02-SH03, B02-SH07, B03-SH02,
// B04-SH02). Pure functions of the local frame, same interface as H1/H2. Inserts are painted from the shared kitchen (`set-kitchen.ts` jug,
// reamer and tube) or in screen space (B03-SH02 macro); the SVG layers are in `e1-layers.tsx`.

/** The flat tube at its usual place (BOARD-R2: flat and squeezed from B04-SH01 on). */

// ------------------------------------------------------------------ B01-SH04 [188,285): the counter suspects
const camCounter = (f: number) => { const e = seg(f, 38, 76); return lens(mix(-0.92, 0.55, e), 1.02, 0.65, 0, mix(1100, 1600, e), mix(760, 910, e), -14); };
const b01sh04: ShotFn = (f) => {
  const c = camCounter(f), drip = f < 20 ? undefined : seg(f, 20, 52, lin), v = 0.09 * seg(f, 67, 96);
  return {paper: KITCHEN_PAPER, label: true, overlay: createElement(Vignette, {k: v}), paint: (p) => {
    paintKitchen(p, c, {drip});
    paintCabinetFronts(p, c);
  }};
};

/** Drawer and door fronts with bar handles under the counter (the insert's lower half is cabinet; the set's flat front reads bare). */
const paintCabinetFronts = (p: Painter, c: YCam) => {
  const line = (pts: V3[], k: number, color: string, weight: number) => { const q = pts.map((v) => camPoint(c, v)); if (q.every(Boolean)) inkLine(p, 54400 + k, q as Pt[], {weight, color, closed: false, still: true}); };
  const z = 0.0, x0 = -2.0;
  for (let i = 0; i < 8; i++) {
    const x = x0 + i * 0.46;
    line([[x, 0.82, z], [x + 0.4, 0.82, z], [x + 0.4, 0.69, z], [x, 0.69, z], [x, 0.82, z]], i * 5, '#b9ac95', 1.6);
    line([[x + 0.13, 0.765, z], [x + 0.27, 0.765, z]], i * 5 + 1, '#8f8470', 5);
    line([[x, 0.65, z], [x + 0.4, 0.65, z], [x + 0.4, 0.12, z], [x, 0.12, z], [x, 0.65, z]], i * 5 + 2, '#b9ac95', 1.6);
    line([[x + 0.34, 0.58, z], [x + 0.34, 0.46, z]], i * 5 + 3, '#8f8470', 5);
  }
};

// ------------------------------------------------------------------ Mint in the live view, forearm in the sleeve colour
const liveMint = (p: Painter, c: YCam, at: V3, r: ArmChain, l: ArmChain, face: FigSpec['face'], faceState: FigSpec['faceState'], o: {tears?: number; fig?: FigSpec['fig']} = {}): FigAnchors | null => {
  const a = paintFig(p, c, {def: MINT, at, heading: 0, view: 'front', face, faceState, fig: o.fig, r, l});
  if (a) {
    paintTearLines(p, a, o.tears ?? 0, faceGeoOf(c, MINT, {at, view: 'front', fig: o.fig}));
    const hr = (a.chin - a.headTop) * 0.5; washAt(p, 7900, '#fff4e2', 40, ell(a.head[0], a.head[1] + hr * 0.1, hr * 0.8, hr * 0.85, 22), 0.4, 0.05);
  }
  for (const [k, q] of [[0, r], [1, l]] as const) if (q.W[1] > q.E[1] + 0.03) paintForearm(p, c, 7580 + k * 4, q.E, q.W, WELLNESS.top);
  return a;
};
const liveHandsFor = (at: V3, rk: HandKey, lk: HandKey) => {
  const body = bodyFacing(MINT, at, 0), r = placeKey(body, 'right', rk, 7000), l = placeKey(body, 'left', lk, 7240);
  return {rc: {...chainOf(r), over: true} as ArmChain, lc: {...chainOf(l), over: true} as ArmChain, gf: glassOf(r.hand)};
};

// ------------------------------------------------------------------ B02-SH03 [408,442): the stream ends, frozen on local 23
/** The glass pulled in to the chest at the end of the lean (1.20 m). */
const KEY_LEAN_GLASS: HandKey = {gesture: 'grip', lm: 'grip', at: [-0.12, 1.2, 0.76], thumb: [0, 1, 0], b: [0.3, 0, 1], pole: [0.45, -1, 0.1]};
/** The LEFT hand reaching forward below the frame toward the phone. */
// R3-02: palm at [0.21, 0.82, 0.86] (was [0.2, 0.76, 0.98], 0.61 m from the shoulder: the forearm stretched to 1.07 x BONE on the episode bones)
const KEY_REACH: HandKey = {gesture: 'relaxed', lm: 'palm', at: [0.21, 0.82, 0.86], f: [0, -0.35, 1], b: [0.15, 1, 0.35], pole: [0.6, -1, -0.1]};
export const FREEZE_AT = 23;
const b02sh03: ShotFn = (local) => {
  const f = Math.min(local, FREEZE_AT), u = seg(f, 0, FREEZE_AT), frozen = local >= FREEZE_AT;
  const at: V3 = [MINT_LIVE[0], 0, MINT_LIVE[2] + 0.14 * u];
  const {rc, lc, gf} = liveHandsFor(at, mixKey(KEY_TOAST, KEY_LEAN_GLASS, u), mixKey(KEY_THUMBS, KEY_REACH, seg(f, 0, 14)));
  const ui: LiveUIState = {viewers: '1.9K', chat: ['จริงป่าว 555', 'น้ำตาคลอแล้ว'], hearts: frozen ? 0 : 3, heartT: (48 + f - 46) / 30, ended: frozen};
  return {paper: KITCHEN_PAPER, label: true, zoom: mix(1.1, 1.18, u), ui, filter: frozen ? 'saturate(0.15) brightness(0.8)' : undefined,
    paint: (p) => {
      paintKitchen(p, CAM_LIVE, {lamp: false});
      liveMint(p, CAM_LIVE, at, rc, lc, 'happy', {...FORCED_SMILE, mouth: f >= 8 ? 'grin' : 'smile'}, {tears: 1, fig: {rise: -0.025 * u, headPitch: 0.1 * u}});
      paintJuiceGlass(p, CAM_LIVE, 7600, gf, LEVEL.full);
    }, hands: {cam: CAM_LIVE, arms: [...hand3dOf(rc), ...hand3dOf(lc)], occluders: [glassOccluder(gf)]}};
};

// ------------------------------------------------------------------ B04-SH02 [1528,1652): back on air (R5-01: +36 f, the sip seen)
const KEY_SH02_CHEST: HandKey = {gesture: 'grip', lm: 'grip', at: [-0.12, 1.2, 0.62], thumb: [0, 1, 0], b: [0.3, 0, 1], pole: [0.45, -1, 0.1]};
const KEY_SH02_UP: HandKey = {gesture: 'grip', lm: 'grip', at: [-0.16, 1.34, 0.62], thumb: [0, 1, 0], b: [0.3, 0, 1], pole: [0.45, -1, 0.15]};
/** The tiny dot of fresh foam at the screen-right corner of her lips (head-relative). */
const paintLipFoam = (p: Painter, a: FigAnchors) => {
  const h = a.chin - a.head[1], q: Pt = [a.head[0] + 0.27 * h, a.head[1] + 0.56 * h];
  ([[0, 0, 0.05], [0.05, -0.02, 0.034], [0.028, 0.038, 0.028]] as [number, number, number][]).forEach(([dx, dy, r], k) => {
    const e = ell(q[0] + dx * h, q[1] + dy * h, r * h, r * h, 12);
    hardFill(p, 7920 + k * 2, '#ffffff', e); inkLine(p, 7921 + k * 2, e, {weight: 0.9, color: '#8fa0aa'});
  });
};
/** R5-01 the drink: KEY_SIP (look-frame sip, glass on the lips, 35 deg) tipped to about 70 deg, the grip moved up and out so the near rim
 *  rides over the lower lip (r5-v1 at 60 deg left the rim under the lip); the elbow lifts a little with the tip. */
const KEY_DRINK: HandKey = {...KEY_SIP, at: [KEY_SIP.at[0], KEY_SIP.at[1] + 0.048, KEY_SIP.at[2] + 0.028], thumb: [0.12, 0.35, -0.93], pole: [0.7, -0.6, 0.35]};
// R5-01 (user, R3 draft: the sip "เหมือนโดนตัดเฟรมไป"): 0-80 unchanged (L16 talk); the glass travels up to the lips 78-97 (eased), tips and
// drinks 97-110 (level 0.70 -> 0.60 over 99-111, eyes shut from 97, head back a little), tips back to KEY_SIP 110-118 with the swallow nod
// at 114 (gulp cue local 114; sip cue local 100), then holds KEY_SIP to the cut with the first bitter hint (brow to worry, eyes half, tears
// 0 -> 0.25) so B04-SH03 frame 0 (KEY_SIP, eyes half, worry, tears 0.25) continues it.
const b04sh02: ShotFn = (f) => {
  const rk = keyTrack(f, [[48, KEY_SH02_CHEST], [62, KEY_SH02_UP], [78, KEY_SH02_UP], [97, KEY_SIP], [110, KEY_DRINK], [118, KEY_SIP]]);
  const {rc, lc, gf} = liveHandsFor(MINT_LIVE, rk, KEY_HANG);
  const talk = talking(f, [[3, 38], [48, 76]]);
  const tip = seg(f, 97, 106) * (1 - seg(f, 110, 118)), gulp = hump(f, 111, 118);
  const fig = {headPitch: -0.1 * tip, nod: [0, 0.035 * gulp] as Pt};
  const bitter = seg(f, 117, 123);
  const faceState = f >= 119
    ? {eyes: 'half' as const, brow: 'flat' as const, browTo: 'worry' as const, browMix: bitter, mouth: 'flat' as const, look: [0, 0] as Pt}
    : f >= 97 ? {eyes: 'shut' as const, brow: 'flat' as const, mouth: 'flat' as const, look: [0, 0] as Pt}
    : f >= 80 ? {eyes: 'half' as const, brow: 'flat' as const, mouth: 'o' as const, open: 0.25, look: [0, 0.2] as Pt}
    : {brow: 'up' as const, mouth: talk ? 'grin' as const : 'smile' as const, look: [0, 0] as Pt};
  const level = mix(LEVEL.afterMom2, LEVEL.afterMint2, seg(f, 99, 111));
  return {paper: KITCHEN_PAPER, label: true, zoom: f < 87 ? mix(1, 1.04, seg(f, 0, 87)) : mix(1.04, 1.1, seg(f, 87, 123)), ui: {viewers: '4.8K', ...chatAt(f, [[40, 'กลับมาแล้ว!'], [48, 'รอดูรอบสองค่ะ']])},
    paint: (p) => {
      paintKitchen(p, CAM_LIVE, {lamp: false, tubeFlat: TUBE_FLAT_AT});
      const a = liveMint(p, CAM_LIVE, MINT_LIVE, rc, lc, 'happy', faceState, {tears: 0.25 * bitter, fig});
      if (a) paintLipFoam(p, a);
      paintJuiceGlass(p, CAM_LIVE, 7600, gf, level);
    }, hands: {cam: CAM_LIVE, arms: [...hand3dOf(rc), ...hand3dOf(lc)], occluders: [glassOccluder(gf)]}};
};

// ------------------------------------------------------------------ B02-SH07 [689,796): Mom's theory
const camTwoWide = (f: number) => { const e = seg(f, 0, 106); return orbit([-0.25, 1.1, 0.2], mix(4, 8, e), mix(2.7, 2.6, e), 1.4, -5, 1150, 760); };
export const DOODLE_AT: [number, number] = [740, 640];
/** R1-18: 170 x 160 art drawn at 220 x 208 so it reads at phone size. */
const DOODLE_SIZE = 220 / 170;
/** A mitten's index finger from the wrist toward `to` (mitten scale, P05): a skin capsule with an outline, past the mitten. */
const paintPointFinger = (p: Painter, c: YCam, skin: string, W: V3, to: V3) => {
  const a = camPoint(c, W), b = camPoint(c, to), u = camUnit(c, W);
  if (!a || !b) return;
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, w = 0.0135 * u;
  const at = (k: number, n: number): Pt => [a[0] + ux * k * u - uy * n, a[1] + uy * k * u + ux * n];
  const q: Pt[] = [at(0.03, -w), at(0.115, -w), at(0.128, -w * 0.5), at(0.128, w * 0.5), at(0.115, w), at(0.03, w)];
  hardFill(p, 7940, skin, q); inkLine(p, 7941, q.slice(0, 6), {weight: 0.8, color: '#7a5038', closed: false});
};
const b02sh07: ShotFn = (f) => {
  const c = camTwoWide(f), rise = seg(f, 0, 14), turn = seg(f, 40, 52);
  const mb = bodyFacing(MOM, MOM_JUICER, MOM_TURNED_HEADING);
  // R1-05: the same point as B03-SH01 (shots-h2.ts POINT_OFF, wrist 0.03 m short of that palm): elbow below and behind, forearm level toward
  // Mint, and the painted index along the solved forearm (the board's point 0.2 m from the shoulder bent the hand 90 deg on a vertical forearm)
  const S = mittenChain(mb, 'left', bodyAt(mb, [-0.19, 0.74, 0.04])).S, ptW: V3 = [S[0] + POINT_OFF[0] - 0.03, S[1] + POINT_OFF[1], S[2] + POINT_OFF[2] - 0.01];
  const lW = mixV(bodyAt(mb, [-0.19, 0.74, 0.04]), ptW, rise);
  const lc = mittenChain(mb, 'left', lW, mixV([0.3, -1, -0.3], [0.1, -1, -0.6], rise));
  const fore: V3 = [lc.W[0] - lc.E[0], lc.W[1] - lc.E[1], lc.W[2] - lc.E[2]];
  const rW = bodyAt(mb, [0.07, 1.06, 0.24]);
  const rc = mittenChain(mb, 'right', rW, [0.45, -1, -0.2]);
  // doodle: 0 → 1.1 over 72–77 → 1.0 by 80
  const k = f < 72 ? 0 : f < 77 ? 1.1 * seg(f, 72, 77) : mix(1.1, 1, seg(f, 77, 80));
  const talk = talking(f, [[3, 62], [65, 102]]);
  return {paper: KITCHEN_PAPER, label: true, overlay: createElement(TheoryDoodle, {cx: DOODLE_AT[0], cy: DOODLE_AT[1], k: k * DOODLE_SIZE, tail: [815, 800]}),
    paint: (p) => {
      paintKitchen(p, c, {});
      paintMom(p, c, MOM_JUICER, MOM_TURNED_HEADING, {face: 'smug', faceState: {mouth: talk ? 'grin' : 'smirk', look: [0.7, mix(0, 0.3, rise)]}, r: {...rc, over: true}, l: {...lc, over: true}});
      paintMittenGlass(p, c, 7700, MOM, rW, LEVEL.afterMom1);
      if (rise > 0.7) paintPointFinger(p, c, MOM.head.skin, lc.W, [lc.W[0] + fore[0], lc.W[1] + fore[1], lc.W[2] + fore[2]]);
      // Mint at MINT-STOMP, hands on hips (P09), looking at Mom then the tube
      paintFig(p, c, {def: MINT, at: MINT_STOMP, heading: mix(-35, 30, turn), pose: 'P09', face: 'angry',
        faceState: {mouth: 'frown', brow: 'angry', look: [mix(-0.7, 0.9, turn), mix(0, 0.5, turn)]}});
      paintRig(p, c, {}); paintPhone(p, c);
    }};
};

// ------------------------------------------------------------------ B03-SH02 [862,942): macro on the brush head, into the foam
const FOAM0: Pt = [503, 667], FOAM1: Pt = [470, 732];
/** The bubble the push carries into (offset from the foam centre in start-of-shot px, radius). */
const HERO = {dx: 34, dy: -22, r: 46};
const b03sh02: ShotFn = (f) => {
  const e = seg(f, 3, 60), s = mix(1, 1.86, e), foam: Pt = [mix(FOAM0[0], FOAM1[0], e), mix(FOAM0[1], FOAM1[1], e)];
  // the push into one bubble (60–79): extra scale about the hero bubble, which travels to the frame centre
  const g = seg(f, 60, 79, (t) => { const u = Math.min(1, Math.max(0, t)); return u * u; });
  const z = Math.exp(Math.log(14) * g), hero: Pt = [foam[0] + HERO.dx * s, foam[1] + HERO.dy * s];
  const heroTo: Pt = [mix(hero[0], 540, g), mix(hero[1], 800, g)];
  /** a point given in start-of-shot offsets from the foam centre → screen */
  const T = (dx: number, dy: number): Pt => [heroTo[0] + (dx - HERO.dx) * s * z, heroTo[1] + (dy - HERO.dy) * s * z];
  const R = (r: number) => r * s * z;
  const xs = [640, 780, 920].map((x, i) => mix(1200, x, seg(f, 40 + i * 4, 48 + i * 4))).filter((x) => x < 1199);
  return {paper: '#cfe0e6', label: true, overlay: createElement(Tubes, {xs, y: 440}),
    paint: (p) => {
      // soft out-of-focus kitchen: tile wall, window glow, the pale counter edge and the tumbler's rim far below
      hardFill(p, 54000, '#cfe0e6', [[0, 0], [1080, 0], [1080, 1920], [0, 1920]]);
      for (let i = 0; i < 6; i++) washAt(p, 54060 + i, '#fff6e0', 55, ell(250, 320, 520 - i * 60, 580 - i * 66, 64), 0.5, 0.05);
      for (let i = 0; i < 5; i++) washAt(p, 54002 + i, '#b7cfd8', 90, [[0, 140 + i * 270], [1080, 150 + i * 270], [1080, 168 + i * 270], [0, 158 + i * 270]], 0.4, 0.05);
      washAt(p, 54008, '#efe6d4', 240, [[0, 1500], [1080, 1440], [1080, 1920], [0, 1920]], 0.15, 0.1);
      // the brush: pink handle from the lower right up to the head, white bristle tufts under the foam
      const quad = (pts: [number, number][]) => pts.map(([x, y]) => T(x, y));
      const handle = quad([[150, 120], [205, 82], [430, 560], [520, 900], [430, 930], [330, 580]]);
      const head = quad([[-70, 6], [-48, -22], [120, 62], [200, 80], [152, 124], [100, 106], [-72, 40]]);
      for (const [k, q] of [[0, handle], [1, head]] as [number, Pt[]][]) { hardFill(p, 54020 + k * 3, '#ee7fa0', q); inkLine(p, 54021 + k * 3, q, {weight: 3, color: '#a63a5e'}); }
      washAt(p, 54027, '#ffc4d4', 220, quad([[150, 98], [196, 106], [350, 420], [470, 880], [450, 884], [315, 430], [140, 112]]), 0.1, 0.05);
      for (let i = 0; i < 9; i++) {
        const x = -62 + i * 19, y = 8 + i * 8.4;
        const tuft = quad([[x, y + 4], [x + 6, y - 24], [x + 17, y - 21], [x + 15, y + 11]]);
        hardFill(p, 54030 + i * 2, i % 2 ? '#e8f2f6' : '#ffffff', tuft); inkLine(p, 54031 + i * 2, tuft, {weight: 1.6, color: '#7f9aa8'});
      }
      // the foam cap: a heap of opaque bubbles, back row first; each has a rim, a cool shade and a highlight
      const bubbles: [number, number, number][] = [[-58, -4, 30], [-20, -50, 34], [34, -66, 30], [84, -30, 36], [112, 18, 26], [-52, -34, 24], [6, -80, 22], [70, -64, 24],
        [-26, -12, 40], [38, -16, 44], [8, -46, 36], [76, 6, 32], [-60, 14, 22], [-2, 6, 28], [50, 26, 24], [104, -8, 18], [-40, -62, 15], [96, -56, 14], [HERO.dx, HERO.dy, HERO.r], [-8, -26, 18], [72, -34, 15], [20, 20, 14], [-36, 8, 12]];
      // the hero bubble paints last once the push starts, so it covers its neighbours
      const order = bubbles.map((b, i) => [b, i] as const).sort(([a], [b]) => (g > 0 ? Number(a[2] === HERO.r) - Number(b[2] === HERO.r) : 0));
      order.forEach(([[dx, dy, r], i]) => {
        const [x, y] = T(dx, dy), rr = R(r), isHero = dx === HERO.dx && dy === HERO.dy;
        if (x + rr < 0 || x - rr > 1080 || y + rr < 0 || y - rr > 1920) return;
        const o = ell(x, y, rr, rr * 0.95, rr > 300 ? 120 : 28);
        hardFill(p, 54100 + i * 5, isHero ? mixHex(g) : '#fbfdfe', o);
        washAt(p, 54101 + i * 5, '#bcd9e6', 130, ell(x + rr * 0.18, y + rr * 0.3, rr * 0.62, rr * 0.46, rr > 300 ? 96 : 18), 0.25, 0.05);
        inkLine(p, 54102 + i * 5, o, {weight: Math.min(6, 2.2 * s), color: '#8fb2c4'});
        inkLine(p, 54103 + i * 5, [[x - rr * 0.66, y - rr * 0.12], [x - rr * 0.5, y - rr * 0.48], [x - rr * 0.14, y - rr * 0.68]], {weight: Math.min(14, Math.max(2, rr * 0.07)), color: '#ffffff', closed: false});
        hardFill(p, 54104 + i * 5, '#ffffff', ell(x + rr * 0.4, y - rr * 0.4, rr * 0.1, rr * 0.1, rr > 300 ? 48 : 10));
      });
      // two sparkles, and little bubbles that pop (a ring that grows and fades) after "สารทำฟอง"
      if (g < 0.35) for (const [i, [dx, dy]] of ([[-74, -62], [116, -52]] as [number, number][]).entries()) {
        const [x, y] = T(dx, dy), a = R(22) * (0.8 + 0.2 * Math.sin(f / 4 + i * 2));
        const star: Pt[] = [[x, y - a], [x + a * 0.18, y - a * 0.18], [x + a, y], [x + a * 0.18, y + a * 0.18], [x, y + a], [x - a * 0.18, y + a * 0.18], [x - a, y], [x - a * 0.18, y - a * 0.18]];
        hardFill(p, 54300 + i * 2, '#ffffff', star); inkLine(p, 54301 + i * 2, star, {weight: 1.4, color: '#7fa8c0'});
      }
      for (const [i, [dx, dy, t0]] of ([[-82, -26, 6], [132, -26, 22], [26, -108, 38]] as [number, number, number][]).entries()) {
        const t = (f - t0) / 12;
        if (t < 0 || t > 1 || g > 0) continue;
        const [x, y] = T(dx, dy);
        inkLine(p, 54320 + i, ell(x, y, R(9 + 12 * t), R(9 + 12 * t), 18), {weight: 3 * (1 - t) + 0.5, color: '#7fa8c0'});
      }
    }};
};
/** The hero bubble turns from white toward the theatre's plum-pink as it fills the frame. */
const mixHex = (g: number) => { const u = Math.max(0, g - 0.4) / 0.6, ch = (a: number, b: number) => Math.round(a + (b - a) * u).toString(16).padStart(2, '0'); return `#${ch(0xfb, 0xf3)}${ch(0xfd, 0xdc)}${ch(0xfe, 0xea)}`; };

export const e1Shots: Partial<Record<Shot53, ShotFn>> = {
  'B01-SH04': b01sh04, 'B02-SH03': b02sh03, 'B02-SH07': b02sh07, 'B03-SH02': b03sh02, 'B04-SH02': b04sh02,
};
