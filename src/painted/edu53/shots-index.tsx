// Standalone QA entry for the EDU-EP53-SHORT W5.2 shot plates (Boss batch H1, 29 Nov 2026): one composition `EDU53S-<shot>` per board shot
// (shot-local frames, BOARD-R2 ranges): the shot's LookDef (`shots-h1.ts`, `shots-h2.ts`, `shots-e1.ts` through `shotFn`, shots-map.ts) through `LookPicture`, the chrome
// (NG Story, `เรื่องสมมุติ` from global 78). Captions are Editor's (not drawn). Shots not built yet show a labelled placeholder. Kept out of
// src/Root.tsx. Props: {"caption": false} drops the chrome; {"guides": true} draws the caption band 1090–1344.
//   printf 'EDU53S-B01-SH01 0 out/edu53/shots/x.png\n' | node scripts/stills.mjs src/painted/edu53/shots-index.tsx --gl=angle
import {AbsoluteFill, Composition, getInputProps, registerRoot, useCurrentFrame} from 'remotion';
import {channelLabelLook, defaultChrome} from '../../scenes/media';
import {LookPicture, STORY_LABEL} from './look';
import {shotFn} from './shots-map';
import {rangeOf, SHOTS53, type Shot53} from './shots53';

const settings = {width: 1080, height: 1920, fps: 30};

const Shot = ({id}: {id: Shot53}) => {
  const f = useCurrentFrame(), fn = shotFn(id), look = fn?.(f);
  const props = getInputProps() as {caption?: boolean; guides?: boolean};
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#2f4a2a')};
  return <AbsoluteFill style={{background: look?.paper ?? '#333'}}>
    {look ? <LookPicture look={look} /> : <div style={{position: 'absolute', top: 900, width: '100%', textAlign: 'center', color: '#ddd', fontSize: 48}}>{id}: not built yet</div>}
    {props.caption !== false && <>
      <span lang="th" style={{position: 'absolute', top: 128, left: 120, ...lab}}>{defaultChrome.channelLabel}</span>
      {look?.label && <span lang="th" style={{position: 'absolute', top: 158, left: 120, ...lab}}>{STORY_LABEL}</span>}
    </>}
    {props.guides && <div style={{position: 'absolute', left: 0, right: 0, top: 1090, height: 254, borderTop: '2px dashed #ffffff99', borderBottom: '2px dashed #ffffff99'}} />}
  </AbsoluteFill>;
};

registerRoot(() => <>
  {SHOTS53.map(([id]) => <Composition key={id} id={`EDU53S-${id}`} component={() => <Shot id={id} />} durationInFrames={rangeOf(id).n} {...settings} />)}
</>);
