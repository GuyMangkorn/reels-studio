import {createElement} from 'react';
import type {CastDef, FigPose} from '../kit/cast';
import {ell, hardFill, inkLine} from '../kit/draw';
import {paintFigureAt, type FigureAtOpts} from '../kit/figure-at';
import {mixColor, tintPainter, type Painter, type Pt} from '../kit/painter';
import {PEOPLE} from '../kit/people';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {awning, flakeStand, longShadow, MURAL, paintAnimals, paintDM1Back} from './dm1';
import {paintFlake} from './flake';
import {MEASURE} from './measure';
import {MODERN, paintPhoneShot, PHONE, PHONE_BOXES} from './phone';
import {PhoneHandSvg, phoneHandMeasure} from './phone-hand';
import {DM2, paintBier, paintCase, paintDM2Back, paintDM2Fore, paintDM3Back, paintDM3Fore, paintMUBack, paintPot, paintStool, paintVKBack, paintVKDoor, paintVKForeground, paintVKMid, MU, VK, VK_DOORS} from './sets2b';
import {EG, paintPlaster} from './style';
import {dryAnchors, KILT_SHORT_HEM, LINEN, LINEN_SHADE, paintScribe} from './village-cast';
import type {LookDef} from './looks';

// EDU-EP35-SHORT W3.1 group 2b look frames (Film, 2026-11-22; EDU-EP35-BRIEF-R2 "R2 W3 look frames"): LF-PHONE (B01-SH01 on "เป็นอะไร", flat
// modern), LF-MURAL (B04-SH02 end frame, the painted king blinks; LF-MURAL-START the crane's first frame), LF-BREW (B05-SH03 on "ต้มเบียร์",
// SET-DM3), LF-DM2 (B05-SH02 on "ทำมัมมี่ให้พี่ชาย", SET-DM2, the courtyard family's second set), LF-VK (B07-SH02 mid-truck on "ถูกงัด", SET-VK) and
// LF-MU (B07-SH03 hold frame, SET-MU). Sets in `sets2b.ts`, the phone in `phone.ts`, the village cast in `village-cast.ts`. Kit yaw is positive
// toward +x: the storyboard's B07-SH03 "yaw 18 -> 15" is mirrored (the case is at screen centre only with yaw -18 -> -15; recorded in the brief).

const DEG = Math.PI / 180;
const rnd = (v: number) => Math.round(v);
const fig = (key: string, a: {top: number; bottom: number; headTop: number; chin: number; head: Pt} | null) => {
  if (a) MEASURE[key] = {top: rnd(a.top), bottom: rnd(a.bottom), px: rnd(a.bottom - a.top), headTop: rnd(a.headTop), chin: rnd(a.chin), x: rnd(a.head[0])};
};

/** The other-flake corner card (Space Fo, VD35-24): a greyer, smaller flake (the back's outline, so it is not the hero's shape) on its plaster
 *  ground with a thin dark frame, the chip under it. Never the hero flake (F006, VD35-08). */
export const otherFlakeCard = (p: Painter, seed: number) => {
  hardFill(p, seed, '#2b2620', [[734, 164], [1046, 164], [1046, 386], [734, 386]]);
  paintPlaster(p, {pt: (q) => q, k: 1}, 740, 170, 1040, 380, {seed: 63, specks: 40});
  hardFill(p, seed + 1, EG.band, [[740, 360], [1040, 360], [1040, 380], [740, 380]]);
  const fl = paintFlake(tintPainter(p, '#8d9096', 0.38, {brush: true}), {cx: 890, cy: 266, w: 205, side: 'back', rows: 3, u: 1, allRows: true, id: 33, edge: true});
  return fl;
};

