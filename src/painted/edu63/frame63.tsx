// EDU-EP63-SHORT picture frame (Boss K0, 5 Dec 2026): the layers and chrome of one `Pic63`, shared by the shot QA entry (`shots-index.tsx`)
// and the K0 proof entry (`k0-index.tsx`); both call registerRoot, so neither can import the other. The replay grade (`grade63.tsx`, H1) is wired
// here for every shot: `Pic63.grade` + `GradedPic63.gradeKeep`, over the picture layers and under the grain and chrome.
import {useCallback} from 'react';
import {AbsoluteFill, getInputProps} from 'remotion';
import {channelLabelLook, defaultChrome} from '../../scenes/media';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {Hands3D} from '../kit/hand3d';
import {makePainter} from '../kit/painter';
import {Grain} from '../kit/screen';
import {Grade63, type GradedPic63, type Keep63} from './grade63';
import {STORY_LABEL} from './look';
import {labelAt, type Pic63, type Vec63} from './shots63';

export const roundLog = (v: unknown, d = 0): unknown => d > 3 ? undefined : typeof v === 'number' ? Math.round(v * 100) / 100 : Array.isArray(v) ? (v.length > 8 ? undefined : v.map((x) => roundLog(x, d + 1)))
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([, x]) => typeof x !== 'function').map(([k, x]) => [k, roundLog(x, d + 1)])) : v;

const Painted = ({id, pic, f}: {id: string; pic: Pic63; f: number}) => {
  const fn = useCallback(({brush, frame}: PaintContext) => {
    const out = pic.paint(makePainter(brush, {t: 0, frame, seedBase: 63000, fade: pic.paper}));
    console.log(`SHOT63 ${id} f${f} ${JSON.stringify(roundLog({...(out as object ?? {}), ...(pic.log ?? {})}))}`);
  }, [id, pic, f]);
  return <BrushCanvas paint={fn} paper={pic.paper} />;
};
const Vecs = ({items}: {items: Vec63[]}) => items.length ? <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
  {items.map((v, i) => v.closed === false || !v.fill
    ? <polyline key={i} points={v.pts.map((q) => q.join(',')).join(' ')} fill="none" stroke={v.stroke ?? '#000'} strokeWidth={v.w ?? 2} strokeLinecap="round" strokeLinejoin="round" />
    : <polygon key={i} points={v.pts.map((q) => q.join(',')).join(' ')} fill={v.fill} stroke={v.stroke} strokeWidth={v.w ?? 0} strokeLinejoin="round" />)}
</svg> : null;

/** One picture with its chrome: shared by this entry and the K0 proof entry (`k0-index.tsx`). `tag` is the burned-in preview label. */
export const Frame63 = ({id, pic, f, g, tag}: {id: string; pic: Pic63; f: number; g: number; tag: string}) => {
  const props = getInputProps() as {caption?: boolean; guides?: boolean; tag?: boolean; grade?: false | 'replay'; gradeKeep?: Keep63[]};
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#2f4a2a')};
  const h = pic.hands3d, vec = pic.vec ?? [];
  return <AbsoluteFill style={{background: pic.paper}}>
    <Painted id={id} pic={pic} f={f} />
    {pic.stub && <div style={{position: 'absolute', top: 900, width: '100%', textAlign: 'center', color: '#333', fontSize: 48}}>{id}: not built yet ({pic.stub})</div>}
    <Vecs items={vec.filter((v) => v.under)} />
    {h && (h.arms.length > 0 || (h.props?.length ?? 0) > 0) && <Hands3D cam={h.cam} arms={h.arms} props={h.props} occluders={h.occluders} ink={h.ink} />}
    <Vecs items={vec.filter((v) => !v.under)} />
    <Grade63 grade={props.grade === false ? undefined : props.grade ?? pic.grade} keep={props.gradeKeep ?? (pic as GradedPic63).gradeKeep} />
    <Grain opacity={0.05} />
    {props.caption !== false && <>
      <span lang="th" style={{position: 'absolute', top: 128, left: 120, ...lab}}>{defaultChrome.channelLabel}</span>
      {pic.label && labelAt(g) && <span lang="th" style={{position: 'absolute', top: 158, left: 120, ...lab}}>{STORY_LABEL}</span>}
    </>}
    {props.guides && <div style={{position: 'absolute', left: 0, right: 0, top: 1090, height: 254, borderTop: '2px dashed #ffffff99', borderBottom: '2px dashed #ffffff99'}} />}
    {props.tag && <div style={{position: 'absolute', left: 12, bottom: 12, padding: '4px 10px', background: '#000a', color: '#fff', fontSize: 28, fontFamily: 'monospace'}}>
      {tag} EDU-EP63-SHORT TH {Math.floor(g / 1800)}:{((g / 30) % 60).toFixed(1).padStart(4, '0')} [F{g} f{f}]</div>}
  </AbsoluteFill>;
};

