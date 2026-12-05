// Standalone QA entry for the EDU-EP62-SHORT K0 kit proof (Boss W5.2, 4 Dec 2026): one composition `EDU62K-<proof>` per proof in `k0-proof.ts`
// (shot-local frames of the board shot it stands for). Same layers as `shots-index.tsx` (paint + the AUTO/GHOST `layer` pass on one
// BrushCanvas, the `ปิดปรับปรุง` words, grain, chrome); props {"caption": false}, {"tag": true} (burned-in label `K0-... -> <SHOT>`).
// Logged per frame as `SHOT62 <proof> f<local> {...}`. Kept out of src/Root.tsx.
//   ENTRY=src/painted/edu62/k0-index.tsx PFX=EDU62K sh scripts/edu-series/ep62/short/render-shots.sh k0v1 "K0-CLIMB-TRACK:0,12,24"
import {useCallback, useMemo} from 'react';
import {AbsoluteFill, Composition, getInputProps, registerRoot, useCurrentFrame} from 'remotion';
import {channelLabelLook, defaultChrome} from '../../scenes/media';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {makePainter} from '../kit/painter';
import {Grain} from '../kit/screen';
import {K0_SHOTS} from './k0-proof';
import {STORY_LABEL} from './look';
import {MALL_PAL} from './set-mall';
import {type Pic62} from './shots62';

const settings = {width: 1080, height: 1920, fps: 30};
const r = (v: unknown, d = 0): unknown => d > 3 ? undefined : typeof v === 'number' ? Math.round(v * 100) / 100 : Array.isArray(v) ? (v.length > 8 ? undefined : v.map((x) => r(x, d + 1)))
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([, x]) => typeof x !== 'function').map(([k, x]) => [k, r(x, d + 1)])) : v;

const Painted = ({id, pic, f}: {id: string; pic: Pic62; f: number}) => {
  const fn = useCallback(({brush, frame}: PaintContext) => {
    const out = pic.paint(makePainter(brush, {t: 0, frame, seedBase: 62000, fade: pic.paper}));
    console.log(`SHOT62 ${id} f${f} ${JSON.stringify(r(out))}`);
  }, [id, pic, f]);
  const lay = pic.layer, layer = useMemo(() => lay ? {paint: ({brush, frame}: PaintContext) => { lay.paint(makePainter(brush, {t: 0, frame, seedBase: 62000, fade: pic.paper})); }, opacity: lay.opacity} : undefined, [lay, pic.paper]);
  return <BrushCanvas paint={fn} paper={pic.paper} layer={layer} />;
};

const Proof = ({k}: {k: number}) => {
  const [id, shot, g0, , fn] = K0_SHOTS[k], f = useCurrentFrame(), pic = useMemo(() => fn(f), [fn, f]), g = g0 + f;
  const props = getInputProps() as {caption?: boolean; tag?: boolean};
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#2f4a2a')};
  return <AbsoluteFill style={{background: pic.paper}}>
    <Painted id={id} pic={pic} f={f} />
    {(pic.signs ?? []).map((s, i) => { const fs = Math.max(8, Math.round(s.w / 5.2)); return <span key={i} lang="th" style={{position: 'absolute', left: s.at[0] - s.w / 2, top: s.at[1] - fs * 0.75,
      width: s.w, textAlign: 'center', fontSize: fs, fontWeight: 800, fontFamily: 'Noto Sans Thai', color: MALL_PAL.signRed, lineHeight: `${Math.round(fs * 1.4)}px`, whiteSpace: 'nowrap'}}>ปิดปรับปรุง</span>; })}
    <Grain opacity={0.05} />
    {props.caption !== false && <>
      <span lang="th" style={{position: 'absolute', top: 128, left: 120, ...lab}}>{defaultChrome.channelLabel}</span>
      {pic.label && <span lang="th" style={{position: 'absolute', top: 158, left: 120, ...lab}}>{STORY_LABEL}</span>}
    </>}
    {props.tag && <div style={{position: 'absolute', left: 12, bottom: 12, padding: '4px 10px', background: '#000a', color: '#fff', fontSize: 28, fontFamily: 'monospace'}}>
      {id} -&gt; {shot} EDU-EP62-SHORT TH {Math.floor(g / 1800)}:{((g / 30) % 60).toFixed(1).padStart(4, '0')} [F{g} f{f}] K0 proof</div>}
  </AbsoluteFill>;
};

registerRoot(() => <>
  {K0_SHOTS.map(([id, , , n], k) => <Composition key={id} id={`EDU62K-${id}`} component={() => <Proof k={k} />} durationInFrames={n} {...settings} />)}
</>);
