import {useCallback} from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {BrushCanvas, type PaintContext} from '../../painted/BrushCanvas';
import {Ep48Caption} from '../../painted/edu48/caption';
import {STORY_LABEL} from '../../painted/edu54/look';
import {easyShots} from '../../painted/edu54/shots/easy';
import {hardShots} from '../../painted/edu54/shots/hard';
import {labelsAt, SHOTS54, type Pic} from '../../painted/edu54/shots54';
import {Hands3D} from '../../painted/kit/hand3d';
import {makePainter} from '../../painted/kit/painter';
import {Grain} from '../../painted/kit/screen';
import {channelLabelLook, defaultChrome} from '../../scenes/media';
import {pose} from './captions';
import {PaperWipe} from './wipe';

/**
 * EDU-EP54-SHORT picture, chrome and captions on the composition clock (Editor, W5.3, 29 Nov 2026; EDU-EP54-BOARD-R3; pure function of
 * the frame, seek-safe). Each shot is a `Pic` of its local frame (src/painted/edu54), drawn as Boss's QA entry draws it (shots-index.tsx):
 * paint on one BrushCanvas (seedBase 54000, shot-local frame through a Sequence), `hands3d` three.js hands above it, grain, the B03-SH05
 * sight line. Over that: the paper wipes (./wipe.tsx), the channel mark, the labels and the captions (./captions.ts, EC04, EC05) drawn by
 * `Ep48Caption`. EC01: stroke alone except the card IDs in BOX_CARDS (EC02 box at BOX_OPACITY). Renders need --gl=angle.
 * Props for measurement stills: `text: false` hides the glyphs, `box: false` the box, `mark: false` the mark and labels.
 */
export const BOX_OPACITY = 0.5;
export const BOX_CARDS: ReadonlySet<string> = new Set<string>(['K33']);

const Painted = ({pic}: {pic: Pic}) => {
  const fn = useCallback(({brush, frame}: PaintContext) => {
    pic.paint(makePainter(brush, {t: 0, frame, seedBase: 54000, fade: pic.paper}));
  }, [pic]);
  return <BrushCanvas paint={fn} paper={pic.paper} />;
};

const Shot = ({id}: {id: (typeof SHOTS54)[number][0]}) => {
  const f = useCurrentFrame();
  const pic = (hardShots[id] ?? easyShots[id])!(f);
  const L = pic.line;
  return <AbsoluteFill style={{background: pic.paper}}>
    <Painted pic={pic} />
    {pic.hands3d && pic.hands3d.arms.length > 0 && <Hands3D cam={pic.hands3d.cam} arms={pic.hands3d.arms} ink={pic.hands3d.ink} />}
    <Grain opacity={pic.tale ? 0.08 : 0.05} />
    {L && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      {L.clip && <defs><clipPath id="glass54"><polygon points={L.clip.map((q) => q.join(',')).join(' ')} /></clipPath></defs>}
      {([['#1c2430', 11, 0.45], ['#ffffff', 6, 1]] as const).map(([col, w, k]) => <g key={col} stroke={col} strokeOpacity={L.op * k} strokeWidth={w} fill="none" strokeLinecap="round">
        <line x1={L.a[0]} y1={L.a[1]} x2={L.a[0] + (L.b[0] - L.a[0]) * L.draw} y2={L.a[1] + (L.b[1] - L.a[1]) * L.draw}
          strokeDasharray="14 12" clipPath={L.clip ? 'url(#glass54)' : undefined} />
        {L.draw >= 1 && <circle cx={L.b[0]} cy={L.b[1]} r={10} />}
      </g>)}
    </svg>}
  </AbsoluteFill>;
};

export const Edu54Episode = ({text = true, mark = true, box = true}: {text?: boolean; mark?: boolean; box?: boolean}) => {
  const frame = useCurrentFrame();
  const [id, start, end] = SHOTS54.find(([, a, b]) => a <= frame && frame < b) ?? SHOTS54[SHOTS54.length - 1];
  const labels = labelsAt(frame);
  const p = pose(frame);
  const lab = {position: 'absolute', left: 120, whiteSpace: 'nowrap', ...channelLabelLook('outline', '#2f4a2a')} as const;
  return <AbsoluteFill style={{pointerEvents: 'none', fontFamily: "'Noto Sans Thai', sans-serif"}}>
    <Sequence key={id} from={start} durationInFrames={end - start} layout="none"><Shot id={id} /></Sequence>
    <PaperWipe frame={frame} />
    {mark && <span lang="th" style={{...lab, top: 128, fontSize: 22}}>{defaultChrome.channelLabel}</span>}
    {mark && labels.label && <span lang="th" style={{...lab, top: 166, fontSize: 28}}>{STORY_LABEL}</span>}
    {mark && labels.tale && <span lang="th" style={{...lab, top: 208, fontSize: 28}}>เรื่องเล่า</span>}
    {p && <Ep48Caption text={p.card[2]} box={box && BOX_CARDS.has(p.card[3]) ? BOX_OPACITY : 0} opacity={p.opacity} dy={p.dy} scale={p.scale} showText={text} />}
  </AbsoluteFill>;
};
