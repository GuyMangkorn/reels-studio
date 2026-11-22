import {drawFigure} from '../../kit/cast';
import {hardFill, washAt} from '../../kit/draw';
import {EXPRESSIONS} from '../../kit/expressions';
import {ring} from '../../kit/painter';
import {PEOPLE} from '../../kit/people';
import {poseFor} from '../../kit/poses';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {paintPanel} from '../panel';
import {paintCatAction} from '../pet-actions';
import {ease, paintPet, shotCamera, defineEp33Plate} from '../plate';
import {paintRoom} from '../room';

const owner = PEOPLE['man-crop'];
const ownerAt: V3 = [-1.85, 0, -.35];
const camera = (x: number, y: number, z: number, hy: number): YCam => ({x, y, z, yaw: 0, pitch: 0, f: 1000, hy});
const panels = [
  {y: 150, at: 2, from: camera(-1.85, 1.53, 1.45, 325), to: camera(-1.85, 1.53, 1.35, 325)},
  {y: 504, at: 41, from: camera(-.32, .56, 1, 679), to: camera(-.32, .56, .93, 679)},
  {y: 858, at: 77, from: camera(.32, .48, .75, 1033), to: camera(.32, .48, .70, 1033)},
] as const;

export default defineEp33Plate('B04-SH02', {
  
  paper: '#2b2622',
  paint(p, f) {
    for (const [i, panel] of panels.entries()) {
      const progress = Math.max(0, Math.min(1, (f - panel.at) / 6));
      const x = 1080 * (1 - progress) ** 3;
      if (x >= 1080) continue;
      const {y} = panel;
      if (i < 2) hardFill(p, 34800 + i, '#efe6d2', [[x, y + 350], [1080, y + 350], [1080, y + 354], [x, y + 354]]);
      const c = shotCamera(panel.from, panel.to, f, panel.at, 107);
      paintPanel(p, [x, y, 1080, y + 350], (layer) => {
        paintRoom(layer, c, {close: true, chartNumbers: true});
        if (i === 0) {
          const foot = camPoint(c, ownerAt);
          if (foot) {
            const unit = camUnit(c, ownerAt);
            drawFigure(layer, owner, foot, unit, {...poseFor('P09', owner, foot, unit), face: EXPRESSIONS.angry}, 0);
          }
        } else if (i === 1) {
          paintPet(layer, c, 'khaotu', {guilt: 1}, undefined, f / 30);
        } else {
          const lipLick = ease(f, 88, 93) - ease(f, 94, 100);
          const anchors = paintCatAction(layer, c, {frame: f, pose: {lid: .55}, lipLick});
          if (anchors?.mouth) {
            const [mx, my] = anchors.mouth;
            washAt(layer, 34810, '#aba69c', 255, ring(mx + 16, my - 3, 7, 3, 5), .09, .12);
          }
        }
      }, {x, seed: 34840 + i * 11});
    }
  },
});
