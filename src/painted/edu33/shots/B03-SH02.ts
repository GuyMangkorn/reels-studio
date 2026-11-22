import {EXPRESSIONS} from '../../kit/expressions';
import {BONE, ikElbow, shoulderPoint, type Arm} from '../../kit/cast';
import {washAt} from '../../kit/draw';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {ring, rot, type Painter, type Pt} from '../../kit/painter';
import {camPoint, camUnit} from '../../kit/ycam';
import {ease, radians, shotCamera, defineEp33Plate} from '../plate';
import {paintStudyDog, STUDY_DOOR, studyFigure, walkBetween} from '../study-acting';
import {OWNER_A, RESEARCHER, RESEARCHER_AT, paintClipboardAt, paintStudySet, paintStudyTripod} from '../study';

export default defineEp33Plate('B03-SH02', {paper: '#c6d0d6', paint(p, frame) {
  const c = shotCamera({x: .15, y: 1.15, z: 2.30, yaw: radians(-6), pitch: radians(-12), f: 1000, hy: 760},
    {x: .10, y: 1.10, z: 2, yaw: radians(-2), pitch: radians(-12), f: 1000, hy: 760}, frame, 0, 129);
  const researcher = walkBetween(RESEARCHER_AT, [.05, 0, -.35], frame, 0, 24);
  const owner = walkBetween(STUDY_DOOR, [1, 0, -1.3], frame, 56, 76);
  paintStudySet(p, c, {biscuit: frame < 26, doorOpen: ease(frame, 53, 62) * (1 - ease(frame, 76, 90))});
  paintStudyTripod(p, c);
  if (frame >= 56) studyFigure(p, c, OWNER_A, owner.at, {walk: owner.walk, stride: owner.stride});
  paintStudyDog(p, c, {view: 'right', tilt: 32 - 41 * ease(frame, 29, 44)});
  const feet = camPoint(c, researcher.at);
  if (!feet) return;
  const unit = camUnit(c, researcher.at);
  const take = ease(frame, 18, 26);
  const pocket = ease(frame, 26, 44);
  const crouch = take * (1 - ease(frame, 27, 43));
  const body = {view: 'front', walk: researcher.walk, stride: researcher.stride, crouch, lean: .12 * crouch} as const;
  const rightShoulder = shoulderPoint(RESEARCHER, feet, unit, body, 'r');
  const biscuit = camPoint(c, [0, .025, 0]) ?? feet;
  const chest = ease(frame, 58, 66);
  const board: Pt = [feet[0] + unit * .25 * (1 - chest), feet[1] - unit * (1.02 + .11 * chest - .38 * crouch)];
  const angle = -.14 * (1 - chest);
  const boardPoint = rot(board[0], board[1], unit, angle);
  const mix = (a: Pt, b: Pt, u: number): Pt => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
  const atPocket: Pt = [feet[0] - .20 * unit, feet[1] - .82 * unit];
  const idle: Pt = [rightShoulder[0] - .03 * unit, rightShoulder[1] + .47 * unit];
  const rest = mix(atPocket, [feet[0] - .16 * unit, feet[1] - .74 * unit], ease(frame, 44, 49));
  const rightTarget = frame < 44 ? mix(mix(idle, biscuit, take), atPocket, pocket) : mix(rest, boardPoint([-.112, .105]), chest);
  // Keep each grip at the actual edge while the board slides inward and straightens.
  // Repaint only the existing hand shapes over the page, preserving a single arm chain.
  const grips: Array<(q: Painter) => void> = [];
  const grip = (side: 'right' | 'left', target: Pt, overBoard: boolean): Arm => {
    const right = side === 'right';
    const shoulder = shoulderPoint(RESEARCHER, feet, unit, body, right ? 'r' : 'l');
    const distance = Math.hypot(target[0] - shoulder[0], target[1] - shoulder[1]);
    const to = mix(shoulder, target, Math.min(1, (2 * BONE * unit - .5) / Math.max(1, distance)));
    const out = right ? -1 : 1;
    // The elbows lower as the board comes to the chest. Depth foreshortens
    // the forearms, so their 2D wrists need not sit out at the sides.
    const lowered: Pt = [shoulder[0] + out * .08 * unit, shoulder[1] + .23 * unit];
    return {
      to, exact: true, via: mix(ikElbow(shoulder, to, BONE * unit, out), lowered, chest),
      flatFist: true, fist: mittenThumbSide(side, 'back'),
      ...(overBoard ? {onFlatFist: (draw) => grips.push(draw)} : {}),
    };
  };
  const nod = ease(frame, 80, 84) * (1 - ease(frame, 84, 91));
  const figure = studyFigure(p, c, RESEARCHER, researcher.at, {
    ...body, nod: [0, .12 * nod],
    face: {...EXPRESSIONS.neutral, eyes: 'half', look: frame >= 46 && frame < 66 ? [0, -.6] : [0, .16]},
    rArm: grip('right', rightTarget, frame >= 63),
    lArm: grip('left', boardPoint([.112, .105]), true),
  }, frame >= 66 ? 'P17' : 'P44');
  paintClipboardAt(p, board, unit, angle);
  for (const draw of grips) draw(p);
  if (figure && frame >= 26 && frame < 44) {
    const [x, y] = figure.rHand;
    washAt(p, 36000, '#bc7d47', 255, ring(x, y + unit * .008, unit * .044, unit * .022, 9), .13, .12);
  }
}});
