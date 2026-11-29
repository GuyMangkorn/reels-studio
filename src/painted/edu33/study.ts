// VD33-11/12 · B03-SH01 · Space S, in metres.
import {clamp01, makePainter, ring, rot, type Painter, type Pt} from '../kit/painter';
import type {PaintContext} from '../BrushCanvas';
import {ANIMALS, drawAnimal} from '../kit/animals';
import {BONE, drawFigure, shoulderPoint} from '../kit/cast';
import {hardFill, inkLine, washAt} from '../kit/draw';
import {EXPRESSIONS} from '../kit/expressions';
import {gestureHand} from '../kit/hand-gestures';
import {MACRO_TONES} from '../kit/hands';
import {paintHandMacro} from '../legacy/hands-paint';
import {PEOPLE} from '../kit/people';
import {poseFor} from '../kit/poses';
import type {V3} from '../kit/space';
import {WARDROBE} from '../kit/wardrobe';
import {flatCircle, paintBox, qx, qy, qz, wFill, wInk, wWash} from '../kit/world';
import {camPoint, camUnit, type YCam} from '../kit/ycam';

const DEG = Math.PI / 180;
export const STUDY_CAM: YCam = {x: -1.2, y: 1.1, z: 3, yaw: 12 * DEG, pitch: -10 * DEG, f: 1000, hy: 792, cx: -100};
export const STUDY_DOG_AT: V3 = [-0.6, 0, 0.3];
export const STUDY_OWNER_AT: V3 = [0.6, 0, 0.2];
// Separate the background figure from the owner's silhouette at Film's opening eye.
export const RESEARCHER_AT: V3 = [-0.31, 0, -1.4];
const TRIPOD_AT = -1.01;

const PIXIE = PEOPLE['woman-pixie'];
export const OWNER_A = {...PIXIE, outfit: {...PIXIE.outfit, shirt: '#657d84', sleeve: '#657d84', pants: '#bdc5c8'}};
export const RESEARCHER = {...PEOPLE['man-shaved'], outfit: WARDROBE.doctor};
export const STUDY_DOG_A = {...ANIMALS['dog-thai'], soft: true};

const SPIKY = PEOPLE['man-spiky'];
export const OWNER_B = {...SPIKY, outfit: {...SPIKY.outfit, shirt: '#897b80', sleeve: '#897b80', pants: '#a6a8ae'}};
export const STUDY_DOG_B = {...ANIMALS['dog-black-lab'], soft: true};

type StudySetOptions = {
  biscuit?: boolean;
  /** Door opening as a fraction of a 76 degree inward swing. */
  doorOpen?: number;
  variant?: 'A' | 'B';
};

export const paintStudySet = (p: Painter, c: YCam, {biscuit = true, doorOpen = 0, variant = 'A'}: StudySetOptions = {}) => {
  const mirrored = variant === 'B';
  wWash(p, c, 34101, '#d4dce0', 255, qy(2.7, -2, 2, -2, 3.1));
  wWash(p, c, 34102, '#c6d0d6', 255, qz(-2, -2, 2, 0, 2.7));
  wWash(p, c, 34103, '#bcc9d1', 255, qx(-2, 0, 2.7, -2, 3.1));
  wWash(p, c, 34104, '#b9c5cf', 255, qx(2, 0, 2.7, -2, 3.1));
  wWash(p, c, 34105, '#9aa3a8', 255, qy(0, -2, 2, -2, 3.1));
  wFill(p, c, 34106, '#a6b3bc', qz(-1.997, -2, 2, 0, 0.055));
  wFill(p, c, 34107, '#a6b3bc', qx(1.997, 0, 0.055, -2, 2));
  for (const [i, x] of [-1.35, 0.3, 1.45].entries()) {
    wFill(p, c, 34110 + i * 2, '#acbcc6', qy(2.695, x - 0.3, x + 0.3, -1.9, -0.75));
    wFill(p, c, 34111 + i * 2, '#eef3f6', qy(2.692, x - 0.27, x + 0.27, -1.875, -0.775));
  }
  for (let i = -3; i <= 3; i++) {
    // Offset the half-metre grid from the centre mark.
    const a = i * 0.5 + 0.25;
    wFill(p, c, 34125 + i, '#e3e8ea', qy(0.002, a - 0.008, a + 0.008, -2, 3.1));
  }
  for (let i = -4; i <= 5; i++) {
    const a = i * 0.5 + 0.25;
    wFill(p, c, 34135 + i, '#e3e8ea', qy(0.003, -2, 2, a - 0.008, a + 0.008));
  }
  paintStudyDoor(p, c, doorOpen, mirrored);

  for (const [i, [a, b]] of [[-0.125, 0.125], [0.125, -0.125]].entries()) {
    wFill(p, c, 34151 + i, '#f6f8f8',
      [[-0.125, 0.006, a - 0.024], [0.125, 0.006, b - 0.024], [0.125, 0.006, b + 0.024], [-0.125, 0.006, a + 0.024]]);
  }
  if (biscuit) paintStudyBiscuit(p, c);
};

