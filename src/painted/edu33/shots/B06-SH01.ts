import {createElement} from 'react';
import {BONE, ikElbow, type FigPose} from '../../kit/cast';
import {EXPRESSIONS} from '../../kit/expressions';
import {makePainter, type Painter, type Pt} from '../../kit/painter';
import {camPoint, camUnit} from '../../kit/ycam';
import {quadMatrix3d} from '../../../scenes/quadText';
import {ease, paintPet, radians, shotCamera, defineEp33Plate} from '../plate';
import {paintOwner} from '../room-acting';
import {paintRoom} from '../room';
import {paintWantedPoster, POSTER_AT, POSTER_MAGNETS, posterHeader} from '../room-props';
import {walkBetween} from '../study-acting';

const cameraAt = (f: number) => shotCamera({x: 1.55, y: .50, z: 1.50, yaw: radians(31), pitch: radians(12), f: 1000, hy: 880},
  {x: 1.95, y: .55, z: 1.00, yaw: radians(28), pitch: radians(14), f: 1100, hy: 820}, f, 40, 74);
const dryBrush = new Proxy({}, {get: () => () => undefined}) as Painter['brush'];

const Overlay = ({frame}: {frame: number}) => {
  // The owner's back covers the centre of the poster until his step left.
  if (frame < 55) return null;
  const quad = posterHeader(cameraAt(frame));
  if (!quad) return null;
  return createElement('div', {lang: 'th', style: {position: 'absolute', left: 0, top: 0, width: 300, height: 78,
    transformOrigin: '0 0', transform: quadMatrix3d(300, 78, quad), font: 'bold 57px Noto Sans Thai', textAlign: 'center',
    color: '#8f302d', whiteSpace: 'nowrap'}}, 'ประกาศจับ');
};

export default defineEp33Plate('B06-SH01', {paper: '#2c3a52', Overlay, paint(p, frame) {
  const c = cameraAt(frame);
  paintRoom(p, c, {light: 'night'});
  paintWantedPoster(p, c, Number(frame >= 38) + Number(frame >= 46));
  // Clear the lens with the trailing hand before the cast drops out at L64.
  const walk = walkBetween([2.80, 0, 0], [1.24, 0, .32], frame, 48, 64);
  if (frame < 64) {
    const right = camPoint(c, frame >= 27 ? POSTER_MAGNETS[frame >= 41 ? 1 : 0]
      : [POSTER_AT[0] + .11, POSTER_AT[1] + .02, POSTER_AT[2]]);
    const left = camPoint(c, [POSTER_AT[0] - .11, POSTER_AT[1] + .02, POSTER_AT[2]]);
    const turn = ease(frame, 46, 51);
    const pose: Partial<FigPose> = {
      view: frame < 51 ? 'back' : 'left',
      ...(frame > 46 && frame < 51 ? {quarter: 'left', quarterDeg: 15 + 60 * turn} as const : {}),
      walk: walk.walk, stride: walk.stride, face: EXPRESSIONS.neutral,
    };
    const anchors = paintOwner(makePainter(dryBrush, {t: p.t, frame}), c, walk.at, pose);
    if (anchors) {
      const bone = BONE * camUnit(c, walk.at);
      const arm = (side: 'right' | 'left', contact: Pt | null, release: number) => {
        const isRight = side === 'right';
        const shoulder = isRight ? anchors.rShoulder : anchors.lShoulder;
        const swing = Math.sin(walk.walk * 2 * Math.PI) * walk.stride * (isRight ? 1 : -1);
        const upper = -.31 * swing * turn;
        const lower = upper - turn * (.13 + .11 * Math.max(0, swing));
        const elbow: Pt = [shoulder[0] + bone * Math.sin(upper), shoulder[1] + bone * Math.cos(upper)];
        const wrist: Pt = [elbow[0] + bone * Math.sin(lower), elbow[1] + bone * Math.cos(lower)];
        if (!contact || release >= 1) return {to: wrist, via: elbow, exact: true};
        const dx = contact[0] + (wrist[0] - contact[0]) * release - shoulder[0];
        const dy = contact[1] + (wrist[1] - contact[1]) * release - shoulder[1];
        const scale = Math.min(1, (2 * bone - .5) / Math.max(1, Math.hypot(dx, dy)));
        const to: Pt = [shoulder[0] + dx * scale, shoulder[1] + dy * scale];
        return {to, via: ikElbow(shoulder, to, bone, isRight ? 1 : -1), exact: true};
      };
      paintOwner(p, c, walk.at, {...pose,
        rArm: arm('right', right, ease(frame, 46, 52)),
        lArm: arm('left', left, ease(frame, 27, 35)),
      });
    }
  }
  const turn = ease(frame, 54, 66);
  paintPet(p, c, 'khaotu', turn >= .5 ? {guilt: turn, look: .25 * (1 - turn)} :
    {view: 'right', tilt: -18 + turn * 20}, [2.45, 0, .15], 0);
}});