/* ---------------------------------------------------------------------------------------------------------------------------------------- */
/** LF-PHONE: B01-SH01 on "เป็นอะไร" (Space O, flat modern): the boss's bubble has just popped under the user's "ลาป่วยค่ะ". */
const lfPhone = (): LookDef => {
  const out = PHONE_BOXES;
  return {shot: 'B01-SH01', t: 0, paper: MODERN.wall, caption: 'หัวหน้าต้องถามว่า… เป็นอะไร',
    texts: [
      {text: 'หัวหน้า', box: out.header, size: 40, color: MODERN.ink, weight: 700, align: 'left'},
      {text: 'ลาป่วยค่ะ', box: out.userBubble, size: 46, color: '#ffffff', weight: 600},
      {text: 'เป็นอะไร', box: out.bossBubble, size: 46, color: MODERN.ink, weight: 600},
    ],
    // fix round 1 (2026-11-22): the holding hand is the SVG layer, rebalanced to an adult hand against the phone (phone-hand.tsx)
    overlay: () => createElement(PhoneHandSvg),
    paint: (p) => {
      paintPhoneShot(p, 3);
      MEASURE['LF-PHONE'] = {phoneTop: PHONE.body[1], phoneBottom: PHONE.body[3], phonePx: PHONE.body[3] - PHONE.body[1], userBubble: out.userBubble.join(','), bossBubble: out.bossBubble.join(',')};
      MEASURE['LF-PHONE-hand'] = phoneHandMeasure();
    }};
};

/* ---------------------------------------------------------------------------------------------------------------------------------------- */
/** LF-MURAL: B04-SH02 end frame, the crane landed on the painted king's face and double crown (group 1 PHARAOH art on the chapel plane, a step
 *  faded), mid-blink. Storyboard end camera `pos (4.2, 4.9, 1.8), yaw 15, pitch +4, f 1150`; hy 900 (estimate). */
export const LF_MURAL_CAM: YCam = {x: 4.2, y: 4.9, z: 1.8, yaw: 15 * DEG, pitch: 4 * DEG, f: 1150, hy: 540};
const lfMural = (face: 'blink' | 'plain') => (): LookDef => ({shot: 'B04-SH02', t: 2.4, paper: DM2.floor, caption: 'แล้วฟาโรห์ไม่ใช่เจ้านายเหรอ', paint: (p) => {
  const c = LF_MURAL_CAM;
  paintDM1Back(p, c, {t: 2.4, muralFace: face});
  const hb = MURAL.last;
  if (hb) MEASURE[`LF-MURAL${face === 'plain' ? '-OPEN' : ''}`] = {headCrownTop: rnd(hb[1]), headBottom: rnd(hb[3]), headCrownPx: rnd(hb[3] - hb[1]), headLeft: rnd(hb[0]), headRight: rnd(hb[2])};
}});

/** LF-MURAL-START: B04-SH02 first frame of the crane on "แล้วฟาโรห์": the scribe (medium close) jabs his pen up, the chapel behind him right of
 *  the gate. Storyboard start `pos (-1.2, 0.8, 1.6), yaw 58, f 1000`; eye 0.8 -> 0.9 m (the measured seated head centre 0.86 m, R2.1), hy 760. */
export const LF_MURAL_START_CAM: YCam = {x: -1.2, y: 0.9, z: 1.6, yaw: 58 * DEG, f: 1000, hy: 640};
const lfMuralStart = (): LookDef => ({shot: 'B04-SH02', t: 1.2, paper: DM2.floor, caption: 'แล้วฟาโรห์…', paint: (p) => {
  const c = LF_MURAL_START_CAM, t = 1.2;
  paintDM1Back(p, c, {t});
  longShadow(p, c, 37400, [0.15, 0, -0.05], 1.07, 0.3, 45);
  paintAnimals(p, c, t);
  flakeStand(p, c, {rows: 3, u: 1});
  const s = paintScribe(p, c, {at: [0.15, 0, -0.05], view: 'left', act: 'pointUp', face: 'smug', t, seed: 37410});
  if (s) MEASURE['LF-MURAL-START-SCRIBE'] = {top: rnd(s.top), bottom: rnd(s.bottom), px: rnd(s.bottom - s.top), headTop: rnd(s.a.headTop), chin: rnd(s.a.chin), penTipY: s.penTip ? rnd(s.penTip[1]) : -1};
  awning(p, c, 'front');
  awning(p, c, 'roof');
}});

