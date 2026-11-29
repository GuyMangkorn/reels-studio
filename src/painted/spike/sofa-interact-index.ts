// Standalone entry for interact-3d multi-action verification sheet (never in Root.tsx).
import {createElement, Fragment} from 'react';
import {Composition, registerRoot} from 'remotion';
import {InteractCounter45, InteractSit0, InteractSit15, InteractSit45, InteractStep45} from './SofaInteract';

const dur = {width: 1080, height: 1920, fps: 30, durationInFrames: 1};
registerRoot(() =>
  createElement(
    Fragment,
    null,
    createElement(Composition, {id: 'INTERACT-SIT-45', component: InteractSit45, ...dur}),
    createElement(Composition, {id: 'INTERACT-SIT-15', component: InteractSit15, ...dur}),
    createElement(Composition, {id: 'INTERACT-SIT-0', component: InteractSit0, ...dur}),
    createElement(Composition, {id: 'INTERACT-COUNTER-45', component: InteractCounter45, ...dur}),
    createElement(Composition, {id: 'INTERACT-STEP-45', component: InteractStep45, ...dur}),
  ),
);
