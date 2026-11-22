import {AbsoluteFill} from 'remotion';
import {CAPTION_OUTLINE, channelLabelLook, defaultChrome} from '../../scenes/media';
import {Subtitles} from '../../scenes/Subtitles';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {drawAnimal, type AnimalAnchors} from '../kit/animals';
import {CctvOverlay, CctvPicture} from '../kit/cctv';
import {washAt} from '../kit/draw';
import {makePainter, type Painter} from '../kit/painter';
import {recordingPainter} from '../kit/paper-card';
import {CaptionShade} from '../kit/screen';
import type {V3} from '../kit/space';
import {flatCircle} from '../kit/world';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {paintKhaotu, SOM} from './cast';
import {paintRoom, paintSofa} from './room';
import {paintStudy} from './study';

const SCALE = 1.4;
const CAPTION_BOTTOM = 1344;
const DEG = Math.PI / 180;
// M stays fixed. Aim to (+0.5, 0.3, -0.3) using the kit's zero at -z.
const M_CAM: YCam = {x: -2.9, y: 2.45, z: 3.3, yaw: 43 * DEG, pitch: -24 * DEG, f: 1450, hy: 960};
const SOM_IR = {...SOM, coat: '#f7dcb6', light: '#fbeccf', dark: '#84674e'};
const SOM_SHELF: V3 = [1.48, 1.30, -0.84];
const ZOOM_CENTRE = [613, 580] as const;

const paintShelfSom = (p: Painter, anchors?: AnimalAnchors) => {
  const g = camPoint(M_CAM, SOM_SHELF)!;
  const unit = 1.6 * camUnit(M_CAM, SOM_SHELF);
  drawAnimal(p, 33005, SOM_IR, g, unit, {view: 'front', state: 'sit', seatedFinish: true, catLook: 0, lid: 0.16}, 0.65, anchors);
};

const lensEyes = () => {
  const anchors: AnimalAnchors = {};
  paintShelfSom(recordingPainter().p, anchors);
  if (!anchors.eye || !anchors.mouth) return [];
  // The lens-look endpoint is symmetric around the muzzle.
  const [x, y] = anchors.eye;
  return [x, 2 * anchors.mouth[0] - x].map((u) => ({x: u, y}));
};
const EYES = lensEyes();

const paintNight = ({brush, frame}: PaintContext) => {
  const p = makePainter(brush, {t: 0, frame});
  paintRoom(p, M_CAM, false, true);
  paintKhaotu(p, M_CAM, {guilt: 0, contact: 0.65});
  paintSofa(p, M_CAM);
  washAt(p, 34700, '#343633', 144, flatCircle(M_CAM, [SOM_SHELF[0], 1.302, SOM_SHELF[2]], 0.093), 0.15, 0.15);
  paintShelfSom(p);
};

const Chrome = ({study}: {study: boolean}) => <>
  <span lang="th" style={{position: 'absolute', top: 128, left: 120, fontSize: 22, fontFamily: 'Noto Sans Thai',
    ...channelLabelLook('outline', '#49445c')}}>{defaultChrome.channelLabel}</span>
  {study && <span lang="th" style={{position: 'absolute', top: 170, left: 120, fontSize: 24, fontFamily: 'Noto Sans Thai',
    ...channelLabelLook('outline', '#49445c')}}>งานวิจัยจริง</span>}
</>;

const Gate = ({study, sample = true, shade = true, zoom = 2.2, blur = 1.55}: {
  study: boolean; sample?: boolean; shade?: boolean; zoom?: number; blur?: number;
}) => <AbsoluteFill>
  {study ? <BrushCanvas paint={paintStudy} paper="#c6d0d6" /> : <>
    <CctvPicture tint="infrared" zoom={zoom} centre={zoom === 1 ? undefined : ZOOM_CENTRE} blur={blur}>
      <AbsoluteFill style={{backgroundColor: '#2c3a52'}}>
        <div style={{position: 'absolute', inset: 0, filter: 'brightness(0.70)'}}>
          <BrushCanvas paint={paintNight} paper="#2c3a52" />
        </div>
        {EYES.map(({x, y}) => <div key={x} style={{position: 'absolute', left: x - 9, top: y - 7, width: 18, height: 14,
          background: 'radial-gradient(ellipse, #fff 28%, #fffc 50%, #fff0 73%)'}} />)}
      </AbsoluteFill>
    </CctvPicture>
    <CctvOverlay tint="infrared" cam="CAM 1" stamp="02:47" />
  </>}
  {shade && <CaptionShade tl={0.5} cues={[[0, 1, 1]]} strength={study ? 0.73 : 0.31} scale={SCALE} bottomEdgeY={CAPTION_BOTTOM} />}
  <Chrome study={study} />
  {sample && <Subtitles text={study ? 'ในการทดลองหนึ่ง' : 'แล้วหันมามองกล้อง'} style={{preset: 'outline',
    bottomEdgeY: CAPTION_BOTTOM, scale: SCALE, ...CAPTION_OUTLINE}} />}
</AbsoluteFill>;

export const ROUND_TWO_LOOKS = {
  'LF-STUDY': () => <Gate study />,
  'LF-STUDY-BAND': () => <Gate study sample={false} />,
  'LF-STUDY-RAW': () => <Gate study sample={false} shade={false} />,
  'LF-CCTV': () => <Gate study={false} />,
  'LF-CCTV-BAND': () => <Gate study={false} sample={false} />,
  'LF-STUDY-NS': () => <Gate study shade={false} />,
  'LF-CCTV-NS': () => <Gate study={false} shade={false} />,
  'LF-CCTV-RAW': () => <Gate study={false} sample={false} shade={false} />,
  'LF-CCTV-SHARP': () => <Gate study={false} sample={false} blur={0} />,
  'LF-CCTV-WIDE': () => <Gate study={false} sample={false} zoom={1} blur={0} />,
};
