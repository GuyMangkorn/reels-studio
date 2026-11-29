// Standalone QA entry for the EDU-EP54-SHORT W5.2 shot plates (Boss hard batch, 29 Nov 2026): one composition `EDU54S-<shot>` per board shot
// (shot-local frames, BOARD-R2 ranges): the shot's Pic (`shots/hard.ts`, `shots/easy.ts`) on one BrushCanvas, light grain, the chrome
// (NG Story, `เรื่องสมมุติ` from global 72, `เรื่องเล่า` [323, 948)) and the B03-SH05 sight line (SVG). Captions are Editor's (not drawn).
// Shots not built yet show a labelled placeholder. Kept out of src/Root.tsx. Props: {"caption": false} drops the chrome; {"guides": true}
// draws the caption band 1090-1344. R1 G2: a Pic's `hands3d` (three.js hands, kit `Hands3D`) is laid over the canvas, under the grain. Measured anchors per frame are logged as `SHOT54 <id> f<local> {...}`.
//   sh scripts/edu-series/ep54/short/render-shots.sh <version> [IDs]
import {useCallback} from 'react';
import {AbsoluteFill, Composition, getInputProps, registerRoot, useCurrentFrame} from 'remotion';
import {channelLabelLook, defaultChrome} from '../../scenes/media';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {Hands3D} from '../kit/hand3d';
import {makePainter} from '../kit/painter';
import {Grain} from '../kit/screen';
import {STORY_LABEL} from './look';
import {easyShots} from './shots/easy';
import {hardShots} from './shots/hard';
import {rangeOf, SHOTS54, type Pic, type Shot54, type ShotFn} from './shots54';

const settings = {width: 1080, height: 1920, fps: 30};
export const shotFn = (id: Shot54): ShotFn | undefined => hardShots[id] ?? easyShots[id];

const r = (v: unknown): unknown => typeof v === 'number' ? Math.round(v) : Array.isArray(v) ? v.map(r) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, r(x)])) : v;
const pick = (a: Record<string, unknown> | null | undefined) => a && {top: a.headTop, chin: a.chin, head: a.head, rHand: a.rHand, lHand: a.lHand, bottom: a.bottom, foot: a.ground};
const Painted = ({id, pic, f}: {id: Shot54; pic: Pic; f: number}) => {
  const fn = useCallback(({brush, frame}: PaintContext) => {
    const p = makePainter(brush, {t: 0, frame, seedBase: 54000, fade: pic.paper});
    const out = pic.paint(p) as unknown as Record<string, Record<string, Record<string, unknown>> | undefined> | undefined;
    if (out && typeof out === 'object') {
      const o: Record<string, unknown> = {};
      for (const k of ['tee', 'nun', 'refl', 'real']) {
        const v = out[k];
        if (!v) continue;
        o[k] = 'tee' in v || 'nun' in v ? {tee: pick(v.tee), nun: pick(v.nun)} : pick(v as unknown as Record<string, unknown>);
      }
      console.log(`SHOT54 ${id} f${f} ${JSON.stringify(r(o))}`);
    }
  }, [id, pic, f]);
  return <BrushCanvas paint={fn} paper={pic.paper} />;
};

const Shot = ({id}: {id: Shot54}) => {
  const f = useCurrentFrame(), fn = shotFn(id), pic = fn?.(f);
  const props = getInputProps() as {caption?: boolean; guides?: boolean};
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#2f4a2a')};
  const L = pic?.line;
  return <AbsoluteFill style={{background: pic?.paper ?? '#333'}}>
    {pic ? <Painted id={id} pic={pic} f={f} /> : <div style={{position: 'absolute', top: 900, width: '100%', textAlign: 'center', color: '#ddd', fontSize: 48}}>{id}: easy batch missing</div>}
    {pic?.hands3d && pic.hands3d.arms.length > 0 && <Hands3D cam={pic.hands3d.cam} arms={pic.hands3d.arms} ink={pic.hands3d.ink} />}
    <Grain opacity={pic?.tale ? 0.08 : 0.05} />
    {L && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      {L.clip && <defs><clipPath id="glass54"><polygon points={L.clip.map((q) => q.join(',')).join(' ')} /></clipPath></defs>}
      {([['#1c2430', 11, 0.45], ['#ffffff', 6, 1]] as const).map(([col, w, k]) => <g key={col} stroke={col} strokeOpacity={L.op * k} strokeWidth={w} fill="none" strokeLinecap="round">
        <line x1={L.a[0]} y1={L.a[1]} x2={L.a[0] + (L.b[0] - L.a[0]) * L.draw} y2={L.a[1] + (L.b[1] - L.a[1]) * L.draw}
          strokeDasharray="14 12" clipPath={L.clip ? 'url(#glass54)' : undefined} />
        {L.draw >= 1 && <circle cx={L.b[0]} cy={L.b[1]} r={10} />}
      </g>)}
    </svg>}
    {props.caption !== false && <>
      <span lang="th" style={{position: 'absolute', top: 128, left: 120, ...lab}}>{defaultChrome.channelLabel}</span>
      {pic?.label && <span lang="th" style={{position: 'absolute', top: 158, left: 120, ...lab}}>{STORY_LABEL}</span>}
      {pic?.tale && <span lang="th" style={{position: 'absolute', top: 188, left: 120, ...lab}}>เรื่องเล่า</span>}
    </>}
    {props.guides && <div style={{position: 'absolute', left: 0, right: 0, top: 1090, height: 254, borderTop: '2px dashed #ffffff99', borderBottom: '2px dashed #ffffff99'}} />}
  </AbsoluteFill>;
};

registerRoot(() => <>
  {SHOTS54.map(([id]) => <Composition key={id} id={`EDU54S-${id}`} component={() => <Shot id={id} />} durationInFrames={rangeOf(id).n} {...settings} />)}
</>);
