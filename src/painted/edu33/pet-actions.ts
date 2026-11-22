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

type CatAction = {at?: V3; pose?: Partial<AnimalPose>; frame: number; lick?: number; lipLick?: number; tufts?: number; fall?: number};

export const paintCatAction = (p: Painter, c: YCam, {at = S, pose, frame, lick = 0, lipLick = 0, tufts = 0, fall = 0}: CatAction) => {
  const anchors = paintPet(p, c, 'som', pose, at, frame / 30);
  if (!anchors?.mouth) return anchors;
  const [x, y] = anchors.mouth;
  const unit = camUnit(c, at);
  if (tufts > 0) paintWhiskerTufts(p, anchors.mouth, unit, tufts, fall);
  if (lipLick > .02) {
    const r = unit * .016;
    inkLine(p, 35038, [[x, y], [x + r * lipLick, y + r * .4], [x + 2 * r * lipLick, y - r * lipLick]],
      {color: '#d78387', weight: r, closed: false, still: true});
  }
  const feet = camPoint(c, at);
  if (!feet || lick <= .02) return anchors;
  const h = unit * SOM.height * 1.6;
  // The bent foreleg stays attached to the near shoulder as the wrist rises to the mouth.
  const shoulder: Pt = [feet[0] - .15 * h, feet[1] - .56 * h];
  const elbow: Pt = [shoulder[0] - .05 * h * lick, shoulder[1] + .22 * h];
  const wrist: Pt = [lerp(elbow[0], x - .11 * h, lick), lerp(elbow[1] + .11 * h, y + .06 * h, lick)];
  const fur = '#d69654';
  washAt(p, 35041, fur, 255, limb(shoulder, elbow, h * .115, h * .095), .1, .1);
  washAt(p, 35042, fur, 255, limb(elbow, wrist, h * .096, h * .063), .1, .1);
  washAt(p, 35043, fur, 255, ring(wrist[0], wrist[1], h * .065, h * .043, 12), .13, .13);
  if (lick > .45) washAt(p, 35044, '#d78387', 255,
    limb([x, y], wrist, h * .032, h * .023), .12, .12);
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
