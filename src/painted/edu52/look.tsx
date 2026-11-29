import type {ReactNode} from 'react';
import {useCallback, useMemo} from 'react';
import {AbsoluteFill, getInputProps} from 'remotion';
import {CAPTION_OUTLINE, channelLabelLook, defaultChrome} from '../../scenes/media';
import {Subtitles} from '../../scenes/Subtitles';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {makePainter} from '../kit/painter';
import {Grain} from '../kit/screen';
import type {YCam} from '../kit/ycam';
import type {V3} from '../kit/space';
import {NON, NON_PALE} from './cast52';
import {CupHands52} from './cup52';
import {boardToScreen, colonUAtBell, DECAF_TAG, GUT_NAVY, GUT_PAPER, paintGutBoard, type GutState} from './gut-board';
import {openEyesT} from '../kit/mid-hands';
import {PEOPLE} from '../kit/people';
import {camMirror, mirrorFace, type MirrorEyes, paintMirrorShot} from './mirror';
import {camStreet, doorBottomLine, doorOpening, paintDoorOpening, paintNonWalking, paintStreetSet, paintTaxiDoor, type WalkLook} from './set-street';
import {clipPoly} from './set-taxi';
import {paintBagSeatShadow, paintTrialLegs, paintTrialSeatShadow, type SeatedLegPose, trialAboveBelt, trialLegsVisible} from './legs-trial';
import {camPoint, camPoly, camUnit} from '../kit/ycam';
import {hardFill, inkLine} from '../kit/draw';
import {CAM_CUP, camSide, NON_LEAN_SIDE, CAM_FRONT_CLOSE, CAM_FRONT_LEAN, CAM_FRONT_WU, camFront, camFrontWu, CAB, lensAt, nonRig, paintCabBack, paintNonSeated, STREET, type NonLook, type SideShot} from './set-taxi';

// EDU-EP52-SHORT W3.1 look thumbnails and look frames (Film, 28 Nov 2026; EDU-EP52-BRIEF-R2 "Look stills and look frames needed").
// Same still frame as EDU-EP50: one BrushCanvas per still, light Grain, the edu outline caption at scale 1.4 (71.4 px) with its bottom edge at
// y 1344, chrome (NG Story, label "เรื่องสมมุติ" under it; Q1 taken: the label stays on over the cutaway). Props: {"caption": false} drops caption
// and chrome; {"guides": true} adds the caption band 1090-1344 as dashed lines.

export const CAPTION_BOTTOM = 1344;
export const STORY_LABEL = 'เรื่องสมมุติ';

/** LF-TAXI (B01-SH01 frame 0): CAM-FRONT orbit fields, the cab's value key and Non's look. */
export type TaxiLook = {cam: Parameters<typeof camFront>[0]; yc?: YCam; dim?: number; non: NonLook | null; countdown?: number | null; cupLevel?: number; decaf?: boolean; rig?: Parameters<typeof nonRig>[2];
  /** W5.2 shot builds (Boss): window street slide (m), bag on the seat (default true), the laptop bag carried in the LEFT hand (bag body
   *  centre in Oₜ; the strap runs from the LEFT shoulder, or from the hand once the strap is off), the 3D cup squeezed (fingers 0..1). */
  slide?: number; bag?: boolean; lamp?: boolean; handBag?: {at: V3; /** the fist on the strap (Oₜ); none once released */ fist?: V3; strapOff: boolean; /** EP52 R3 round 2: landed on the seat, so paint its contact shadow. */ rest?: boolean; /** EP52 R3: released and in the air (strap loops above the bag, not to the hand) */ loose?: boolean}; /** straw wobble, degrees (B01-SH02) */ wobble?: number;
  /** W5.2 easy: a sweat bead on his screen-right temple, run this many px down (B02-SH05). */ bead?: number;
  /** W5.2 B04-SH04: the skin drain: Non painted again with each `def` inside a clip above its row `v` (0 = head top, 1 = chin). */ drain?: {def: NonLook['def']; v: number}[];
  /** LEGS-TRIAL (opt-in, stills only; `legs-trial.ts`): Non's seated legs as 3D two-bone legs from the rig's hip in this pose. */ legs3d?: SeatedLegPose};
/** LF-STREET (B02-SH01): a street orbit camera (Oₛ), the taxi centre at the kerb and Non walking to it. */
export type StreetLookDef = {cam: Parameters<typeof camStreet>[0]; taxi?: [number, number] | null; non?: WalkLook | null; countdown?: number | null;
  /** W5.2 B02-SH01: the rear door angle (deg, 0 shut) and Non clipped to the door opening (ducking in). */ door?: number; inDoor?: boolean;
  /** EP52 legs pass: px the in-door dividing line sits below the window-top line (0 or absent = on it). */ inDoorDrop?: number;
  /** EP52 R3: the dividing line is the open door's bottom edge instead (he has stepped in: nothing of him shows below the door). */ inDoorFloor?: boolean};
