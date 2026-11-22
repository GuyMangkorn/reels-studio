// Standalone W3 gate entry. Render EDU33-LF-* f0 via scripts/stills.mjs.
import {createElement, Fragment} from 'react';
import {Composition, registerRoot} from 'remotion';
import {LOOKS} from './look';
import {ROUND_TWO_LOOKS} from './gates';

registerRoot(() => createElement(Fragment, null, ...Object.entries({...LOOKS, ...ROUND_TWO_LOOKS}).map(([name, component]) =>
  createElement(Composition, {key: name, id: `EDU33-${name}`, component, width: 1080, height: 1920, fps: 30, durationInFrames: 1}))));
