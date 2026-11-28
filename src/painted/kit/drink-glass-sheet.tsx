import {AbsoluteFill, Composition, registerRoot, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrushCanvas} from '../BrushCanvas';
import {drawFigure} from './cast';
import {DRINK_GLASS, drinkGlassAt} from './drink-glass';
import {hardFill, quadY} from './draw';
import {EXPRESSIONS} from './expressions';
import {Hands3D} from './hand3d';
import {makePainter} from './painter';
import {PEOPLE} from './people';
import {camPoint, type YCam} from './ycam';

const examples = {
  'KIT-DRINK-RIGHT': {side: 'right', cast: PEOPLE['man-parted'], tableHeight: 0.88},
  'KIT-DRINK-LEFT': {side: 'left', cast: PEOPLE['woman-tied'], tableHeight: 0.84},
} as const;

const Example = ({id}: {id: keyof typeof examples}) => {
  const frame = useCurrentFrame(), {fps} = useVideoConfig(), t = frame / fps;
  const {side, cast, tableHeight} = examples[id], dir = side === 'right' ? 1 : -1;
  const cam: YCam = {x: 0.18 * dir, y: 1.07, z: 1.47, f: 1590, yaw: 0, hy: 960};
  const shot = drinkGlassAt({t, cam, cast, at: [0, 0, 0], side, tableHeight});
  const nearEdge = 0.26 * dir, farEdge = 0.91 * dir;
  const sipping = t >= DRINK_GLASS.duration * DRINK_GLASS.beats.mouth && t <= DRINK_GLASS.duration * DRINK_GLASS.beats.lower;
  return (
    <AbsoluteFill style={{backgroundColor: '#e9e0ce'}}>
      <BrushCanvas paint={({brush}) => {
        const p = makePainter(brush, {t, frame});
        const face = {...EXPRESSIONS.neutral, look: [0.5, sipping ? 0 : 0.25] as [number, number]};
        drawFigure(p, cast, shot.ground, shot.unit, {...shot.fig, face}, t);
        const top = quadY(tableHeight, nearEdge, farEdge, -0.23, 0.18);
        const apron = [top[3], top[2], [farEdge, tableHeight - 0.045, 0.18], [nearEdge, tableHeight - 0.045, 0.18]] as typeof top;
        hardFill(p, 2, '#a57557', apron.map((v) => camPoint(cam, v)!));
        hardFill(p, 3, '#c79b76', top.map((v) => camPoint(cam, v)!));
      }} />
      <Hands3D cam={cam} arms={shot.arms} props={shot.props} />
    </AbsoluteFill>
  );
};

registerRoot(() => <>{(Object.keys(examples) as (keyof typeof examples)[]).map((id) => (
  <Composition key={id} id={id} component={Example} defaultProps={{id}} width={1080} height={1920} fps={24}
    durationInFrames={DRINK_GLASS.duration * 24 + 1} />
))}</>);