/** The part of convex polygon `poly` below the screen line a→b (larger y), Sutherland–Hodgman against one edge. */
const clipBelow = (poly: [number, number][], a: [number, number], b: [number, number]): [number, number][] => {
  const side = (q: [number, number]) => (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]); // > 0: below when a.x < b.x
  const out: [number, number][] = [];
  poly.forEach((P, i) => {
    const Q = poly[(i + 1) % poly.length], sp = side(P), sq = side(Q);
    if (sp >= 0) out.push(P);
    if ((sp >= 0) !== (sq >= 0)) { const t = sp / (sp - sq); out.push([P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t]); }
  });
  return out;
};
/** LS-DRIVER-MIRROR (W5.2 S5): CAM-MIRROR at shot progress `t`, the eye state blend, the global frame (garland phase), the swing. */
type MirrorLookDef = {shot: Parameters<typeof camMirror>[0]; t: number; eyes: [MirrorEyes, MirrorEyes?, number?]; frame: number; swing?: number};
export type Look = {/** W5.2 B03-SH01: a soft cross from a cab look to a gut-board look at opacity `u`. */ dissolve?: {to: Look; u: number}; paper: string; caption?: string; label?: boolean; gut?: GutState; taxi?: TaxiLook; street?: StreetLookDef; mirror?: MirrorLookDef};

/** B03-SH03 end state ("ก็มีสัญญาณวิ่งไปบอกลำไส้ใหญ่"): lever down, dispatcher still on the handle, spark on the wire, bell ringing, the colon
 * squeezing on its descending side; coffee in the stomach; no parcel (it appears only in B03-SH04). */
const SH03 = {colonLit: 1, lever: -20, spark: 0.62, bell: 10, squeeze: colonUAtBell(), dispatcher: 'yank' as const}; // squeeze pinches level with the bell (viewer check r1)
const K15 = 'ก็มีสัญญาณวิ่งไปบอกลำไส้ใหญ่';
const K01 = 'ทำไมกินกาแฟแล้วปวดอึ…';
const K05 = 'นนท์ ซื้อกาแฟดำเย็น';
const K10 = 'ร้อยแปดสิบครับ';
const K11A = 'รถผมเพิ่งล้างนะครับ';
const K16A = 'เมื่อวานกินอะไรมาครับ';
const CD_CAM = {pivot: [-2.95, 1.55, -3.0] as [number, number, number], yaw: 0, r: 2.55, eye: 1.2, pitch: 6, f: 1000, hy: 900};
/** NON-WALK (B02-SH01): normal skin, a small pleased smile, eyes on the taxi; mid-stride from the café door (-22.0, -4.4) toward the
 *  rear-left door (-23.6, -2.3), heading for the kerb (-0.35, 0.94): turned a little further than the straight line so the stride shows
 *  in profile from the T1 lens (at (-0.6, 0.8) the legs swing along the lens axis and read as standing, street-v5). */
const NON_WALK: WalkLook = {def: NON, at: [-23.0, 0.15, -2.6], facing: [-0.35, 0.94], view: 'right', walk: 0.25, face: 'happy', faceState: {mouth: 'flat'}};
const STREET_T1 = {pivot: [-23.6, 0.95, -2.4] as [number, number, number], yaw: 104, r: 4.3, eye: 1.4, pitch: -3, f: 1350, hy: 860};
/** NON-SIT, frame 0: pale-sick skin, worried brows, wide eyes on the lens, a tight polite smile, sweat beads, faint under-eye shadow. */
const NON_SIT0: NonLook = {def: NON_PALE, face: 'worried', faceState: {eyes: 'wide', mouth: 'wavy', look: [-0.2, 0], sweat: true, bags: 0.45}};
// S6 side staging (Oₜ, BOARD-R5 profile anchors): cup rest (RIGHT, near) (+0.04, 0.84, -0.26), belly (LEFT, far) (-0.05, 0.80, -0.40),
// stomach (-0.05, 0.92, -0.40); LEFT hand resting low at his far side below the frame (`lHang`). RIGHT elbow down and back by the ribs for
// the low cup (hand-drawing 8.7), down and forward for the toast. NON-LEAN = the card and both hand targets translated by NON_LEAN_SIDE.
const SIDE_CUP: V3 = [0.04, 0.84, -0.26], SIDE_BELLY: V3 = [-0.05, 0.8, -0.4], SIDE_STOMACH: V3 = [-0.05, 0.92, -0.4], SIDE_HANG: V3 = [-0.1, 0.56, -0.47];
const R_LOW: V3 = [-0.45, -1, 0.05], L_LOW: V3 = [-0.6, -0.8, -0.3];
const leanT = (v: V3): V3 => [v[0] + NON_LEAN_SIDE[0], v[1] + NON_LEAN_SIDE[1], v[2] + NON_LEAN_SIDE[2]];
// the lean's LEFT arm is out of frame (SB03 option): the NON key's camera stands behind his shoulder line, so the profile card cannot hide
// a far arm bent to the belly (its elbow showed past his back, s6-r3/r4); it hangs straight down behind the torso to the seat instead
const SIDE_LEAN_RIG = {side: true, lean: 1, cupGrip: leanT([0.04, 0.8, -0.26]), lHang: leanT([-0.15, 0.56, -0.47]), rPole: R_LOW, lPole: [-0.1, -1, -0.2] as V3};
const side = (shot: SideShot, local: number, caption: string | undefined, non: NonLook, rig: Parameters<typeof nonRig>[2], extra: Partial<TaxiLook> = {}): Look =>
  ({paper: CAB.trim, caption, label: true, taxi: {cam: {}, yc: camSide(shot, local), non: {...non, legs: false}, rig, ...extra}});
