import {STILL_CAMERA} from '../kit/camera';
import type {YCam} from '../kit/ycam';
import type {V3} from '../kit/space';
import type {BeastPlace} from '../survival/beast';
import {CHAM_FOOT_S, toLocal, type ChamPose} from '../survival/beast-chameleon';
import type {PaintedShot} from '../shot';
import {paintLook, type Actor, type LookDef} from './looks';
import {
  bump, camLocal, COURT, DISPLAY, easeInOut, FEMALE, FLAT, frameOf, KHIAO, lerp, lin, orbitAt, placeAt, placeOnBr1, placeOnClimb, plateId, rangeOf, REST,
  SLUMP, blendPose, swingEye, TO, walkAt, wash, WASH, type Shot50,
} from './poses';

// EDU-EP50-SHORT W5.2 hard batch (Boss, 28 Nov 2026; EDU-EP50-BOARD-R2 shot blocks): 11 plates on SET-BRANCH, each a pure function of the shot-local
// frame (seekable). Every shot is `look(f)`: a LookDef (camera + actors) painted by `paintLook` (set back, BR-2, contact shade, chameleons, bark, front
// leaves). The per-shot `HARD_LOOKS[shot](f)` are exported so the easy batch can reuse a state (B02-SH06 the end of B02-SH05's wash, B03-SH03 the
// standoff of B03-SH02, B05-SH02 the flatten of B05-SH01, B01-SH02 the build of B01-SH01).

export const PAPER = '#5e8a4e';
const look = (cam: YCam, actors: Actor[], front = false): LookDef => ({paper: PAPER, t: 0, cam, actors, front});
const at = (pl: BeastPlace, w: V3) => toLocal(pl, w);
/** Dip of BR-1 when To lands on it (B02-SH02): the camera rises by the dip, so the branch, Khiao and To sink 1 cm and spring back. */
const withDip = (c: YCam, dip: number): YCam => ({...c, y: c.y + dip});
const N = (s: Shot50) => rangeOf(s).n - 1;
/** Viewer-check fix round 1 (Film, 28 Nov 2026, B05-SH02 R critical): Khiao's hide colour for B05 only, the bark's own warm grey-brown (barkCol shade
 * #5e4c3e .. lit #8c7660) a step darker than the lit bark, low-contrast bars and stripe, so the flat lizard on the branch top sinks into it. B05-SH01 washes
 * drab -> bark over the flatten; B04-SH04's drain keeps the drab key. Episode-local copy of KHIAO (palette only, no geometry). */
export const KHIAO_HIDE = {...KHIAO, palettes: {...KHIAO.palettes,
  bark: {base: '#62503f', back: '#6a5644', belly: '#4e3e32', head: '#665240', bar: '#4a3a2e', stripe: '#705c48', lip: '#74604c', crest: '#6a5644', turret: '#62503f', iris: '#8a7040'}}};

