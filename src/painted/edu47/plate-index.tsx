// Standalone entry for the EDU-EP47-SHORT W5.2 shot plates (Boss, 26 Nov 2026): one composition per shot, `EDU47P-<shot>`, the registered plate
// (src/painted/registry.ts) painted at the shot-local frame with its Overlay; no captions or chrome (clean frames for caption-zone). Kept out of
// src/Root.tsx; Editor's timeline selects the plates by id `EDU47-<shot>`. Pass 2: all 18 shots (hard and easy) register as `EDU47-<shot>`,
// so this entry lists every shot in N47.
// printf 'EDU47P-B01-SH01 0 out/edu47/w52/b01sh01_f000.png\n' | node scripts/stills.mjs src/painted/edu47/plate-index.tsx
import {createElement, Fragment, useCallback} from 'react';
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {drawPlate} from '../plate';
import {paintedShots} from '../registry';
import {N47, plateId} from './shot47';

const Plate = ({shot: id}: {shot: string}) => {
  const {fps, width, height} = useVideoConfig(), frame = useCurrentFrame(), shot = paintedShots[plateId(id)], tl = frame / fps;
  const paint = useCallback(({brush, frame: f}: PaintContext) => drawPlate(brush, shot, {tl: f / fps, fps, width, height}), [shot, fps, width, height]);
  const Overlay = shot.Overlay;
  return (
    <AbsoluteFill style={{backgroundColor: shot.paper}}>
      <BrushCanvas paint={paint} paper={shot.paper} />
      {Overlay && <Overlay tl={tl} width={width} height={height} camera={shot.camera(tl)} opacity={1} />}
    </AbsoluteFill>
  );
};

registerRoot(() => createElement(Fragment, null, ...Object.keys(N47).filter((id) => paintedShots[plateId(id)]).map((id) =>
  createElement(Composition, {key: id, id: `EDU47P-${id}`, component: () => createElement(Plate, {shot: id}), width: 1080, height: 1920, fps: 30, durationInFrames: N47[id]}))));
