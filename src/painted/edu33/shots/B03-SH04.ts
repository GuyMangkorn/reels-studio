import {washAt} from '../../kit/draw';
import {flatCircle} from '../../kit/world';
import {camPoint, camUnit} from '../../kit/ycam';
import {ease, radians, shotCamera, defineEp33Plate} from '../plate';
import {OWNER_A, paintStudyBiscuit, paintStudySet} from '../study';
import {paintStudyDog, studyFigure, walkBetween} from '../study-acting';

export const switchGuilt = (frame: number) => ease(frame, 62, 68);
export const switchCamera = (frame: number) => shotCamera({x: -.6, y: .45, z: 1.25, yaw: 0, pitch: radians(-2), f: 1100, hy: 760},
  {x: -.6, y: .45, z: 1.05, yaw: 0, pitch: radians(-2), f: 1100, hy: 760}, frame, 0, 116);

export default defineEp33Plate('B03-SH04', {paper: '#c6d0d6', paint(p, frame) {
  const c = switchCamera(frame);
  paintStudySet(p, c, {biscuit: false});
  // Withdraw the biscuit into the foreground below the lens. The handler
  // stays out of frame, and the biscuit never crosses the dog's silhouette.
  if (frame < 30) {
    const take = ease(frame, 5, 29);
    paintStudyBiscuit(p, c, [-.6 - .12 * take, 0, .55 + .46 * take]);
  }
  const owner = walkBetween([-1.1, 0, .55], [-.8, 0, .55], frame, 36, 54);
  if (frame >= 36) {
    const feet = camPoint(c, owner.at);
    if (feet) {
      const unit = camUnit(c, owner.at);
      studyFigure(p, c, OWNER_A, owner.at, {view: 'right', walk: owner.walk, stride: owner.stride,
        rArm: {to: [feet[0] - .04 * unit, feet[1] - 1.17 * unit], noHand: true},
        lArm: {to: [feet[0] - .12 * unit, feet[1] - 1.17 * unit], noHand: true},
      });
    }
  }
  const shade = ease(frame, 50, 60);
  if (shade > 0) washAt(p, 36090, '#536370', 91 * shade, flatCircle(c, [-.6, .02, .3], .34), .24, .22);
  paintStudyDog(p, c, {guilt: switchGuilt(frame), wag: .55, mouth: 'closed'});
}});
