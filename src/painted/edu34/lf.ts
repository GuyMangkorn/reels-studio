import {hardFill, inkLine} from '../kit/draw';
import {paintFigureAt} from '../kit/figure-at';
import {makePainter, mixColor, tintPainter, type Painter, type Pt} from '../kit/painter';
import {chairSpec} from '../kit/props';
import {clipPolyPainter} from '../kit/sedan';
import type {V3} from '../kit/space';
import {camPoint, type YCam} from '../kit/ycam';
import {wp, type Item} from '../kit/world';
import {CAT_KEYS, HALF_INK, paintCatAir, paintHalfOutlines, SOMO_COAT, STUB_COAT, type CatAirOut, type CatAirPose} from './cat-air';
import {paintSwivelChair} from './chair';
import {BHUM} from './elements';
import {MEASURE} from './measure';
import {C0, paintSpaceH} from './spaceh';
import {paintYard} from './spacey';
import type {LookDef} from './looks';

// EDU-EP34-SHORT W3 group 2 location look frames (Film, 2026-11-21; EDU-EP34-BRIEF-R1.1 handoff "Look families for W3"): finished-grade stills
// of each location, painted from that location's first shot in BOARD-R1 with the group 1 cat rig (CK01) and ภูมิ (TT01) in place.
// LF01 kitchen corner (B01-SH01), LF02 study corner (B02-SH01), LF03 side yard (B02-SH03), LF04 the phone screen (B03-SH02), LF05 the
// slow-motion wash (B05-SH02). Cameras are the storyboard's camera lines (estimates) at one moment of each shot; deviations are noted per look.

const DEG = Math.PI / 180;
const ycam = (x: number, y: number, z: number, yaw: number, pitch: number, f: number, hy: number, cx = 0): YCam => ({x, y, z, yaw: yaw * DEG, pitch: pitch * DEG, f, hy, cx});
/** Yaw (deg) that aims a camera at `eye` toward `to` (YCam: yaw 0 looks -z, + turns toward +x). */
export const aimYaw = (eye: V3, to: V3) => Math.atan2(to[0] - eye[0], -(to[2] - eye[2])) / DEG;

const rec = (id: string, m: CatAirOut, extra: Record<string, number | string> = {}) => {
  MEASURE[id] = {...(MEASURE[id] ?? {}), catLongestPx: m.longest, catTop: Math.round(m.box[1]), catBottom: Math.round(m.box[3]), catHeadY: m.head ? Math.round(m.head[1]) : 'n/a', ...extra};
};
const shadowUnder = (p: Painter, c: YCam, seed: number, at: V3, r: number, op: number, col = '#5b4a36') => {
  const q = wp(c, Array.from({length: 18}, (_, i): V3 => [at[0] + r * Math.cos(i / 18 * 6.283), at[1] + 0.003, at[2] + r * 0.6 * Math.sin(i / 18 * 6.283)]));
  if (q.length >= 3) p.wash(col, op, q, 0.5, 0.2);
};

/** B01 fall heading (deg, `paintCatAir`): she slips off the fridge's front-right corner reaching for the gecko, head toward +x (the gecko
 *  side), turned 45 deg toward the back wall. One value for B01 and its phone replay (B03-SH02): both vantages see her three-quarter. */
export const FALL_HEADING = 45;
/** The B01 hang mark (storyboard B01-SH01: drifting down to y 1.40 at (-2.0, 1.40, -2.0)). */
export const HANG: V3 = [-2.0, 1.4, -2.0];
const aimed = (eye: V3, to: V3, pitch: number, f: number, hy: number) => ycam(eye[0], eye[1], eye[2], aimYaw(eye, to), pitch, f, hy);
/** LF01 framing candidates (the look-thumbnail step, painted at finished grade): A = the storyboard eye after the dolly; B = lower, looking up
 *  so the fridge top edge sits under her; C = from the counter side, her spine across the lens, the tiled side wall behind (empty air). */