const SIDE_STILLS: Record<string, Look> = {
  // B02-SH02: local 0 cup at the rest, LEFT hand low out of frame; local 46 the freeze: card up 0.02 m (the clench), LEFT hand on the belly
  'B02-SH02-L0': side('B02-SH02', 0, 'จิบไปสองอึก…', {def: NON, face: 'happy', faceState: {mouth: 'flat'}}, {side: true, cupGrip: SIDE_CUP, lHang: SIDE_HANG, rPole: R_LOW}),
  'B02-SH02-L46': side('B02-SH02', 46, 'ท้องขอเรียกประชุมด่วนก่อน', {def: NON_PALE, face: 'worried', faceState: {eyes: 'wide', mouth: 'wavy', look: [0.3, 0.9], sweat: true}}, {side: true, lift: 0.02, cupGrip: SIDE_CUP, belly: SIDE_BELLY, rPole: R_LOW, lPole: L_LOW}),
  // B04-SH03 (pivot variant): local 64 the self-toast at cheek height (wink), local 150 the belly pats' rest, soft smile
  'B04-SH03-L64': side('B04-SH03', 64, 'ไม่มีปัญหา…', {def: NON, face: 'smug', faceState: {look: [1, 0]}}, {side: true, cupGrip: [0.08, 1.22, -0.24], lHang: SIDE_HANG, rPole: [0.35, -1, 0.1]}, {decaf: true}),
  'B04-SH03-L150': side('B04-SH03', 150, 'คุยกันดี ๆ นะ', {def: NON, face: 'happy', faceState: {mouth: 'talk', look: [0.3, 1]}}, {side: true, cupGrip: SIDE_CUP, belly: SIDE_BELLY, rPole: R_LOW, lPole: L_LOW}, {decaf: true}),
  // B02-SH04: local 9 the BOX key (`180` lights; Non out of frame right), local 40 the NON key after the pan (box `179`, off screen)
  'B02-SH04-L9': side('B02-SH04', 9, K10, NON_SIT0, SIDE_LEAN_RIG, {countdown: 180}),
  'B02-SH04-L40': side('B02-SH04', 40, K10, {...NON_SIT0, faceState: {...NON_SIT0.faceState, look: [1, 0]}}, SIDE_LEAN_RIG, {countdown: 179}),
  // B03-SH01: local 22 and 44, the LEFT hand on the stomach (climb done at local 12), the pan and the fast zoom onto it
  'B03-SH01-L22': side('B03-SH01', 22, 'บางคน กินกาแฟไปแค่สี่นาที', {...NON_SIT0, faceState: {...NON_SIT0.faceState, look: [0.3, 1]}}, {side: true, cupGrip: SIDE_CUP, belly: SIDE_STOMACH, rPole: R_LOW, lPole: L_LOW}),
  'B03-SH01-L44': side('B03-SH01', 44, 'บางคน กินกาแฟไปแค่สี่นาที', {...NON_SIT0, faceState: {...NON_SIT0.faceState, look: [0.3, 1]}}, {side: true, cupGrip: SIDE_CUP, belly: SIDE_STOMACH, rPole: R_LOW, lPole: L_LOW}),
};
export const LOOK_DEFS: Record<string, Look> = {
  // Thumbnails (draft grade: flat washes, no texture or haustra hatching), each a different framing or light balance.
  'LF-GUT-T1': {paper: GUT_NAVY.field, caption: K15, gut: {...SH03, draft: true, win: {cx: 560, cy: 720, zoom: 1.25}}},
  'LF-GUT-T2': {paper: GUT_PAPER.field, caption: K15, gut: {...SH03, draft: true, pal: GUT_PAPER, win: {cx: 560, cy: 720, zoom: 1.25}}},
  'LF-GUT-T3': {paper: GUT_NAVY.field, caption: K15, gut: {...SH03, draft: true, win: {cx: 640, cy: 640, zoom: 1.6}}},
  // Finished look frame from the brief's design (T1 framing); repainted from the viewer check's pick if it is not T1.
  'LF-GUT': {paper: GUT_NAVY.field, caption: K15, gut: {...SH03, win: {cx: 560, cy: 720, zoom: 1.25}}},
  // LF-TAXI, B01-SH01 local 0 (K01 on screen, label off: B01 is outside story time). Non pale and sweating, wide eyes and a held polite
  // smile, looking at the lens; the cup almost full (a finger below the lid). T1 the brief's CAM-FRONT; T2 the same lens a value step
  // darker in the cab (the window carries the light); T3 closer and turned further to his right (more three-quarter, r 0.72, yaw -68).
  'LF-TAXI-T1': {paper: CAB.trim, caption: K01, label: false, taxi: {cam: {}, non: NON_SIT0}},
  'LF-TAXI-T2': {paper: CAB.trim, caption: K01, label: false, taxi: {cam: {}, dim: 0.8, non: NON_SIT0}},
  'LF-TAXI-T3': {paper: CAB.trim, caption: K01, label: false, taxi: {cam: {yaw: -68, r: 0.72}, non: NON_SIT0}},
  // Finished LF-TAXI, waist-up (user, 28 Nov 2026, "ครึ่งตัว", after look r2's seated thighs read flat): the T3 lens zoomed
  // 1.6x (CAM_FRONT_WU: head top ≈ y 70, shirt hem ≈ y 1830, thighs and knees below the frame; film-brief R3). The cup is held lower, in
  // front of his stomach (grip 0.06 m nearer him, y 0.95 -> 0.84 m, elbow pole down by the ribs [0.25, -1, 0.08] so the low cup does not splay the elbow out of frame; belly hand 0.02 m up, 0.04 m to his left, clear of the cup), so face above and both hands below the caption band; the band crosses the chest and tie.
  // W5.2 S2 (Boss): the rig defaults are now the BOARD-R4 front-lens grip (0.21, 0.80, -0.26), belly (0.13, 0.78, -0.45) and pole.
  'LF-TAXI': {paper: CAB.trim, caption: K01, label: false, taxi: {cam: CAM_FRONT_WU, non: {...NON_SIT0, legs: false}}},
  // W5.2 S3 lens stills (Boss, 29 Nov 2026): each lens at its start and end, Non SIT or LEAN as the board's front lens table.
  'LS-WU-SHORT-END': {paper: CAB.trim, caption: K01, label: false, taxi: {cam: {}, yc: camFrontWu(1, 'short'), non: {...NON_SIT0, legs: false}}},
  'LS-WU-LONG-END': {paper: CAB.trim, caption: K01, label: false, taxi: {cam: {}, yc: camFrontWu(1, 'long'), non: {...NON_SIT0, legs: false}}},
  'LS-LEAN-START': {paper: CAB.trim, caption: K10, label: true, taxi: {cam: {}, yc: lensAt(CAM_FRONT_LEAN, 0), non: {...NON_SIT0, legs: false}}},
  'LS-LEAN-END': {paper: CAB.trim, caption: K10, label: true, taxi: {cam: {}, yc: lensAt(CAM_FRONT_LEAN, 1), non: {...NON_SIT0, legs: false}, rig: {lean: 1}}},
  'LS-CLOSE-START': {paper: CAB.trim, caption: K10, label: true, taxi: {cam: {}, yc: lensAt(CAM_FRONT_CLOSE, 0), non: {...NON_SIT0, legs: false}, rig: {lean: 1}}},
  'LS-CLOSE-END': {paper: CAB.trim, caption: K10, label: true, taxi: {cam: {}, yc: lensAt(CAM_FRONT_CLOSE, 1), non: {...NON_SIT0, legs: false}, rig: {lean: 1}}},
  // W5.2 S6 side-lens stills (Boss, 29 Nov 2026; BOARD-R5 "Side lens set", waist-up, no legs: SB01-SB07). R4's LS-SIDE / LS-SIDE-LEAN
  // and their seated profile legs are retired. Shot stills are named <shot>-L<local>; the camera is `camSide(shot, local)`.
  ...SIDE_STILLS,
  // CK-WINDOW: B02-SH04 on the CAM-SIDE-LEAN-WU BOX key (the pan reveal) with the box in the kerb-side glass (SP52-2); `-PLATE` stills
  // drop Non: local 0 blank, local 9 `180` (global 482), local 21 `180` (the last BOX-key frame before the pan).
  'CK-WINDOW-PLATE-0': {paper: CAB.trim, caption: K10, label: true, taxi: {cam: {}, yc: camSide('B02-SH04', 0), countdown: null, non: null}},
  'CK-WINDOW-PLATE-9': {paper: CAB.trim, caption: K10, label: true, taxi: {cam: {}, yc: camSide('B02-SH04', 9), countdown: 180, non: null}},
  // LS-DRIVER-MIRROR, the four eye states (SP52-5): road (B02-SH05a local 0), at us (B02-SH05a local 24), brow up (B03-SH03a local 40,
  // garland ±1°), down at the seat (B05-SH02a local 20, garland still, no caption: the hold).
  'LS-DRIVER-MIRROR-ROAD': {paper: CAB.liningShade, caption: K11A, label: true, mirror: {shot: 'B02-SH05a', t: 0, eyes: ['road'], frame: 605}},
  'LS-DRIVER-MIRROR-US': {paper: CAB.liningShade, caption: K11A, label: true, mirror: {shot: 'B02-SH05a', t: 24 / 57, eyes: ['us'], frame: 629}},
  'LS-DRIVER-MIRROR-BROW': {paper: CAB.liningShade, caption: K16A, label: true, mirror: {shot: 'B03-SH03a', t: 40 / 75, eyes: ['browUp'], frame: 954, swing: 1}},
  'LS-DRIVER-MIRROR-SEAT': {paper: CAB.liningShade, label: true, mirror: {shot: 'B05-SH02a', t: 20 / 29, eyes: ['seat'], frame: 1859, swing: 0}},
  'LS-CUP-START': {paper: CAB.trim, caption: K01, label: false, taxi: {cam: {}, yc: lensAt(CAM_CUP, 0), non: {...NON_SIT0, legs: false}}},
  'LS-CUP-END': {paper: CAB.trim, caption: K01, label: false, taxi: {cam: {}, yc: lensAt(CAM_CUP, 1), non: {...NON_SIT0, legs: false}}},
  // LF-STREET, B02-SH01 on "ดำเย็น" (K05): the taxi has just stopped at the kerb, Non (normal skin, bright, in a hurry) mid-walk from the
  // café door toward its rear-left door, the cup in his RIGHT mitten, the bag on his LEFT shoulder; label on. All three lenses stand on the
  // footpath so Non is always nearer than the taxi (the board's CAM-KERB numbers put the lens in the lane, 1.6 m ahead of the taxi's
  // bumper: the bonnet would cover him). T1 behind the taxi looking +x (café left, taxi right, the junction far); T2 ahead looking back
  // -x (taxi front three-quarter left, café right); T3 the T1 side from a raised lens (more street, the whole taxi).
  'LF-STREET-T1': {paper: STREET.skyLow, caption: K05, street: {cam: STREET_T1, non: NON_WALK}},
  'LF-STREET-T2': {paper: STREET.skyLow, caption: K05, street: {cam: {pivot: [-23.2, 0.95, -3.0], yaw: -105, r: 3.4, eye: 1.4, pitch: -3, f: 1050, hy: 760}, non: {...NON_WALK, view: 'left'}}},
  'LF-STREET-T3': {paper: STREET.skyLow, caption: K05, street: {cam: {pivot: [-23.6, 0.9, -2.6], yaw: 108, r: 4.4, eye: 2.5, pitch: -14, f: 1050, hy: 700}, non: NON_WALK}},
  'LF-STREET': {paper: STREET.skyLow, caption: K05, street: {cam: STREET_T1, non: NON_WALK}},
  // LS-COUNTDOWN: the box on its pole from Non's seat height where the taxi stands at the stop line (lens at Oₛ (-2.95, 1.2, -0.45),
  // yaw 0 looks -z at the pole 2.55 m away; no taxi drawn, the lens stands in it). Blank (B02-SH03 end), 180 (L06), a lower count.
  'LS-COUNTDOWN-BLANK': {paper: STREET.skyLow, caption: K10, street: {cam: CD_CAM, taxi: null, countdown: null}},
  'LS-COUNTDOWN-180': {paper: STREET.skyLow, caption: K10, street: {cam: CD_CAM, taxi: null, countdown: 180}},
  'LS-COUNTDOWN-147': {paper: STREET.skyLow, caption: K10, street: {cam: CD_CAM, taxi: null, countdown: 147}},
};

