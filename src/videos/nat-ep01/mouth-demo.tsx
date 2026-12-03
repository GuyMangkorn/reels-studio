import {AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {PhotoAnimal} from '../../photo/kit/PhotoAnimal';
import {PHOTO_PLATES, photoView} from '../../photo/kit/manifest';
import {TalkingMouth, VISEMES, type Viseme} from '../../photo/kit/TalkingMouth';
import {Subtitles} from '../../scenes/Subtitles';
import {Mark} from './common';
import {CAPTION_UNITS} from './captions';
import env from './mouth-demo.json';

/**
 * NAT-EP01-MOUTH-DEMO (Boss demo for the user, 3 Dec 2026; not an episode shot): a front-facing animal talks to the viewer.
 * Mouth openness/brightness come from scripts/mouth-envelope.mjs run on the real narration excerpt (public/narration/
 * NAT-EP01-MOUTH-DEMO-narration.wav = kore_full_r1.1 5.9-13.8 s + 23.97-27.83 s), a per-frame lookup in mouth-demo.json.
 * Clock g: ostrich 0-237 (narration g177-414 of the cut), gap, shark 246-361 (g719-835). Overlay `nat01-mouth-demo`.
 */
export const DEMO_FRAMES = 361;
const OSTRICH = {from: 0, frames: 237, cutFrom: 177};
const SHARK = {from: 246, frames: 115, cutFrom: 719};

const at = (a: readonly number[], g: number) => a[Math.min(a.length - 1, Math.max(0, g))] ?? 0;
/** Beat envelope: stress peaks decaying over ~6 frames (pure function of the frame). */
const beat = (g: number) => Math.max(...[0, 1, 2, 3, 4, 5, 6].map(k => at(env.stress, g - k) * 0.78 ** k));

const BLINKS = [40, 118, 196, 290, 330];

const Plate = ({id, blur, dim = 0}: {id: string; blur: number; dim?: number}) => {
  const p = PHOTO_PLATES[id], w = 1080 * 1.1, h = (p.h / p.w) * w;
  return <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
    <Img src={staticFile(p.file)} style={{position: 'absolute', left: (1080 - w) / 2, top: -60, width: w, height: h, filter: `blur(${blur}px)`}}/>
    {dim ? <AbsoluteFill style={{background: `rgba(0,0,0,${dim})`}}/> : null}
  </AbsoluteFill>;
};

type Talker = {id: string; view: 'front' | 'face'; x: number; floorY: number; width: number; mouthScale: number; eyeScale: number; bobPx: number};
/** A talking photo animal: eyes with blinks looking at the camera, cartoon mouth on the manifest anchor, bob + squash on beats. */
const Talking = ({a, g0}: {a: Talker; g0: number}) => {
  const f = useCurrentFrame(), g = f + g0;
  const v = photoView(a.id, a.view);
  const b = beat(g), s = a.width / v.w;
  const headX = a.x + (v.mouth!.x - v.w / 2) * s, headY = a.floorY - (v.ground_y - v.mouth!.y) * s;
  const mouthSvg = <svg style={{position: 'absolute', inset: 0, overflow: 'visible'}} width={v.w} height={v.h} viewBox={`0 0 ${v.w} ${v.h}`}>
    <TalkingMouth mouth={v.mouth!} open={at(env.open, g)} tone={at(env.tone, g)} scale={a.mouthScale} stress={b}/>
  </svg>;
  return <AbsoluteFill style={{transformOrigin: `${headX}px ${headY}px`, transform: `translateY(${-a.bobPx * b}px) scale(${1 + 0.025 * b}, ${1 - 0.03 * b})`}}>
    <PhotoAnimal id={a.id} view={a.view} x={a.x} floorY={a.floorY} width={a.width} motions={[{type: 'idle', amount: 0.004}]} shadow={false}
      eyes={{mood: 'normal', scale: a.eyeScale, blink: BLINKS.map(x => x - g0), look: fr => ({x: 0.12 * Math.sin((fr + g0) * 0.045), y: 0.05 * Math.sin((fr + g0) * 0.07)})}}>
      {mouthSvg}
    </PhotoAnimal>
  </AbsoluteFill>;
};

const OSTRICH_A: Talker = {id: 'ostrich', view: 'front', x: 548, floorY: 960 + (1980 - 214) * 2.2, width: 934 * 2.2, mouthScale: 0.85, eyeScale: 1.45, bobPx: 14};
const SHARK_A: Talker = {id: 'shark-greenland', view: 'face', x: 624, floorY: 1060 + (1780 - 1337) * 0.62, width: 2048 * 0.62, mouthScale: 0.75, eyeScale: 2.2, bobPx: 8};

const capsFor = (cutFrom: number, from: number, frames: number) => CAPTION_UNITS
  .filter(([, a, b]) => a >= cutFrom && b <= cutFrom + frames + 2).map(([t, a, b]) => ({t, from: a - cutFrom, to: b - cutFrom}));

const Segment = ({s, A, plate, blur, dim}: {s: typeof OSTRICH; A: Talker; plate: string; blur: number; dim?: number}) => <Sequence from={s.from} durationInFrames={s.frames}>
  <Plate id={plate} blur={blur} dim={dim}/>
  <Talking a={A} g0={s.from}/>
  <Mark/>
  {capsFor(s.cutFrom, s.from, s.frames).map(c => <Sequence key={c.t} from={c.from} durationInFrames={c.to - c.from} layout="none">
    <Subtitles text={c.t} style={{preset: 'outline', bottomEdgeY: 620, scale: 1.4}}/></Sequence>)}
</Sequence>;

export const NatEp01MouthDemo = () => <AbsoluteFill style={{background: '#000'}}>
  <Segment s={OSTRICH} A={OSTRICH_A} plate="savanna-day" blur={10}/>
  <Segment s={SHARK} A={SHARK_A} plate="arctic-deep-blue" blur={4} dim={0.1}/>
</AbsoluteFill>;

/** NAT-EP01-MOUTH-SHEET: the viseme set, each on the real ostrich-front head (forced shape) and on a flat card, plus the audio-driven ramp. */
const NAMES = Object.keys(VISEMES) as Viseme[];
export const NatEp01MouthSheet = () => {
  const v = photoView('ostrich', 'front'), s = 2.4;
  return <AbsoluteFill style={{background: '#2b2f36', fontFamily: 'Noto Sans Thai', color: '#fff'}}>
    {NAMES.map((n, i) => {
      const cx = 270 + (i % 2) * 540, cy = 330 + Math.floor(i / 2) * 560;
      return <div key={n} style={{position: 'absolute', left: cx - 250, top: cy - 250, width: 500, height: 500, overflow: 'hidden', background: '#dfe6df', borderRadius: 24}}>
        <svg width={500} height={500} viewBox={`${v.mouth!.x - 250 / s} ${v.mouth!.y - 250 / s - 25} ${500 / s} ${500 / s}`} style={{position: 'absolute', inset: 0}}>
          <image href={staticFile(v.file)} width={v.w} height={v.h}/>
          <TalkingMouth mouth={v.mouth!} viseme={n} scale={0.85}/>
        </svg>
        <span style={{position: 'absolute', left: 16, bottom: 10, fontSize: 40, fontWeight: 700, color: '#111'}}>{n}</span>
      </div>;
    })}
    <div style={{position: 'absolute', left: 0, right: 0, top: 1760, textAlign: 'center', fontSize: 34}}>viseme set (forced shapes, ostrich front, mouth scale 0.85); eyes not drawn</div>
  </AbsoluteFill>;
};