export const LF01_CAMS = {
  A: ycam(-1.6, 1.05, -1.4, -18, 21, 1150, 730),
  B: aimed([-1.5, 0.6, -1.3], HANG, 32, 1350, 760),
  C: ycam(-0.85, 1.0, -1.25, -44, 16, 1350, 700),
  D: ycam(-1.5, 0.95, -0.95, -16, 18, 1050, 700),
  E: aimed([-1.25, 1.42, -0.95], [-1.9, 1.4, -2.0], -2, 1100, 560),
};
const lf01 = (k: keyof typeof LF01_CAMS = 'E') => (): LookDef => {
  const c = LF01_CAMS[k], t = 1.4;
  return {shot: 'B01-SH01', cam: c, t, paper: '#d9d1c0', caption: 'หัวทิ่มลงมาแล้วนะ…', label: `LF01 kitchen corner · B01-SH01 · ${k}`, paint: (p) => {
    paintSpaceH(p, c, {t});
    shadowUnder(p, c, 34950, [HANG[0], 0, HANG[2]], 0.22, 50);
    const m = paintCatAir(p, c, {waist: HANG, heading: FALL_HEADING, pose: CAT_KEYS.K0, coat: SOMO_COAT, t});
    rec(k === 'E' ? 'LF01' : `LF01-${k}`, m);
  }};
};

const NOOP = new Proxy({}, {get: () => () => undefined}) as Painter['brush'];
/** P10 (phone at the chest, both mittens, elbows back: CP-P02/CP-P10) on a seated figure: the kit places a standing-front arm pose from the
 *  standing shoulders even when `fig.sit` is set (the hands land at the chin), so the P10 targets are laid from the seated shoulders of a dry
 *  P31 run instead (kit gap for Boss: arm poses on body poses, `poseFig` standingFront). Picture coordinates. */
const seatedP10 = (c: YCam, at: V3, t: number) => {
  const dry = makePainter(NOOP, {t, frame: 0});
  const a = paintFigureAt(dry, c, BHUM, {at, view: 'front', pose: 'P31', t, seed: 34340, shadow: false});
  if (!a) return {};
  const k = (a.rHand[1] - a.rShoulder[1]) / 0.43; // px per sheet metre at this figure (P31 hands are 0.43 below the shoulder)
  const P = (sh: Pt, v: Pt): Pt => [sh[0] + v[0] * k, sh[1] - v[1] * k];
  return {
    rArm: {to: P(a.rShoulder, [0.086, -0.27]), via: P(a.rShoulder, [-0.014, -0.3]), behind: 'upper' as const},
    lArm: {to: P(a.lShoulder, [-0.086, -0.27]), via: P(a.lShoulder, [0.014, -0.3]), behind: 'upper' as const},
    rHold: {kind: 'phone' as const},
  };
};

/** LF02, B02-SH01 on "หางไง!": eye mid-push (r about 2.05), yaw +37; ภูมิ seated at C0 in the swivel chair turned toward the lens, phone at the
 *  chest in both mittens (P10; the one-handed hold and `new: finger-circle` come at the timed pass), `smug` + talk; feet on the floor. */
export const LF02_CAM = ycam(0.52, 0.9, 0.66, 34, -3, 1000, 700);
const lf02 = (): LookDef => {
  const c = LF02_CAM, t = 2.2;
  const toCam: [number, number] = (() => { const dx = c.x - C0[0], dz = c.z - C0[2], l = Math.hypot(dx, dz); return [dx / l, dz / l]; })();
  const seat = chairSpec(BHUM, 'front').seatV;
  const cast: Item = {at: C0, draw: (q, cc) => {
    paintSwivelChair(q, cc, {at: C0, facing: toCam, seat, part: 'back'});
    const at: V3 = [C0[0] + toCam[0] * 0.04, 0, C0[2] + toCam[1] * 0.04];
    const a = paintFigureAt(q, cc, BHUM, {at, view: 'front', pose: 'P31', face: 'smug', t, seed: 34340, shadow: false, fig: seatedP10(cc, at, t)});
    paintSwivelChair(q, cc, {at: C0, facing: toCam, seat, part: 'front'});
    if (a) MEASURE.LF02 = {...MEASURE.LF02, 'ภูมิ h px': Math.round(a.bottom - a.top), 'head top y': Math.round(a.top), 'chin y': Math.round(a.chin), 'feet y': Math.round(a.feet[1]), 'seat m': Math.round(seat * 100) / 100};
  }};
  return {shot: 'B02-SH01', cam: c, t, paper: '#d9d1c0', caption: 'หางไง! มันเหวี่ยงหาง', label: 'LF02 study corner · B02-SH01', paint: (p) => {
    paintSpaceH(p, c, {t}, [cast]);
  }};
};

/** LF03, B02-SH03 mid-fall on "…พอดี": the grey stub-tailed cat in the air below the wall top, front half already turned (K1 order), the tilt
 *  partway (+8); spine along x, head toward -x (it slept head toward -x). Stub tail: no tail motion (VD34-05). */
