// Standalone QA entry for the EDU-EP52-SHORT W5.2 shot plates (Boss hard batch, 29 Nov 2026): one composition `EDU52S-<shot>` per board shot
// (shot-local frames, BOARD-R6 ranges): the shot's Look (`shots-hard.ts` / `shots-easy.ts`) through `LookPicture`, the chrome (NG Story,
// `เรื่องสมมุติ` from global 167). Captions are Editor's (not drawn). Easy shots not built yet show a labelled placeholder. Kept out of
// src/Root.tsx. Props: {"caption": false} drops the chrome; {"guides": true} draws the caption band 1090–1344.
//   printf 'EDU52S-B01-SH01 0 out/edu52/shots/x.png\n' | node scripts/stills.mjs src/painted/edu52/shots-index.tsx --gl=angle
import {AbsoluteFill, Composition, getInputProps, registerRoot, useCurrentFrame} from 'remotion';
import {channelLabelLook, defaultChrome} from '../../scenes/media';
import {LookPicture, STORY_LABEL} from './look';
import {easyShots} from './shots-easy';
import {hardShots} from './shots-hard';
import {rangeOf, SHOTS52, type Shot52, type ShotFn} from './shots52';

const settings = {width: 1080, height: 1920, fps: 30};
export const shotFn = (id: Shot52): ShotFn | undefined => hardShots[id] ?? easyShots[id];

const Shot = ({id}: {id: Shot52}) => {
  const f = useCurrentFrame(), fn = shotFn(id), look = fn?.(f);
  const props = getInputProps() as {caption?: boolean; guides?: boolean};
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#2f4a2a')};
  return <AbsoluteFill style={{background: look?.paper ?? '#333'}}>
    {look ? <LookPicture look={look} /> : <div style={{position: 'absolute', top: 900, width: '100%', textAlign: 'center', color: '#ddd', fontSize: 48}}>{id}: easy batch missing</div>}
    {props.caption !== false && <>
      <span lang="th" style={{position: 'absolute', top: 128, left: 120, ...lab}}>{defaultChrome.channelLabel}</span>
      {look?.label && <span lang="th" style={{position: 'absolute', top: 158, left: 120, ...lab}}>{STORY_LABEL}</span>}
    </>}
    {props.guides && <div style={{position: 'absolute', left: 0, right: 0, top: 1090, height: 254, borderTop: '2px dashed #ffffff99', borderBottom: '2px dashed #ffffff99'}} />}
  </AbsoluteFill>;
};

registerRoot(() => <>
  {SHOTS52.map(([id]) => <Composition key={id} id={`EDU52S-${id}`} component={() => <Shot id={id} />} durationInFrames={rangeOf(id).n} {...settings} />)}
</>);
