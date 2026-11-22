import {washAt} from '../../kit/draw';
import {EXPRESSIONS} from '../../kit/expressions';
import {ring} from '../../kit/painter';
import {camPoint, camUnit} from '../../kit/ycam';
import {paintPanel} from '../panel';
import {ease, radians, shotCamera, defineEp33Plate} from '../plate';
import {OWNER_A, OWNER_B, STUDY_DOG_AT, paintStudySet} from '../study';
import {paintStudyDog, studyFigure} from '../study-acting';

export default defineEp33Plate('B03-SH03', {paper: '#efe6d2', paint(p, frame) {
  const camera = shotCamera({x: -.6, y: .90, z: 1.90, yaw: 0, pitch: radians(-8), f: 900, hy: 760},
    {x: -.6, y: .88, z: 1.75, yaw: 0, pitch: radians(-8), f: 900, hy: 760}, frame, 0, 130);
  const divider = 538 + 162 * ease(frame, 74, 88);
  const bounds = [[0, 0, divider, 1920], [divider + 4, 0, 1080, 1920]] as const;
  for (const [i, [left, top, right, bottom]] of bounds.entries()) {
    const variant = i === 0 ? 'A' : 'B';
    paintPanel(p, [left, top, right, bottom], (panel) => {
      paintStudySet(panel, camera, {biscuit: false, variant});
      const ground = camPoint(camera, [-.6, 0, -.5]);
      const unit = camUnit(camera, [-.6, 0, -.5]);
      studyFigure(panel, camera, i === 0 ? OWNER_A : OWNER_B, [-.6, 0, -.5], {
        face: {...EXPRESSIONS.angry, look: [0, .55], mouth: frame % 10 < 6 ? 'talk' : 'flat'},
        ...(ground ? {[i === 0 ? 'rArm' : 'lArm']: {to: [ground[0] + (i === 0 ? -1 : 1) * unit * .12, ground[1] - unit * .72], finger: true}} : {}),
      }, 'P41');
      const dog = paintStudyDog(panel, camera, {guilt: i === 0 ? 1 : .5,
        lick: i === 0 ? ease(frame, 40, 46) * (1 - ease(frame, 46, 52)) : 0}, variant);
      if (i === 1 && dog.mouth) {
        const unit = camUnit(camera, STUDY_DOG_AT);
        for (const [j, dx] of [-.038, .028, .06].entries()) {
          washAt(panel, 36020 + j, '#c79156', 255, ring(dog.mouth[0] + unit * dx,
            dog.mouth[1] + unit * (j - 1) * .012, unit * .008, unit * .005, 5), .10, .12);
        }
      }
    }, {x: (left + right) / 2 - 540, seed: 36600 + 100 * i});
  }
}});
