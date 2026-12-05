// Standalone QA entry for the EDU-EP62-SHORT W5.2 shot plates (Boss M1, 4 Dec 2026): one composition `EDU62S-<shot>` per board shot (shot-local
// frames, BOARD-R3 ranges in `shots62.ts`), each from its own file `shots/<SHOT>.ts` (one shot, one file) through `registry62.ts`. Layers: the
// shot's paint on one BrushCanvas (plus the AUTO `layer` pass at its opacity, batch A), vector marks under the three.js layer, the three.js
// hands and props (kit `Hands3D`), vector marks over it, the `ปิดปรับปรุง` words as Remotion text (`signs`, set-mall `signWords`), light
// grain, the chrome (NG Story, `เรื่องสมมุติ` per `label`). Captions are Editor's (not drawn). Kept out of src/Root.tsx (the episode registry is
// Editor's at W5.3). Props: {"caption": false} drops the chrome; {"guides": true} draws the caption band 1090-1344; {"tag": true} burns in the
// preview label (shot ID, TH time, F/f). Measured anchors per frame are logged as `SHOT62 <id> f<local> {...}`.
//   sh scripts/edu-series/ep62/short/render-shots.sh <version> "B01-SH01:0,24,32" ...
import {useCallback, useMemo} from 'react';
import {AbsoluteFill, Composition, getInputProps, registerRoot, useCurrentFrame} from 'remotion';
import {channelLabelLook, defaultChrome} from '../../scenes/media';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {Hands3D} from '../kit/hand3d';
import {makePainter} from '../kit/painter';
import {Grain} from '../kit/screen';
import {Grade62} from './grade62';
import {MALL_PAL} from './set-mall';
import {STORY_LABEL} from './look';
import {labelAt, rangeOf, SHOTS62, type Pic62, type Shot62, type Vec62} from './shots62';
import {SHOT_FNS62} from './registry62';

const settings = {width: 1080, height: 1920, fps: 30};
const r = (v: unknown, d = 0): unknown => d > 3 ? undefined : typeof v === 'number' ? Math.round(v) : Array.isArray(v) ? (v.length > 8 ? undefined : v.map((x) => r(x, d + 1)))
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([, x]) => typeof x !== 'function').map(([k, x]) => [k, r(x, d + 1)])) : v;
const FIG = ['headTop', 'head', 'chin', 'rHand', 'lHand', 'top', 'bottom', 'ground', 'h', 'arm'];
const pick = (o: unknown): unknown => {
  if (!o || typeof o !== 'object') return undefined;
  const a = o as Record<string, unknown>;
  if ('headTop' in a) return Object.fromEntries(FIG.filter((k) => k in a).map((k) => [k, a[k]]));
  return Object.fromEntries(Object.entries(a).map(([k, x]) => [k, x && typeof x === 'object' && 'headTop' in (x as object) ? pick(x) : x]));
};
const Painted = ({id, pic, f}: {id: Shot62; pic: Pic62; f: number}) => {
  const fn = useCallback(({brush, frame}: PaintContext) => {
    const p = makePainter(brush, {t: 0, frame, seedBase: 62000, fade: pic.paper});
    const out = pic.paint(p);
    console.log(`SHOT62 ${id} f${f} ${JSON.stringify(r({...(pick(out) as object ?? {}), ...(pic.log ?? {})}))}`);
  }, [id, pic, f]);
  const lay = pic.layer, layer = useMemo(() => lay ? {paint: ({brush, frame}: PaintContext) => { lay.paint(makePainter(brush, {t: 0, frame, seedBase: 62000, fade: pic.paper})); }, opacity: lay.opacity} : undefined, [lay, pic.paper]);
  return <BrushCanvas paint={fn} paper={pic.paper} layer={layer} />;
};
const Vecs = ({items}: {items: Vec62[]}) => items.length ? <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
  {items.map((v, i) => v.closed === false || !v.fill
    ? <polyline key={i} points={v.pts.map((q) => q.join(',')).join(' ')} fill="none" stroke={v.stroke ?? '#000'} strokeWidth={v.w ?? 2} strokeLinecap="round" strokeLinejoin="round" />
    : <polygon key={i} points={v.pts.map((q) => q.join(',')).join(' ')} fill={v.fill} stroke={v.stroke} strokeWidth={v.w ?? 0} strokeLinejoin="round" />)}
</svg> : null;

const Shot = ({id}: {id: Shot62}) => {
  const f = useCurrentFrame(), pic = SHOT_FNS62[id](f), g = rangeOf(id).start + f;
  const props = getInputProps() as {caption?: boolean; guides?: boolean; tag?: boolean; grade?: boolean};
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#2f4a2a')};
  const h = pic.hands3d, vec = pic.vec ?? [];
  return <AbsoluteFill style={{background: pic.paper}}>
    <Grade62 grade={props.grade === false ? undefined : pic.grade}>
    <Painted id={id} pic={pic} f={f} />
    {pic.stub && <div style={{position: 'absolute', top: 900, width: '100%', textAlign: 'center', color: '#333', fontSize: 48}}>{id}: not built yet ({pic.stub})</div>}
    <Vecs items={vec.filter((v) => v.under)} />
    {h && (h.arms.length > 0 || (h.props?.length ?? 0) > 0) && <Hands3D cam={h.cam} arms={h.arms} props={h.props} occluders={h.occluders} ink={h.ink} />}
    <Vecs items={vec.filter((v) => !v.under)} />
    {(pic.signs ?? []).map((s, k) => { const fs = Math.max(8, Math.round(s.w / 5.2)); return <span key={k} lang="th" style={{position: 'absolute', left: s.at[0] - s.w / 2, top: s.at[1] - fs * 0.75,
      width: s.w, textAlign: 'center', fontSize: fs, fontWeight: 800, fontFamily: 'Noto Sans Thai', color: MALL_PAL.signRed, lineHeight: `${Math.round(fs * 1.4)}px`, whiteSpace: 'nowrap'}}>ปิดปรับปรุง</span>; })}
    </Grade62>
    <Grain opacity={0.05} />
    {props.caption !== false && <>
      <span lang="th" style={{position: 'absolute', top: 128, left: 120, ...lab}}>{defaultChrome.channelLabel}</span>
      {pic.label && labelAt(g) && <span lang="th" style={{position: 'absolute', top: 158, left: 120, ...lab}}>{STORY_LABEL}</span>}
    </>}
    {props.guides && <div style={{position: 'absolute', left: 0, right: 0, top: 1090, height: 254, borderTop: '2px dashed #ffffff99', borderBottom: '2px dashed #ffffff99'}} />}
    {props.tag && <div style={{position: 'absolute', left: 12, bottom: 12, padding: '4px 10px', background: '#000a', color: '#fff', fontSize: 30, fontFamily: 'monospace'}}>
      {id} EDU-EP62-SHORT TH {Math.floor(g / 1800)}:{((g / 30) % 60).toFixed(1).padStart(4, '0')} [F{g} f{f}]</div>}
  </AbsoluteFill>;
};

registerRoot(() => <>
  {SHOTS62.map(([id]) => <Composition key={id} id={`EDU62S-${id}`} component={() => <Shot id={id} />} durationInFrames={rangeOf(id).n} {...settings} />)}
</>);
