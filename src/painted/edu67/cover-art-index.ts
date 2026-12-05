// Standalone entry for the EDU-EP67-SHORT cover art stills (Cover, 5 Dec 2026). Kept out of src/Root.tsx and the episode registry.
// Render: sh scripts/edu-series/ep67/short/cover/render-art.sh
import {createElement, Fragment} from 'react';
import {Composition, registerRoot} from 'remotion';
import {COVER_ARTS} from './cover-art';

registerRoot(() =>
  createElement(Fragment, null, ...Object.entries(COVER_ARTS).map(([k, component]) =>
    createElement(Composition, {key: k, id: `EDU67-${k}`, component, width: 1080, height: 1920, fps: 30, durationInFrames: 1}))),
);
