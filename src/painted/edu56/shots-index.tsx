// Standalone QA entry for the EDU-EP56-LONG W5.2 shot plates (Boss A0, 30 Nov 2026): one composition `EDU56S-<shot>` per board shot
// (shot-local frames, EDU-EP56-BOARD-R2 ranges in shots56.ts), each from its own file `shots/<SHOT>.tsx`, drawn by frame56.tsx exactly as the
// episode composition draws it. Kept out of src/Root.tsx (README "Videos and parallel work"). Props: {"guides": true} draws the Long caption
// band (CAPTION_BAND56, x 240-1680, y 860-1010); {"tag": true} burns in the preview label (shot ID, deliverable, TH time, F/f). Measured
// anchors per frame are logged as `SHOT56 <id> f<local> {...}`. Renders need --gl=angle:
//   sh scripts/edu-series/ep56/long/render-shots.sh <version> "C01-S01-SH01:0,20,38" ...
import {AbsoluteFill, Composition, getInputProps, registerRoot, useCurrentFrame} from 'remotion';
import {CAPTION_BAND56, H56, W56} from './cast56';
import {ShotFrame56} from './frame56';
import {SHOT_FNS56} from './registry56';
import {FPS56, rangeOf, SHOTS56, type Shot56} from './shots56';

const r = (v: unknown, d = 0): unknown => d > 3 ? undefined : typeof v === 'number' ? Math.round(v) : Array.isArray(v) ? (v.length > 8 ? undefined : v.map((x) => r(x, d + 1)))
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([, x]) => typeof x !== 'function').map(([k, x]) => [k, r(x, d + 1)])) : v;
export const thTime = (g: number) => `${Math.floor(g / (60 * FPS56))}:${((g / FPS56) % 60).toFixed(1).padStart(4, '0')}`;

const Shot = ({id}: {id: Shot56}) => {
  const f = useCurrentFrame(), pic = SHOT_FNS56[id](f), g = rangeOf(id).start + f;
  const props = getInputProps() as {guides?: boolean; tag?: boolean};
  const B = CAPTION_BAND56;
  return <AbsoluteFill>
    <ShotFrame56 id={id} pic={pic} onLog={(o) => console.log(`SHOT56 ${id} f${f} ${JSON.stringify(r(o))}`)} />
    {props.guides && <div style={{position: 'absolute', left: B.x0, top: B.y0, width: B.x1 - B.x0, height: B.y1 - B.y0, border: '3px dashed rgba(255,230,90,0.95)'}} />}
    {props.tag && <div style={{position: 'absolute', left: 12, bottom: 12, padding: '4px 10px', background: '#000a', color: '#fff', fontSize: 26, fontFamily: 'monospace'}}>
      {id} EDU-EP56-LONG TH {thTime(g)} [F{g} f{f}]{pic.stub ? ' BLOCKOUT' : ''}</div>}
  </AbsoluteFill>;
};

registerRoot(() => <>
  {SHOTS56.map(([id]) => <Composition key={id} id={`EDU56S-${id}`} component={() => <Shot id={id} />} durationInFrames={rangeOf(id).n} width={W56} height={H56} fps={FPS56} />)}
</>);
