import type {CSSProperties} from 'react';
import {drawAnimal, type AnimalAnchors, type AnimalPose} from '../kit/animals';
import {CctvOverlay, CCTV_FILTERS, cctvHold} from '../kit/cctv';
import {inkLine} from '../kit/draw';
import type {V3} from '../kit/space';
import type {Painter} from '../kit/painter';
import {recordingPainter} from '../kit/paper-card';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {K, SOM} from './cast';
import {paintEyeHighlights} from './pet-actions';
import {ease, paintPet, radians} from './plate';
import {paintRoom, paintSofa} from './room';
import {paintVase} from './room-props';

export const M_CAM: YCam = {x: -2.9, y: 2.45, z: 3.3, yaw: radians(43), pitch: radians(-24), f: 1450, hy: 860};

export const cctvStyle = ({zoom = 1, centre = [540, 960], blur = 0}: {
  zoom?: number; centre?: readonly [number, number]; blur?: number;
} = {}): CSSProperties => ({
  transformOrigin: '0 0',
  transform: `translate(${540 - centre[0] * zoom}px, ${960 - centre[1] * zoom}px) scale(${zoom})`,
  filter: `${CCTV_FILTERS.infrared} blur(${blur}px) brightness(.70)`,
});

export const paintCctvRoom = (p: Painter, vase: 'standard' | 'replacement' | 'absent' = 'replacement') => {
  paintRoom(p, M_CAM, {surveillance: true, vase});
  paintSofa(p, M_CAM);
};

export const paintCctvDog = (p: Painter, pose: Partial<AnimalPose>, frame: number) => {
  const anchors = paintPet(p, M_CAM, 'khaotu', pose, K, frame / 30);
  if (anchors) paintEyeHighlights(p, anchors, camUnit(M_CAM, K), .85);
};

export const recorderStamp = (start: string, elapsed: number) => {
  const [h, m, s] = start.split(':').map(Number);
  const seconds = (h * 3600 + m * 60 + s + Math.floor(elapsed / 30)) % 86400;
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map((value) => String(value).padStart(2, '0')).join(':');
};

export const CctvChrome = ({frame, start, elapsed = frame}: {frame: number; start: string; elapsed?: number}) =>
  <CctvOverlay tint="infrared" cam="CAM 1" frame={cctvHold(frame)} stamp={recorderStamp(start, elapsed)} />;

const shelf: V3 = [1.48, 1.30, -.84];
const irSom = {...SOM, coat: '#f7dcb6', light: '#fbeccf', dark: '#84674e'};
const shelfEyes = () => {
  const g = camPoint(M_CAM, shelf);
  const anchors: AnimalAnchors = {};
  if (g) drawAnimal(recordingPainter().p, 33005, irSom, g, camUnit(M_CAM, shelf) * 1.6,
    {view: 'front', state: 'sit', seatedFinish: true, lid: .16}, .65, anchors);
  if (!anchors.eye || !anchors.mouth) return [];
  const [x, y] = anchors.eye;
  return [x, 2 * anchors.mouth[0] - x].map(left => [540 + 2.2 * (left - 613), 960 + 2.2 * (y - 480)]);
};
const eyePositions = shelfEyes();
export const CctvShelfChrome = ({frame}: {frame: number}) => <>
  {frame >= 24 && eyePositions.map(([x, y]) => <div key={x} style={{position: 'absolute', left: x - 17, top: y - 12,
    width: 34, height: 24, background: 'radial-gradient(ellipse, #fff 22%, #fff9 45%, #fff0 72%)', opacity: .76}} />)}
  <CctvChrome frame={frame} start="02:47:12" />
</>;

export const paintCctvShelf = (p: Painter, f: number) => {
  paintCctvRoom(p, f < 63 ? 'replacement' : 'absent');
  paintCctvDog(p, {guilt: 0}, f);
  const push = ease(f, 63, 80);
  const drop = ease(f, 80, 88);
  const vase: V3 = [1.2 - .15 * push - .20 * drop, 1.30 - .91 * drop, -.86 + .20 * push + .27 * drop];
  if (f >= 63 && f < 87) paintVase(p, M_CAM, vase, .52 * push + .68 * drop, true, true);
  const g = camPoint(M_CAM, shelf);
  if (!g) return;
  const unit = camUnit(M_CAM, shelf);
  const anchors: AnimalAnchors = {};
  drawAnimal(p, 33005, irSom, g, unit * 1.6, {view: 'front', state: 'sit', seatedFinish: true, lid: .16,
    contact: .65, catLook: -.75 * (1 - ease(f, 8, 24))}, .65 + Math.max(0, f - 62) / 30, anchors);
  if (f >= 24) paintEyeHighlights(p, anchors, unit, 1);
  if (f >= 63 && f < 87) {
    const target = camPoint(M_CAM, [vase[0] + .045, vase[1] + .12, vase[2]]);
    if (target && anchors.withers) {
      const gain = ease(f, 63, 71) * (1 - ease(f, 81, 87));
      const start = anchors.withers;
      const paw = [start[0] + (target[0] - start[0]) * gain, start[1] + (target[1] - start[1]) * gain] as [number, number];
      if (gain > 0) inkLine(p, 37150, [start, [start[0] - unit * .06, start[1] + unit * .04], paw],
        {color: '#f3dec1', weight: unit * .030, closed: false, still: true});
    }
  }
};
