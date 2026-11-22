import {createElement} from 'react';
import {recordingPainter} from '../../kit/paper-card';
import {camPoint, camUnit} from '../../kit/ycam';
import {ease, radians, shotCamera, defineEp33Plate} from '../plate';
import {STUDY_DOG_AT, paintStudyFlag, paintStudySet} from '../study';
import {paintStudyDog} from '../study-acting';
import {StudySpeechBubble} from '../study-props';

const cameraAt = (frame: number) => shotCamera({x: -.475, y: .45, z: 1.19, yaw: radians(-8), pitch: radians(-2), f: 1050, hy: 760},
  {x: -.663, y: .45, z: 1.198, yaw: radians(4), pitch: radians(-2), f: 1050, hy: 760}, frame, 0, 118);
const Overlay = ({frame}: {frame: number}) => {
  if (frame < 64) return null;
  const {mouth} = paintStudyDog(recordingPainter().p, cameraAt(frame), {guilt: 1});
  return mouth ? createElement(StudySpeechBubble, {mouth, progress: ease(frame, 64, 68)}) : null;
};

export default defineEp33Plate('B03-SH05', {paper: '#c6d0d6', Overlay, paint(p, frame) {
  const c = cameraAt(frame);
  paintStudySet(p, c, {biscuit: false});
  paintStudyDog(p, c, {guilt: 1});
  const ground = camPoint(c, STUDY_DOG_AT);
  const unit = camUnit(c, STUDY_DOG_AT);
  if (ground && frame >= 30) {
    paintStudyFlag(p, [ground[0] - .026 * unit, ground[1] - .025 * unit], unit,
      ease(frame, 30, 40), Math.sin((frame - 40) * Math.PI * 4 / 30) * (1 - ease(frame, 106, 110)));
  }
}});