const paintStudyDoor = (p: Painter, c: YCam, open: number, mirrored: boolean) => {
  const project = ([x, y, z]: V3): V3 => [mirrored ? -x : x, y, z];
  wFill(p, c, 34146, '#9eacb6', qz(-1.981, 0.77, 1.73, 0, 2.09).map(project));
  if (open > 0) wFill(p, c, 34145, '#73828d', qz(-1.979, 0.80, 1.70, 0.015, 2.05).map(project));
  const theta = clamp01(open) * 76 * DEG;
  const swing = ([x, y, z]: V3): V3 => {
    if (theta === 0) return project([x, y, z]);
    const offset = 1.70 - x;
    return project([1.70 - offset * Math.cos(theta), y, z + offset * Math.sin(theta)]);
  };
  wWash(p, c, 34147, '#b8c4ce', 255, qz(-1.976, 0.8, 1.7, 0.015, 2.05).map(swing));
  wFill(p, c, 34148, '#d9e1e5', qz(-1.969, 0.84, 1.04, 0.98, 1.01).map(swing));
  wFill(p, c, 34149, '#8b9ca8', qz(-1.968, 0.85, 1.03, 0.985, 1.005).map(swing));
};

export const paintStudyBiscuit = (p: Painter, c: YCam, [x, y, z]: V3 = [0, 0, 0]) => {
  if (y === 0) washAt(p, 34150, '#747575', 132, flatCircle(c, [x + 0.009, 0.008, z + 0.004], 0.065, 16), 0.12, 0.15);
  paintBox(p, c, 34160, {x0: x - 0.056, x1: x + 0.056, y0: y + 0.009, y1: y + 0.042, z0: z - 0.033, z1: z + 0.032}, '#c98a4a');
  const treat = camPoint(c, [x, y + 0.042, z]);
  if (!treat) return;
  for (const [i, [dx, dy]] of [[-9, 0], [0, -1], [9, 0]].entries()) {
    washAt(p, 34170 + i, '#8e5c34', 194, ring(treat[0] + dx, treat[1] + dy, 1.5, 1.05, 5), 0.10, 0.10);
  }
};

export const paintStudyContact = (p: Painter, c: YCam, at: V3, r: number, seed = 34180) =>
  washAt(p, seed, '#536370', 96, flatCircle(c, [at[0], 0.007, at[2]], r), 0.15, 0.18);

export const paintStudyTripod = (p: Painter, c: YCam) => {
  const tripodFeet: V3[] = [[TRIPOD_AT - 0.2, 0.009, -1.15], [TRIPOD_AT + 0.2, 0.009, -1.17], [TRIPOD_AT, 0.009, -1.56]];
  for (const [i, foot] of tripodFeet.entries()) {
    wInk(p, c, 34186 + i, [[TRIPOD_AT, 1.28, -1.38], foot], {weight: 4.2, color: '#4d5c67', closed: false});
  }
  paintBox(p, c, 34200, {x0: TRIPOD_AT - 0.095, x1: TRIPOD_AT + 0.095, y0: 1.28, y1: 1.4, z0: -1.45, z1: -1.32}, '#475763');
  paintBox(p, c, 34216, {x0: TRIPOD_AT + 0.081, x1: TRIPOD_AT + 0.132, y0: 1.308, y1: 1.373, z0: -1.423, z1: -1.35}, '#677d8c');
};

export const paintStudy = ({brush, frame}: PaintContext) => {
  paintStudyOpening(makePainter(brush, {t: 0, frame}));
};

/** Reuse the approved opening staging before the timed owner exits. */
export const paintStudyOpening = (p: Painter, c = STUDY_CAM, clipboard = false, clock = 0, fingerWag = 0) => {
  paintStudySet(p, c);
  const contacts: [V3, number][] = [[RESEARCHER_AT, 0.21], [STUDY_DOG_AT, 0.18], [STUDY_OWNER_AT, 0.22]];
  contacts.forEach(([at, r], i) => paintStudyContact(p, c, at, r, 34180 + i));
  const researcher = camPoint(c, RESEARCHER_AT)!;
  const labUnit = camUnit(c, RESEARCHER_AT);
  if (clipboard) paintClipboardAt(p, [researcher[0] + 0.20 * labUnit, researcher[1] - 1.06 * labUnit], labUnit);
  drawFigure(p, RESEARCHER, researcher, labUnit, {
    ...poseFor('P44', RESEARCHER, researcher, labUnit),
    face: {...EXPRESSIONS.neutral, eyes: 'half'},
  }, 0.65);
  paintStudyTripod(p, c);

  const dog = camPoint(c, STUDY_DOG_AT)!;
  drawAnimal(p, 34230, STUDY_DOG_A, dog, camUnit(c, STUDY_DOG_AT), {view: 'right', state: 'sit', seatedFinish: true, wag: 0.25, tilt: 32}, 0.14 + clock);
  paintStudyOwnerPoint(p, c, fingerWag);
};

