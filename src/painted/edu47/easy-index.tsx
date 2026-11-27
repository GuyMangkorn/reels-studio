// Standalone QA entry for the EDU-EP47-SHORT W5.2 easy plates (Boss second pin, 2026-11-26): one composition `EDU47E-<shot>` per shot
// (shot-local frames) with canvas, overlay lettering, light Grain and the chrome and caption of the scene sheet. Kept out of src/Root.tsx.
// Props: {"caption": false} drops captions and chrome (clean frames for caption-zone); {"guides": true} adds the caption band 1090-1344.
//   printf 'EDU47E-B02-SH04 0 out/edu47/easy/B02-SH04-f0.png\n' | node scripts/stills.mjs src/painted/edu47/easy-index.tsx --gl=angle
import {useCallback} from 'react';
import {AbsoluteFill, Composition, getInputProps, registerRoot, useCurrentFrame} from 'remotion';
import {CAPTION_OUTLINE, channelLabelLook, defaultChrome} from '../../scenes/media';
import {Subtitles} from '../../scenes/Subtitles';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {Grain} from '../kit/screen';
import {drawPlate} from '../plate';
import type {PaintedShot} from '../shot';
import {shot as s204} from './shots/B02-SH04';
import {shot as s303} from './shots/B03-SH03';
import {shot as s304} from './shots/B03-SH04';
import {shot as s401} from './shots/B04-SH01';
import {shot as s402} from './shots/B04-SH02';
import {shot as s403} from './shots/B04-SH03';
import {shot as s501} from './shots/B05-SH01';
import {shot as s502} from './shots/B05-SH02';

// [shot, composition start, end, captions [from, to) in composition frames] from EDU-EP47-BOARD-R5.
const ROWS: [PaintedShot, number, number, [number, number, string][]][] = [
  [s204, 393, 478, [[397, 427, 'เหมือนซื้อยาหม่อง…'], [427, 478, 'แต่ร้านนี้มีโลงศพหลังร้าน']]],
  [s303, 729, 819, [[733, 819, 'ผงมัมมี่ขายดี จนของแท้หาไม่ทัน']]],
  [s304, 819, 937, [[823, 896, 'พ่อค้าบางคนเลยเอาศพใหม่ ๆ มาตากแห้ง'], [896, 937, 'ขายว่าเป็นมัมมี่']]],
  [s401, 1012, 1135, [[1015, 1105, 'แต่ที่พีคคือ ยามูมิยาของแท้'], [1105, 1135, 'ในตำราหมออาหรับ…']]],
  [s402, 1135, 1192, [[1140, 1192, 'คือยางมะตอยจากธรรมชาติ']]],
  [s403, 1192, 1332, [[1197, 1242, 'มัมมี่ก็ดำคล้ายกัน'], [1242, 1332, 'แปลต่อกันไปมา ชื่อยาเลยไปติดที่มัมมี่']]],
  [s501, 1452, 1487, [[1468, 1487, 'ยางมะตอย…']]],
  [s502, 1487, 1641, [[1489, 1595, 'ฟังดูน่ากินขึ้นเยอะเลยนะ']]],
];
const settings = {width: 1080, height: 1920, fps: 30};

const Frame = ({row, f}: {row: (typeof ROWS)[number]; f: number}) => {
  const [shot, start, , caps] = row, tl = f / 30, camera = shot.camera(tl), O = shot.Overlay;
  const props = getInputProps() as {caption?: boolean; guides?: boolean};
  const paint = useCallback(({brush}: PaintContext) => drawPlate(brush, shot, {tl, ...settings}), [shot, tl]);
  const cap = caps.find(([a, b]) => start + f >= a && start + f < b)?.[2];
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#49445c')};
  return <AbsoluteFill style={{background: shot.paper}}>
    <BrushCanvas paint={paint} paper={shot.paper} />
    {O && <O {...settings} tl={tl} camera={camera} opacity={1} />}
    <Grain opacity={0.06} />
    {props.caption !== false && <>
      {cap && <Subtitles text={cap} style={{preset: 'outline', bottomEdgeY: 1344, scale: 1.4, ...CAPTION_OUTLINE}} />}
      <span lang="th" style={{position: 'absolute', top: 128, left: 120, ...lab}}>{defaultChrome.channelLabel}</span>
      <span lang="th" style={{position: 'absolute', top: 158, left: 120, ...lab}}>แต่งเติมจากเรื่องจริง</span>
    </>}
    {props.guides && <div style={{position: 'absolute', inset: '1090px 0 auto', height: 254, borderBlock: '2px dashed #ffffff99'}} />}
  </AbsoluteFill>;
};
const Local = ({row}: {row: (typeof ROWS)[number]}) => <Frame row={row} f={useCurrentFrame()} />;

registerRoot(() => <>
  {ROWS.map((row) => <Composition key={row[0].id} id={`EDU47E-${row[0].id.replace(/^EDU47-/, '')}`} component={() => <Local row={row} />} durationInFrames={row[2] - row[1]} {...settings} />)}
</>);