export const LF03_CAM = ycam(1.8, 0.5, -3.2, -45, 30, 1400, 480);
const lf03 = (): LookDef => {
  const c = LF03_CAM, t = 0.6;
  return {shot: 'B02-SH03', cam: c, t, paper: '#cfe0e6', caption: '…พอดี', label: 'LF03 side yard · B02-SH03', paint: (p) => {
    paintYard(p, c, {t});
    shadowUnder(p, c, 34960, [1.13, 0, -3.92], 0.2, 70, '#4f6a34');
    const m = paintCatAir(p, c, {waist: [1.13, 0.86, -3.92], heading: 180, pose: CAT_KEYS.K1, coat: STUB_COAT, t, light: [-0.5, 0.8, -0.3]});
    rec('LF03', m);
  }};
};

/** LF04, B03-SH02 on "ท่อนหน้าก่อน": FPOV, the phone fills about 92 % of the frame; on screen the B01 fall from his filming spot (+1.75, 0.95,
 *  -1.0) through a second camera on the same world, clipped to the screen (VD34-09; one canvas). The front half has rolled, the back half not
 *  yet, legs damped (tuck/stretch within 0.3 of rest: the leg trick stays hidden until L17); outlines on; only a small pause glyph. */
export const PHONE = {x0: 40, y0: 66, x1: 1040, y1: 1854, r: 92, bezel: 26} as const;
const rrect = (x0: number, y0: number, x1: number, y1: number, r: number, n = 6): Pt[] => {
  const out: Pt[] = [];
  const corner = (cx: number, cy: number, a0: number) => { for (let i = 0; i <= n; i++) { const a = a0 + (i / n) * Math.PI / 2; out.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } };
  corner(x1 - r, y1 - r, 0); corner(x0 + r, y1 - r, Math.PI / 2); corner(x0 + r, y0 + r, Math.PI); corner(x1 - r, y0 + r, Math.PI * 1.5);
  return out;
};
const SCREEN_EYE: V3 = [1.75, 0.95, -1.0];
const SCREEN_CAT: V3 = [-2.0, 1.05, -1.95];
/** The screen camera: aimed at the slowed fall (the storyboard's yaw -105 points away from the fridge; aimed it is about -76: corrected here). */
export const LF04_SCREEN_CAM = ycam(SCREEN_EYE[0], SCREEN_EYE[1], SCREEN_EYE[2], aimYaw(SCREEN_EYE, SCREEN_CAT), 4, 3800, 560, 0);
export const LF04_REPLAY_POSE: CatAirPose = {front: 70, back: 178, head: 40, headLift: 16, bend: 18, legF: 0.3, legB: 0.7, loose: 0.35};
const lf04 = (): LookDef => {
  const c = LF04_SCREEN_CAM, t = 2.6;
  return {shot: 'B03-SH02', cam: c, t, paper: '#2a2422', caption: 'ท่อนหน้าก่อน ท่อนหลังตาม', label: 'LF04 phone screen · B03-SH02', paint: (p) => {
    // the room beyond the phone: the desk under the lamp, out of focus
    p.flat('#3a302a', [[0, 0], [1080, 0], [1080, 1920], [0, 1920]]);
    p.wash('#6b5641', 120, [[0, 1500], [1080, 1420], [1080, 1920], [0, 1920]], 0.6, 0.2);
    p.wash('#8a7a55', 70, [[700, 0], [1080, 0], [1080, 600], [820, 520]], 0.6, 0.2);
    // phone body (clear case edge, dark bezel)
    const P = PHONE;
    hardFill(p, 34970, '#5d5f66', rrect(P.x0 - 8, P.y0 - 8, P.x1 + 8, P.y1 + 8, P.r + 8));
    hardFill(p, 34971, '#17181c', rrect(P.x0, P.y0, P.x1, P.y1, P.r));
    const scr = rrect(P.x0 + P.bezel, P.y0 + P.bezel, P.x1 - P.bezel, P.y1 - P.bezel, P.r - 20);
    const q = tintPainter(clipPolyPainter(p, scr), '#e9f1f5', 0.1, {brush: true});
    paintSpaceH(q, c, {t});
    const m = paintCatAir(q, c, {waist: SCREEN_CAT, heading: FALL_HEADING, pose: LF04_REPLAY_POSE, coat: SOMO_COAT, t});
    paintHalfOutlines(q, m, 4.2);
    // pause glyph (the only UI, crisp) in the screen's bottom bar, below the caption band
    const gx = 540, gy = 1700;
    hardFill(p, 34975, '#00000055', rrect(gx - 46, gy - 46, gx + 46, gy + 46, 46));
    hardFill(p, 34976, '#f4f4f2', [[gx - 18, gy - 22], [gx - 6, gy - 22], [gx - 6, gy + 22], [gx - 18, gy + 22]]);
    hardFill(p, 34977, '#f4f4f2', [[gx + 6, gy - 22], [gx + 18, gy - 22], [gx + 18, gy + 22], [gx + 6, gy + 22]]);
    rec('LF04', m, {screenW: P.x1 - P.x0, screenH: P.y1 - P.y0, phoneShareW: Math.round((P.x1 - P.x0) / 10.8), phoneShareH: Math.round((P.y1 - P.y0) / 19.2), screenYaw: Math.round(c.yaw / DEG)});
  }};
};

