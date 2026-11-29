import {ANIMALS, drawAnimal} from '../kit/animals';
import type {FigAnchors} from '../kit/cast';
import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {handFacing} from '../kit/hand-gestures';
import {LANDMARKS, specHand, toneFromSkin} from '../kit/hand-place';
import {type HandMacro} from '../kit/hands';
import {paintHandMacro} from '../legacy/hands-paint';
import type {Painter, Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {paintBox, qy, wFill, type Item} from '../kit/world';
import {CATCHER, castAt, FARM_WOMAN, INSPECTOR, MANAGER, POLE_CARRIER, TOWNSWOMAN, WORKER} from './cast';
import {paintEdge} from './edge';
import {bran, paintFarm, paintFence} from './farm';
import {MEASURE} from './measure';
import {envelope, paintOffice, paperStack} from './office';
import {BUNDLE, paintBundle, paintCoin} from './props';
import {paintRat, type RatOut, type RatState} from './rat';
import {dustPuff, paintStage, paintStageAir} from './stage';
import {BOAST_MARK, LEDGE_Y, LEDGE_Z, paintXS, PIPE} from './xs';

export {MEASURE};

// EDU-EP38-SHORT W3.1 look frames (Film, 2026-11-22; EDU-EP38-BRIEF-R2 VD38-20): one finished-grade still per location, painted from that
// location's first storyboard shot (BOARD-R2) at one moment, plus the element sheets CK-INSPECTOR and CK-RAT. Cameras are the storyboard's
// camera lines; a deviation is noted on its look. React-free so measure-looks.ts can run them headless.

export type LookDef = {shot: string; t: number; paper: string; caption?: string; sheet?: boolean; labels?: {x: number; y: number; text: string}[]; paint: (p: Painter) => void};
const DEG = Math.PI / 180;
export const ycam = (x: number, y: number, z: number, yaw: number, f: number, hy: number, pitch = 0, cx = 0): YCam => ({x, y, z, yaw: yaw * DEG, pitch: pitch * DEG, f, hy, cx});

/** World point on the ray through picture point `q` at camera depth `d` (inverse of `camPoint`). */
export const unproject = (c: YCam, q: Pt, d: number): V3 => {
  const r = ((q[0] - 540 - (c.cx ?? 0)) * d) / c.f, up = ((c.hy - q[1]) * d) / c.f;
  const cs = Math.cos(c.pitch ?? 0), sn = Math.sin(c.pitch ?? 0);
  const u0 = up * cs + d * sn, d0 = d * cs - up * sn;
  const s = Math.sin(c.yaw), co = Math.cos(c.yaw);
  return [c.x + r * co + d0 * s, c.y + u0, c.z + r * s - d0 * co];
};
export const depthOf = (c: YCam, v: V3) => { const dx = v[0] - c.x, dz = v[2] - c.z; return dx * Math.sin(c.yaw) - dz * Math.cos(c.yaw); };

const recRat = (id: string, key: string, m: RatOut | null) => {
  if (!m) return;
  MEASURE[id] = {...(MEASURE[id] ?? {}), [`${key} body px`]: m.lengthPx, [`${key} h px`]: m.heightPx, [`${key} feet y`]: Math.round(m.ground[1])};
};

/** LF-XS, B02-SH01 on "ทันสมัยที่สุด": the section, the inspector on his mark sweeping his left arm toward the villas (P05, smug), three tailed rats
 *  moving in below (one trots along the ledge, one peers out of the pipe mouth, one sits up and looks round). CAM-XS mid-push. */
export const LF_XS_CAM = ycam(0.35, 0.6, 11.0, -1.5, 3660, 885);
const lfXs = (): LookDef => {
  const c = LF_XS_CAM, t = 1.4, id = 'LF-XS';
  const insp: Item = {at: BOAST_MARK, draw: (q, cc) => castAt(q, cc, INSPECTOR, {at: BOAST_MARK, view: 'front', pose: 'P05', face: 'smug', t, hat: 'pith', seed: 3801, rec: [id, 'inspector']})};
  return {shot: 'B02-SH01', t, paper: '#cfdde6', caption: 'เมืองนี้ทันสมัยที่สุดในเอเชีย', paint: (p) => {
    paintXS(p, c, {section: true, t, extra: [insp], tunnel: (q, cc) => {
      recRat(id, 'rat trot', paintRat(q, cc, {at: [-0.35, LEDGE_Y, LEDGE_Z], dir: 1, state: 'trot', ph: 0.2, tail: true, seed: 3810, tint: {to: '#8fa6b0', u: 0.12}}));
      recRat(id, 'rat pipe', paintRat(q, cc, {at: [PIPE[0], PIPE[1] - 0.19, PIPE[2] + 0.06], dir: 1, state: 'look', tail: true, scale: 0.82, seed: 3830, shadow: false, tint: {to: '#8fa6b0', u: 0.1}}));
      recRat(id, 'rat sit', paintRat(q, cc, {at: [1.05, LEDGE_Y, LEDGE_Z], dir: -1, state: 'sit-up', tail: true, seed: 3850, tint: {to: '#fff1d2', u: 0.08}}));
    }});
  }};
};

/** LF-DESK, B03-SH01 on "แลกเงิน": street-level two-shot over the bounty desk. The catcher (view right) holds the bundle out over the desk
 *  (P11); the townswoman behind him holds hers at the chest; the inspector seated behind the desk (view left, P31) reaches three coins toward
 *  the catcher's side. Deviation: the camera stands back and lower in the frame than the storyboard line (pos (3.55, 1.4, 2.6), yaw 30, f 1150,
 *  hy 760) so the townswoman is in frame and every face sits above y 1060 (the storyboard line put her off frame left and the seated
 *  inspector's face at y ~1005-1040). */
export const LF_DESK_CAM = ycam(5.45, 1.35, 1.9, 4, 1400, 880);
const lfDesk = (): LookDef => {
  const c = LF_DESK_CAM, t = 2.1, id = 'LF-DESK';
  // R3.1 (viewer check W3.1 #2): the camera steps in, (5.55, 1.35, 2.6) f 1350 -> (5.45, 1.35, 1.9) f 1400, so the exchange is larger; the townswoman steps out from behind the near-left awning pole
  // (4.6, -1.4) -> (4.6, -1.75); the hands meet over the desk: the bundle (0.34 m, was 0.24) held out over the desk edge with its tails fanned in the picture plane, the inspector leaning
  // in (lean -0.16 rad) with his NEAR (left) arm bent at the elbow, three copper coins fanned upright in his fingers and a stack on the desk.
  const catcherAt: V3 = [5.15, 0, -1.1], womanAt: V3 = [4.6, 0, -1.75], inspAt: V3 = [6.62, 0, -1.3];
  const bundleKnot: V3 = [5.6, 1.02, -1.08];
  const coinAt: V3 = [6.06, 1.02, -1.16];
  const items: Item[] = [
    {at: inspAt, draw: (q, cc) => {
      const tgt = camPoint(cc, [coinAt[0] + 0.03, coinAt[1] - 0.03, coinAt[2]]), elb = camPoint(cc, [6.4, 0.9, -1.2]);
      castAt(q, cc, INSPECTOR, {at: inspAt, view: 'left', pose: 'P31', face: 'happy', t, hat: 'pith', seed: 3802, rec: [id, 'inspector'],
        fig: tgt && elb ? {lean: -0.16, lArm: {to: tgt, via: elb, exact: true}} : {},
        extraHeld: () => {
          [0, 1, 2].forEach((k) => paintCoin(q, cc, 3870 + k * 5, [coinAt[0] - 0.018 * k, coinAt[1] + 0.012 * k, coinAt[2] + 0.004 * k], {upright: true, r: 0.016}));
          for (let j = 0; j < 7; j++) paintCoin(q, cc, 3890 + j * 4, [6.2, 0.762 + j * 0.0045, -1.0], {r: 0.016});
        }});
    }},
    {at: catcherAt, draw: (q, cc) => {
      const tgt = camPoint(cc, [bundleKnot[0] - 0.02, bundleKnot[1], bundleKnot[2]]);
      castAt(q, cc, CATCHER, {at: catcherAt, view: 'right', pose: 'P11', face: 'happy', t, hat: 'wrap', seed: 3803, rec: [id, 'catcher'], fig: tgt ? {rArm: {to: tgt, exact: true}} : {},
        extraHeld: () => paintBundle(q, cc, {knot: bundleKnot, along: [1, -0.25, -0.1], across: [0, 1, 0.25], seed: 3880, light: 'day', len: 0.34, ink: 2})});
    }},
    {at: womanAt, draw: (q, cc) => {
      castAt(q, cc, TOWNSWOMAN, {at: womanAt, view: 'right', pose: 'P10', face: 'smug', t, hat: 'wrap', seed: 3804, rec: [id, 'townswoman'],
        held: undefined, extraHeld: (qq, a: FigAnchors) => {
          const d = depthOf(cc, womanAt), w = unproject(cc, [(a.rHand[0] + a.lHand[0]) / 2, (a.rHand[1] + a.lHand[1]) / 2], d);
          paintBundle(qq, cc, {knot: [w[0] + 0.03, w[1] + 0.05, w[2]], along: [0.05, -1, 0], across: [1, 0, 0], seed: 3890, len: 0.28});
        }});
    }},
  ];
  return {shot: 'B03-SH01', t, paper: '#cfdde6', caption: 'คนล่าหนูกับชาวเมืองเอาหางมาแลกเงินได้', paint: (p) => {
    paintXS(p, c, {section: false, t, load: 'bare', extra: items});
  }};
};

/** LF-COIN, B01-SH01 frame 0 (VD38-22, ER15 items 3-4): the tied tail bundle held up just above the desk by a brown hand with an indigo cuff
 *  (the catcher's RIGHT hand from screen left, five-finger macro hand, `pinch` on the twine knot), tails fanned to screen right, in a hard warm
 *  sun patch, the desk and the ground beyond in cool awning shade. Camera = the storyboard line's frame 0. Acceptance: bundle width >= 648 px
 *  (60 %), brightest region of the picture. Bundle 0.25 m, nine tails (brief 0.26 m, about ten). */
export const LF_COIN_CAM = ycam(6.0, 1.22, -0.55, 0, 1500, 760, -46, 0);
export type CoinTrade = {knot: V3; coin: V3; release: number; pushTip?: V3};
const initialTrade: CoinTrade = {knot: [5.93, 0.845, -0.95], coin: [6.06, 0.761, -0.87], release: 0};
export const lfCoin = (c = LF_COIN_CAM, trade = initialTrade): LookDef => {
  const t = 0, id = 'LF-COIN';
  return {shot: 'B01-SH01', t, paper: '#2e2a2a', caption: 'หางหนูแลกเงิน…', paint: (p) => {
    const top = 0.76;
    // ground beyond the desk in shade, the desk top (dark wood in the awning shade) with grain
    p.flat('#2f3338', [[0, 0], [1080, 0], [1080, 1920], [0, 1920]]);
    wFill(p, c, 38010, '#3a3f44', qy(0, 4, 8, -6, -0.2));
    wFill(p, c, 38011, '#4b3a2c', qy(top, 5.62, 6.38, -2.02, -0.58));
    // R3.1 (viewer check W3.1 #3, UT03): the top as planks of alternating tone with dark seams and grain, so no large plain brown field
    for (let k = 0; k < 7; k++) {
      const x0 = 5.62 + k * 0.109, x1 = x0 + 0.105;
      wFill(p, c, 38012 + k, ['#4b3a2c', '#5a4532', '#43342a', '#55412f', '#4e3c2d', '#5c4734', '#463629'][k], qy(top + 0.0005, x0, x1, -2.02, -0.58));
      const a = camPoint(c, [x1 + 0.002, top + 0.001, -0.58]), b = camPoint(c, [x1 + 0.002, top + 0.001, -2.02]);
      if (a && b) inkLine(p, 38030 + k, [a, b], {color: '#2a1f18', weight: 2.2, closed: false, still: true});
    }
    for (let k = 0; k < 14; k++) {
      const x = 5.66 + k * 0.052, a = camPoint(c, [x, top + 0.001, -0.6]), b = camPoint(c, [x + 0.01, top + 0.001, -2.0]);
      if (a && b) washAt(p, 38020 + k, k % 3 ? '#5a4634' : '#3c2e22', 120, [[a[0] - 3, a[1]], [a[0] + 3, a[1]], [b[0] + 1, b[1]], [b[0] - 1, b[1]]], 0.2, 0.3);
    }
    // knots in the wood and the tin coin box at the far right corner (top of frame), in the awning shade
    [[5.74, -1.3], [6.18, -0.74], [6.02, -1.62]].forEach(([x, z], k) => { const g = camPoint(c, [x, top + 0.001, z]); if (g) { const u = camUnit(c, [x, top, z]); washAt(p, 38040 + k, '#2f241b', 140, ell(g[0], g[1], 0.012 * u, 0.006 * u, 12), 0.3, 0.2); } });
    paintBox(p, c, 38045, {x0: 6.1, x1: 6.3, y0: top, y1: top + 0.06, z0: -1.9, z1: -1.72}, '#5d6265', {top: 0.08}, {ink: true});
    // the hard warm sun patch (the only direct light), soft-edged
    // a slanted shaft of sun through the awning gap: a skewed patch on the desk, warm but darker than the bundle
    const patch = [[5.7, -0.72], [6.3, -0.82], [6.42, -1.1], [5.82, -1.04]].map(([x, z]) => camPoint(c, [x, top + 0.001, z])).filter((q): q is Pt => !!q);
    if (patch.length === 4) washAt(p, 38050, '#b98a58', 150, patch, 0.6, 0.15);
    // the bundle's shadow on the desk (falls back and left, sun from +x +z)
    const sh = camPoint(c, [5.98, top, -1.0]);
    if (sh) { const s = camUnit(c, [5.98, top, -1.0]); washAt(p, 38055, '#3a2a20', 120, ell(sh[0] - 0.01 * s, sh[1] - 0.03 * s, 0.14 * s, 0.03 * s, 20, -0.04), 0.4, 0.2); }
    // one copper coin on the desk beside the bundle, in the sun patch (the caption says แลกเงิน: the money is in frame)
    paintCoin(p, c, 38060, trade.coin, {r: 0.016});
    const knot = trade.knot;
    const b = paintBundle(p, c, {knot, along: [1, -0.04, 0.04], across: [0, 0.35, 1], len: 0.25, n: 9, light: 'sun', seed: 38100, ink: 1.4});
    // the catcher's right hand pinching the twine knot (back of the hand up toward the lens, fingers toward screen right)
    const tone = toneFromSkin(CATCHER.head.skin, CATCHER.outfit.sleeve);
    // held up by its twine: a short loop from the knot to the pinch, so the tied root and the tag stay visible right of the fingers
    const pinch: V3 = [knot[0] - 0.045, knot[1] + 0.05, knot[2] + 0.01];
    const lq = [knot, [knot[0] - 0.03, knot[1] + 0.035, knot[2] + 0.006] as V3, pinch].map((v) => camPoint(c, v)).filter((q): q is Pt => !!q);
    if (lq.length === 3 && !trade.release) inkLine(p, 38390, lq, {color: BUNDLE.twine, weight: 5, closed: false, still: true, curve: 0.4});
    // R3.1 (viewer check W3.1 #3): the hand rolled 90 deg onto its thumb edge (back of the hand toward the lens, palm away, thumb on top), so the
    // thumb tip meeting the index tip on the twine shows in silhouette (was the back of the hand from above: a closed blob at the frame edge)
    const h = specHand({gesture: trade.release ? 'relaxed' : 'pinch', side: 'right', forward: [1, -0.12, 0.05], back: [0, 0.2, 1], put: {landmark: LANDMARKS.pinch, at: [pinch[0] - 0.18 * trade.release, pinch[1] + 0.03 * trade.release, pinch[2]]}, tone, base: 38400, size: 1.05});
    const hand = {...h, elbow: [knot[0] - 0.34, knot[1] - 0.04, knot[2] + 0.14] as V3, sleeve: {to: [knot[0] - 0.5, knot[1] - 0.05, knot[2] + 0.2] as V3, color: CATCHER.outfit.sleeve, cuff: 0.35}};
    paintHandMacro(p, c, hand);
    if (trade.pushTip) {
      const at = trade.pushTip;
      const push = specHand({gesture: 'point', side: 'right', forward: [-1, -0.18, -0.025], back: [0, 1, 0.32],
        put: {landmark: LANDMARKS.indexPad, at}, tone: toneFromSkin(INSPECTOR.head.skin, INSPECTOR.outfit.sleeve), base: 39200});
      paintHandMacro(p, c, {...push, elbow: [at[0] + 0.33, at[1] + 0.1, at[2] + 0.09],
        sleeve: {to: [at[0] + 0.5, at[1] + 0.13, at[2] + 0.13], color: INSPECTOR.outfit.sleeve, cuff: 0.35}});
    }
    const f = handFacing(c, hand);
    if (b) MEASURE[id] = {bundleX0: Math.round(b.x0), bundleX1: Math.round(b.x1), bundleWidthPx: Math.round(b.x1 - b.x0), bundleShareW: Math.round(((b.x1 - b.x0) / 1080) * 100), bundleY0: Math.round(b.y0), bundleY1: Math.round(b.y1), handShows: f.shows, thumbOnScreen: f.thumbOnScreen};
  }};
};

/** LF-STAGE, B01-SH02 at the stampede peak ("วิ่งเต็มเมือง"): a rat's-eye lens on the sepia paper floor, 20 tailless cartoon rats running -x -> +x
 *  in five lanes plus a hero lane, dust puffs, the spotlight. Camera = storyboard mid-move with hy raised (1000 -> 860) so the floor fills more of
 *  the frame (UT03); the lit pool sits back so the near floor under the captions is the dark unlit edge (VD38-06). */
export const LF_STAGE_CAM: YCam = {...ycam(-0.45, 0.22, 1.1, -3, 650, 760, -7), near: 0.05};
const lfStage = (): LookDef => {
  const c = LF_STAGE_CAM, t = 0.9, id = 'LF-STAGE';
  return {shot: 'B01-SH02', t, paper: '#141012', caption: 'แล้วหนูไม่มีหางก็วิ่งเต็มเมือง', paint: (p) => {
    paintStage(p, c);
    // lanes (z) and rats per lane, spread over the x range each lane shows in this lens (half-width 540 d / f)
    const lanes: [number, number][] = [[-3.0, 6], [-2.0, 5], [-1.2, 4], [-0.5, 3], [0.05, 3]];
    const rats: {at: V3; ph: number; s: number; k: number}[] = [];
    let k = 0;
    lanes.forEach(([z, n], li) => {
      const d = c.z - z, hw = (540 * d) / c.f;
      for (let i = 0; i < n; i++, k++) rats.push({at: [c.x - hw * 0.95 + (i + 0.5 + Math.sin(k * 7.1) * 0.3) * ((hw * 1.9) / n), 0, z + Math.sin(k * 2.3) * 0.12], ph: (k * 0.37) % 1, s: 1 + Math.sin(k * 3.3) * 0.06, k});
      void li;
    });
    rats.push({at: [-0.32, 0, 0.47], ph: 0.15, s: 1, k: 99});
    rats.sort((a, b) => a.at[2] - b.at[2]).forEach((r) => {
      dustPuff(p, c, 39100 + r.k * 4, r.at, 1, r.s);
      const m = paintRat(p, c, {at: r.at, dir: 1, state: 'run', ph: r.ph, tail: false, scale: r.s, seed: 39300 + r.k * 140, tone: Math.sin(r.k * 1.7) * 0.5, tint: {to: '#f1dcae', u: 0.08}});
      if (r.k === 99) recRat(id, 'hero rat', m);
    });
    MEASURE[id] = {...(MEASURE[id] ?? {}), rats: rats.length};
    paintStageAir(p, c);
  }};
};

/** LF-NOW, B03-SH04 on "ตามยอดเอกสาร": the present-day office. The worker (woman-bob + office, view right) has just plopped a tall stack of blank
 *  papers on the desk at screen left (P26 hands lifting off it, happy); the manager (man-shaved + office, seated, view left) slides back a fat
 *  plain envelope with his right hand. Mirrors LF-DESK: giver left, payer right. Camera = storyboard mid-move with hy 900 (faces above 1060). */
export const LF_NOW_CAM = ycam(-0.05, 1.35, 3.0, -1, 1080, 860);
const lfNow = (): LookDef => {
  const c = LF_NOW_CAM, t = 1.2, id = 'LF-NOW';
  const workerAt: V3 = [-0.75, 0, 0.15], mgrAt: V3 = [0.65, 0, -0.25];
  const stackAt: V3 = [-0.35, 0.75, 0.12], envAt: V3 = [0.12, 0.75, 0.05];
  const items: Item[] = [
    {at: mgrAt, draw: (q, cc) => {
      const tgt = camPoint(cc, [envAt[0] + 0.1, envAt[1] + 0.03, envAt[2]]);
      castAt(q, cc, MANAGER, {at: mgrAt, view: 'left', pose: 'P31', face: 'happy', t, seed: 3805, rec: [id, 'manager'], fig: tgt ? {rArm: {to: tgt, exact: true}} : {}});
    }},
    {at: [0, 0, 0.2], draw: (q, cc) => { paperStack(q, cc, 48600, stackAt, 0.3, 0.34, 0.22); envelope(q, cc, 48700, envAt); }},
    {at: workerAt, draw: (q, cc) => {
      const l = camPoint(cc, [stackAt[0] - 0.13, stackAt[1] + 0.3, stackAt[2] + 0.02]), r = camPoint(cc, [stackAt[0] - 0.1, stackAt[1] + 0.12, stackAt[2] + 0.12]);
      castAt(q, cc, WORKER, {at: workerAt, view: 'right', pose: 'P26', face: 'happy', t, seed: 3806, rec: [id, 'worker'], fig: l && r ? {rArm: {to: r, exact: true}, lArm: {to: l, exact: true}} : {}});
    }},
  ];
  return {shot: 'B03-SH04', t, paper: '#dfe6e8', caption: 'เหมือนให้โบนัสตามยอดเอกสาร', paint: (p) => paintOffice(p, c, {extra: items})};
};

/** LF-EDGE, B04-SH01 on "ไม่มีหาง": a low lens on the dike path outside town. A living tailless rat has stopped mid-path on all fours and turned
 *  its head to the lens (stand-look; the round rump in clean profile against the paddy water); the inspector has stopped behind it on the path
 *  (front, P12 surprised). The village gate at the path's end, bamboo left, far town roofs as a thin band at left. Camera = storyboard mid-move. */
export const LF_EDGE_CAM = ycam(-0.2, 0.31, 1.2, 2, 1100, 700);
const lfEdge = (): LookDef => {
  const c = LF_EDGE_CAM, t = 1.0, id = 'LF-EDGE';
  return {shot: 'B04-SH01', t, paper: '#bcd6e4', caption: 'แต่เจ้าหน้าที่เจอหนูเป็น ๆ ไม่มีหางอยู่นอกเมือง', paint: (p) => {
    paintEdge(p, c, {t});
    castAt(p, c, INSPECTOR, {at: [0.05, 0, -4.6], view: 'front', pose: 'P12', face: 'surprised', t, hat: 'pith', seed: 3807, rec: [id, 'inspector']});
    recRat(id, 'rat', paintRat(p, c, {at: [-0.12, 0, 0.25], dir: 1, state: 'stand-look', tail: false, seed: 39900}));
  }};
};

/** LF-FARM, B05-SH01 at the reveal on "ฟาร์ม": the truck along the fence has cleared the post cluster; the yard of cage shelves, the farm woman
 *  scattering bran into a cage (woman-long + 1902 tunic + nón lá, view left toward the shelves, happy), the pole carrier crossing toward the gap
 *  with two baskets of tied bundles (view right), `dog-thai, lie` asleep in the veranda shade. Camera = storyboard mid-truck.
 *  R3.1 (viewer check W3.1 #1): the camera steps in over a hip-high (0.9 m) fence, (-0.5, 1.45, 4.6) f 1450 -> (-0.95, 1.4, 3.3) yaw 0 f 1100, on a
 *  nearer three-cage shelf (farm.ts SHELF); the woman stands at the shelf's left end facing it (view right) and scatters with her near arm bent
 *  and a lean; the carrier crosses in front of the shelf's right end on a 1.24 m pole, wholly inside the frame. */
export const LF_FARM_CAM = ycam(-0.95, 1.4, 3.3, 0, 1100, 880);
const lfFarm = (): LookDef => {
  const c = LF_FARM_CAM, t = 1.6, id = 'LF-FARM';
  const womanAt: V3 = [-2.3, 0, -0.2], carrierAt: V3 = [-0.12, 0, -0.05];
  const items: Item[] = [
    {at: [3.8, 0, -2.6], draw: (q, cc) => { const g = camPoint(cc, [3.8, 0.25, -2.6]); if (g) drawAnimal(q, 39950, ANIMALS['dog-thai'], g, camUnit(cc, [3.8, 0.25, -2.6]), {view: 'left', state: 'lie'}, t); }},
    {at: womanAt, draw: (q, cc) => {
      const hand: V3 = [-1.96, 1.3, -0.48], tgt = camPoint(cc, hand), elb = camPoint(cc, [-2.1, 1.08, -0.3]);
      const a = castAt(q, cc, FARM_WOMAN, {at: womanAt, view: 'right', pose: 'P01', face: 'happy', t, hat: 'nonla', seed: 3808, rec: [id, 'farm woman'], fig: tgt && elb ? {lean: 0.08, rArm: {to: tgt, via: elb, exact: true}} : {}});
      if (a) bran(q, cc, 39960, [hand[0] + 0.03, hand[1] - 0.04, hand[2] - 0.05]);
    }},
    {at: carrierAt, draw: (q, cc) => {
      const front: V3 = [carrierAt[0] + 0.62, 1.42, carrierAt[2]], back: V3 = [carrierAt[0] - 0.62, 1.42, carrierAt[2]];
      const hf = camPoint(cc, [carrierAt[0] + 0.3, 1.42, carrierAt[2]]);
      // back basket (behind him), the man, the pole and the front basket
      const basket = (at: V3, seed: number) => {
        const top: V3 = [at[0], 0.62, at[2]];
        const rim = camPoint(cc, top), hang = camPoint(cc, at);
        if (rim && hang) [-0.17, 0.17].forEach((dx, i) => { const r = camPoint(cc, [at[0] + dx, 0.62, at[2]]); if (r) hardFill(q, seed + i, '#6e5a3a', [[hang[0] - 1.2, hang[1]], [hang[0] + 1.2, hang[1]], [r[0] + 1.2, r[1]], [r[0] - 1.2, r[1]]]); });
        const u = camUnit(cc, top);
        if (rim) {
          for (let k = 0; k < 4; k++) paintBundle(q, cc, {knot: [at[0] - 0.12 + k * 0.08, 0.6, at[2] - 0.05], along: [0.1, 0.9, 0.05], across: [1, 0, 0], seed: seed + 10 + k * 120, len: 0.22, tag: k === 1});
          hardFill(q, seed + 5, '#b08a4c', [[rim[0] - 0.2 * u, rim[1]], [rim[0] + 0.2 * u, rim[1]], [rim[0] + 0.15 * u, rim[1] + 0.28 * u], [rim[0] - 0.15 * u, rim[1] + 0.28 * u]]);
          for (let k = 1; k < 4; k++) hardFill(q, seed + 6 + k, '#8a6a36', [[rim[0] - (0.2 - k * 0.0125) * u, rim[1] + k * 0.07 * u], [rim[0] + (0.2 - k * 0.0125) * u, rim[1] + k * 0.07 * u], [rim[0] + (0.2 - k * 0.0125) * u, rim[1] + (k * 0.07 + 0.012) * u], [rim[0] - (0.2 - k * 0.0125) * u, rim[1] + (k * 0.07 + 0.012) * u]]);
        }
      };
      basket([back[0], 1.4, back[2]], 39970);
      castAt(q, cc, POLE_CARRIER, {at: carrierAt, view: 'right', pose: 'P01', face: 'happy', t, hat: 'wrap', seed: 3809, rec: [id, 'pole carrier'], fig: hf ? {rArm: {to: hf, exact: true}} : {}});
      const a0 = camPoint(cc, back), a1 = camPoint(cc, front);
      if (a0 && a1) { const u = camUnit(cc, carrierAt); hardFill(q, 39990, '#c49a52', [[a0[0], a0[1] - 0.02 * u], [a1[0], a1[1] - 0.02 * u], [a1[0], a1[1] + 0.02 * u], [a0[0], a0[1] + 0.02 * u]]); }
      basket([front[0], 1.4, front[2]], 40980);
    }},
  ];
  return {shot: 'B05-SH01', t, paper: '#cfe0e3', caption: 'แล้วนอกเมืองก็มีคนตั้งฟาร์มเลี้ยงหนู', paint: (p) => {
    paintFarm(p, c, {t, extra: items});
    paintFence(p, c);
  }};
};

/** Element-sheet cell: a camera that puts a figure standing at the world origin on cell (col, row) of a 3 x 3 grid, feet at the cell's ground row. */
const cellCam = (col: number, row: number, f = 1500, d = 5.6): YCam => ({x: 0, y: 1.0, z: d, yaw: 0, f, hy: 640 * row + 560 - (f * 1.0) / d, cx: (col - 1) * 360});
const sheetGround = (p: Painter) => {
  for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) {
    const x0 = k * 360, y0 = r * 640;
    p.flat((r + k) % 2 ? '#ece5d6' : '#e4dccb', [[x0, y0], [x0 + 360, y0], [x0 + 360, y0 + 640], [x0, y0 + 640]]);
  }
};

