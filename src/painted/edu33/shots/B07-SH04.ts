import {createElement} from 'react';
import {BONE, shoulderPoint, type Arm} from '../../kit/cast';
import {Hands3D} from '../../kit/hand3d';
import {dot3, LANDMARKS, norm3} from '../../kit/hand-place';
import {bodyAt, bodyDir, bodyFor, bodyShoulder, placeMidHand} from '../../kit/mid-hands';
import {sub3, type V3} from '../../kit/space';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {tintPainter, type Painter, type Pt} from '../../kit/painter';
import {paintCctvShelf} from '../cctv-plate';
import {paintPanel} from '../panel';
import {EXPRESSIONS} from '../../kit/expressions';
import {camPoint, camUnit} from '../../kit/ycam';
import {S} from '../cast';
import {ease, paintPet, radians, shotCamera, defineEp33Plate} from '../plate';
import {paintEvidence, paintRoom} from '../room';
import {OWNER, paintOwner} from '../room-acting';
import {paintPhone} from '../room-props';

const SPOT: V3 = [-.55, 0, .75];
const camAt = (frame: number) => shotCamera({x: -.05, y: 1, z: 2.60, yaw: radians(-8), pitch: radians(4), f: 900, hy: 740},
  {x: 0, y: .98, z: 2.40, yaw: radians(-6), pitch: radians(4), f: 900, hy: 740}, frame, 0, 28);

// The pointing right hand is a five-finger Three.js hand (user, 22 Nov 2026: the painted mitten read as a blob, no finger). It rises from the
// phone grip (the right fingers at the phone's left edge, about 1.06 m) to an aim at Som, index tip 0.62 m from the shoulder so the wrist sits
// inside the arm's reach (about 1.8 bones). The painted rig arm runs to that wrist hand-less (`noHand`), the 3D hand lies over it.
const pointRig = (c: ReturnType<typeof camAt>, frame: number) => {
  const k = ease(frame, 3, 8);
  const body = bodyFor(c, OWNER, SPOT, 'front');
  const shoulder = bodyShoulder(body, 'right');
  const aim = norm3(sub3([S[0], .32, S[2]], shoulder));
  const rest = bodyAt(body, [-.024, 1.06, .12]);
  const tip: V3 = [0, 1, 2].map((i) => rest[i] + (shoulder[i] + aim[i] * .62 - rest[i]) * k) as V3;
  const inBody = (d: V3): V3 => [dot3(d, body.x), dot3(d, body.y), dot3(d, body.z)];
  const mix = (a: V3, b: V3): V3 => norm3([0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * k) as V3);
  const placed = placeMidHand(body, 'right', {gesture: 'point', put: {landmark: LANDMARKS.indexTip, at: tip},
    f: mix([0, 1, .2], inBody(aim)), b: mix([.85, 0, .5], [.5, .8, .3])}, 33004, (1.5 * body.def.height) / 1.75 / (body.def.armScale ?? 1)); // pinned at the delivered hand size (user, 24 Nov 2026; kit default is 1.1 since KIT-HAND-SIZE)
  return placed;
};

export default defineEp33Plate('B07-SH04', {
  Overlay: ({frame}) => {
    if (frame <= 3) return null;
    const c = camAt(frame), q = pointRig(c, frame);
    return createElement(Hands3D, {cam: c, arms: [{hand: q.hand, elbow: q.E, handOnly: true}]});
  },
  paint(p, frame) {
  const c = camAt(frame);
  paintRoom(p, c, {light: 'morning', vase: 'replacement', counter: 'fish'});
  paintEvidence(p, c, {replacement: true, chalk: 0, tag: 0});
  paintPet(p, c, 'khaotu', {guilt: .6});
  paintPet(p, c, 'som');
  const spot = SPOT;
  const pointArm = (cam: typeof c, f: number): Arm => {
    const q = pointRig(cam, f), to = camPoint(cam, q.hand.wrist), via = camPoint(cam, q.E);
    return to && via ? {to, via, exact: true, noHand: true} : {to: wrist, exact: true, out: 1};
  };
  const feet = camPoint(c, spot);
  if (!feet) return;
  const target = camPoint(c, [S[0], .32, S[2]]) ?? feet;
  const unit = camUnit(c, spot);
  const pointing = ease(frame, 3, 8);
  const body = {view: 'front'} as const;
  const phone: Pt = [feet[0] + .072 * unit, feet[1] - 1.105 * unit];
  const grips: Array<(q: Painter) => void> = [];
  const leftShoulder = shoulderPoint(OWNER, feet, unit, body, 'l');
  const grip = (side: 'right' | 'left', to: Pt): Arm => ({
    to, exact: true, out: 1,
    ...(side === 'left' ? {via: [leftShoulder[0] + .06 * unit, leftShoulder[1] + .22 * unit]} : {}),
    flatFist: true, fist: mittenThumbSide(side, 'back'),
    onFlatFist: (draw) => grips.push(draw),
  });
  const rightShoulder = shoulderPoint(OWNER, feet, unit, body, 'r');
  const dx = target[0] - rightShoulder[0];
  const dy = target[1] - rightShoulder[1];
  const reach = 1.97 * BONE * unit / Math.hypot(dx, dy);
  const rightGrip: Pt = [phone[0] - .048 * unit, phone[1] + .045 * unit];
  const wrist: Pt = [
    rightGrip[0] + (rightShoulder[0] + dx * reach - rightGrip[0]) * pointing,
    rightGrip[1] + (rightShoulder[1] + dy * reach - rightGrip[1]) * pointing,
  ];
  paintOwner(p, c, spot, {
    ...body,
    face: {...EXPRESSIONS.angry, look: [.45, .5], mouth: frame >= 6 && frame <= 25 && frame % 8 < 6 ? 'shout' : 'flat'},
    lArm: grip('left', [phone[0] + .048 * unit, phone[1] + .045 * unit]),
    rArm: frame <= 3 ? grip('right', wrist) : pointArm(c, frame),
  });
  const [x, y] = phone;
  paintPhone(p, [x, y], unit, 0, false);
  const width = .067 * unit;
  const height = .120 * unit;
  paintPanel(p, [x - width / 2, y - height / 2, x + width / 2, y + height / 2],
    (panel) => paintCctvShelf(tintPainter(panel, '#797d79', .60, {brush: true, mul: [.78, .82, .86]}), 24),
    {x: x - 613 * width * 2.2 / 1080, y: y - 480 * width * 2.2 / 1080, scale: width * 2.2 / 1080});
  for (const draw of grips) draw(p);
}});