/** A curved roll arrow round a half (VD34-08, B05-SH02 only): an arc of radius `r` m round the spine (x axis, heading 0) at x `x`, from dorsal
 *  angle `a0` to `a1` (deg, the rig's roll sense), an arrowhead at `a1`; unlabelled, in the half's colour. */
const rollArrow = (p: Painter, c: YCam, seed: number, ctr: V3, r: number, a0: number, a1: number, col: string, w = 6) => {
  const n = 16, pts: Pt[] = [];
  for (let i = 0; i <= n; i++) { const a = (a0 + (a1 - a0) * i / n) * DEG; const q = camPoint(c, [ctr[0], ctr[1] + r * Math.cos(a), ctr[2] + r * Math.sin(a)]); if (q) pts.push(q); }
  if (pts.length < 3) return;
  inkLine(p, seed, pts, {color: mixColor(col, '#ffffff', 0.4), weight: w * 1.7, closed: false, still: true, curve: 0.3});
  inkLine(p, seed + 1, pts, {color: col, weight: w, closed: false, still: true, curve: 0.3});
  const e = pts[pts.length - 1], b = pts[pts.length - 3], dx = e[0] - b[0], dy = e[1] - b[1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, k = 26;
  hardFill(p, seed + 2, col, [[e[0] + ux * k * 0.9, e[1] + uy * k * 0.9], [e[0] - uy * k * 0.6, e[1] + ux * k * 0.6], [e[0] + uy * k * 0.6, e[1] - ux * k * 0.6]]);
};

/** LF05, B05-SH02 at "ท่อนหน้าหมุนง่าย": the wash (set drained to cool cream, VD34-08), ส้มโอ at full colour at C5 in K1 (forelegs tucked,
 *  FRONT 180 -> 40, hind legs out, BACK 180 -> 200), outlines on, a saffron roll arrow round the front half and a short teal one round the back. */
export const C5: V3 = [-2.0, 1.25, -1.6];
const orbit = (target: V3, yawDeg: number, r: number, pitchDeg: number, f: number, row: number): YCam => {
  const yaw = yawDeg * DEG, dy = r * Math.tan(-pitchDeg * DEG);
  return {x: target[0] - r * Math.sin(yaw), y: target[1] + dy, z: target[2] + r * Math.cos(yaw), yaw, pitch: pitchDeg * DEG, f, hy: row + 0, cx: 0};
};
export const LF05_CAM = orbit(C5, -39, 1.17, -7, 1400, 640);
const lf05 = (): LookDef => {
  const c = LF05_CAM, t = 3.1;
  return {shot: 'B05-SH02', cam: c, t, paper: '#ecebe2', caption: 'หุบขาหน้า ท่อนหน้าหมุนง่าย', label: 'LF05 slow-motion wash · B05-SH02', paint: (p) => {
    paintSpaceH(tintPainter(p, '#eceae1', 0.78, {brush: true}), c, {t});
    const m = paintCatAir(p, c, {waist: C5, heading: 0, pose: CAT_KEYS.K1, coat: SOMO_COAT, t});
    paintHalfOutlines(p, m, 3.6);
    rollArrow(p, c, 34980, [C5[0] + 0.13, C5[1], C5[2]], 0.15, 160, 75, HALF_INK.front);
    rollArrow(p, c, 34984, [C5[0] - 0.1, C5[1], C5[2]], 0.13, 172, 212, HALF_INK.back, 5);
    rec('LF05', m);
  }};
};

export const LOCATION_LOOKS: Record<string, () => LookDef> = {LF01: lf01('E'), 'LF01-D': lf01('D'), 'LF01-A': lf01('A'), 'LF01-B': lf01('B'), 'LF01-C': lf01('C'), LF02: lf02, LF03: lf03, LF04: lf04, LF05: lf05};