/* ---------------------------------------------------------------------------------------------------------------------------------------- */
/** W8 `new: brewer` (curly black hair; not W2's face, skin or hair) and W7 `new: mourner-workman` (shaved head), both `+ new: kilt-short`. */
const kiltOn = (id: keyof typeof PEOPLE, skin: string, seed: number, head: Partial<CastDef['head']> = {}, height = 1.7): CastDef => ({
  ...PEOPLE[id], height, seed, head: {...PEOPLE[id].head, skin, ...head},
  outfit: {...PEOPLE[id].outfit, shoulder: PEOPLE[id].outfit.shoulder, shirt: skin, sleeve: skin, longSleeves: false, pants: skin, shoes: skin, skirt: LINEN, skirtHem: KILT_SHORT_HEM, jacket: undefined, gear: undefined},
});
export const BREWER3D: CastDef = (() => {
  const b = kiltOn('man-crop', '#a36a40', 35190, {hair: '#161311', look: {lash: false, eye: 'almond', nose: 'nostrils', brow: 'thick', browDrop: 0.06, mouth: 'full', iris: '#2a1d16'}}, 1.72);
  // VIEWER-R1 finding 3: a crew head (short crop, as W5/W6) and a plain ochre sleeveless tunic over the linen kilt, so he reads as a clothed workman
  return {...b, outfit: {...b.outfit, shirt: '#d6b57a', sleeve: '#a36a40'}};
})();
export const MOURNER3D: CastDef = kiltOn('man-shaved', '#9a6844', 35180, {glasses: false, hair: '#3a2a20'}, 1.7);
/** Robbers (`new: robber-dark`): dark kilt, a head cloth (dark short hair as the cloth), tinted to the night; anonymous at about 70 px. */
export const ROBBER3D: CastDef = {...kiltOn('man-crop', '#6a4a34', 35200, {hair: '#2a2830', cut: 'short'}), outfit: {...kiltOn('man-crop', '#6a4a34', 35200).outfit, skirt: '#34323c', skirtHem: 0.42}};

/** LF-BREW: B05-SH03 on "ต้มเบียร์" (SET-DM3): W8 has lifted the lid off and stirs the bubbling pot with a long paddle, `happy`; the chip lands on
 *  a greyer other flake (Fo). Camera `pos (1.65, 1.1, 2.4), yaw -22, f 1000` (storyboard end), hy 560. */