const Painted = ({look, cam}: {look: Look; cam?: YCam}) => {
  const fn = useCallback(({brush, frame: f}: PaintContext) => {
    const p = makePainter(brush, {t: 0, frame: f, seedBase: 52000, fade: look.paper});
    if (look.gut) paintGutBoard(p, look.gut);
    if (look.taxi && cam) {
      paintCabBack(p, cam, {dim: look.taxi.dim, countdown: look.taxi.countdown, lamp: look.taxi.lamp, slide: look.taxi.slide, bag: look.taxi.bag});
      const rig = look.taxi.non && nonRig(cam, look.taxi.non.def, look.taxi.rig);
      // EP52 legs pass: the 3D legs only while they are in the frame; after that the old waist-up path, unchanged
      const legs3d = rig && look.taxi.non && look.taxi.legs3d && trialLegsVisible(cam, look.taxi.non.def, rig.hip, look.taxi.legs3d) ? look.taxi.legs3d : undefined;
      if (look.taxi.handBag?.rest) paintBagSeatShadow(p, cam, look.taxi.handBag.at);
      if (rig && look.taxi.non) {
        if (legs3d) paintTrialSeatShadow(p, cam, rig.hip);
        const a = paintNonSeated(legs3d ? clipPoly(p, trialAboveBelt(cam, look.taxi.non.def, rig.hip)) : p, cam, look.taxi.non, rig), {drain, bead} = look.taxi;
        if (legs3d) {
          // LEGS-TRIAL: the 3D legs over the body (thighs come toward the lens), then both sleeves again over the lap (forearms are above it)
          paintTrialLegs(p, cam, look.taxi.non.def, rig.hip, legs3d);
          for (const q of [...sleeveQuads(cam, rig.r), ...sleeveQuads(cam, rig.l)]) paintNonSeated(clipPoly(p, q), cam, {...look.taxi.non, legs: false}, rig);
        }
        for (const d of (a && drain) || []) {
          if (!a || d.v <= 0) continue;
          const y = a.headTop + d.v * (a.chin - a.headTop);
          paintNonSeated(clipPoly(p, [[-100, -100], [1180, -100], [1180, y], [-100, y]]), cam, {...look.taxi.non, def: d.def}, rig);
        }
        if (a && bead !== undefined) {
          const K = a.chin - a.headTop, x = a.head[0] + 0.33 * K, y = a.headTop + 0.56 * K + bead;
          const drop: [number, number][] = [[x, y - 26], [x + 9, y - 8], [x + 12, y + 3], [x + 7, y + 11], [x, y + 13], [x - 7, y + 11], [x - 12, y + 3], [x - 9, y - 8]];
          hardFill(p, 52990, '#cfeaf7', drop);
          inkLine(p, 52991, drop, {closed: true, color: '#4f87a8', weight: 1.6});
          hardFill(p, 52992, '#ffffff', [[x - 6, y - 2], [x - 2, y - 4], [x - 3, y + 5], [x - 6, y + 4]]);
        }
      }
      if (rig && look.taxi.handBag && look.taxi.non) {
        paintHandBag(p, cam, rig, look.taxi.handBag);
        // EP52 F01: the arm that carries the bag stays over it (sleeve into the wrist): the figure again, clipped to that sleeve
        if (look.taxi.rig?.lGrip) for (const q of sleeveQuads(cam, rig.l)) paintNonSeated(clipPoly(p, q), cam, look.taxi.non, rig);
      }
    }
    if (look.mirror && cam) {
      const [a, b, u] = look.mirror.eyes;
      paintMirrorShot(p, cam, {face: mirrorFace(a, b, u), frame: look.mirror.frame, swing: look.mirror.swing, t: openEyesT(PEOPLE['man-crop'].seed)});
    }
    if (look.street && cam) {
      paintStreetSet(p, cam, {taxi: look.street.taxi, countdown: look.street.countdown});
      const door = look.street.door ?? 0;
      if (door > 0.5) paintDoorOpening(p, cam, 52950);
      if (look.street.non) {
        // ducking in: the figure shows only through the opening and above its sill line (the car body hides the rest)
        // EP52 F02: the figure shows through the opening and everywhere above the screen line of the window top (hinge and rear points),
        // so no vertical edge ever cuts his head (two convex clips that only share that line)
        const op = doorOpening(cam);
        if (look.street.inDoor && op.length >= 4) {
          // EP52 legs pass (draft fault: lower leg, shoe and shadow went in one frame at local 64): the dividing line can sit `inDoorDrop` px
          // below the window-top line, so the figure is whole above it and only the opening shows below; the line rises to 0 over frames
          const drop = look.street.inDoorDrop ?? 0;
          const [h, r] = [op[op.length - 1], op[op.length - 2]], at = (x: number): [number, number] => [x, h[1] + drop + ((r[1] - h[1]) * (x - h[0])) / (r[0] - h[0] || 1)];
          const fl = look.street.inDoorFloor ? doorBottomLine(cam, door) : null;
          const lineAt = (x: number): [number, number] => (fl ? [x, fl[0][1] + ((fl[1][1] - fl[0][1]) * (x - fl[0][0])) / (fl[1][0] - fl[0][0] || 1)] : at(x));
          const [a, b] = fl ? [lineAt(-3000), lineAt(4000)] : [at(-3000), at(4000)];
          paintNonWalking(clipPoly(p, [a, b, [4000, -4000], [-3000, -4000]]), cam, look.street.non);
          const below = drop > 0 || fl ? clipBelow(op, a, b) : op;
          if (below.length > 2) paintNonWalking(clipPoly(p, below), cam, look.street.non);
        } else paintNonWalking(p, cam, look.street.non);
      }
      paintTaxiDoor(p, cam, door, 52960);
    }
  }, [look, cam]);
  // W5.2 B03-SH01: the dissolve is the canvas's own second layer (one shared WebGL canvas per page: never a second BrushCanvas)
  const to = look.dissolve && look.dissolve.u > 0 ? look.dissolve : undefined;
  const toPaint = useCallback(({brush, frame: f}: PaintContext) => {
    if (to?.to.gut) paintGutBoard(makePainter(brush, {t: 0, frame: f, seedBase: 52000, fade: to.to.paper}), to.to.gut);
  }, [to]);
  return <BrushCanvas paint={fn} paper={look.paper} layer={to && {paint: toPaint, opacity: to.u, paper: to.to.paper}} />;
};

