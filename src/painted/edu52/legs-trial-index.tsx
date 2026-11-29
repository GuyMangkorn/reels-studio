// Standalone QA entry for the EDU-EP52-SHORT LEGS-TRIAL stills (Boss, 29 Nov 2026; `legs-trial.ts`): one 1-frame composition
// `EDU52L-<shot>-<lens>` per story moment and trial lens. Each takes the shot's own Look at the compared local frame (`shots-hard.ts` /
// `shots-easy.ts`, unchanged) and swaps only the lens and the opt-in `legs3d` pose. Kept out of src/Root.tsx. Props as `shots-index.tsx`:
// {"caption": false} drops the chrome; {"guides": true} draws the caption band 1090–1344.
//   printf 'EDU52L-B02-SH05-front 0 out/edu52/legs-trial/x.png\n' | node scripts/stills.mjs src/painted/edu52/legs-trial-index.tsx --gl=angle
import {AbsoluteFill, Composition, getInputProps, registerRoot} from 'remotion';
import {channelLabelLook, defaultChrome} from '../../scenes/media';
import {type CamFrontOpts} from './set-taxi';
import {camTrial, LEGS_HOLD, LEGS_RELAX, type SeatedLegPose, TRIAL_LENS} from './legs-trial';
import {LookPicture, STORY_LABEL, type Look} from './look';
import {easyShots} from './shots-easy';
import {hardShots} from './shots-hard';
import type {Shot52} from './shots52';

const settings = {width: 1080, height: 1920, fps: 30};
/** The compared moments: shot, local frame (the frame the sheet shows for the current shot too), leg pose, per-lens field overrides. */
export const LEGS_TRIAL_MOMENTS: {shot: Shot52; local: number; legs: SeatedLegPose; lens?: Partial<Record<keyof typeof TRIAL_LENS, CamFrontOpts>>}[] = [
  {shot: 'B02-SH05', local: 40, legs: LEGS_HOLD},
  // r2 fix: the slid-forward feet left the frame on TRIAL-Q; aim 0.15 m further forward and widen a little
  {shot: 'B04-SH03', local: 80, legs: LEGS_RELAX, lens: {q: {pivot: [0.2, 1.0, -0.36], f: 1650}}},
];

const trialLook = (shot: Shot52, local: number, legs: SeatedLegPose, k: keyof typeof TRIAL_LENS, o?: CamFrontOpts): Look | undefined => {
  const look = (hardShots[shot] ?? easyShots[shot])?.(local);
  return look?.taxi ? {...look, taxi: {...look.taxi, yc: camTrial(k, o), legs3d: legs}} : undefined;
};

const Trial = ({look}: {look?: Look}) => {
  const props = getInputProps() as {caption?: boolean; guides?: boolean};
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#2f4a2a')};
  return <AbsoluteFill style={{background: look?.paper ?? '#333'}}>
    {look && <LookPicture look={look} />}
    {props.caption !== false && <>
      <span lang="th" style={{position: 'absolute', top: 128, left: 120, ...lab}}>{defaultChrome.channelLabel}</span>
      {look?.label && <span lang="th" style={{position: 'absolute', top: 158, left: 120, ...lab}}>{STORY_LABEL}</span>}
    </>}
    {props.guides && <div style={{position: 'absolute', left: 0, right: 0, top: 1090, height: 254, borderTop: '2px dashed #ffffff99', borderBottom: '2px dashed #ffffff99'}} />}
  </AbsoluteFill>;
};

registerRoot(() => <>
  {LEGS_TRIAL_MOMENTS.flatMap(({shot, local, legs, lens}) => (Object.keys(TRIAL_LENS) as (keyof typeof TRIAL_LENS)[]).map((k) =>
    <Composition key={`${shot}-${k}`} id={`EDU52L-${shot}-${k}`} component={() => <Trial look={trialLook(shot, local, legs, k, lens?.[k])} />} durationInFrames={1} {...settings} />))}
</>);
