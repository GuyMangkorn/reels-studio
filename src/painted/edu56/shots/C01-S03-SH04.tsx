// EDU-EP56-LONG C01-S03-SH04 [1715, 1812), SET01-C, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C01-S03-SH04.md).
// Built by Boss G03 (30 Nov 2026). Jo through the glass, standing at the back of the bubble's floor so he reads small inside it, LEFT hand
// at the chin (fix R1 F13: elbow down by the ribs), worried, speaking L015 (f4-91); at f41 his eyes and head glance toward Tom (off frame, screen left: +x is screen left in the
// yaw-180 boat cameras), the body already 15 degrees off the lens turning to 35 (the kit's quarter view starts at 15), a small head cock and the eyes. Camera: SET01-C (eye 1.35) pushing z -1.20 -> -1.12 over f0-96.
// Order: boat back, bubble back, Jo, bubble front, rail (the rail is nearer the lens than the glass), foreground line.
import {paintBubbleBack, paintBubbleFront} from '../bubble';
import {jo} from '../cast56';
import type {Arm} from '../../kit/cast';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Pt} from '../../kit/painter';
import {paintBoatBack, paintBoatFore, paintBoatRail, SET01} from '../set-boat';
import {camLine, easeIO, seg, type ShotFn56} from '../shots56';
import {deckLook56, GLASS_SHADOW56, joInside56, paintWho56, talk56} from './C01-S03-SH01';

const CAM0 = {...SET01.C, z: -1.2}, CAM1 = {...SET01.C, z: -1.12};
/** Jo's mark in the SET01-C bubble shots (back of the floor disc). */
export const JO_C56 = joInside56(0.45);

/** Fix R1 F13: the near (LEFT) hand comes to the chin, in view, elbow down by the ribs (picture px: shoulder and chin measured on this camera at
 *  glance 0 and 1). The far RIGHT arm rests: in this three-quarter turn its forearm would hide behind the torso. */
const chinArm = (g: number): Arm => {
  const sh: Pt = [1033 - 5 * g, 441 - 3 * g];
  return {via: [sh[0] + 22, sh[1] + 112], to: [985 - 8 * g, 411], fist: mittenThumbSide('left', 'back'), flatFist: true, exact: true};
};

export const shot: ShotFn56 = (f) => {
  const c = camLine(CAM0, CAM1, f, 0, 96);
  const g = seg(f, 36, 46, easeIO); // the glance
  const out: Record<string, unknown> = {};
  return {paper: '#86aed3', log: {glance: Math.round(g * 100) / 100}, paint: (p) => {
    paintBoatBack(p, c);
    const look = deckLook56();
    const d = paintBubbleBack(p, c, look);
    paintWho56(p, c, {def: jo(), at: JO_C56, pose: 'P01', face: 'worried', shadow: GLASS_SHADOW56,
      faceState: {look: [-0.9 * g, 0.1 * g], ...talk56(f, 4, 91)},
      fig: {quarter: 'left', quarterDeg: 15 + 20 * g, headCock: -6 * g, lArm: chinArm(g)}}, 57450, out, 'jo');
    paintBubbleFront(p, c, look);
    paintBoatRail(p, c);
    paintBoatFore(p);
    return {...out, bubble: {x: Math.round(d.x), y: Math.round(d.y), r: Math.round(d.r)}};
  }};
};