/** Screen quads along an arm's two segments (shoulder → elbow → wrist), the sleeve's own width. */
const sleeveQuads = (cam: YCam, a: NonNullable<ReturnType<typeof nonRig>>['l']): [number, number][][] =>
  ([[a.S, a.E], [a.E, a.hand.wrist]] as [V3, V3][]).flatMap(([u, v]) => {
    const p = camPoint(cam, u), q = camPoint(cam, v); if (!p || !q) return [];
    const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1, wp = camUnit(cam, u) * 0.03, wq = camUnit(cam, v) * 0.03;
    const nx = -dy / l, ny = dx / l;
    return [[[p[0] + nx * wp, p[1] + ny * wp], [q[0] + nx * wq, q[1] + ny * wq], [q[0] - nx * wq, q[1] - ny * wq], [p[0] - nx * wp, p[1] - ny * wp]] as [number, number][]];
  });

/** The laptop bag in his LEFT hand (B02-SH01a, EP52 F01): 0.36 x 0.26 m facing the lens round `at`, corners rounded 0.04 m, a flap over the
 *  top 40 % with a lit strip and one buckle; an inked strap band 0.025 m wide from the fist to both top corners (and to the LEFT shoulder
 *  while the strap is still on it). */
const paintHandBag = (p: ReturnType<typeof makePainter>, cam: YCam, rig: NonNullable<ReturnType<typeof nonRig>>, b: NonNullable<TaxiLook['handBag']>) => {
  const [x, y, z] = b.at, P = (dz: number, dy: number): V3 => [x, y + dy, z + dz];
  const W = 0.18, H = 0.13, R = 0.04;
  // rounded rectangle in the bag's plane, between heights y0 and y1 (corner radius only at the ends that are asked for)
  const rect = (z0: number, y0: number, z1: number, y1: number, rb: number, rt: number): V3[] => {
    const arc = (cz: number, cy: number, r: number, from: number) => (r ? [0, 1, 2, 3].map((i) => { const a = (from + i * 30) * (Math.PI / 180); return P(cz + r * Math.cos(a), cy + r * Math.sin(a)); }) : [P(cz, cy)]);
    return [...arc(z0 + rb, y0 + rb, rb, 180), ...arc(z1 - rb, y0 + rb, rb, 270), ...arc(z1 - rt, y1 - rt, rt, 0), ...arc(z0 + rt, y1 - rt, rt, 90)];
  };
  const shape = (seed: number, col: string, pts: V3[], weight = 3) => {
    const q = camPoly(cam, pts); if (q.length < 3) return;
    hardFill(p, seed, col, q); if (weight) inkLine(p, seed + 1, q, {closed: true, color: '#1e1712', weight, curve: 0});
  };
  const band = (seed: number, a: V3, c: V3) => {
    const dy = c[1] - a[1], dz = c[2] - a[2], l = Math.hypot(dy, dz) || 1, ny = (-dz / l) * 0.0125, nz = (dy / l) * 0.0125;
    shape(seed, '#4a3a30', [[a[0], a[1] + ny, a[2] + nz], [c[0], c[1] + ny, c[2] + nz], [c[0], c[1] - ny, c[2] - nz], [a[0], a[1] - ny, a[2] - nz]]);
  };
  const corners = [P(-W + R, H - 0.008), P(W - R, H - 0.008)];
  const from = b.fist ?? (b.strapOff ? (b.loose ? P(0, H + 0.1) : rig.l.hand.wrist) : rig.l.S);
  if (!b.strapOff) band(52970, rig.l.S, from);
  corners.forEach((c, i) => band(52972 + i * 2, from, c));
  shape(52980, '#4a3a30', rect(-W, -H, W, H, R, R));
  const flapY = H - 0.4 * 2 * H;
  shape(52982, '#5a4638', rect(-W, flapY, W, H, 0.012, R));
  shape(52984, '#6b5546', rect(-W + 0.025, H - 0.056, W - 0.025, H - 0.006, 0.012, 0.025), 0);
  shape(52986, '#c9a35a', rect(-0.022, flapY - 0.016, 0.022, flapY + 0.024, 0.006, 0.006));
};