// Caption band (caption-zone v1, 28 Nov 2026): B02-SH05 hy 560 (bark filled the band at the close, mean 0.392), B04-SH03 and B04-SH04 hy 700 (p95 0.41).
export const HARD_LOOKS: Partial<Record<Shot50, (f: number) => LookDef>> = {
  // frame 0 = LF-BRANCH; wash front shoulders -> mid-flank (linear), near eye swivels from forward to the lens from "คาเมเลียน" (9 -> 17)
  'B01-SH01': (f) => {
    const cam = orbitAt({pivot: [-0.11, 0.045, 0], r: 0.30, yaw: -18, eye: 0.06, f: 1500, pitch: -3, hy: 640}, {yaw: -24, r: 0.26}, f / N('B01-SH01'));
    return look(cam, [{v: KHIAO, place: placeAt(KHIAO, -0.08, 0, 70700), pose: (pl, c) => ({...REST, skin: wash('rest', 'flush', lerp(WASH.shoulders, WASH.midFlank, f / 73)),
      eyeL: {yaw: 1.0, pitch: 0.05}, eyeR: swingEye(KHIAO, 'R', {yaw: 0.85, pitch: 0.05}, camLocal(pl, c), lin(f, 9, 17))})}], true);
  },
  // display grows on "อวด" (44 -> 56), full on "ขู่" with a small forward head jerk (56 -> 62), held; both eyes forward to the camera's left
  'B01-SH03': (f) => {
    const cam = orbitAt({pivot: [-0.11, 0.045, 0], r: 0.30, yaw: -35, eye: 0.02, f: 1300, pitch: 5}, {r: 0.26}, f / N('B01-SH03'));
    const u = easeInOut(lin(f, 44, 56)), jerk = 0.004 * bump(f, 56, 62);
    return look(cam, [{v: KHIAO, place: placeAt(KHIAO, -0.08 + jerk, 0, 70300), pose: () => ({...blendPose({...REST}, DISPLAY, u), skin: {from: 'flush'}, eyeR: {yaw: 0.95, pitch: 0.05}, eyeL: {yaw: 1.15, pitch: 0.05}, tailSide: -1})}], true);
  },
  // To climbs up BR-2 onto BR-1 in six half-steps (fix pass 2, M4: shorter steps, half-length first and last so he settles in the rest stance at 86):
  // front R + hind L swing first, the body comes up over the junction (12 -> 40), rocking steps on to snout x +0.40; BR-1 dips 1 cm at the landing and Khiao bobs with it. Camera (viewer-check fix round 1,
  // Film, 28 Nov 2026, R critical "the rival reads as another small lizard"): low, close to the fork, looking back down BR-1 at Khiao (yaw -60 -> -48,
  // pivot (0.55, 0.02, 0) -> (0.38, 0.04, 0), r 0.40 -> 0.50, eye -0.005 -> -0.015, pitch 6 -> 8): To's body on BR-2 starts off frame right, he rises into frame big and near, Khiao small and far at
  // the left by perspective (replaces fix pass 1 M1's r 1.15 side-on wide).
  'B02-SH02': (f) => {
    const dip = 0.01 * (Math.sin(Math.PI * lin(f, 10, 22)) * (f < 16 ? 1 : 1) - 0.25 * Math.sin(Math.PI * lin(f, 22, 36)));
    const cam = withDip(orbitAt({pivot: [0.55, 0.02, 0], r: 0.40, yaw: -60, eye: -0.005, f: 1100, pitch: 6, hy: 760}, {pivot: [0.38, 0.04, 0], r: 0.50, yaw: -48, eye: -0.015, pitch: 8}, f / N('B02-SH02')), dip);
    const w = walkAt(TO, {c0: -0.20, D: 0.362, bounds: [0, 12, 26, 40, 55, 70, 86], half: true}, f);
    return look(cam, [
      {v: KHIAO, place: placeAt(KHIAO, -0.08, 0, 70100), pose: () => ({...REST, eyeR: {yaw: 0.6, pitch: 0.05}, eyeL: {yaw: 0.7, pitch: 0.05}})},
      {v: TO, place: placeOnClimb(w.arc, 71100), pose: () => ({...REST, tailSide: 1, coil: 0.75, squint: 0.4, crouch: 1 - easeInOut(lin(f, 82, 98)), eyeL: {yaw: 1.05, pitch: 0.0}, eyeR: {yaw: 1.05, pitch: 0.0}, feet: w.feet})},
    ]);
  },
  // close front three-quarter: wash starts at the snout on "ใครตัวเล็ก" (3) and is on the shoulders at the cut (64); casque down 5 deg, eyes narrow toward
  // To (off right), the mouth mutters
  'B02-SH05': (f) => {
    const cam = orbitAt({pivot: [-0.11, 0.045, 0], r: 0.22, yaw: -20, eye: 0.05, f: 1300, hy: 560}, {r: 0.19, yaw: -10}, f / N('B02-SH05'));
    const talk = f >= 3 && f <= 60 ? 0.12 * Math.abs(Math.sin(f * 0.75)) : 0;
    return look(cam, [{v: KHIAO, place: placeAt(KHIAO, -0.08, 0, 70200), pose: () => ({...REST, skin: wash('rest', 'flush', WASH.shoulders * lin(f, 3, 64)), headPitch: -0.087 * easeInOut(lin(f, 0, 12)),
      squint: 0.4 * easeInOut(lin(f, 0, 20)), jaw: talk, eyeR: {yaw: 1.25, pitch: 0.02}, eyeL: {yaw: 1.3, pitch: 0.02}})}], true);
  },
  // To notices: near eye swivels onto Khiao (4 -> 10), the far eye (10 -> 16); his wash starts at 18 and reaches the shoulders by 61; throat begins to
  // puff; front R steps toward -x and wraps again (46 -> 61) while the body eases 12 mm forward
  'B03-SH01': (f) => {
    const cam = orbitAt({pivot: [0.43, 0.08, 0], r: 0.40, yaw: 30, eye: 0.06, f: 1200}, {r: 0.36}, f / N('B03-SH01'));
    const k = TO.L / 0.30, adv = 0.012 * easeInOut(lin(f, 46, 61)), uf = lin(f, 46, 58), base = placeAt(TO, 0.40, 1, 71200), pl: BeastPlace = {...base, at: [base.at[0] - adv, 0]};
    const rest = (id: 'FR' | 'FL' | 'HR' | 'HL') => CHAM_FOOT_S[id] * k - adv;
    const khiaoW: V3 = [-0.14, 0.04, 0.0], tgt = at(pl, khiaoW);
    return look(cam, [{v: TO, place: pl, pose: () => ({...REST, tailSide: 1, coil: 0.8, skin: wash('rest', 'flush', WASH.shoulders * lin(f, 18, 61)), squint: lerp(0.4, 0.25, lin(f, 4, 16)), throat: 0.45 * lin(f, 20, 61),
      eyeL: swingEye(TO, 'L', {yaw: 0.3, pitch: 0.1}, tgt, lin(f, 4, 10)), eyeR: swingEye(TO, 'R', {yaw: 0.3, pitch: 0.1}, tgt, lin(f, 10, 16)),
      feet: {FR: {s: rest('FR') + 0.03 * easeInOut(uf), lift: Math.pow(Math.sin(Math.PI * uf), 0.8)}, FL: {s: rest('FL')}, HR: {s: rest('HR')}, HL: {s: rest('HL')}}})}]);
  },
  // profile two-shot: both fully orange in display, eyes on each other; one small forward head jerk each on "มีเรื่องกัน" (31 -> 37), held
  'B03-SH02': (f) => {
    const cam = orbitAt({pivot: [0.15, 0.03, 0], r: 0.78, yaw: 0, eye: 0.05, f: 1200}, {yaw: 12}, f / N('B03-SH02'));
    const j = bump(f, 31, 37), pk = placeAt(KHIAO, 0.05 + 0.004 * j, 0, 70310), pt = placeAt(TO, 0.14 - 0.006 * j, 1, 71310);
    return look(cam, [
      {v: KHIAO, place: pk, pose: () => ({...DISPLAY, skin: {from: 'flush'}, tailSide: -1, eyeL: {at: at(pk, [0.17, 0.075, 0])}, eyeR: {at: at(pk, [0.17, 0.075, 0])}})},
      {v: TO, place: pt, pose: () => ({...DISPLAY, skin: {from: 'flush'}, tailSide: 1, squint: 0.25, eyeL: {at: at(pt, [0.03, 0.05, 0])}, eyeR: {at: at(pt, [0.03, 0.05, 0])}})},
    ]);
  },
  // the female walks in from the left (snout -0.40 -> -0.135, diagonal pairs, 6 half-steps, fix pass 2 M4); Khiao's near eye rolls back to her (40 -> 48) without the head
  // moving; both males' throats deflate a little (40 -> 56)
  'B04-SH01': (f) => {
    const cam = orbitAt({pivot: [0.02, 0.03, 0], r: 0.80, yaw: -8, eye: 0.06, f: 1100}, {yaw: -2}, f / N('B04-SH01'));
    const sF = 0.0865 * (FEMALE.L / 0.30), w = walkAt(FEMALE, {c0: -0.40 - sF, D: 0.265, bounds: [0, 8, 17, 25, 33, 42, 50], half: true}, f), pf = placeOnBr1(w.arc, 0, 72300);
    const pk = placeAt(KHIAO, 0.05, 0, 70320), pt = placeAt(TO, 0.14, 1, 71320), thr = 1 - 0.3 * easeInOut(lin(f, 40, 56));
    const herHead: V3 = [w.arc + sF - 0.02, 0.05, 0];
    return look(cam, [
      {v: FEMALE, place: pf, pose: () => ({...REST, tailSide: -1, coil: 0.75, crouch: 1 - easeInOut(lin(f, 46, 56)), eyeR: {yaw: 0.95, pitch: 0.05}, eyeL: {yaw: 0.95, pitch: 0.05}, feet: w.feet})},
      {v: KHIAO, place: pk, pose: () => ({...DISPLAY, throat: thr, skin: {from: 'flush'}, tailSide: 1, eyeL: {at: at(pk, [0.17, 0.075, 0])}, eyeR: swingEye(KHIAO, 'R', {yaw: 1.0, pitch: 0.05}, at(pk, herHead), lin(f, 40, 48))})},
      {v: TO, place: pt, pose: () => ({...DISPLAY, throat: thr, skin: {from: 'flush'}, tailSide: 1, squint: 0.25, eyeL: {at: at(pt, [0.03, 0.05, 0])}, eyeR: {at: at(pt, [0.03, 0.05, 0])}})},
    ]);
  },
  // Khiao turned to her, court pose, mouth on L14 (5 -> 50), a little head bob on "ผมเขียว" (28 -> 40); over her back three-quarter at frame left
  'B04-SH02': (f) => {
    const cam = orbitAt({pivot: [-0.06, 0.045, 0], r: 0.40, yaw: 25, eye: 0.06, f: 1200}, {r: 0.36}, f / N('B04-SH02'));
    const pk = placeAt(KHIAO, -0.04, 1, 70400), pf = placeAt(FEMALE, -0.12, 0, 72400), pt = placeAt(TO, 0.22, 1, 71400), her: V3 = [-0.15, 0.045, 0];
    const talk = f >= 5 && f <= 50 ? 0.14 * Math.abs(Math.sin(f * 0.7)) : 0;
    return look(cam, [
      {v: FEMALE, place: pf, pose: () => ({...REST, tailSide: -1, eyeL: {at: at(pf, [-0.02, 0.06, 0])}, eyeR: {at: at(pf, [-0.02, 0.06, 0])}})},
      {v: KHIAO, place: pk, pose: () => ({...COURT, skin: {from: 'flush'}, tailSide: 1, jaw: talk, headPitch: (COURT.headPitch ?? 0) - 0.14 * bump(f, 28, 40), eyeL: {at: at(pk, her)}, eyeR: {at: at(pk, her)}})},
      {v: TO, place: pt, pose: () => ({...DISPLAY, display: 0.4, throat: 0.3, skin: {from: 'flush'}, tailSide: 1, squint: 0.3})},
    ]);
  },
  // over Khiao's orange shoulder onto the female: glance (0 -> 20), dark reject wash snout -> tail (21 -> 42) with orange bars, gape to 35 deg (34 -> 40),
  // complete by 47 and held
  'B04-SH03': (f) => {
    const cam = orbitAt({pivot: [-0.135, 0.04, 0], r: 0.30, yaw: -30, eye: 0.05, f: 1200, hy: 700}, {r: 0.25}, f / N('B04-SH03'));
    const pf = placeAt(FEMALE, -0.12, 0, 72500), pk = placeAt(KHIAO, -0.04, 1, 70500), pt = placeAt(TO, 0.22, 1, 71500), him: V3 = [-0.02, 0.05, 0];
    return look(cam, [
      {v: FEMALE, place: pf, pose: () => ({...REST, tailSide: -1, coil: 0.9, skin: wash('rest', 'reject', lin(f, 21, 42)), display: 0.6 * easeInOut(lin(f, 21, 42)), jaw: easeInOut(lin(f, 34, 40)),
        headPitch: 0.12 * easeInOut(lin(f, 34, 40)), squint: 0, eyeR: swingEye(FEMALE, 'R', {yaw: 0.6, pitch: 0.05}, at(pf, him), lin(f, 0, 12)), eyeL: swingEye(FEMALE, 'L', {yaw: 0.6, pitch: 0.05}, at(pf, him), lin(f, 4, 16))})},
      {v: KHIAO, place: pk, pose: () => ({...COURT, skin: {from: 'flush'}, tailSide: 1, eyeL: {at: at(pk, [-0.15, 0.045, 0])}, eyeR: {at: at(pk, [-0.15, 0.045, 0])}})},
      {v: TO, place: pt, pose: () => ({...DISPLAY, display: 0.4, throat: 0.3, skin: {from: 'flush'}, tailSide: 1, squint: 0.3})},
    ]);
  },
  // the drain: flush -> drab front to back (4 -> 105); throat, casque, body and tail slump (40 -> 106, lands on "ธงขาว"); eyes droop to the bark; To bobs
  // twice (23 -> 33, 35 -> 45); the female dark and gape closed at the left edge
  'B04-SH04': (f) => {
    const cam = orbitAt({pivot: [0.06, 0.03, 0], r: 0.32, yaw: 20, eye: 0.07, f: 1200, hy: 700}, {r: 0.42, eye: 0.10}, f / N('B04-SH04'));
    const pk = placeAt(KHIAO, -0.04, 1, 70600), pf = placeAt(FEMALE, -0.08, 0, 72600), pt = placeAt(TO, 0.22, 1, 71600), u = easeInOut(lin(f, 40, 106));
    const her: V3 = [-0.11, 0.045, 0], eyes = (sd: 'L' | 'R') => (u < 0.02 ? {at: at(pk, her)} : swingEye(KHIAO, sd, {yaw: 0.4, pitch: -0.55}, at(pk, her), 1 - u));
    return look(cam, [
      {v: FEMALE, place: pf, pose: () => ({...REST, tailSide: -1, coil: 0.9, skin: {from: 'reject'}, display: 0.6, squint: 0, eyeR: {at: at(pf, [-0.02, 0.05, 0])}, eyeL: {at: at(pf, [-0.02, 0.05, 0])}})},
      {v: TO, place: pt, pose: () => ({...DISPLAY, display: 0.4, throat: 0.3, skin: {from: 'flush'}, tailSide: 1, squint: 0.35, headPitch: 0.16 * (bump(f, 23, 33) + bump(f, 35, 45)), jaw: 0.25 * (bump(f, 24, 32) + bump(f, 36, 44))})},
      {v: KHIAO, place: pk, pose: () => ({...blendPose(COURT, SLUMP, u), skin: wash('flush', 'drab', lin(f, 4, 105)), tailSide: 1, eyeL: eyes('L'), eyeR: eyes('R')})},
    ]);
  },
  // silent beat: To already walking off toward the fork (out of frame right by 19); the female is off frame left (not painted); Khiao lowers his chin and
  // presses flat (20 -> 50), a brown lump on the brown branch by "กิ่งไม้" (45)
  'B05-SH01': (f) => {
    const cam = orbitAt({pivot: [0.07, 0.0, 0], r: 0.32, yaw: -10, eye: 0.05, f: 1200}, {r: 0.28}, f / N('B05-SH01'));
    const pk = placeAt(KHIAO, -0.04, 1, 70700), u = easeInOut(lin(f, 20, 50)), w = walkAt(TO, {c0: 0.30, D: 0.16, bounds: [0, 10, 19]}, f);
    const actors: Actor[] = [{v: KHIAO_HIDE, place: pk, pose: () => ({...blendPose(SLUMP, FLAT, u), skin: wash('drab', 'bark', lin(f, 20, 50)), tail: 'lie', tailSide: 1, eyeL: {yaw: 0.4, pitch: lerp(-0.55, -0.3, u)}, eyeR: {yaw: 0.4, pitch: lerp(-0.55, -0.3, u)}})}];
    if (f < 20) actors.unshift({v: TO, place: placeOnBr1(w.arc, 0, 71700), pose: () => ({...REST, skin: {from: 'flush'}, tailSide: 1, coil: 0.7, squint: 0.35, eyeL: {yaw: 0.9, pitch: 0}, eyeR: {yaw: 0.9, pitch: 0}, feet: w.feet})});
    return look(cam, actors);
  },
};

const plate = (shot: Shot50): PaintedShot => ({
  id: plateId(shot), serves: [shot], paper: PAPER, camera: () => STILL_CAMERA,
  paint: (p, {tl}) => { paintLook(p, HARD_LOOKS[shot]!(frameOf(shot, tl))); },
});
/** The 11 hard-batch plates, board order. */
export const hardShots: PaintedShot[] = (Object.keys(HARD_LOOKS) as Shot50[]).map(plate);
/** Pose type re-export for the easy batch. */
export type {ChamPose};
