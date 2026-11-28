import {createElement} from 'react';
import {AbsoluteFill} from 'remotion';
import {STILL_CAMERA} from '../kit/camera';
import type {Painter, Pt} from '../kit/painter';
import type {YCam} from '../kit/ycam';
import type {BeastPlace} from '../survival/beast';
import {CHAM_VARIANTS, type ChamPose} from '../survival/beast-chameleon';
import type {PaintedShot} from '../shot';
import {LOOK_DEFS, paintLook, type Actor, type LookDef} from './looks';
import {
  blendPose, bump, camLocal, easeInOut, FLAT, frameOf, KHIAO, lerp, lin, orbit, orbitAt, placeAt, plateId, rangeOf, REST, SLUMP, swingEye, TO, wash, WASH,
  type Shot50,
} from './poses';
import {HARD_LOOKS, KHIAO_HIDE, PAPER} from './shots-hard';
import {insetAt, SkinDiagram, SKIN} from './skin-diagram';

// EDU-EP50-SHORT W5.2 easy batch (boss-apply, 28 Nov 2026; EDU-EP50-BOARD-R2 shot blocks): 9 plates, each a pure function of the shot-local frame
// (seekable). Branch shots are `EASY_LOOKS[shot](f)` LookDefs painted by `paintLook`; B03-SH03..SH05 add the SVG skin insert as the plate's `Overlay`
// (the "at first" inset is the plate's own canvas seen through a hole in the diagram).

const look = (cam: YCam, actors: Actor[], front = false): LookDef => ({paper: PAPER, t: 0, cam, actors, front});
const N = (s: Shot50) => rangeOf(s).n - 1;
const khiao = (place: BeastPlace, pose: Actor['pose']): Actor[] => [{v: KHIAO, place, pose}];

