import {useCallback} from 'react';
import {AbsoluteFill, getInputProps, Sequence, useCurrentFrame} from 'remotion';
import {BrushCanvas, type PaintContext} from '../../painted/BrushCanvas';
import {Ep48Caption} from '../../painted/edu48/caption';
import {STORY_LABEL} from '../../painted/edu55/look';
import {SHOT_FNS55} from '../../painted/edu55/registry55';
import {labelAt, SHOTS55, type Pic55, type Shot55, type Vec55} from '../../painted/edu55/shots55';
import {Hands3D} from '../../painted/kit/hand3d';
import {makePainter} from '../../painted/kit/painter';
import {Grain} from '../../painted/kit/screen';
import {channelLabelLook, defaultChrome} from '../../scenes/media';
import {pose} from './captions';

/**
 * EDU-EP55-SHORT picture, chrome and captions on the composition clock (Editor, W5.3, 30 Nov 2026; EDU-EP55-BOARD-R4; pure function of
 * the frame, seek-safe). Each shot is a `Pic55` of its local frame (src/painted/edu55/registry55.ts), drawn as Boss's QA entry draws it
 * (shots-index.tsx): paint on one BrushCanvas (seedBase 55000, shot-local frame through a Sequence), `vec` under, three.js hands, props and
 * occluders, `vec` over, the `sign` text, grain. Over that: the channel mark, `เรื่องสมมุติ` from f106 and the captions (./captions.ts, EC04,
 * EC05) drawn by `Ep48Caption`. EC01: stroke alone except the card IDs in BOX_CARDS (EC02 box at BOX_OPACITY). Hard cuts only. Renders need
 * --gl=angle. Props for measurement stills: `text: false` hides the glyphs, `box: false` the box, `mark: false` the mark and labels.
 */
export const BOX_OPACITY = 0.5;
export const BOX_CARDS: ReadonlySet<string> = new Set<string>([]);

const Painted = ({pic}: {pic: Pic55}) => {
  const fn = useCallback(({brush, frame}: PaintContext) => {
    pic.paint(makePainter(brush, {t: 0, frame, seedBase: 55000, fade: pic.paper}));
  }, [pic]);
  return <BrushCanvas paint={fn} paper={pic.paper} />;
};

const Vecs = ({items}: {items: Vec55[]}) => items.length ? <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
  {items.map((v, i) => v.closed === false || !v.fill
    ? <polyline key={i} points={v.pts.map((q) => q.join(',')).join(' ')} fill="none" stroke={v.stroke ?? '#000'} strokeWidth={v.w ?? 2} strokeLinecap="round" strokeLinejoin="round" />
    : <polygon key={i} points={v.pts.map((q) => q.join(',')).join(' ')} fill={v.fill} stroke={v.stroke} strokeWidth={v.w ?? 0} strokeLinejoin="round" />)}
</svg> : null;

const Shot = ({id}: {id: Shot55}) => {
  const pic = SHOT_FNS55[id](useCurrentFrame());
  if (pic.stub) throw new Error(`${id} is a stub`);
  const s = pic.sign, h = pic.hands3d, vec = pic.vec ?? [];
  return <AbsoluteFill style={{background: pic.paper}}>
    <Painted pic={pic} />
    <Vecs items={vec.filter((v) => v.under)} />
    {h && (h.arms.length > 0 || (h.props?.length ?? 0) > 0) && <Hands3D cam={h.cam} arms={h.arms} props={h.props} occluders={h.occluders} ink={h.ink} />}
    <Vecs items={vec.filter((v) => !v.under)} />
    {s && <span lang="th" style={{position: 'absolute', left: s.at[0] - s.w / 2, top: s.at[1] - s.font * 0.7, width: s.w, textAlign: 'center', fontSize: s.font, fontWeight: 800,
      fontFamily: 'Noto Sans Thai', color: '#3a2508', opacity: s.op ?? 1, lineHeight: `${Math.round(s.font * 1.4)}px`}}>{s.text}</span>}
    <Grain opacity={0.05} />
  </AbsoluteFill>;
};

export const Edu55Episode = () => {
  const frame = useCurrentFrame();
  const {text = true, mark = true, box = true} = getInputProps() as {text?: boolean; mark?: boolean; box?: boolean};
  const [id, start, end] = SHOTS55.find(([, a, b]) => a <= frame && frame < b) ?? SHOTS55[SHOTS55.length - 1];
  const p = pose(frame);
  const lab = {position: 'absolute', left: 120, whiteSpace: 'nowrap', ...channelLabelLook('outline', '#2f4a2a')} as const;
  return <AbsoluteFill style={{pointerEvents: 'none', fontFamily: "'Noto Sans Thai', sans-serif"}}>
    <Sequence key={id} from={start} durationInFrames={end - start} layout="none"><Shot id={id} /></Sequence>
    {mark && <span lang="th" style={{...lab, top: 128, fontSize: 22}}>{defaultChrome.channelLabel}</span>}
    {mark && labelAt(frame) && <span lang="th" style={{...lab, top: 166, fontSize: 28}}>{STORY_LABEL}</span>}
    {p && <Ep48Caption text={p.card[2]} box={box && BOX_CARDS.has(p.card[3]) ? BOX_OPACITY : 0} opacity={p.opacity} dy={p.dy} scale={p.scale} showText={text} />}
  </AbsoluteFill>;
};
