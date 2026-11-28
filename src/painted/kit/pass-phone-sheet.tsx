import {AbsoluteFill, Composition, registerRoot, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrushCanvas} from '../BrushCanvas';
import {drawFigure} from './cast';
import {ell, hardFill} from './draw';
import {Hands3D} from './hand3d';
import {makePainter} from './painter';
import {PASS_PHONE, passPhoneAt} from './pass-phone';
import {PEOPLE} from './people';
import type {YCam} from './ycam';

const examples = {
  'KIT-PASS-PHONE-RIGHT': {direction: 'right', giver: PEOPLE['man-parted'], receiver: PEOPLE['woman-tied']},
  'KIT-PASS-PHONE-LEFT': {direction: 'left', giver: PEOPLE['woman-tied'], receiver: PEOPLE['man-parted']},
} as const;

const Example = ({id}: {id: keyof typeof examples}) => {
  const frame = useCurrentFrame(), {fps} = useVideoConfig(), t = frame / fps;
  const example = examples[id];
  const cam: YCam = {x: 0, y: 1.04, z: 1.48, f: 1020, yaw: 0, hy: 960};
  const shot = passPhoneAt({cam, at: [0, 0, 0], t, ...example});
  return (
    <AbsoluteFill style={{backgroundColor: '#e9e0ce'}}>
      <BrushCanvas paint={({brush}) => {
        const p = makePainter(brush, {t, frame});
        hardFill(p, 2, '#d3c4ad', [[0, 1610], [1080, 1610], [1080, 1920], [0, 1920]]);
        for (const who of ['giver', 'receiver'] as const) {
          const {fig, ground, unit} = shot[who];
          hardFill(p, who === 'giver' ? 3 : 4, '#b9ab95', ell(ground[0], ground[1] + 3, unit * 0.14, 8, 24));
          drawFigure(p, example[who], ground, unit, fig, t);
        }
      }} />
      <Hands3D cam={cam} arms={shot.arms} props={shot.props} />
    </AbsoluteFill>
  );
};

registerRoot(() => <>{(Object.keys(examples) as (keyof typeof examples)[]).map((id) => (
  <Composition key={id} id={id} component={Example} defaultProps={{id}} width={1080} height={1920} fps={24}
    durationInFrames={Math.ceil(PASS_PHONE.duration * 24) + 1} />
))}</>);
