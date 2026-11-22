import {EXPRESSIONS} from '../../kit/expressions';
import {ease, radians, shotCamera, defineEp33Plate} from '../plate';
import {paintStudyDog, STUDY_DOOR, studyFigure, walkBetween} from '../study-acting';
import {
  OWNER_A, RESEARCHER, RESEARCHER_AT, STUDY_CAM, STUDY_OWNER_AT,
  paintClipboard, paintStudyOpening, paintStudySet, paintStudyTripod,
} from '../study';

export default defineEp33Plate('B03-SH01', {paper: '#c6d0d6', paint(p, frame) {
  const camera = shotCamera(STUDY_CAM, {...STUDY_CAM, x: -1, y: 1.05, z: 2.6, yaw: radians(18)}, frame, 0, 121);
  if (frame < 62) {
    const wag = Math.sin((frame - 27) * Math.PI / 5) * ease(frame, 27, 30) * (1 - ease(frame, 55, 60));
    paintStudyOpening(p, camera, true, frame / 30, .19 * wag);
    return;
  }
  const exit = walkBetween(STUDY_OWNER_AT, STUDY_DOOR, frame, 62, 104);
  const doorOpen = ease(frame, 84, 101) * (1 - ease(frame, 105, 118));
  paintStudySet(p, camera, {doorOpen});
  paintStudyTripod(p, camera);
  studyFigure(p, camera, RESEARCHER, RESEARCHER_AT, {face: {...EXPRESSIONS.neutral, eyes: 'half'}}, 'P44');
  paintClipboard(p, camera, RESEARCHER_AT);
  paintStudyDog(p, camera, {view: 'right', wag: .25, tilt: 32}, 'A', .14 + frame / 30);
  if (frame >= 105) return;
  if (frame >= 64) {
    studyFigure(p, camera, OWNER_A, exit.at, {view: 'back', quarter: 'right', walk: exit.walk, stride: exit.stride});
    return;
  }
  studyFigure(p, camera, OWNER_A, exit.at, {view: 'left', face: EXPRESSIONS.neutral});
}});