export const EASY_LOOKS: Partial<Record<Shot50, (f: number) => LookDef>> = {
  // the whole lizard orange against his leaf; the wash finishes on the last 10 % of the tail (0 -> 20); eyes forward, still
  'B01-SH02': (f) => {
    const cam = orbitAt({pivot: [-0.20, 0.02, 0], r: 0.55, yaw: 10, eye: 0.10, f: 1300, pitch: -8}, {r: 0.65}, f / N('B01-SH02'));
    return look(cam, khiao(placeAt(KHIAO, -0.08, 0, 70700), () => ({...REST, skin: wash('rest', 'flush', lerp(0.9, 1, lin(f, 0, 20))), eyeR: {yaw: 0.95, pitch: 0.05}, eyeL: {yaw: 1.1, pitch: 0.05}})), true);
  },
  // leaves only, at first: Khiao rest green and still; the near eye swivels to the lens (5 -> 13), holds, swivels back (97 -> 105)
  'B02-SH01': (f) => {
    const cam = orbitAt({pivot: [-0.20, 0.03, 0], r: 0.55, yaw: -10, eye: 0.12, f: 1200, pitch: -8}, {r: 0.48}, f / N('B02-SH01'));
    return look(cam, khiao(placeAt(KHIAO, -0.08, 0, 70100), (pl, c) => ({...REST, skin: {from: 'rest'},
      eyeR: swingEye(KHIAO, 'R', {yaw: 0.9, pitch: 0.05}, camLocal(pl, c), lin(f, 5, 13) - lin(f, 97, 105)), eyeL: {yaw: 0.9, pitch: 0.05}})), true);
  },
  // frozen close: near eye fixed ahead, far eye rolled back and up toward To; the mouth opens a crack per word (4 -> 74), the head still
  'B02-SH03': (f) => {
    const cam = orbitAt({pivot: [-0.11, 0.045, 0], r: 0.28, yaw: -25, eye: 0.06, f: 1300, hy: 560}, {r: 0.25}, f / N('B02-SH03'));
    const talk = f >= 4 && f <= 74 ? 0.09 * Math.abs(Math.sin(f * 0.6)) : 0;
    return look(cam, khiao(placeAt(KHIAO, -0.08, 0, 70100), () => ({...REST, coil: 0.95, skin: {from: 'rest'}, jaw: talk, eyeR: {yaw: 1.25, pitch: 0.02}, eyeL: {yaw: -0.9, pitch: 0.5}})), true);
  },
  // To lords it: chin up 10 deg (4 -> 20), throat swells a little on "ของข้า" (28 -> 40), heavy lids, both eyes out on the far canopy, slow mouth
  'B02-SH04': (f) => {
    const cam = orbitAt({pivot: [0.425, 0.075, 0], r: 0.42, yaw: 40, eye: 0.03, f: 1200, pitch: 6}, {r: 0.38}, f / N('B02-SH04'));
    const talk = f >= 6 && f <= 112 ? 0.11 * Math.abs(Math.sin(f * 0.42)) : 0;
    return look(cam, [{v: TO, place: placeAt(TO, 0.40, 1, 71100), pose: () => ({...REST, skin: {from: 'rest'}, tailSide: 1, coil: 0.8, squint: 0.75, jaw: talk,
      headPitch: 0.175 * easeInOut(lin(f, 4, 20)), throat: 0.45 * easeInOut(lin(f, 28, 40)), eyeL: {yaw: 1.1, pitch: 0.4}, eyeR: {yaw: 1.1, pitch: 0.4}})}]);
  },
  // the wash of B02-SH05 runs on from the shoulders to the tail tip (reached 49), then holds; eyes still narrowed at To
  'B02-SH06': (f) => {
    const cam = orbitAt({pivot: [-0.20, 0.03, 0], r: 0.45, yaw: -15, eye: 0.07, f: 1200, hy: 700}, {r: 0.50}, f / N('B02-SH06'));
    return look(cam, khiao(placeAt(KHIAO, -0.08, 0, 70200), () => ({...REST, skin: wash('rest', 'flush', lerp(WASH.shoulders, 1, lin(f, 0, 49))), headPitch: -0.087, squint: 0.4,
      eyeR: {yaw: 1.25, pitch: 0.02}, eyeL: {yaw: 1.3, pitch: 0.02}})), true);
  },
  // crane up and back (eased 0 -> 105, then a slow drift): Khiao flat and drab as B05-SH01 leaves him; in the hold the near eye swivels to the lens (121 -> 129)
  // Viewer-check fix round 1 (Film, 28 Nov 2026): bark palette (KHIAO_HIDE) and tail laid along the branch; the crane ends steeper (eye 0.62, r 0.55, pitch
  // -48: about 48 deg down onto the branch top, so his flat outline sits inside the branch's); both eyes sink to pitch -0.75 during the crane (hidden by the
  // move) so the hold's swivel to the lens is a large turn.
  'B05-SH02': (f) => {
    const drift = lin(f, 105, N('B05-SH02'));
    const a = {pivot: [0.07, 0.0, 0] as [number, number, number], r: 0.40, yaw: -10, eye: 0.10, f: 1100, pitch: -10};
    const e = easeInOut(lin(f, 0, 105));
    const cam = orbit(a.pivot, lerp(a.r, 0.55, e) + 0.02 * drift, a.yaw, lerp(a.eye, 0.62, e) + 0.015 * drift, a.f, lerp(a.pitch, -48, e));
    const pose = (pl: BeastPlace, c: YCam): ChamPose => {
      const lens = camLocal(pl, c), near = lens[2] < 0 ? 'R' : 'L', from = {yaw: 0.4, pitch: lerp(-0.3, -0.75, e)};
      const eye = swingEye(KHIAO, near, from, lens, lin(f, 121, 129));
      return {...blendPose(SLUMP, FLAT, 1), skin: {from: 'bark'}, tail: 'lie', tailSide: 1, eyeL: near === 'L' ? eye : from, eyeR: near === 'R' ? eye : from};
    };
    return look(cam, [{v: KHIAO_HIDE, place: placeAt(KHIAO, -0.04, 1, 70700), pose}]);
  },
};

// ---- B02-SH03: To's presence, a soft out-of-focus green flank at the right edge (screen space; To at his anchor is outside this lens)
const blob = (cx: number, cy: number, rx: number, ry: number): Pt[] => Array.from({length: 28}, (_, i) => { const a = (i / 28) * Math.PI * 2; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] as Pt; });
/** fix pass 2 (M3: the flank read as a green mass): To's body side-on, out of focus, his hind end toward Khiao (tail coil and hind leg): soft body wash in his base colour
 * (opaque enough to hide the leaves), a darker back band and a row of soft crest scales on the top curve, two broad blue bars, the white lateral stripe and
 * the pale belly resting on BR-1 with a dark contact shade on the bark. Every mark is two or three nested washes, so the edges stay soft (defocus). */