export const LF_BREW_CAM: YCam = {x: 1.65, y: 1.1, z: 2.4, yaw: -22 * DEG, f: 1000, hy: 560};
const lfBrew = (): LookDef => ({shot: 'B05-SH03', t: 3.0, paper: '#cfb68c', caption: 'แล้วก็… ลาไปต้มเบียร์', chip: {text: 'ต้มเบียร์', box: [740, 395, 1040, 455]}, paint: (p) => {
  const c = LF_BREW_CAM, t = 3.0, at: V3 = [0.7, 0, 0.35];
  paintDM3Back(p, c, t);
  const rim = paintPot(p, c, t, 1);
  if (rim) MEASURE['LF-BREW-bubbles'] = {top: rnd(rim[1]), bottom: rnd(rim[3]), left: rnd(rim[0]), right: rnd(rim[2])};
  // the paddle's line: from in the wort at the pot centre up through both hands to just above them (world), the hands at 0.55 and 0.86 of it
  const P0: V3 = [0.03, 0.44, 0.03], P1: V3 = [0.46, 1.12, 0.3];
  const lerp = (u: number): V3 => [P0[0] + (P1[0] - P0[0]) * u, P0[1] + (P1[1] - P0[1]) * u, P0[2] + (P1[2] - P0[2]) * u];
  const near = camPoint(c, lerp(0.55)), far = camPoint(c, lerp(0.86)), a0 = camPoint(c, P0), a1 = camPoint(c, P1);
  const base: FigureAtOpts = {at, view: 'left', pose: 'P01', face: 'happy', t, seed: 37500, fig: {nod: [0.03, -0.12]}};
  const d = dryAnchors(c, BREWER3D, base);
  if (!d || !near || !far || !a0 || !a1) return;
  const hh = d.chin - d.headTop;
  const fist = {flatFist: true, fist: -1 as const, exact: true};
  const figPose: Partial<FigPose> = {
    lArm: {to: near, via: [d.lShoulder[0] - 0.05 * hh, d.lShoulder[1] + 0.95 * hh], ...fist},
    rArm: {to: far, via: [d.rShoulder[0] - 0.25 * hh, d.rShoulder[1] + 0.55 * hh], ...fist},
    bend: 0.12, nod: [0.03, -0.12],
  };
  longShadow(p, c, 37505, at, 1.0, 0.25, 35);
  // paddle behind the near (LEFT) hand and in front of the body: body first, then the paddle, then the near fist again over it
  const a = paintFigureAt(p, c, BREWER3D, {...base, fig: figPose});
  fig('LF-BREW-W8', a);
  const u = camUnit(c, lerp(0.5)), w = 0.03 * u;
  const dx = a1[0] - a0[0], dy = a1[1] - a0[1], L = Math.hypot(dx, dy), n: Pt = [-dy / L * w / 2, dx / L * w / 2];
  hardFill(p, 37520, '#8a5a32', [[a0[0] + n[0], a0[1] + n[1]], [a1[0] + n[0], a1[1] + n[1]], [a1[0] - n[0], a1[1] - n[1]], [a0[0] - n[0], a0[1] - n[1]]]);
  hardFill(p, 37521, '#8a5a32', ell(a0[0], a0[1] + 0.01 * u, 0.06 * u, 0.025 * u, 12)); // the blade in the wort
  inkLine(p, 37522, [a0, a1], {color: '#4a2e18', weight: 0.4, still: true});
  if (a) hardFill(p, 37523, BREWER3D.head.skin, ell(near[0], near[1], 0.045 * u, 0.04 * u, 12));
  if (a) inkLine(p, 37524, ell(near[0], near[1], 0.045 * u, 0.04 * u, 12), {color: mixColor(BREWER3D.head.skin, '#2a1a10', 0.5), weight: 0.4, still: true, closed: true});
  // the wort surface over the blade's foot (the paddle goes in, not through)
  const wort = camPoint(c, [0, 0.445, 0]);
  if (wort) hardFill(p, 37525, '#7a4a22', ell(wort[0] + 0.02 * u, wort[1] + 0.012 * u, 0.06 * u, 0.018 * u, 12));
  paintDM3Fore(p, c);
  otherFlakeCard(p, 37530);
}});

/* ---------------------------------------------------------------------------------------------------------------------------------------- */
/** LF-DM2: B05-SH02 on "…ลาไปทำมัมมี่ให้พี่ชาย" (SET-DM2): the wrapped figure on the lion bier (plain linen, no face, no limbs), W7 at its foot,
 *  head bowed, a linen roll in both hands; the chip on a greyer other flake (Fo). Camera mid-push `pos (2.5, 1.29, 2.75), yaw -33, f 1000`, hy 600. */
