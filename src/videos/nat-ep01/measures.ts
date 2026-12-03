import {byAnchor} from '../../photo/kit/camera';
import {photoView} from '../../photo/kit/manifest';

/**
 * NAT-EP01 measurements (Boss W5.2, 3 Dec 2026), all from the cached PNGs with `python3 -I scripts/photo-measure.py ID/VIEW`
 * (alpha > 127) except where marked "read": bboxes and areas in PNG px. Scene sheets refer to these numbers.
 */
export const BBOX = {
  eyeball: {x: 78, y: 78, w: 1894, h: 1691, area: 2_200_921},
  brain: {x: 73, y: 75, w: 1901, h: 1471, area: 1_689_832},
  pingpong: {x: 75, y: 74, w: 1860, h: 1899, area: 2_741_754},
  dungBall: {x: 73, y: 75, w: 1853, h: 1899, area: 2_676_449},
  /** Copepod: top attachment end (bbox top centre) and bottom end, PNG px. */
  copepod: {x: 68, y: 70, w: 305, h: 1911, top: {x: 220, y: 70}, bottom: 1980},
  beetleRoll: {x: 67, y: 68, w: 1914, h: 1244},
} as const;

/**
 * Eyeball model sphere (read from column heights): vertical extent 1690 px from y 78 to 1768, centre (923, 923); the optic-nerve
 * stub (x ≳ 1700) is excluded. The ping-pong ball is sized to this diameter, not to the bbox width (which includes the stub).
 */
export const EYEBALL_SPHERE = {d: 1690, cx: 923, cy: 923};
/** The shared px/cm scale of B02-SH03 and B03 (LF-CMP): eyeball s 0.2244, brain s 0.27. */
export const CMP = {eye: 0.2244, brain: 0.27};
/** Sclera-sphere diameter at display scale, stage px: the ping-pong ball's diameter (4.0 cm). */
export const SPHERE_PX = EYEBALL_SPHERE.d * CMP.eye;

/**
 * `beetle-dung-roll` side-R hind-tarsus contact (read on a 100 px grid crop of the PNG, 3 Dec 2026): the extreme claw tip of the near
 * hind leg, the one that reaches the ball's equator when the beetle's front legs stand on the floor line. PNG px.
 */
export const ROLL_CONTACT = {x: 72, y: 205};

export const view = photoView;

/** Alpha bbox of `shark-greenland` side-L (scripts/photo-measure.py): x 68-1979, y 68-649; the body centre is its middle. */
export const SHARK_SIDE_BBOX = {x: 68, y: 68, w: 1912, h: 582};
export const SHARK_SIDE_C = {x: SHARK_SIDE_BBOX.x + SHARK_SIDE_BBOX.w / 2, y: SHARK_SIDE_BBOX.y + SHARK_SIDE_BBOX.h / 2};
/** Alpha bbox of `beetle-dung` 3q-L: x 73-1974, y 72-1435. The beetle faces screen left. */
export const BEE_BBOX = {x: 73, y: 72, w: 1902, h: 1364};
/** Beetle 3q-L at scale `s` with its alpha-bbox centre at stage x `cx` and the ground line on `floor`. */
export const beetleByBox = (s: number, cx: number, floor: number) =>
  byAnchor(photoView('beetle-dung', '3q-L'), s, {x: BEE_BBOX.x + BEE_BBOX.w / 2, y: photoView('beetle-dung', '3q-L').ground_y}, cx, floor);