const softFlank = (p: Painter) => {
  p.group(58000);
  const T = CHAM_VARIANTS.TO.palettes.rest, fz = (c: string, op: number, pts: (s: number) => Pt[], n = 3) => { for (let i = 0; i < n; i++) p.wash(c, op, pts(1 - i * 0.12), 0.18, 0.08); };
  // body: centre (1160, 580), rounded left end at x ~830, top y ~290, belly y ~870 (on the bark of BR-1 at the right edge); an opaque core under soft rims
  const CX = 1160, CY = 580, RX = 330, RY = 290, body = (s: number) => blob(CX, CY, RX * s, RY * s);
  fz('#2c3a1c', 60, (s) => blob(1170, 874, 230 * s, 22 * s), 2);   // contact shade on BR-1 under the belly
  p.flat(T.base, blob(CX + 12, CY, RX * 0.9, RY * 0.88));
  for (let i = 0; i < 3; i++) p.wash(T.base, 140 + i * 40, body(1.02 - i * 0.05), 0.16, 0.06);
  fz(T.belly, 90, (s) => blob(1200, 828, 250 * s, 58 * s));
  fz(T.back, 100, (s) => blob(1205, 395, 255 * s, 92 * s));
  // crest scales along the top curve (soft bumps)
  for (let i = 0; i < 6; i++) { const a = Math.PI * (1.2 + i * 0.06), x = CX + (RX + 4) * Math.cos(a), y = CY + (RY + 4) * Math.sin(a); fz(T.back, 90, (s) => blob(x, y - 8, 15 * s, 22 * s), 2); }
  // two broad blue bars (To has four, wide and irregular) behind the rounded end, slightly curved with the body; soft so they sit in the skin
  [[1005, -0.10], [1085, 0.03]].forEach(([x, tilt]) => fz(T.bar, 70, (s) => Array.from({length: 24}, (_, i) => { const a = (i / 24) * Math.PI * 2, yy = 590 + 190 * s * Math.sin(a); return [x + 30 * s * Math.cos(a) + (yy - 590) * tilt, yy] as Pt; })));
  // hind end toward Khiao: the tail leaves the rump low and hangs in a loose coil in front of BR-1; the hind leg grips the bark (knee forward, foot under
  // the hip, AQ02); soft round dabs along each path so they stay out of focus
  const path = (pts: [number, number, number][], c: string, op: number) => { for (let i = 0; i < pts.length - 1; i++) for (let t = 0; t < 1; t += 0.2) {
    const [x0, y0, r0] = pts[i], [x1, y1, r1] = pts[i + 1], r = r0 + (r1 - r0) * t; p.wash(c, op, blob(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, r, r), 0.16, 0.05); } };
  const tail: [number, number, number][] = [[905, 700, 62], [850, 780, 48], [830, 870, 40], [838, 950, 33], [880, 1000, 27], [925, 975, 22], [935, 925, 18], [905, 900, 15], [880, 925, 12]];
  path(tail, T.back, 60); path(tail.map(([x, y, r]) => [x, y, r * 0.7]), T.base, 70);
  [[1, 4], [5, 8]].forEach(([i0]) => fz(T.bar, 55, (s) => blob(tail[i0][0], tail[i0][1], tail[i0][2] * 0.5 * s, tail[i0][2] * 0.9 * s), 2));
  const leg: [number, number, number][] = [[960, 760, 46], [1000, 812, 30], [978, 848, 24], [962, 872, 20]];
  path(leg, T.base, 70);
  fz('#2a3a1e', 80, (s) => blob(950, 878, 30 * s, 12 * s), 2); fz('#2a3a1e', 80, (s) => blob(985, 880, 26 * s, 11 * s), 2);   // two mittens on the bark
  // white lateral stripe along the lower flank, inside the body outline
  fz(T.stripe, 110, (s) => Array.from({length: 24}, (_, i) => { const a = (i / 24) * Math.PI * 2, xx = 1185 + 195 * s * Math.cos(a); return [xx, 768 + 16 * s * Math.sin(a) - (xx - 1185) * 0.05] as Pt; }));
};

