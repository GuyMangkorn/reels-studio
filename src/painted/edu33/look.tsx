import {AbsoluteFill} from 'remotion';
import {CAPTION_OUTLINE, channelLabelLook, defaultChrome} from '../../scenes/media';
import {quadMatrix3d, type Quad} from '../../scenes/quadText';
import {Subtitles} from '../../scenes/Subtitles';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {washAt} from '../kit/draw';
import {makePainter, ring} from '../kit/painter';
import {CaptionShade, Grain} from '../kit/screen';
import type {V3} from '../kit/space';
import {flatCircle} from '../kit/world';
import {camPoint, type YCam} from '../kit/ycam';
import {K, S, paintKhaotu, paintSom} from './cast';
import {CHART_X, FACE_CAM, ROOM_CAM, TAG_FRONT, paintEvidence, paintRoom, paintSofa} from './room';

const PAPER = '#b9aa91';
const CAPTION_SCALE = 1.4;
const BOTTOM_EDGE = 1344;
const TEST_CAPTION = 'วันแรก หมอนขาด';

const facePainter = (guilt?: number) => ({brush, frame}: PaintContext) => {
  const p = makePainter(brush, {t: 0, frame});
  paintRoom(p, FACE_CAM, true);
  paintKhaotu(p, FACE_CAM, {guilt, contact: 0.65});
};

const paintMaster = ({brush, frame}: PaintContext) => {
  const p = makePainter(brush, {t: 0, frame});
  paintRoom(p, ROOM_CAM);
  for (const [i, [x, , z]] of [K, S].entries()) {
    const contact = flatCircle(ROOM_CAM, [x, 0.022, z], i === 0 ? 0.17 : 0.13);
    washAt(p, 33900 + i, '#302e2a', 120, contact, 0.18, 0.2);
  }
  paintEvidence(p, ROOM_CAM);
  const som = paintSom(p, ROOM_CAM);
  paintKhaotu(p, ROOM_CAM, {mouth: 'open', wag: 0.4});
  if (som?.mouth) {
    const [x, y] = som.mouth;
    washAt(p, 33920, '#eee1c5', 255, ring(x + 12, y + 3, 3.3, 2.1, 6), 0.12, 0.15);
    washAt(p, 33921, '#eee1c5', 255, ring(x - 17, y + 1, 2.1, 1.8, 5), 0.12, 0.15);
  }
  paintSofa(p, ROOM_CAM);
};

const projectedQuad = (c: YCam, points: readonly V3[]): Quad | undefined => {
  const [a, b, d, e] = points.map((point) => camPoint(c, point));
  return a && b && d && e ? [a, b, d, e] : undefined;
};

const Numeral = ({points, children, tag = false}: {points: readonly V3[]; children: string; tag?: boolean}) => {
  const quad = projectedQuad(ROOM_CAM, points);
  if (!quad) return null;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 80, height: 55,
    transformOrigin: '0 0', transform: quadMatrix3d(80, 55, quad), display: 'grid', placeItems: 'center',
    color: tag ? '#2a221d' : '#486764', font: `700 ${tag ? 50 : 43}px Arial`, lineHeight: 1}}>{children}</div>;
};

const RoomNumerals = () => <>
  {[0.5, 1, 1.5].map((y) => <Numeral key={y} points={[
    [CHART_X + 0.205, y + 0.048, -0.99], [CHART_X + 0.335, y + 0.048, -0.99],
    [CHART_X + 0.335, y - 0.048, -0.99], [CHART_X + 0.205, y - 0.048, -0.99],
  ]}>{y.toFixed(1)}</Numeral>)}
  <Numeral points={TAG_FRONT} tag>1</Numeral>
</>;

const Room = ({caption = true, chrome = true, shade = 0.42}: {caption?: boolean; chrome?: boolean; shade?: number}) => (
  <AbsoluteFill>
    <BrushCanvas paint={paintMaster} paper={PAPER} />
    <RoomNumerals />
    <Grain opacity={0.07} />
    {shade > 0 && <CaptionShade tl={0.5} cues={[[0, 1, 1]]} strength={shade} scale={CAPTION_SCALE} bottomEdgeY={BOTTOM_EDGE} />}
    {chrome && <span lang="th" style={{position: 'absolute', top: 128, left: 120, fontSize: 22,
      fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#49445c')}}>{defaultChrome.channelLabel}</span>}
    {caption && <Subtitles text={TEST_CAPTION} style={{preset: 'outline', bottomEdgeY: BOTTOM_EDGE,
      scale: CAPTION_SCALE, ...CAPTION_OUTLINE}} />}
  </AbsoluteFill>
);

const Face = ({guilt}: {guilt?: number}) => (
  <AbsoluteFill>
    <BrushCanvas paint={facePainter(guilt)} paper={PAPER} />
    <Grain opacity={0.07} />
  </AbsoluteFill>
);

export const LOOKS = {
  'LF-FACE': () => <Face guilt={1} />,
  'LF-FACE-HALF': () => <Face guilt={0.5} />,
  'LF-FACE-REST': () => <Face guilt={0} />,
  'LF-FACE-PLAIN': () => <Face />,
  'LF-ROOM': () => <Room />,
  'LF-ROOM-NS': () => <Room shade={0} />,
  'LF-ROOM-BAND': () => <Room caption={false} chrome={false} />,
  'LF-ROOM-RAW': () => <Room caption={false} chrome={false} shade={0} />,
};