export const LF_DM2_CAM: YCam = {x: 2.5, y: 1.29, z: 2.75, yaw: -33 * DEG, f: 1000, hy: 600};
const lfDm2 = (): LookDef => ({shot: 'B05-SH02', t: 1.0, paper: DM2.floor, caption: '…ลาไปทำมัมมี่ให้พี่ชาย', chip: {text: 'ทำมัมมี่ให้พี่ชาย', box: [690, 395, 1040, 455]}, paint: (p) => {
  const c = LF_DM2_CAM, t = 1.0, at: V3 = [1.15, 0, 0.55];
  paintDM2Back(p, c);
  paintBier(p, c);
  paintStool(p, c);
  const base: FigureAtOpts = {at, view: 'left', pose: 'P01', face: 'sad', t, seed: 37600, shadow: {op: 40}};
  const d = dryAnchors(c, MOURNER3D, base);
  if (!d) return;
  const hh = d.chin - d.headTop;
  // both hands forward at the hips holding the roll (near = LEFT hand); head bowed (nod)
  const roll: Pt = [d.head[0] - 0.42 * hh, d.chin + 1.2 * hh]; // hands at the hips in front: reach 0.89-0.93 of two bones (AN04; 1.55 hh stretched them to 1.22)
  const figPose: Partial<FigPose> = {
    nod: [0.04, -0.16],
    lArm: {to: [roll[0] + 0.12 * hh, roll[1]], via: [d.lShoulder[0] - 0.05 * hh, d.lShoulder[1] + 0.95 * hh], exact: true},
    rArm: {to: [roll[0] - 0.12 * hh, roll[1] - 0.04 * hh], via: [d.rShoulder[0] - 0.1 * hh, d.rShoulder[1] + 0.95 * hh], exact: true},
  };
  const a = paintFigureAt(p, c, MOURNER3D, {...base, fig: figPose});
  fig('LF-DM2-W7', a);
  // the linen roll across both hands
  // (VIEWER-R1 finding 4: a larger roll with wrap bands and an end spiral, so it reads in both hands at 270 px)
  const rc: Pt = [roll[0], roll[1] - 0.05 * hh];
  hardFill(p, 37620, LINEN, ell(rc[0], rc[1], 0.62 * hh, 0.2 * hh, 20));
  inkLine(p, 37621, ell(rc[0], rc[1], 0.62 * hh, 0.2 * hh, 20), {color: LINEN_SHADE, weight: 0.7, still: true, closed: true});
  inkLine(p, 37622, ell(rc[0] - 0.55 * hh, rc[1], 0.07 * hh, 0.17 * hh, 10), {color: LINEN_SHADE, weight: 0.6, still: true, closed: true});
  [-0.3, 0, 0.3].forEach((k, i) => inkLine(p, 37623 + i, [[rc[0] + k * hh, rc[1] - 0.18 * hh], [rc[0] + k * hh + 0.03 * hh, rc[1] + 0.18 * hh]], {color: LINEN_SHADE, weight: 0.5, still: true}));
  paintDM2Fore(p, c);
  otherFlakeCard(p, 37630);
}});

/* ---------------------------------------------------------------------------------------------------------------------------------------- */
/** LF-VK: B07-SH02 mid-truck on "ถูกงัด" (SET-VK): the five doorways under the moon and stars, three tiny anonymous robbers levering at 5.5,
 *  9.5 (breached, dark) and 13.5. Camera mid-truck `pos (10.5, 1.6, 8.0), yaw 0, pitch +3, f 900`, hy 1000 (estimate). */
