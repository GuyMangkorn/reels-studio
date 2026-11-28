// Standalone QA entry for the EDU-EP48-SHORT W5.2 plates (Boss, 28 Nov 2026): one composition `EDU48S-<shot>` per registered plate
// (shot-local frames) with canvas, plate Overlay, light Grain, chrome (NG Story; เรื่องสมมุติ from f270) and the Ep48Caption card of the
// composition frame. Kept out of src/Root.tsx. Props: {"caption": false} drops caption and chrome; {"captionText": false} keeps the box and
// chrome without glyphs; {"box": 0.6} the EC02 box opacity (default 0, stroke alone); {"guides": true} the band 1090-1344.
//   printf 'EDU48S-B01-SH01 31 out/edu48/easy/x.png\n' | node scripts/stills.mjs src/painted/edu48/easy-index.tsx --gl=angle
import {useCallback} from 'react';
import {AbsoluteFill, Composition, getInputProps, registerRoot, useCurrentFrame} from 'remotion';
import {channelLabelLook, defaultChrome} from '../../scenes/media';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {Grain} from '../kit/screen';
import {drawPlate} from '../plate';
import type {PaintedShot} from '../shot';
import {edu48Shots} from '../shots/edu48';
import {Ep48Caption} from './caption';
import {STORY_LABEL} from './look';
import {rangeOf, type Shot48} from './shot48';

/** Caption cards [from, to) in composition frames (BOARD-R4 shot blocks), for the built shots (batches A-F). */
const CAPS: [number, number, string][] = [
  [0, 64, 'ทำไมฝาปากกามีรู…'], [64, 125, 'รูของหมึกน่ะ อยู่ที่ด้าม'], [125, 164, 'ส่วนรูที่ฝา'], [164, 214, 'มีไว้ให้คุณหายใจ…'], [214, 270, 'เผื่อวันที่สำลักมันเข้าไป'],
  [270, 314, 'อย่างบีม ม.2'], [314, 344, 'ฝาปากกาอยู่ในปาก'], [344, 393, 'มากกว่าบนปากกา'], [393, 428, 'ข้อหนึ่งกัด…'], [428, 479, 'ข้อห้ากัดแรงขึ้น…'],
  [479, 506, 'ข้อสิบเจ็ด…'], [506, 567, 'ยากจนสูดหายใจเฮือก…'], [567, 618, 'ฝาหลุดลงหลอดลมเลย'], [626, 686, 'ใครต้มน้ำในห้องสอบ!'], [686, 761, 'แค่ก ๆ… ครูครับ…'],
  [761, 812, 'ผมกลืนฝาปากกา'], [812, 857, 'ไม่ได้กลืนหรอกบีม'], [857, 900, 'ลงผิดท่อต่างหาก'], [900, 950, 'ฝาขวางหลอดลมก็จริง…'], [950, 1007, 'แต่ลมยังลอดรูได้'],
  [1007, 1072, 'เหมือนหายใจผ่านหลอดคนกาแฟ'], [1072, 1118, 'มาตรฐานสากลบอกเลย'], [1118, 1147, 'ฝาปากกาเด็ก'], [1147, 1197, 'ถ้าไม่ใหญ่จนสูดไม่ลง…'], [1197, 1232, 'ก็ต้องรั่ว'],
  [1232, 1264, 'รูนี้แค่ซื้อเวลา'], [1264, 1300, 'ไปหาหมอ'], [1300, 1330, 'หมอส่องกล้อง'], [1330, 1373, 'คีบฝาออกมาได้'], [1373, 1436, 'เก็บไว้เป็นที่ระลึกไหม'],
  [1460, 1506, 'คนเขียนมาตรฐานเขารู้'], [1506, 1533, 'ห้ามยังไง'], [1533, 1582, 'เด็กก็กัดฝาอยู่ดี'], [1582, 1645, 'ฝาเล็ก ๆ เลยต้องมีรูไง'],
];
const settings = {width: 1080, height: 1920, fps: 30};

const Frame = ({shot, f}: {shot: PaintedShot; f: number}) => {
  const tl = f / 30, camera = shot.camera(tl), O = shot.Overlay, {start} = rangeOf(shot.serves[0] as Shot48);
  const props = getInputProps() as {caption?: boolean; captionText?: boolean; box?: number; guides?: boolean};
  const paint = useCallback(({brush}: PaintContext) => drawPlate(brush, shot, {tl, ...settings}), [shot, tl]);
  const cap = CAPS.find(([a, b]) => start + f >= a && start + f < b)?.[2];
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#49445c')};
  return <AbsoluteFill style={{background: shot.paper}}>
    <BrushCanvas paint={paint} paper={shot.paper} />
    {O && <O {...settings} tl={tl} camera={camera} opacity={1} />}
    <Grain opacity={0.06} />
    {props.caption !== false && <>
      {cap && <Ep48Caption text={cap} box={props.box ?? 0} showText={props.captionText !== false} />}
      <span lang="th" style={{position: 'absolute', top: 128, left: 120, ...lab}}>{defaultChrome.channelLabel}</span>
      {start >= 270 && <span lang="th" style={{position: 'absolute', top: 158, left: 120, ...lab}}>{STORY_LABEL}</span>}
    </>}
    {props.guides && <div style={{position: 'absolute', left: 0, right: 0, top: 1090, height: 254, borderTop: '2px dashed #ffffff99', borderBottom: '2px dashed #ffffff99'}} />}
  </AbsoluteFill>;
};
const Local = ({shot}: {shot: PaintedShot}) => <Frame shot={shot} f={useCurrentFrame()} />;

registerRoot(() => <>
  {edu48Shots.map((shot) => <Composition key={shot.id} id={`EDU48S-${shot.serves[0]}`} component={() => <Local shot={shot} />} durationInFrames={rangeOf(shot.serves[0] as Shot48).n} {...settings} />)}
</>);
