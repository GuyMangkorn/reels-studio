import type {ReactNode} from 'react';
import {byAnchor, EASE} from '../../photo/kit/camera';
import {GooglyEyes, type EyeMood} from '../../photo/kit/GooglyEyes';
import {photoView, type PhotoView} from '../../photo/kit/manifest';
import {PhotoAnimal} from '../../photo/kit/PhotoAnimal';
import {TalkingMouth} from '../../photo/kit/TalkingMouth';
import L01 from './mouth-L01.json';
import L03 from './mouth-L03.json';
import L05 from './mouth-L05.json';
import L09 from './mouth-L09.json';
import L15 from './mouth-L15.json';
import L17 from './mouth-L17.json';
import L19 from './mouth-L19.json';

/**
 * NAT-EP02 rig for the hard batch (Boss W5.2, 4 Dec 2026): wombat views, placement helpers, per-eye googlies with the TalkingMouth driver
 * (scene sheets NAT-EP02-SHEETS-R1 "TalkingMouth"). Every function is a pure function of the shot-local frame `l` or the composition frame `g`.
 */
export const FRONT = photoView('wombat', 'front');
export const TQL = photoView('wombat', '3q-L');
export const SIDE = photoView('wombat', 'side-L');
/** `wombat-dig` side-L (B06-SH03 only; generated from written anatomy, no digging reference photo). */
export const DIGV = photoView('wombat-dig', 'side-L');
const midOf = (v: PhotoView) => ({x: v.eyes.reduce((s, e) => s + e.x, 0) / v.eyes.length, y: v.eyes.reduce((s, e) => s + e.y, 0) / v.eyes.length});
export const FRONT_MID = midOf(FRONT);

export type Look = {x: number; y: number};
export const clamp01 = (u: number) => Math.min(1, Math.max(0, u));
/** 0..1 ramp over [a, b) with an ease. */
export const ramp = (l: number, a: number, b: number, ease: keyof typeof EASE = 'linear') => EASE[ease](clamp01((l - a) / Math.max(1, b - a)));
export const mixHex = (a: string, b: string, u: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * u).toString(16).padStart(2, '0')).join('');
};

/** Placement of `wombat front` by the eye-mid anchor: the sheets' "front s, eye-mid (x, y)". */
export const placeFront = (s: number, eyeX: number, eyeY: number) => byAnchor(FRONT, s, FRONT_MID, eyeX, eyeY);
/** `3q-L` at s 0.316 by its left edge x and floor y (B03-SH01 / B06-SH02: left 120, floor 1500). */
export const TQL_S = 0.316;
export const TQL_LEFT = 120, TQL_FLOOR = 1500;
export const placeTql = {x: TQL_LEFT + (TQL.w / 2) * TQL_S, floorY: TQL_FLOOR, width: TQL.w * TQL_S};
/** PNG px of a 3q-L point -> stage px (camera 1, before idle). */
export const tqlToStage = (p: {x: number; y: number}) => ({x: TQL_LEFT + p.x * TQL_S, y: TQL_FLOOR - (TQL.ground_y - p.y) * TQL_S});
export const placeDig = (s: number, eyeX: number, eyeY: number) => byAnchor(DIGV, s, DIGV.eyes[0], eyeX, eyeY);
export const placeSide = (s: number, eyeX: number, eyeY: number) => byAnchor(SIDE, s, SIDE.eyes[0], eyeX, eyeY);

/**
 * 3q-L googly scales (fixlist round 1 #1, 4 Dec 2026): the manifest eye radii are 14 (far, partly occluded) and 28 (near), so one scale k gave a far eye of 0.50 of the near eye.
 * The googlies are a sticker layer and read as a pair: the far eye is drawn at 0.875 of the near eye's radius (far k = k x 1.75).
 */
export const TQL_FAR_RATIO = 0.875;
export const tqlScales = (k: number): [number, number] => [(k * TQL_FAR_RATIO * TQL.eyes[1].r) / TQL.eyes[0].r, k];