// ---- B03-SH03..SH05: the push into the flank, then the skin insert
const CUT_IN = 37;
/** SH03 branch part: B03-SH02's standoff held on its last frame, the lens dollying into Khiao's flank (0 -> 47, still moving under the dissolve). */
const flankLook = (f: number): LookDef => {
  const held = HARD_LOOKS['B03-SH02']!(rangeOf('B03-SH02').n - 1);
  return look(orbitAt({pivot: [-0.05, 0.03, 0], r: 0.30, yaw: 0, eye: 0.035, f: 1200}, {r: 0.10, hy: 540}, lin(f, 0, CUT_IN + 10)), held.actors);
};
/** The "at first" inset: LS-KHIAO-REST painted small, its framing point (590, 735 of the full still) on the inset circle's centre. `flush` washes it. */
const insetLook = (push: number, flush: number): LookDef => {
  const {cx, cy, d} = insetAt(push), k = (d / 200) * 0.44, rest = LOOK_DEFS['LS-KHIAO-REST'](), c = rest.cam;
  const actors = rest.actors.map((a) => ({...a, pose: (pl: BeastPlace, cam: YCam): ChamPose => ({...a.pose(pl, cam), skin: wash('rest', 'flush', flush)})}));
  // the eye aim must not depend on the shifted lens, so the pose is built against the full-size camera
  return {...rest, actors: actors.map((a) => ({...a, pose: (pl: BeastPlace) => a.pose(pl, c)})), cam: {...c, f: c.f * k, cx: cx - 540 - 50 * k, hy: cy + (c.hy - 735) * k}};
};
type Insert = {push: number; pitch: number; spread: number; wash: number; rays: number; chips: 0 | 1 | 2 | 3; open: number; pulse: number; tick: number; blueFade: number; hole: number; alpha: number};
const REST_SKIN: Insert = {push: 1, pitch: 70, spread: 0, wash: 0, rays: 0, chips: 0, open: 1, pulse: 0, tick: 0, blueFade: 0, hole: 1, alpha: 1};
export const INSERTS: Partial<Record<Shot50, (f: number) => Insert>> = {
  // dissolve [37, 47); the inset fades in [47, 55) once the canvas under the diagram can change; the slab draws open 47 -> 70; push 1.00 -> 1.02
  'B03-SH03': (f) => ({...REST_SKIN, alpha: lin(f, CUT_IN, CUT_IN + 10), push: lerp(1, 1.02, lin(f, CUT_IN, N('B03-SH03'))), open: easeInOut(lin(f, 47, 70)), hole: lin(f, 47, 55)}),
  // yellow pulse [12, 20) + chip 14; white ray 39 -> 51, blue bounce 51 -> 63 + chip 51; crystal tick [69, 77); green chip 97
  'B03-SH04': (f) => ({...REST_SKIN, push: lerp(1.02, 1.04, easeInOut(f / N('B03-SH04'))), pulse: bump(f, 12, 20), rays: lin(f, 39, 63), chips: f >= 97 ? 3 : f >= 51 ? 2 : f >= 14 ? 1 : 0, tick: bump(f, 69, 77)}),
  // pitch 70 -> 92 (39 -> 63); bounced colour blue -> yellow-orange (66 -> 100), blue chip fades (66 -> 90); surface, result chip and inset wash (105 -> 125)
  'B03-SH05': (f) => ({...REST_SKIN, push: lerp(1.04, 1.06, easeInOut(f / N('B03-SH05'))), rays: 1, chips: 3, pitch: lerp(70, 92, easeInOut(lin(f, 39, 63))), spread: lin(f, 66, 100),
    blueFade: lin(f, 66, 90), wash: easeInOut(lin(f, 105, 125))}),
};
/** The canvas under the diagram: the branch push until the dissolve is complete (SH03 frame 47), then the inset. */
const underLook = (shot: Shot50, f: number): LookDef => {
  if (shot === 'B03-SH03' && f < CUT_IN + 10) return flankLook(f);
  const s = INSERTS[shot]!(f);
  return insetLook(s.push, s.wash);
};

const branchPlate = (shot: Shot50): PaintedShot => ({
  id: plateId(shot), serves: [shot], paper: PAPER, camera: () => STILL_CAMERA,
  paint: (p, {tl}) => { paintLook(p, EASY_LOOKS[shot]!(frameOf(shot, tl))); if (shot === 'B02-SH03') softFlank(p); },
});
const insertPlate = (shot: Shot50): PaintedShot => ({
  id: plateId(shot), serves: [shot], paper: shot === 'B03-SH03' ? PAPER : SKIN.field, camera: () => STILL_CAMERA,
  paint: (p, {tl}) => { paintLook(p, underLook(shot, frameOf(shot, tl))); },
  Overlay: ({tl, opacity}) => {
    const {alpha, ...s} = INSERTS[shot]!(frameOf(shot, tl));
    if (alpha <= 0) return null;
    return createElement(AbsoluteFill, {style: {opacity: alpha * opacity}}, createElement(SkinDiagram, {...s, hole: shot === 'B03-SH03' && frameOf(shot, tl) < CUT_IN + 10 ? 0 : s.hole}));
  },
});

const SKIN_SHOTS: Shot50[] = ['B03-SH03', 'B03-SH04', 'B03-SH05'];
/** The 9 easy-batch plates. */
export const easyShots: PaintedShot[] = [...(Object.keys(EASY_LOOKS) as Shot50[]).map(branchPlate), ...SKIN_SHOTS.map(insertPlate)];
