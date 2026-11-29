// Standalone entry for interact-3d multi-action verification sheet (never in Root.tsx).
import {createElement, Fragment} from 'react';
import {Composition, registerRoot} from 'remotion';
import {
  DeepCurl50,
  DeepCurl85,
  DeepFloor85,
  InteractCounter45,
  InteractSit15,
  InteractSit45,
  InteractStep45,
  Lean50,
  LeanDeep85,
  LeanMid85,
  SeatMatrix,
  SideAfter45,
  SideAfter78,
  SideBefore,
} from './SofaInteract';

const dur = {width: 1080, height: 1920, fps: 30, durationInFrames: 1};
registerRoot(() =>
  createElement(
    Fragment,
    null,
    createElement(Composition, {id: 'INTERACT-SIT-45', component: InteractSit45, ...dur}),
    createElement(Composition, {id: 'INTERACT-SIT-15', component: InteractSit15, ...dur}),
    createElement(Composition, {id: 'INTERACT-COUNTER-45', component: InteractCounter45, ...dur}),
    createElement(Composition, {id: 'INTERACT-STEP-45', component: InteractStep45, ...dur}),
    createElement(Composition, {id: 'SIDE-BEFORE', component: SideBefore, ...dur}),
    createElement(Composition, {id: 'SIDE-AFTER-78', component: SideAfter78, ...dur}),
    createElement(Composition, {id: 'SIDE-AFTER-45', component: SideAfter45, ...dur}),
    createElement(Composition, {id: 'LEAN-MID-85', component: LeanMid85, ...dur}),
    createElement(Composition, {id: 'LEAN-DEEP-85', component: LeanDeep85, ...dur}),
    createElement(Composition, {id: 'LEAN-50', component: Lean50, ...dur}),
    createElement(Composition, {id: 'DEEP-CURL-85', component: DeepCurl85, ...dur}),
    createElement(Composition, {id: 'DEEP-FLOOR-85', component: DeepFloor85, ...dur}),
    createElement(Composition, {id: 'DEEP-CURL-50', component: DeepCurl50, ...dur}),
    createElement(Composition, {id: 'SEAT-MATRIX', component: SeatMatrix, width: 1080, height: 1920, fps: 30, durationInFrames: 16}),
  ),
);
