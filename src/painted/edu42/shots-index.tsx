// Standalone QA entry for the EDU-EP42-SHORT W5.2 plates (Boss, 2026-11-23): one composition per built shot (`EDU42-<SHOT>`, shot-local
// frames) and EDU42-QA over the global frames of the built shots. Kept out of src/Root.tsx. Stills on one Chrome:
//   printf 'EDU42-B04-SH01 0 out/edu42/w52/B04-SH01-f0.png\n' | node scripts/stills.mjs src/painted/edu42/shots-index.tsx --gl=angle
import {useCallback} from 'react';
import {AbsoluteFill, Composition, getInputProps, registerRoot, useCurrentFrame} from 'remotion';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {Grain} from '../kit/screen';
import {drawPlate} from '../plate';
import {paintedShots} from '../registry';

// EDU-EP42-SCENE-R1 shot map, end-exclusive global frames.
export const EDU42_SHOTS = [
  ['B01-SH01', 0, 38], ['B01-SH02', 38, 106], ['B01-SH03', 106, 189], ['B01-SH04', 189, 240],
  ['B02-SH01', 240, 342], ['B02-SH02', 342, 456], ['B02-SH03', 456, 509],
  ['B03-SH01', 509, 586], ['B03-SH02', 586, 661], ['B03-SH03', 661, 681],
  ['B04-SH01', 681, 792], ['B04-SH02', 792, 909], ['B04-SH03', 909, 1002], ['B04-SH04', 1002, 1112],
  ['B05-SH01', 1112, 1184], ['B05-SH02', 1184, 1235], ['B05-SH03', 1235, 1316], ['B05-SH04', 1316, 1453],
  ['B06-SH01', 1453, 1519], ['B06-SH02', 1519, 1574], ['B06-SH03', 1574, 1731],
] as const;

type Row = (typeof EDU42_SHOTS)[number];
const settings = {width: 1080, height: 1920, fps: 30};
const built = EDU42_SHOTS.filter(([id]) => paintedShots[`EDU42-${id}`]);

const Frame = ({row, f}: {row: Row; f: number}) => {
  const [id, start] = row, shot = paintedShots[`EDU42-${id}`];
  const props = getInputProps() as {guides?: boolean; tag?: boolean};
  const paint = useCallback(({brush}: PaintContext) => drawPlate(brush, shot, {tl: f / 30, ...settings}), [shot, f]);
  const F = start + f;
  const Over = shot.Overlay;
  return <AbsoluteFill style={{background: shot.paper}}>
    <BrushCanvas paint={paint} paper={shot.paper} />
    {Over && <Over tl={f / 30} {...settings} camera={shot.camera(f / 30)} opacity={1} />}
    <Grain opacity={0.06} />
    {props.guides && <div style={{position: 'absolute', inset: '1090px 0 auto', height: 254, borderBlock: '2px dashed #ffffff99'}} />}
    {props.tag !== false && <div style={{position: 'absolute', left: 22, bottom: 35, font: '600 30px sans-serif', color: 'white', background: '#121212bf', padding: '5px 9px'}}>
      {`${id} · EDU-EP42 · G${F} L${f}`}
    </div>}
  </AbsoluteFill>;
};

const Local = ({row}: {row: Row}) => <Frame row={row} f={useCurrentFrame()} />;

registerRoot(() => <>
  {built.map((row) => <Composition key={row[0]} id={`EDU42-${row[0]}`} component={() => <Local row={row} />} durationInFrames={row[2] - row[1]} {...settings} />)}
</>);
