import {createElement, Fragment, useCallback} from 'react';
import {AbsoluteFill, Composition, registerRoot} from 'remotion';
import {CAPTION_OUTLINE, channelLabelLook, defaultChrome} from '../../scenes/media';
import {Subtitles} from '../../scenes/Subtitles';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {makePainter, type Painter} from '../kit/painter';
import {Grain} from '../kit/screen';
import {LOOK_DEFS, orbit, paintLook, type LookDef} from './looks';
import {paintKhiao25, type Khiao25Pose} from './khiao25d';
import {paintBark, paintContact, paintSetBack, paintSetFront} from './set';

// SPIKE (EDU-EP50-SHORT, Boss, 28 Nov 2026): current p5 creature vs the 2.5D flat Khiao (khiao25d.ts) on the same SET-BRANCH, cameras and colours.
// Standalone entry, not in src/Root.tsx; the W3.1 looks (look-index.ts) are untouched. Render on one Chrome:
//   printf 'EDU50S-<ID> 0 out/edu50/spike25d/<ID>.png\n' | node scripts/stills.mjs src/painted/edu50/spike25d.tsx --gl=angle
// IDs: CUR-/K25-STRAIGHT (LF-BRANCH camera), CUR-/K25-ORBIT25 (same, yaw -18 -> -43), CUR-/K25-DISPLAY (LS-KHIAO-DISPLAY camera, full flush + display).

type Spike = {base: LookDef; k25?: {at: number; pose: Khiao25Pose}};
const LF = LOOK_DEFS['LF-BRANCH'], DS = LOOK_DEFS['LS-KHIAO-DISPLAY'];
const branch: Khiao25Pose = {skin: {from: 'rest', to: 'flush', t: 0.3}, look: [1, 0.05]};
// anchor x: the current placement's body axis (placeAt: snout x - 0.0865)
const SPIKES: Record<string, () => Spike> = {
  'CUR-STRAIGHT': () => ({base: LF()}),
  'K25-STRAIGHT': () => ({base: LF(), k25: {at: -0.08 - 0.0865, pose: branch}}),
  'CUR-ORBIT25': () => ({base: {...LF(), cam: orbit([-0.11, 0.045, 0], 0.30, -43, 0.06, 1500, -3, 640)}}),
  'K25-ORBIT25': () => ({base: {...LF(), cam: orbit([-0.11, 0.045, 0], 0.30, -43, 0.06, 1500, -3, 640)}, k25: {at: -0.08 - 0.0865, pose: branch}}),
  'CUR-DISPLAY': () => ({base: DS()}),
  'K25-DISPLAY': () => ({base: DS(), k25: {at: 0.05 - 0.0865, pose: {skin: {from: 'flush'}, display: 1, look: [1, 0.05]}}}),
};

const paint25 = (p: Painter, L: LookDef, k: NonNullable<Spike['k25']>) => {
  paintSetBack(p, L.cam);
  const probe = paintKhiao25(null, L.cam, {at: k.at, dir: 1, seed: 90000}, k.pose);
  paintContact(p, L.cam, probe.feet, probe.belly, probe.gap);
  const r = paintKhiao25(p, L.cam, {at: k.at, dir: 1, seed: 90000}, k.pose);
  paintBark(p, L.cam, r.masks);
  paintSetFront(p, L.cam, L.front ?? false);
};

const Still = ({id}: {id: string}) => {
  const {base: look, k25} = SPIKES[id]();
  const fn = useCallback(({brush, frame: f}: PaintContext) => { const p = makePainter(brush, {t: look.t, frame: f, fade: look.paper}); if (k25) paint25(p, look, k25); else paintLook(p, look); }, [look, k25]);
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#2f4a2a')};
  return (
    <AbsoluteFill style={{background: look.paper}}>
      <BrushCanvas paint={fn} paper={look.paper} />
      <Grain opacity={0.05} />
      {look.caption && <Subtitles text={look.caption} style={{preset: 'outline', bottomEdgeY: 1344, scale: 1.4, ...CAPTION_OUTLINE}} />}
      <span lang="th" style={{position: 'absolute', top: 128, left: 120, ...lab}}>{defaultChrome.channelLabel}</span>
    </AbsoluteFill>
  );
};

registerRoot(() => createElement(Fragment, null, ...Object.keys(SPIKES).map((k) =>
  createElement(Composition, {key: k, id: `EDU50S-${k}`, component: () => <Still id={k} />, width: 1080, height: 1920, fps: 30, durationInFrames: 1}))));