/** CK-INSPECTOR: the inspector's key poses from the cast table (R2 lines), front or profile as each shot uses them. R3.1 (viewer check W3.1 #4):
 *  one model in every cell (the waxed moustache painted over the expression, white suit and white sleeves: the profile cells use the NEAR
 *  left arm, so no far-arm grey), bent elbows instead of full-reach sticks (`via` elbow points on the 0.29 / 0.26 m bones), P14 with the
 *  finger toward the lens beside the shoulder, the seated count with coins on a small desk, the look-at-palm with a five-finger palm-up hand. */
const ckInspector = (): LookDef => {
  const t = 1.3, id = 'CK-INSPECTOR';
  type Face = 'smug' | 'happy' | 'surprised' | 'worried' | 'shock';
  // world arm with a bent elbow: wrist `to`, elbow `via` (picture projections through the cell camera)
  const bent = (c: YCam, to: V3, via: V3, x: Record<string, unknown> = {}) => ({to: camPoint(c, to) as Pt, via: camPoint(c, via) as Pt, exact: true, ...x});
  const cells: {label: string; pose: string; view: 'front' | 'left' | 'right'; face: Face; arm?: (c: YCam, h?: HandMacro) => Record<string, unknown>; hand?: () => HandMacro; prop?: 'bundle-up' | 'coin-palm' | 'coins'}[] = [
    {label: '1 boast · P09 smug', pose: 'P09', view: 'front', face: 'smug'},
    {label: '2 arm to villas · P05', pose: 'P05', view: 'front', face: 'smug', arm: (c) => ({lArm: bent(c, [0.6, 1.56, 0.08], [0.45, 1.33, 0.04])})},
    {label: '3 halt · P15', pose: 'P15', view: 'front', face: 'smug'},
    // P14: the forearm foreshortened toward the lens from an elbow low at his side, a five-finger point hand (index toward the lens, tipped up and in)
    {label: '4 point at viewer · P14', pose: 'P14', view: 'front', face: 'smug',
      hand: () => specHand({gesture: 'point', side: 'right', forward: [0.12, 0.18, 0.97], back: [0, 0.98, -0.18], wrist: [-0.2, 1.3, 0.34], tone: toneFromSkin(INSPECTOR.head.skin, INSPECTOR.outfit.sleeve), base: 39700, size: 1.3}),
      arm: (c, h) => ({rArm: bent(c, h!.wrist as unknown as V3, [-0.27, 1.22, 0.1], {noHand: true, toCam: 1})})},
    {label: '5 hold-up-pinch (new)', pose: 'P01', view: 'front', face: 'smug', prop: 'bundle-up', arm: (c) => ({lArm: bent(c, [0.34, 1.93, 0.06], [0.44, 1.68, 0.04])})},
    {label: '6 dust-palms (new)', pose: 'P01', view: 'front', face: 'smug', arm: (c) => ({rArm: {to: camPoint(c, [-0.02, 1.0, 0.2]) as Pt, exact: true}, lArm: {to: camPoint(c, [0.04, 1.03, 0.2]) as Pt, exact: true}})},
    {label: '7 surprised · P12', pose: 'P12', view: 'front', face: 'surprised'},
    {label: '8 seated coin-count · P31', pose: 'P31', view: 'left', face: 'happy', prop: 'coins', arm: (c) => ({lArm: bent(c, [-0.47, 0.7, 0.1], [-0.16, 0.98, 0.08]), rArm: bent(c, [-0.44, 0.7, 0.04], [-0.14, 0.96, 0.02])})},
    // look-at-palm: elbow at his side, forearm forward, a five-finger palm-up hand (back of the hand down and away) with the coin in it
    {label: '9 look-at-palm (new)', pose: 'P01', view: 'front', face: 'worried', prop: 'coin-palm',
      hand: () => specHand({gesture: 'cupped', side: 'right', forward: [0.8, 0.25, 0.5], back: [0.05, -0.45, -0.9], put: {landmark: (sk) => LANDMARKS.rest(sk, 0.016), at: PALM_COIN}, tone: toneFromSkin(INSPECTOR.head.skin, INSPECTOR.outfit.sleeve), base: 39620, size: 1.3}),
      arm: (c, h) => ({rArm: bent(c, h!.wrist as unknown as V3, [-0.25, 1.2, 0.06], {noHand: true})})},
  ];
  const labels = cells.map((cl, i) => ({x: (i % 3) * 360 + 14, y: Math.floor(i / 3) * 640 + 590, text: cl.label}));
  return {shot: 'CK', t, paper: '#e8e1d2', sheet: true, labels, paint: (p) => {
    sheetGround(p);
    cells.forEach((cl, i) => {
      const c0 = cellCam(i % 3, Math.floor(i / 3)), c = cl.prop === 'coins' ? {...c0, cx: (c0.cx ?? 0) + 90} : c0; // the seated cell sits right so its desk stays in the cell
      const at: V3 = [0, 0, 0];
      const hand = cl.hand?.();
      castAt(p, c, INSPECTOR, {at, view: cl.view, pose: cl.pose as 'P01', face: cl.face, t, hat: 'pith', seed: 3820 + i, rec: [id, `${i + 1}`], fig: (cl.arm?.(c, hand) ?? {}) as never,
        extraHeld: (q) => {
          if (hand) {
            paintHandMacro(q, c, hand);
            const f = handFacing(c, hand);
            MEASURE[id] = {...(MEASURE[id] ?? {}), [`${i + 1} hand shows`]: f.shows as never, [`${i + 1} thumb on screen`]: f.thumbOnScreen as never};
          }
          if (cl.prop === 'bundle-up') paintBundle(q, c, {knot: [0.36, 1.97, 0.07], along: [0.08, -1, 0.1], across: [1, 0, 0], seed: 39500, len: 0.26});
          if (cl.prop === 'coin-palm') {
            paintCoin(q, c, 39600, PALM_COIN, {r: 0.016, upright: true});
          }
          if (cl.prop === 'coins') {
            // a low side table in front of him (he faces -x) with two coin stacks seen side-on, and one coin between his fingers
            paintBox(q, c, 39640, {x0: -0.9, x1: -0.42, y0: 0.0, y1: 0.62, z0: -0.2, z1: 0.2}, '#cdb07a', {front: -0.12});
            // counted coins stood in a row on the near edge (faces to the lens, so they read against the pale cane top)
            for (let k = 0; k < 6; k++) paintCoin(q, c, 39650 + k * 5, [-0.83 + k * 0.042, 0.637, 0.19], {r: 0.016, upright: true});
            paintCoin(q, c, 39690, [-0.52, 0.7, 0.12], {upright: true, r: 0.016});
          }
        }});
    });
  }};
};
const PALM_COIN: V3 = [-0.06, 1.12, 0.34];