export const paintStudyOwnerPoint = (p: Painter, c: YCam, fingerWag: number) => {
  const g = camPoint(c, STUDY_OWNER_AT)!;
  const unit = camUnit(c, STUDY_OWNER_AT);
  const pose = poseFor('P41', OWNER_A, g, unit, 'left');
  const shoulder = shoulderPoint(OWNER_A, g, unit, pose, 'l');
  const bone = BONE * (OWNER_A.armScale ?? 1) * unit;
  const via: [number, number] = [shoulder[0] - bone * 0.5, shoulder[1] + bone * Math.sqrt(0.75)];
  const turn = Math.PI / 6 + fingerWag;
  const to: Pt = fingerWag === 0 ? [via[0] - bone * Math.sqrt(0.75), via[1] - bone * 0.5]
    : [via[0] - bone * Math.cos(turn), via[1] - bone * Math.sin(turn)];
  const wrist = studyPlanePoint(to, unit, c);
  const hand = gestureHand('point', {side: 'left', wrist, base: 34600, pitch: 78, yaw: 24 + fingerWag * 18, unit: 0.0085,
    tone: {...MACRO_TONES.girl, skin: OWNER_A.head.skin}});
  drawFigure(p, OWNER_A, g, unit, {...pose, face: {...EXPRESSIONS.angry, look: [-0.6, 0.42]},
    lArm: {via, to, noHand: true, exact: true}}, 0.65);
  paintHandMacro(p, c, hand);
};

/** Place the hand's wrist in the figure's picture plane so it meets the painted arm. */
export const studyPlanePoint = ([x, y]: Pt, unit: number, c = STUDY_CAM): V3 => {
  const yaw = c.yaw;
  const pitch = c.pitch ?? 0;
  const r = (x - 540 - (c.cx ?? 0)) / unit;
  const u = (c.hy - y) / unit;
  const d = c.f / unit;
  const zDepth = d * Math.cos(pitch) - u * Math.sin(pitch);
  return [c.x + r * Math.cos(yaw) + zDepth * Math.sin(yaw), c.y + u * Math.cos(pitch) + d * Math.sin(pitch),
    c.z + r * Math.sin(yaw) - zDepth * Math.cos(yaw)];
};

/** The board's centre stays on the cast anchor while its angle follows the hold. */
export const paintClipboardAt = (p: Painter, centre: Pt, unit: number, hold: 'underarm' | 'chest' | number = 'underarm') => {
  const point = rot(centre[0], centre[1], unit, typeof hold === 'number' ? hold : hold === 'underarm' ? -0.14 : 0);
  const quad = (left: number, top: number, right: number, bottom: number) =>
    ([[left, top], [right, top], [right, bottom], [left, bottom]] as Pt[]).map(point);
  const board = quad(-0.115, -0.16, 0.115, 0.16);
  hardFill(p, 34640, '#bd9b72', board);
  inkLine(p, 34642, board, {color: '#705d4b', weight: 0.6, closed: true});
  hardFill(p, 34643, '#fbf9f1', quad(-0.101, -0.136, 0.101, 0.143));
  hardFill(p, 34644, '#7f8587', quad(-0.029, -0.151, 0.029, -0.124));
};

export const paintClipboard = (p: Painter, c: YCam, at: V3, hold?: 'underarm' | 'chest') => {
  const centre = camPoint(c, at);
  if (centre) paintClipboardAt(p, centre, camUnit(c, at), hold);
};

/** The flag uses the projected tail tip as its pivot. The caller supplies the lift and wave phase. */
export const paintStudyFlag = (p: Painter, tip: Pt, unit: number, lift: number, wave: number) => {
  if (lift <= 0) return;
  const point = rot(tip[0], tip[1], unit * clamp01(lift), wave * 0.16 - 0.24);
  const pole: Pt[] = [[-0.004, 0], [0.004, 0], [0.004, -0.12], [-0.004, -0.12]];
  const cloth: Pt[] = [[0, -0.118], [0.024, -0.115 - wave * 0.008], [0.063, -0.117],
    [0.056, -0.078], [0.030, -0.080 - wave * 0.008], [0, -0.078]];
  hardFill(p, 34650, '#a18f78', pole.map(point));
  washAt(p, 34651, '#fcfaf1', 255, cloth.map(point), 0.12, 0.15);
  inkLine(p, 34652, cloth.map(point), {color: '#9ca4a5', closed: true, weight: 0.65});
};
