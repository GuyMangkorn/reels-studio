// Standalone QA entry for the EDU-EP50-SHORT W5.2 plates (Boss hard batch, 28 Nov 2026): one composition `EDU50S-<shot>` for EVERY board shot (shot-local
// frames): canvas, light Grain, chrome (NG Story; เรื่องสมมุติ on composition [246,973) and [1268,1864)). A shot whose plate is not registered yet (easy batch,
// src/painted/edu50/shots-easy.ts `easyShots`) shows a labelled placeholder, so the easy batch only fills `easyShots`. Kept out of src/Root.tsx; captions
// are Editor's (Ep50 cards not built here). Props: {"caption": false} drops the chrome; {"guides": true} draws the caption band 1090-1344.
//   printf 'EDU50S-B01-SH01 0 out/edu50/hard/x.png\n' | node scripts/stills.mjs src/painted/edu50/shots-index.tsx --gl=angle
import {useCallback} from 'react';
import {AbsoluteFill, Composition, getInputProps, registerRoot, useCurrentFrame} from 'remotion';
import {channelLabelLook, defaultChrome} from '../../scenes/media';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {Grain} from '../kit/screen';
import {drawPlate} from '../plate';
import type {PaintedShot} from '../shot';
import {edu50Shots} from '../shots/edu50';
import {STORY_LABEL} from './look';
import {plateId, rangeOf, SHOTS50, type Shot50} from './poses';

const settings = {width: 1080, height: 1920, fps: 30};
const labelOn = (c: number) => (c >= 246 && c < 973) || c >= 1268;

const Frame = ({shot, id, f}: {shot?: PaintedShot; id: Shot50; f: number}) => {
  const tl = f / 30, {start} = rangeOf(id);
  const props = getInputProps() as {caption?: boolean; guides?: boolean};
  const paint = useCallback(({brush}: PaintContext) => { if (shot) drawPlate(brush, shot, {tl, ...settings}); }, [shot, tl]);
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#2f4a2a')};
  return <AbsoluteFill style={{background: shot?.paper ?? '#333'}}>
    {shot ? <BrushCanvas paint={paint} paper={shot.paper} /> : <div style={{position: 'absolute', top: 900, width: '100%', textAlign: 'center', color: '#ddd', fontSize: 48}}>{id}: easy batch pending</div>}
    {shot?.Overlay && <shot.Overlay tl={tl} {...settings} camera={shot.camera(tl)} opacity={1} />}
    <Grain opacity={0.05} />
    {props.caption !== false && <>
      <span lang="th" style={{position: 'absolute', top: 128, left: 120, ...lab}}>{defaultChrome.channelLabel}</span>
      {labelOn(start + f) && <span lang="th" style={{position: 'absolute', top: 158, left: 120, ...lab}}>{STORY_LABEL}</span>}
    </>}
    {props.guides && <div style={{position: 'absolute', left: 0, right: 0, top: 1090, height: 254, borderTop: '2px dashed #ffffff99', borderBottom: '2px dashed #ffffff99'}} />}
  </AbsoluteFill>;
};
const Local = ({id}: {id: Shot50}) => <Frame id={id} shot={edu50Shots.find((s) => s.id === plateId(id))} f={useCurrentFrame()} />;

registerRoot(() => <>
  {SHOTS50.map(([id]) => <Composition key={id} id={`EDU50S-${id}`} component={() => <Local id={id} />} durationInFrames={rangeOf(id).n} {...settings} />)}
</>);
