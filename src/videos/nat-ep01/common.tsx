import type {ComponentType} from 'react';
import {channelLabelLook} from '../../scenes/media';
import {AbsoluteFill} from 'remotion';

/** One runtime shot (scene sheets NAT-EP01-SHEETS-R1): `from` is the composition frame g, `frames` its length. */
export type ShotDef = {id: string; from: number; frames: number; Shot: ComponentType};

/** Channel mark (top left), screen-locked; the composition draws it once (as the look frames did). */
export const Mark = () => <AbsoluteFill style={{pointerEvents: 'none'}}>
  <span lang="th" style={{position: 'absolute', top: 128, left: 120, fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#fff')}}>NG Story</span>
</AbsoluteFill>;

/** Converts a script unit list given on the composition clock g into shot-local ranges. */
export const units = (from: number, list: readonly (readonly [string, number, number])[]) =>
  list.map(([text, g0, g1]) => ({text, from: g0 - from, until: g1 - from}));
