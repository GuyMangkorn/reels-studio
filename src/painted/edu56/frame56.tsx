import {useCallback} from 'react';
import {AbsoluteFill} from 'remotion';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {Hands3D} from '../kit/hand3d';
import {makePainter} from '../kit/painter';
import {Grain} from '../kit/screen';
import {H56, W56} from './cast56';
import './ui56';
import {rangeOf, type Pic56, type Shot56, type Vec56} from './shots56';

// EDU-EP56-LONG one shot's picture (Boss A0, 30 Nov 2026), shared by the QA entry (shots-index.tsx, `EDU56S-<shot>`) and the episode
// composition (src/videos/edu-ep56/chrome.tsx) so both draw a shot the same way: the plate on one BrushCanvas (seedBase 56000, the shot-local
// frame), vector marks under the three.js layer, the kit `Hands3D` layer at 1920 x 1080 (renders need --gl=angle), vector marks over it,
// light grain. A stub burns in `BLOCKOUT — not the final look` (boss-asset-workflow "Preview labels"). No chrome, gauge or captions here
// (A7 overlays, Editor's assembly). `onLog` receives what `paint` returns plus `pic.log` (QA anchors). Owner A0.

const Painted = ({pic, onLog}: {pic: Pic56; onLog?: (o: unknown) => void}) => {
  const fn = useCallback(({brush, frame}: PaintContext) => {
    const out = pic.paint(makePainter(brush, {t: 0, frame, seedBase: 56000, fade: pic.paper}));
    onLog?.({...(out && typeof out === 'object' ? out : {}), ...(pic.log ?? {})});
  }, [pic, onLog]);
  return <BrushCanvas paint={fn} paper={pic.paper} />;
};

const Vecs = ({items}: {items: Vec56[]}) => items.length ? <svg width={W56} height={H56} style={{position: 'absolute', left: 0, top: 0}}>
  {items.map((v, i) => v.closed === false || !v.fill
    ? <polyline key={i} points={v.pts.map((q) => q.join(',')).join(' ')} fill="none" stroke={v.stroke ?? '#000'} strokeWidth={v.w ?? 2} strokeLinecap="round" strokeLinejoin="round" />
    : <polygon key={i} points={v.pts.map((q) => q.join(',')).join(' ')} fill={v.fill} stroke={v.stroke} strokeWidth={v.w ?? 0} strokeLinejoin="round" />)}
</svg> : null;

export const ShotFrame56 = ({id, pic, onLog}: {id: Shot56; pic: Pic56; onLog?: (o: unknown) => void}) => {
  const h = pic.hands3d, vec = pic.vec ?? [];
  const r = rangeOf(id);
  return <AbsoluteFill style={{background: pic.paper}}>
    <Painted pic={pic} onLog={onLog} />
    <Vecs items={vec.filter((v) => v.under)} />
    {h && (h.arms.length > 0 || (h.props?.length ?? 0) > 0) && <Hands3D cam={h.cam} arms={h.arms} props={h.props} occluders={h.occluders} ink={h.ink} width={W56} height={H56} />}
    <Vecs items={vec.filter((v) => !v.under)} />
    <Grain opacity={0.05} />
    {pic.labels?.map((l) => <div key={l.text} lang="th" style={{position: 'absolute', left: l.x, top: l.y - l.size, height: l.size * 2, lineHeight: `${l.size * 2}px`,
      whiteSpace: 'nowrap', fontFamily: "'Noto Sans Thai', sans-serif", fontWeight: 700, fontSize: l.size, color: l.color, textShadow: '0 0 4px #fff'}}>{l.text}</div>)}
    {pic.stub && <div style={{position: 'absolute', top: 420, width: '100%', textAlign: 'center', color: '#ffffff', fontSize: 52, fontFamily: 'monospace',
      textShadow: '0 0 8px #000, 0 0 3px #000'}}>BLOCKOUT — not the final look<br />{id} · {r.setup} · {r.build === 'h' ? 'hard' : 'easy'} · {r.batch}</div>}
  </AbsoluteFill>;
};
