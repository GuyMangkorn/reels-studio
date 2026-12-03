import {useCallback} from 'react';
import {AbsoluteFill, Composition, getInputProps, registerRoot, useCurrentFrame} from 'remotion';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {Grain} from '../kit/screen';
import {drawPlate} from '../plate';
import {edu57Shots} from '../shots/edu57';
import {EDU57_TIMING} from './plate';

// EDU-EP57-SHORT W5.2 QA entry (Boss, 2026-12-03): one composition per built plate `EDU57-<shot>` (shot-local frames) with the canvas, the
// overlay (Hands3D + slice meshes), a light Grain and a burned-in preview label (shot ID, deliverable, TH time, F global, f shot-local).
// Props {"guides": true} adds the caption band 1090-1344; {"tag": false} drops the label (measurements). Kept out of src/Root.tsx.
const settings = {width: 1080, height: 1920, fps: 30};
const byId = Object.fromEntries(edu57Shots.map((s) => [s.id, s]));

const Frame = ({id, start, f}: {id: string; start: number; f: number}) => {
  const shot = byId[`EDU57-${id}`], tl = f / 30, camera = shot.camera(tl);
  const props = getInputProps() as {guides?: boolean; tag?: boolean};
  const paint = useCallback(({brush}: PaintContext) => drawPlate(brush, shot, {tl, ...settings}), [shot, tl]);
  const F = start + f, s = F / 30, O = shot.Overlay;
  const push = camera.s !== 1 || camera.dx !== 0 || camera.dy !== 0;
  return <AbsoluteFill style={{background: shot.paper}}>
    <AbsoluteFill style={push ? {transformOrigin: '0 0', transform: `translate(${camera.fx + camera.dx}px, ${camera.fy + camera.dy}px) scale(${camera.s}) translate(${-camera.fx}px, ${-camera.fy}px)`} : undefined}>
      <BrushCanvas paint={paint} paper={shot.paper} />
    </AbsoluteFill>
    {O && <O {...settings} tl={tl} camera={camera} opacity={1} />}
    <Grain opacity={0.06} />
    {props.guides && <div style={{position: 'absolute', inset: '1090px 0 auto', height: 254, borderBlock: '2px dashed #ffffff99'}} />}
    {props.tag !== false && <div style={{position: 'absolute', left: 22, bottom: 35, font: '600 30px sans-serif', color: 'white', background: '#121212bf', padding: '5px 9px'}}>
      {`${id} · EDU-EP57-SHORT · TH ${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0')} · F${F} f${f}`}
    </div>}
  </AbsoluteFill>;
};
const Local = ({id, start}: {id: string; start: number}) => <Frame id={id} start={start} f={useCurrentFrame()} />;

registerRoot(() => <>
  {EDU57_TIMING.filter(([id]) => byId[`EDU57-${id}`]).map(([id, a, b]) => <Composition key={id} id={`EDU57-${id}`} component={() => <Local id={id} start={a} />} durationInFrames={b - a} {...settings} />)}
</>);
