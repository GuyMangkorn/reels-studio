// Standalone QA entry for the EDU-EP49-SHORT plates (Boss, 28 Nov 2026): one composition `EDU49S-<shot>` per registered plate (shot-local
// frames) with canvas, plate Overlay, light Grain, chrome (NG Story; เรื่องสมมุติ from f239) and the caption card of the composition frame.
// Kept out of src/Root.tsx. Props: {"caption": false} drops caption and chrome; {"captionText": false} keeps the box and chrome without
// glyphs; {"box": 0.6} the EC02 box opacity (default 0, stroke alone); {"guides": true} the band 1090-1344.
//   printf 'EDU49S-B01-SH01 31 out/edu49/easy/x.png\n' | node scripts/stills.mjs src/painted/edu49/shot-index.tsx --gl=angle
import {loadFont} from '@remotion/fonts';
import {useCallback, useEffect, useState} from 'react';
import {AbsoluteFill, Composition, getInputProps, registerRoot, staticFile, useCurrentFrame, useDelayRender} from 'remotion';
import {CAPTION_FONT_PORTRAIT} from '../../scenes/captionLayout';
import {channelLabelLook, defaultChrome} from '../../scenes/media';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {Ep48Caption} from '../edu48/caption';
import {Grain} from '../kit/screen';
import {drawPlate} from '../plate';
import type {PaintedShot} from '../shot';
import {edu49Shots} from '../shots/edu49';
import {CAPS49} from './captions';
import {STORY_LABEL} from './look';
import {rangeOf, STORY_FROM, type Shot49} from './shot49';

const settings = {width: 1080, height: 1920, fps: 30};

const Frame = ({shot, f}: {shot: PaintedShot; f: number}) => {
  const tl = f / 30, camera = shot.camera(tl), O = shot.Overlay, {start} = rangeOf(shot.serves[0] as Shot49);
  const props = getInputProps() as {caption?: boolean; captionText?: boolean; box?: number; guides?: boolean};
  const paint = useCallback(({brush}: PaintContext) => drawPlate(brush, shot, {tl, ...settings}), [shot, tl]);
  const cap = CAPS49.find(([a, b]) => start + f >= a && start + f < b)?.[2];
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#2d3540')};
  return <AbsoluteFill style={{background: shot.paper}}>
    <BrushCanvas paint={paint} paper={shot.paper} />
    {O && <O {...settings} tl={tl} camera={camera} opacity={1} />}
    <Grain opacity={0.06} />
    {props.caption !== false && <>
      {cap && <Ep48Caption text={cap} box={props.box ?? 0} showText={props.captionText !== false} />}
      <span lang="th" style={{position: 'absolute', top: 128, left: 120, ...lab}}>{defaultChrome.channelLabel}</span>
      {start >= STORY_FROM && <span lang="th" style={{position: 'absolute', top: 162, left: 120, ...lab, fontSize: 26}}>{STORY_LABEL}</span>}
    </>}
    {props.guides && <div style={{position: 'absolute', left: 0, right: 0, top: 1090, height: 254, borderTop: '2px dashed #ffffff99', borderBottom: '2px dashed #ffffff99'}} />}
  </AbsoluteFill>;
};
const Local = ({shot}: {shot: PaintedShot}) => <Frame shot={shot} f={useCurrentFrame()} />;

/** Every card's width factor as `Ep48Caption` sets it (`EC04`: a card wider than 648 px shrinks as a whole). One still, `EDU49-CAPCHECK`. */
const CapCheck = () => {
  const [rows, setRows] = useState<{text: string; sx: number; w: number}[]>([]);
  const {delayRender, continueRender} = useDelayRender();
  useEffect(() => {
    const handle = delayRender('EDU49 caption check');
    loadFont({family: 'Noto Sans Thai', url: staticFile('fonts/NotoSansThai.ttf'), weight: '100 900'}).then(() => {
      const ctx = document.createElement('canvas').getContext('2d')!;
      ctx.font = `700 ${CAPTION_FONT_PORTRAIT * 1.4}px "Noto Sans Thai"`;
      setRows(CAPS49.map(([, , text]) => { const w = Math.max(...text.split('\n').map((l) => ctx.measureText(l).width)); return {text, w, sx: Math.min(1, 648 / w)}; }));
      continueRender(handle);
    });
  }, [continueRender, delayRender]);
  return <AbsoluteFill style={{background: '#fff', color: '#000', fontFamily: 'Noto Sans Thai', fontSize: 34, padding: 30, lineHeight: 1.55}}>
    <div style={{fontWeight: 700}}>{rows.length} cards, below sx 1: {rows.filter((r) => r.sx < 1).length}</div>
    {rows.map((r, i) => <div key={i} style={{color: r.sx < 1 ? '#c00' : '#000'}}>K{String(i + 1).padStart(2, '0')} sx {r.sx.toFixed(3)} w {r.w.toFixed(0)} {r.text.replace('\n', ' / ')}</div>)}
  </AbsoluteFill>;
};

registerRoot(() => <>
  <Composition id="EDU49-CAPCHECK" component={CapCheck} durationInFrames={1} {...settings} />
  {edu49Shots.map((shot) => <Composition key={shot.id} id={`EDU49S-${shot.serves[0]}`} component={() => <Local shot={shot} />} durationInFrames={rangeOf(shot.serves[0] as Shot49).n} {...settings} />)}
</>);
