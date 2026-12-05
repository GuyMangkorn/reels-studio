// Standalone QA entry for the EDU-EP63-SHORT W5.2 shot plates (Boss K0, 5 Dec 2026): one composition `EDU63S-<shot>` per board shot (shot-local
// frames, BOARD-R3 ranges in `shots63.ts`), each from its own file `shots/<SHOT>.ts` (one shot, one file) through `registry63.ts`. Layers: the
// shot's paint on one BrushCanvas, vector marks under the three.js layer, the three.js hands and props (kit `Hands3D`), vector marks over it,
// light grain, the chrome (channel label, `เรื่องสมมุติ` per `label` from f112). Captions are Editor's (not drawn). Kept out of src/Root.tsx (the
// episode registry is Editor's at W5.3). The replay grade (`grade63.tsx`, `Pic63.grade` + `GradedPic63.gradeKeep`) is wired in `frame63.tsx`, not here (R4-09).
// Props: {"caption": false} drops the chrome; {"guides": true} draws the caption band 1090-1344; {"tag": true} burns in the preview label
// (shot ID, TH time, F/f). Measured anchors per frame are logged as `SHOT63 <id> f<local> {...}`.
//   sh scripts/edu-series/ep63/short/render-shots.sh <version> "B01-SH01:0,24,55" ...
import {Composition, registerRoot, useCurrentFrame} from 'remotion';
import {Frame63} from './frame63';
import {SHOT_FNS63} from './registry63';
import {rangeOf, SHOTS63, type Shot63} from './shots63';

const settings = {width: 1080, height: 1920, fps: 30};

const Shot = ({id}: {id: Shot63}) => {
  const f = useCurrentFrame(), pic = SHOT_FNS63[id](f), g = rangeOf(id).start + f;
  return <Frame63 id={id} pic={pic} f={f} g={g} tag={id} />;
};

registerRoot(() => <>
  {SHOTS63.map(([id]) => <Composition key={id} id={`EDU63S-${id}`} component={() => <Shot id={id} />} durationInFrames={rangeOf(id).n} {...settings} />)}
</>);
