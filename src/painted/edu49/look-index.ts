// Standalone entry for the EDU-EP49-SHORT W3.1 look frames (Boss, 2026-11-28). Kept out of src/Root.tsx and the episode registry;
// one BrushCanvas per page. Render on one Chrome: sh scripts/edu-series/ep49/short/render-looks.sh <version> [IDs]
import {createElement, Fragment} from 'react';
import {Composition, registerRoot} from 'remotion';
import {LOOKS} from './look';

registerRoot(() =>
  createElement(
    Fragment,
    null,
    ...Object.entries(LOOKS).map(([k, component]) =>
      createElement(Composition, {
        key: k,
        id: `EDU49-${k}`,
        component,
        width: 1080,
        height: 1920,
        fps: 30,
        durationInFrames: 1,
      }),
    ),
  ),
);
