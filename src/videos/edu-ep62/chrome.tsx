import {useCallback, useMemo} from 'react';
import {AbsoluteFill, getInputProps, Sequence, useCurrentFrame} from 'remotion';
import {BrushCanvas, type PaintContext} from '../../painted/BrushCanvas';
import {Ep48Caption} from '../../painted/edu48/caption';
import {Grade62} from '../../painted/edu62/grade62';
import {STORY_LABEL} from '../../painted/edu62/look';
import {SHOT_FNS62} from '../../painted/edu62/registry62';
import {MALL_PAL} from '../../painted/edu62/set-mall';
import {labelAt, SHOTS62, type Pic62, type Shot62, type Vec62} from '../../painted/edu62/shots62';
import {Hands3D} from '../../painted/kit/hand3d';
import {makePainter} from '../../painted/kit/painter';
import {Grain} from '../../painted/kit/screen';
import {channelLabelLook, defaultChrome} from '../../scenes/media';
import {pose} from './captions';

/**
 * EDU-EP62-SHORT picture, chrome and captions on the composition clock (Editor, W5.3, 5 Dec 2026; EDU-EP62-BOARD-R4; pure function of the
 * frame, seek-safe). Each shot is a `Pic62` of its local frame (src/painted/edu62/registry62.ts), drawn as Boss's QA entry draws it
 * (src/painted/edu62/shots-index.tsx): Grade62 around [paint on one BrushCanvas (seedBase 62000, shot-local frame through a Sequence) + the
 * AUTO layer pass, `vec` under, three.js hands, props and occluders, `vec` over, the `ปิดปรับปรุง` words], then grain. Over that: the
 * channel mark, `เรื่องสมมุติ` from f80 and the captions (./captions.ts, EC04, EC05) drawn by `Ep48Caption`. Caption backing: the EC02 box at
 * BOX_OPACITY behind every card (Q7: the light set fails the stroke-alone check; recorded in the episode build notes). Hard cuts only.
 * Renders need --gl=angle. Props for measurement stills: `text: false` hides the glyphs, `box: false` drops the box, `mark: false` the labels.
 */
export const BOX_OPACITY = 0.5;

const Painted = ({pic}: {pic: Pic62}) => {
  const fn = useCallback(({brush, frame}: PaintContext) => { pic.paint(makePainter(brush, {t: 0, frame, seedBase: 62000, fade: pic.paper})); }, [pic]);
  const lay = pic.layer;
  const layer = useMemo(() => lay ? {paint: ({brush, frame}: PaintContext) => { lay.paint(makePainter(brush, {t: 0, frame, seedBase: 62000, fade: pic.paper})); }, opacity: lay.opacity} : undefined, [lay, pic.paper]);
  return <BrushCanvas paint={fn} paper={pic.paper} layer={layer} />;
};

const Vecs = ({items}: {items: Vec62[]}) => items.length ? <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
  {items.map((v, i) => v.closed === false || !v.fill
    ? <polyline key={i} points={v.pts.map((q) => q.join(',')).join(' ')} fill="none" stroke={v.stroke ?? '#000'} strokeWidth={v.w ?? 2} strokeLinecap="round" strokeLinejoin="round" />
    : <polygon key={i} points={v.pts.map((q) => q.join(',')).join(' ')} fill={v.fill} stroke={v.stroke} strokeWidth={v.w ?? 0} strokeLinejoin="round" />)}
</svg> : null;

const Shot = ({id}: {id: Shot62}) => {
  const pic = SHOT_FNS62[id](useCurrentFrame());
  if (pic.stub) throw new Error(`${id} is a stub`);
  const h = pic.hands3d, vec = pic.vec ?? [];
  return <AbsoluteFill style={{background: pic.paper}}>
    <Grade62 grade={pic.grade}>
      <Painted pic={pic} />
      <Vecs items={vec.filter((v) => v.under)} />
      {h && (h.arms.length > 0 || (h.props?.length ?? 0) > 0) && <Hands3D cam={h.cam} arms={h.arms} props={h.props} occluders={h.occluders} ink={h.ink} />}
      <Vecs items={vec.filter((v) => !v.under)} />
      {(pic.signs ?? []).map((s, k) => { const fs = Math.max(8, Math.round(s.w / 5.2)); return <span key={k} lang="th" style={{position: 'absolute', left: s.at[0] - s.w / 2, top: s.at[1] - fs * 0.75,
        width: s.w, textAlign: 'center', fontSize: fs, fontWeight: 800, fontFamily: 'Noto Sans Thai', color: MALL_PAL.signRed, lineHeight: `${Math.round(fs * 1.4)}px`, whiteSpace: 'nowrap'}}>ปิดปรับปรุง</span>; })}
    </Grade62>
    <Grain opacity={0.05} />
  </AbsoluteFill>;
};

export const Edu62Episode = () => {
  const frame = useCurrentFrame();
  const {text = true, mark = true, box = true} = getInputProps() as {text?: boolean; mark?: boolean; box?: boolean};
  const [id, start, end] = SHOTS62.find(([, a, b]) => a <= frame && frame < b) ?? SHOTS62[SHOTS62.length - 1];
  const p = pose(frame);
  const lab = {position: 'absolute', left: 120, whiteSpace: 'nowrap', ...channelLabelLook('outline', '#2f4a2a')} as const;
  return <AbsoluteFill style={{pointerEvents: 'none', fontFamily: "'Noto Sans Thai', sans-serif"}}>
    <Sequence key={id} from={start} durationInFrames={end - start} layout="none"><Shot id={id} /></Sequence>
    {mark && <span lang="th" style={{...lab, top: 128, fontSize: 22}}>{defaultChrome.channelLabel}</span>}
    {mark && labelAt(frame) && <span lang="th" style={{...lab, top: 158, fontSize: 22}}>{STORY_LABEL}</span>}
    {p && <Ep48Caption text={p.card[2]} box={box ? BOX_OPACITY : 0} opacity={p.opacity} dy={p.dy} scale={p.scale} showText={text} />}
  </AbsoluteFill>;
};
