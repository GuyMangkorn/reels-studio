// Standalone entry for the EDU-EP56-LONG spike SP56-1 stills and W3.1 look frames (Film, 2026-11-30). Kept out of src/Root.tsx and the
// episode registry; one BrushCanvas per page; 1920 x 1080. Render on one Chrome: sh scripts/edu-series/ep56/long/render-looks.sh <version> [IDs]
import {createElement, Fragment} from 'react';
import {Composition, registerRoot} from 'remotion';
import {W56, H56} from './cast56';
import {LOOKS} from './look';

registerRoot(() =>
  createElement(Fragment, null, ...Object.entries(LOOKS).map(([k, component]) =>
    createElement(Composition, {key: k, id: `EDU56-${k}`, component, width: W56, height: H56, fps: 30, durationInFrames: 1}))),
);
