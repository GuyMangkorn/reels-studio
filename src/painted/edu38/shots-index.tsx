import {useCallback} from 'react';
import {AbsoluteFill, Composition, getInputProps, registerRoot, useCurrentFrame} from 'remotion';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {Grain} from '../kit/screen';
import {drawPlate} from '../plate';
import {paintedShots} from '../registry';
import {LOOKS} from './look';

// EDU-EP38-SCENE-R1, end-exclusive F frames.
const shots = [
  ['B01-SH01', 0, 45], ['B01-SH02', 45, 127], ['B01-SH03', 127, 192], ['B01-SH04', 192, 304],
  ['B02-SH01', 304, 397], ['B02-SH02', 397, 538], ['B02-SH03', 538, 618],
  ['B03-SH01', 618, 711], ['B03-SH02', 711, 864], ['B03-SH03', 864, 1011],
  ['B03-SH04', 1011, 1078], ['B03-SH05', 1078, 1131],
  ['B04-SH01', 1131, 1262], ['B04-SH02', 1262, 1386],
  ['B05-SH01', 1386, 1521], ['B05-SH02', 1521, 1711], ['B06-SH01', 1711, 1956],
] as const;

type Row = (typeof shots)[number];
const settings = {width: 1080, height: 1920, fps: 30};
const CoinLook = LOOKS['LF-COIN'];

const Frame = ({row, f}: {row: Row; f: number}) => {
  const [id, start] = row, shot = paintedShots[`EDU38-${id}`];
  const props = getInputProps() as {guides?: boolean; tag?: boolean};
  const paint = useCallback(({brush}: PaintContext) => drawPlate(brush, shot, {tl: f / 30, ...settings}), [shot, f]);
  const F = start + f, seconds = F / 30;
  return <AbsoluteFill style={{background: shot.paper}}>
    <BrushCanvas paint={paint} paper={shot.paper} />
    <Grain opacity={0.06} />
    {props.guides && <div style={{position: 'absolute', inset: '1090px 0 auto', height: 254, borderBlock: '2px dashed #ffffff99'}} />}
    {props.tag !== false && <div style={{position: 'absolute', left: 22, bottom: 35, font: '600 30px sans-serif', color: 'white', background: '#121212bf', padding: '5px 9px'}}>
      {`${id} · EDU-EP38-SHORT · TH ${Math.floor(seconds / 60)}:${(seconds % 60).toFixed(1).padStart(4, '0')} · F${F} f${f}`}
    </div>}
  </AbsoluteFill>;
};

const Local = ({row}: {row: Row}) => <Frame row={row} f={useCurrentFrame()} />;
const SequenceQA = () => {
  const F = useCurrentFrame(), row = shots.find(([, a, b]) => a <= F && F < b);
  if (!row) throw new Error(`Missing EDU38 QA plate at frame ${F}`);
  return <Frame row={row} f={F - row[1]} />;
};

registerRoot(() => <>
  {shots.map((row) => <Composition key={row[0]} id={`EDU38-${row[0]}`} component={() => <Local row={row} />} durationInFrames={row[2] - row[1]} {...settings} />)}
  <Composition id="EDU38-HARD-QA" component={SequenceQA} durationInFrames={1956} {...settings} />
  <Composition id="EDU38-LF-COIN-QA" component={CoinLook} durationInFrames={1} {...settings} />
</>);
