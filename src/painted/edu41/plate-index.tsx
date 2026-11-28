// Standalone entry for the EDU-EP41-SHORT W5.2 shot plates (Boss, 27 Nov 2026): one composition per registered shot, `EDU41P-<shot>`, the
// plate (src/painted/registry.ts `EDU41-<shot>`) painted at the shot-local frame with its Overlay; no captions or chrome (clean frames for
// caption-zone). Props {"label": true} burns in the QA label (shot ID, deliverable, composition time TH m:ss.s, plate frame f). Kept out of
// src/Root.tsx; Editor's timeline selects the plates by id `EDU41-<shot>`.
// printf 'EDU41P-B01-SH03 60 out/edu41/w52/B01-SH03_mid_f60.png\n' | node scripts/stills.mjs src/painted/edu41/plate-index.tsx --gl=angle
import {createElement, Fragment, useCallback} from 'react';
import {AbsoluteFill, Composition, getInputProps, registerRoot, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {drawPlate} from '../plate';
import {paintedShots} from '../registry';
import {N41, plateId, START41} from './shot41';

const Plate = ({shot: id}: {shot: string}) => {
  const {fps, width, height} = useVideoConfig(), frame = useCurrentFrame(), shot = paintedShots[plateId(id)], tl = frame / fps;
  const paint = useCallback(({brush, frame: f}: PaintContext) => drawPlate(brush, shot, {tl: f / fps, fps, width, height}), [shot, fps, width, height]);
  const Overlay = shot.Overlay, label = (getInputProps() as {label?: boolean}).label, F = START41[id] + frame, s = F / 30;
  return (
    <AbsoluteFill style={{backgroundColor: shot.paper}}>
      <BrushCanvas paint={paint} paper={shot.paper} />
      {Overlay && <Overlay tl={tl} width={width} height={height} camera={shot.camera(tl)} opacity={1} />}
      {label && <div style={{position: 'absolute', left: 16, bottom: 16, padding: '4px 10px', background: 'rgba(0,0,0,0.6)', color: '#fff', font: '600 26px monospace'}}>
        {`${id} · EDU-EP41-SHORT · TH ${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0')} [f${frame}] · W5.2`}</div>}
    </AbsoluteFill>
  );
};

registerRoot(() => createElement(Fragment, null, ...Object.keys(N41).filter((id) => paintedShots[plateId(id)]).map((id) =>
  createElement(Composition, {key: id, id: `EDU41P-${id}`, component: () => createElement(Plate, {shot: id}), width: 1080, height: 1920, fps: 30, durationInFrames: N41[id]}))));