/** CK-RAT: `new: rat-cartoon` states, tailed and tailless, at the x1.4 size, with a 0.32 m body line for scale. */
const ckRat = (): LookDef => {
  const t = 0.4, id = 'CK-RAT';
  const cells: {label: string; state: RatState; tail: boolean; dir?: 1 | -1; ph?: number; scale?: number}[] = [
    {label: 'trot · tailed', state: 'trot', tail: true, ph: 0.25},
    {label: 'run · tailless', state: 'run', tail: false, ph: 0.2},
    {label: 'sit-up · tailed', state: 'sit-up', tail: true},
    {label: 'sniff · tailed', state: 'sniff', tail: true},
    {label: 'stand-look · tailless (B04)', state: 'stand-look', tail: false},
    {label: 'shrug · tailless (B01)', state: 'shrug', tail: false},
    {label: 'curl-sleep · tailed', state: 'curl', tail: true},
    {label: 'hop · tailless', state: 'hop', tail: false},
    {label: 'look + baby 0.5x', state: 'look', tail: true},
  ];
  const labels = cells.map((cl, i) => ({x: (i % 3) * 360 + 14, y: Math.floor(i / 3) * 640 + 590, text: cl.label}));
  return {shot: 'CK', t, paper: '#e8e1d2', sheet: true, labels, paint: (p) => {
    sheetGround(p);
    cells.forEach((cl, i) => {
      const c = cellCam(i % 3, Math.floor(i / 3), 1500, 2.1);
      const m = paintRat(p, c, {at: [cl.state === 'look' ? 0.06 : 0, 0, 0], dir: cl.dir ?? 1, state: cl.state, tail: cl.tail, ph: cl.ph, seed: 40000 + i * 200});
      recRat(id, `${i + 1} ${cl.state}`, m);
      if (cl.state === 'look') paintRat(p, c, {at: [-0.16, 0, 0.05], dir: 1, state: 'trot', tail: true, scale: 0.5, ph: 0.4, seed: 41900});
      // 0.32 m scale bar under the rat
      const a = camPoint(c, [-0.16, -0.03, 0]), b = camPoint(c, [0.16, -0.03, 0]);
      if (a && b) hardFill(p, 41950 + i, '#9a8f7c', [[a[0], a[1]], [b[0], b[1]], [b[0], b[1] + 4], [a[0], a[1] + 4]]);
    });
  }};
};

export const LOOK_DEFS: Record<string, () => LookDef> = {
  'LF-COIN': lfCoin,
  'LF-STAGE': lfStage,
  'LF-XS': lfXs,
  'LF-DESK': lfDesk,
  'LF-NOW': lfNow,
  'LF-EDGE': lfEdge,
  'LF-FARM': lfFarm,
  'CK-INSPECTOR': ckInspector,
  'CK-RAT': ckRat,
};