/**
 * Side-L walk (fixlist round 1 #4): whole-cutout transform only, pure function of the shot-local frame `l`. Step rate 4 Hz (as before);
 * lift 0..`lift` px per step (feet touch the ground line at each contact, never below it), waddle roll +-`roll` deg at half the step rate,
 * head nod +-`nod` deg at the step rate (whole-image rotation about the ground point), forward/back sway +-`sway` px at half the step rate.
 * Before: stepBob amplitude 1.25 px (2.5 px peak to peak), no roll, nod or sway.
 */
export const WALK = {hz: 4, lift: 3.5, roll: 0.6, nod: 0.3, sway: 2.5};
export const walkPose = (l: number, k = 1, w = WALK, fps = 30) => {
  const ph = (2 * Math.PI * w.hz * l) / fps;
  return {
    dy: -w.lift * k * 0.5 * (1 - Math.cos(ph)),
    dx: w.sway * k * Math.sin(ph / 2 + 0.6),
    rot: k * (w.roll * Math.sin(ph / 2) + w.nod * Math.sin(ph - 0.9)),
  };
};

/** 3q-L mouth (spike result, 4 Dec 2026): the sheet's scale 1.6 hung over the muzzle edge on the dark burrow, so scale 1.3 and a +20 PNG px shift toward the face (0.09 x anchor w, inside the 0.1 glue limit). */
export const TQL_MOUTH = {scale: 1.3, dx: 20};

/** Per-line mouth envelopes (`scripts/mouth-envelope.mjs` from out/nat-ep02/lines/Lxx.wav). */
export const ENVELOPES = {L01, L03, L05, L09, L15, L17, L19} as const;
export type LineId = keyof typeof ENVELOPES;
/** Mouth drive on composition frame g for a line whose file starts at composition frame `fileOn`; open x 0.8 (sheets); closed outside the file or from `until`. */
export const mouthDrive = (line: LineId, fileOn: number, g: number, scale: number, until = Infinity, dx = 0) => {
  const e = ENVELOPES[line], i = g - fileOn;
  const on = i >= 0 && i < e.frames && g < until;
  return {open: on ? e.open[i] * 0.8 : 0, tone: on ? e.tone[i] : 0, stress: on ? e.stress[i] : 0, scale, dx};
};
export type MouthDrive = ReturnType<typeof mouthDrive>;

/** Per-eye googlies (one `GooglyEyes` per real eye so each has its own look) plus the optional TalkingMouth, in the view's PNG space (PhotoAnimal `front` slot). */
export const FaceRig = ({v, looks, mood, scale, blink, blinkFrames, mouth}: {
  v: PhotoView; looks: readonly Look[]; mood: EyeMood; scale: number | readonly number[]; blink?: number[]; blinkFrames?: number; mouth?: MouthDrive;
}) => <svg style={{position: 'absolute', inset: 0, overflow: 'visible'}} width={v.w} height={v.h} viewBox={`0 0 ${v.w} ${v.h}`}>
  {mouth && v.mouth ? <TalkingMouth mouth={{...v.mouth, x: v.mouth.x + (mouth.dx ?? 0)}} open={mouth.open} tone={mouth.tone} stress={mouth.stress} scale={mouth.scale}/> : null}
  {v.eyes.map((e, i) => <GooglyEyes key={i} eyes={[e]} look={looks[Math.min(i, looks.length - 1)]} mood={mood} scale={typeof scale === 'number' ? scale : scale[i]} blink={blink} blinkFrames={blinkFrames}/>)}
</svg>;

/** Front wombat with per-eye googlies and an optional talking mouth. */
export const FrontWombat = ({s, eye, k, mood = 'normal', look = {x: 0, y: 0}, looks, mouth, blink, blinkFrames, shadow = false, children}: {
  s: number; eye: readonly [number, number]; k: number; mood?: EyeMood; look?: Look; looks?: readonly Look[]; mouth?: MouthDrive; blink?: number[]; blinkFrames?: number; shadow?: boolean; children?: ReactNode;
}) => <PhotoAnimal id="wombat" view="front" {...placeFront(s, eye[0], eye[1])} motions={['idle']} shadow={shadow} eyes={false}
  front={<FaceRig v={FRONT} looks={looks ?? [look, look]} mood={mood} scale={k} mouth={mouth} blink={blink} blinkFrames={blinkFrames}/>}>{children}</PhotoAnimal>;

/** Lerp between two looks. */
export const lerpLook = (a: Look, b: Look, u: number): Look => ({x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u});
