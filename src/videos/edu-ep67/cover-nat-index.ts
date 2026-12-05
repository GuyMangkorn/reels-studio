// Standalone entry for the EDU-EP67-SHORT NAT-style covers (Cover, 5 Dec 2026). Kept out of src/Root.tsx and the registries.
// Render: sh scripts/edu-series/ep67/short/cover/render-covers.sh
import {createElement, Fragment} from 'react';
import {Composition, registerRoot} from 'remotion';
import {COVER_NAT} from './cover-nat';

registerRoot(() =>
  createElement(Fragment, null, ...Object.entries(COVER_NAT).map(([k, component]) =>
    createElement(Composition, {key: k, id: `EDU67-COVER-${k}`, component, width: 1080, height: 1920, fps: 30, durationInFrames: 1}))),
);