export const LF_VK_CAM: YCam = {x: 10.5, y: 1.6, z: 8.0, yaw: 0, pitch: 3 * DEG, f: 900, hy: 720};
const lfVk = (): LookDef => ({shot: 'B07-SH02', t: 2.0, paper: VK.sky[2], caption: 'สุสานฟาโรห์ในหุบเขาถูกงัดไปหลายหลุมในสมัยโบราณ', paint: (p) => {
  const c = LF_VK_CAM, t = 2.0;
  paintVKBack(p, c);
  paintVKMid(p, c);
  const doors = VK_DOORS.map((x, i) => paintVKDoor(p, c, i, x, x === 9.5));
  doors.forEach((q, i) => { if (q) MEASURE[`LF-VK-door${i + 1}`] = {x: rnd(q[0]), y: rnd(q[1])}; });
  // robbers: profile at the door edges (5.5, 13.5) pushing a lever into the blocking's seam; one seen from the back at the breached door
  const night = {to: '#1e2a4a', u: 0.5};
  const zOf = (x: number) => -14 - 0.012 * (x - 9.5) ** 2;
  const robbers: [number, 'left' | 'right' | 'back', number][] = [[5.5 - 1.15, 'right', 1], [9.5 + 0.2, 'back', -1], [13.5 + 1.15, 'left', -1]];
  robbers.forEach(([x, view, dir], i) => {
    const z = zOf(x) + 1.25, y = 0.48;
    const door: V3 = [x + (view === 'back' ? -0.2 : dir * 0.95), 1.0, zOf(x) + 0.3];
    const tip = camPoint(c, door), atP: V3 = [x, y, z];
    const base: FigureAtOpts = {at: atP, view, pose: 'P01', t, seed: 37700 + i * 10, tint: night, shadow: {op: 35}};
    const d = dryAnchors(c, ROBBER3D, base);
    if (!d || !tip) return;
    const hh = d.chin - d.headTop;
    const hands: Pt = view === 'back' ? [d.head[0] - 0.3 * hh, d.chin + 0.9 * hh] : [d.head[0] + dir * 0.7 * hh, d.chin + 1.0 * hh];
    const figPose: Partial<FigPose> = view === 'back'
      ? {rArm: {to: [hands[0] + 0.2 * hh, hands[1]], exact: true}, lArm: {to: [hands[0] - 0.2 * hh, hands[1] + 0.1 * hh], exact: true}}
      : {bend: 0.45, rArm: {to: hands, exact: true}, lArm: {to: [hands[0] - dir * 0.15 * hh, hands[1] + 0.1 * hh], exact: true}};
    const a = paintFigureAt(p, c, ROBBER3D, {...base, fig: figPose});
    fig(`LF-VK-R${i + 1}`, a);
    // the lever: a long pole from behind the hands into the seam
    const back: Pt = [hands[0] - (tip[0] - hands[0]) * 0.6, hands[1] - (tip[1] - hands[1]) * 0.6];
    inkLine(p, 37760 + i, [back, tip], {color: '#6a5a48', weight: 0.9, still: true});
  });
  paintVKForeground(p, c);
}});

/* ---------------------------------------------------------------------------------------------------------------------------------------- */
/** LF-MU: B07-SH03 hold frame (SET-MU): the hero flake at real size in the plain glass case, one warm downlight, the dim blue-grey hall, no text.
 *  Camera end `pos (0.35, 1.25, 1.05), yaw -15, f 1200` (kit sign; the board's "yaw 15" is mirrored), hy 560. VO-free hold: no caption. */
export const LF_MU_CAM: YCam = {x: 0.35, y: 1.25, z: 1.05, yaw: -15 * DEG, f: 1200, hy: 560};
const lfMu = (): LookDef => ({shot: 'B07-SH03', t: 0, paper: MU.wall, paint: (p) => {
  const c = LF_MU_CAM;
  paintMUBack(p, c);
  const fl = paintCase(p, c, 1);
  if (fl) MEASURE['LF-MU-flake'] = {w: rnd(fl.box[2] - fl.box[0]), h: rnd(fl.box[3] - fl.box[1]), top: rnd(fl.box[1]), bottom: rnd(fl.box[3]), cx: rnd((fl.box[0] + fl.box[2]) / 2)};
}});

export const LOOK_DEFS3: Record<string, () => LookDef> = {
  'LF-PHONE': lfPhone, 'LF-MURAL': lfMural('blink'), 'LF-MURAL-OPEN': lfMural('plain'), 'LF-MURAL-START': lfMuralStart,
  'LF-BREW': lfBrew, 'LF-DM2': lfDm2, 'LF-VK': lfVk, 'LF-MU': lfMu,
};