const TaxiHands = ({look, cam}: {look: TaxiLook; cam: YCam}) => {
  const rig = useMemo(() => (look.non ? nonRig(cam, look.non.def, look.rig) : null), [cam, look]);
  if (!rig) return null;
  return <CupHands52 cam={cam} cup={{...rig.cup, level: look.cupLevel ?? 0.86, decaf: look.decaf, wobble: look.wobble}}
    arms={[{hand: rig.r.hand, elbow: rig.r.E, handOnly: true}, {hand: rig.l.hand, elbow: rig.l.E, handOnly: true}]} />;
};

/** The look's camera (cab lens, mirror lens or street orbit). */
export const camOfLook = (look: Look): YCam | undefined => (look.taxi ? look.taxi.yc ?? camFront(look.taxi.cam) : look.mirror ? camMirror(look.mirror.shot, look.mirror.t) : look.street ? camStreet(look.street.cam) : undefined);
/** The picture of one look, no caption or chrome: painted canvas, the 3D cup and hands, light Grain. Shared by the stills and the shot
 *  compositions (`shots-index.tsx`). */
export const LookPicture = ({look}: {look: Look}) => {
  const cam = useMemo(() => camOfLook(look), [look]);
  return <>
    <Painted look={look} cam={cam} />
    {look.taxi && cam && <AbsoluteFill style={{opacity: 1 - (look.dissolve?.u ?? 0)}}><TaxiHands look={look.taxi} cam={cam} /></AbsoluteFill>}
    {look.gut?.decafTag && <DecafTag gut={look.gut} />}
    <Grain opacity={0.05} />
  </>;
};
/** The word on the floating DECAF tag of the gut board (B04-SH05), set over the painted white card (the brush cannot set type). */
const DecafTag = ({gut}: {gut: GutState}) => {
  const [x, y] = boardToScreen(gut.win)(DECAF_TAG);
  return <div style={{position: 'absolute', left: x - 200, top: y - 100, width: 400, height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: 'Arial, Helvetica, sans-serif', fontWeight: 900, fontSize: 25 * gut.win.zoom, color: '#2a1c14'}}>DECAF</div>;
};

