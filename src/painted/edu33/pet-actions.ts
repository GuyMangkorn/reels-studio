import type {AnimalPose} from '../kit/animals';
import {inkLine, limb, washAt} from '../kit/draw';
import {lerp, ring, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {S, SOM} from './cast';
import {ease, paintPet} from './plate';

export const lickingAt = (frame: number, ...peaks: number[]) =>
  Math.max(0, ...peaks.map((peak) => ease(frame, peak - 6, peak) * (1 - ease(frame, peak + 2, peak + 9))));

export const paintWhiskerTufts = (p: Painter, mouth: Pt, unit: number, count: number, fall: number) => {
  for (let i = 0; i < count; i++) {
    if (i === 0 && fall >= 1) continue;
    const x = mouth[0] + unit * [-.064, .045, -.041, .072, .021][i];
    const y = mouth[1] + unit * [.009, .009, -.01, .005, -.014][i] + (i === 0 ? unit * .28 * fall ** 2 : 0);
    const r = unit * (.007 + (i % 3) * .001);
    washAt(p, 35030 + i, '#eee2c7', 255, ring(x, y, r, .70 * r, 7), .12, .10);
  }
};

type CatAction = {at?: V3; pose?: Partial<AnimalPose>; frame: number; lick?: number; tongue?: number; lipLick?: number; tufts?: number; fall?: number};

export const paintCatAction = (p: Painter, c: YCam, {at = S, pose, frame, lick = 0, tongue = lick, lipLick = 0, tufts = 0, fall = 0}: CatAction) => {
  // `lick` raises the screen-left forepaw to the chin through the rig (`pawUp`): shoulder, elbow, forearm, paw in front of the muzzle.
  const anchors = paintPet(p, c, 'som', {...pose, pawUp: lick}, at, frame / 30);
  if (!anchors?.mouth) return anchors;
  const [x, y] = anchors.mouth;
  const unit = camUnit(c, at);
  if (tufts > 0) paintWhiskerTufts(p, anchors.mouth, unit, tufts, fall);
  if (lipLick > .02) {
    const r = unit * .016;
    inkLine(p, 35038, [[x, y], [x + r * lipLick, y + r * .4], [x + 2 * r * lipLick, y - r * lipLick]],
      {color: '#d78387', weight: r, closed: false, still: true});
  }
  // A short tongue tip over the top edge of the raised paw.
  if (lick > .45 && tongue > .45) {
    const h = unit * SOM.height * 1.6;
    washAt(p, 35044, '#d78387', 255, limb([x - .01 * h, y + .004 * h], [x - .03 * h, y + .026 * h], h * .026, h * .02), .12, .12);
  }
  return anchors;
};

export const paintEyeHighlights = (p: Painter, anchors: {eye?: Pt; mouth?: Pt}, unit: number, alpha: number, tears = false) => {
  if (!anchors.eye || !anchors.mouth || alpha <= 0) return;
  const [x, y] = anchors.eye;
  const r = unit * (tears ? .0045 : .013);
  for (const [i, ex] of [x, 2 * anchors.mouth[0] - x].entries()) {
    washAt(p, 35055 + i, tears ? '#f0e8db' : '#fff9e6', Math.round(255 * alpha),
      ring(ex, y + (tears ? r * 2 : 0), r, r * .75, 10), .22, .12);
  }
};
