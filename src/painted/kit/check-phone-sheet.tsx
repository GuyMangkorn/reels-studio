import {AbsoluteFill, Composition, registerRoot, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrushCanvas} from '../BrushCanvas';
import {drawFigure} from './cast';
import {CHECK_PHONE, checkPhoneAt} from './check-phone';
import {hardFill} from './draw';
import {add3, scale3, type V3} from './space';
import {Hands3D} from './hand3d';
import {makePainter} from './painter';
import {PEOPLE} from './people';
import {camPoint, type YCam} from './ycam';

const examples = {
  'KIT-PHONE-RIGHT': {side: 'right', cast: PEOPLE['man-parted'], tableHeight: 0.89},
  'KIT-PHONE-LEFT': {side: 'left', cast: PEOPLE['woman-tied'], tableHeight: 0.85},
} as const;

const Example = ({id}: {id: keyof typeof examples}) => {
  const frame = useCurrentFrame(), {fps} = useVideoConfig(), t = frame / fps;
  const {side, cast, tableHeight} = examples[id], dir = side === 'right' ? 1 : -1;
  const cam: YCam = {x: 0.18 * dir, y: 1.07, z: 1.47, f: 1590, yaw: 0, hy: 960};
  const shot = checkPhoneAt({t, cam, cast, at: [0, 0, 0], side, tableHeight});
  const {tableEdge, tableInward} = shot.contacts;
  const across: V3 = [-dir * tableInward[2], 0, dir * tableInward[0]];
  return (
    <AbsoluteFill style={{backgroundColor: '#e9e0ce'}}>
      <BrushCanvas paint={({brush}) => {
        const p = makePainter(brush, {t, frame});
        drawFigure(p, cast, shot.ground, shot.unit, shot.fig, t);
        const tablePoint = (depth: number, width: number) => add3(tableEdge, add3(scale3(tableInward, depth), scale3(across, width)));
        const top = [tablePoint(0, -0.32), tablePoint(0.68, -0.32), tablePoint(0.68, 0.18), tablePoint(0, 0.18)];
        const down: V3 = [0, -0.045, 0];
        const apron = [top[3], top[2], add3(top[2], down), add3(top[3], down)];
        const end = [top[0], top[3], add3(top[3], down), add3(top[0], down)];
        hardFill(p, 2, '#a57557', apron.map((v) => camPoint(cam, v)!));
        hardFill(p, 3, '#ac7d5d', end.map((v) => camPoint(cam, v)!));
        hardFill(p, 4, '#c79b76', top.map((v) => camPoint(cam, v)!));
      }} />
      <Hands3D cam={cam} arms={shot.arms} props={shot.props} />
    </AbsoluteFill>
  );
};

registerRoot(() => <>{(Object.keys(examples) as (keyof typeof examples)[]).map((id) => (
  <Composition key={id} id={id} component={Example} defaultProps={{id}} width={1080} height={1920} fps={24}
    durationInFrames={Math.ceil(CHECK_PHONE.duration * 24) + 1} />
))}</>);