const Still = ({id}: {id: string}) => {
  const look = LOOK_DEFS[id];
  const cam = useMemo(() => camOfLook(look), [look]);
  const props = getInputProps() as {caption?: boolean; guides?: boolean};
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#2f4a2a')};
  return (
    <AbsoluteFill style={{background: look.paper}}>
      <Painted look={look} cam={cam} />
      {look.taxi && cam && <TaxiHands look={look.taxi} cam={cam} />}
      <Grain opacity={0.05} />
      {props.caption !== false && <>
        {look.caption && <Subtitles text={look.caption} style={{preset: 'outline', bottomEdgeY: CAPTION_BOTTOM, scale: 1.4, ...CAPTION_OUTLINE}} />}
        <span lang="th" style={{position: 'absolute', top: 128, left: 120, ...lab}}>{defaultChrome.channelLabel}</span>
        {look.label !== false && <span lang="th" style={{position: 'absolute', top: 158, left: 120, ...lab}}>{STORY_LABEL}</span>}
      </>}
      {props.guides && <div style={{position: 'absolute', left: 0, right: 0, top: 1090, height: 254, borderTop: '2px dashed rgba(255,255,255,0.8)', borderBottom: '2px dashed rgba(255,255,255,0.8)'}} />}
    </AbsoluteFill>
  );
};

export const LOOKS = Object.fromEntries(Object.keys(LOOK_DEFS).map((id) => [id, () => <Still id={id} />])) as Record<string, () => ReactNode>;
