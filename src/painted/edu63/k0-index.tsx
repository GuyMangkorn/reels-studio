// Standalone QA entry for the EDU-EP63-SHORT K0 kit proof (Boss W5.2, 5 Dec 2026): one composition `EDU63K-<proof>` per proof in
// `k0-proof63.ts` (shot-local frames of the board shot it stands for). Same layers as `shots-index.tsx` (`frame63.tsx`); props
// {"caption": false}, {"guides": true}, {"tag": true} (burned-in label `K0-... -> <SHOT>`). Logged per frame as `SHOT63 <proof> f<local> {...}`.
// Kept out of src/Root.tsx.
//   ENTRY=src/painted/edu63/k0-index.tsx PFX=EDU63K sh scripts/edu-series/ep63/short/render-shots.sh k0v1 "K0-STAIRS:0,30,60"
import {useMemo} from 'react';
import {Composition, registerRoot, useCurrentFrame} from 'remotion';
import {Frame63} from './frame63';
import {K0_SHOTS} from './k0-proof63';

const settings = {width: 1080, height: 1920, fps: 30};

const Proof = ({k}: {k: number}) => {
  const [id, shot, g0, , fn] = K0_SHOTS[k], f = useCurrentFrame(), pic = useMemo(() => fn(f), [fn, f]);
  return <Frame63 id={id} pic={pic} f={f} g={g0 + f} tag={`${id} -> ${shot} K0 proof`} />;
};

registerRoot(() => <>
  {K0_SHOTS.map(([id, , , n], k) => <Composition key={id} id={`EDU63K-${id}`} component={() => <Proof k={k} />} durationInFrames={n} {...settings} />)}
</>);
