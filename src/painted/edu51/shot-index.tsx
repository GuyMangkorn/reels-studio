// Standalone QA entry for the EDU-EP51-SHORT plates (Boss, W5.2 G1, 28 Nov 2026): one composition `EDU51S-<shot>` per registered plate
// (shot-local frames) with canvas, plate Overlay, light Grain, chrome (NG Story; เรื่องสมมุติ on [0,1294) and [1507,1765)) and the caption of
// the composition frame (Film's BOARD-R3 split; Editor owns the final cards). Kept out of src/Root.tsx.
// Props: {"caption": false} drops caption and chrome; {"guides": true} the band 1090-1344.
//   printf 'EDU51S-B01-SH01 0 out/edu51/g1/x.png\n' | node scripts/stills.mjs src/painted/edu51/shot-index.tsx --gl=angle
import {useCallback} from 'react';
import {AbsoluteFill, Composition, getInputProps, registerRoot, useCurrentFrame} from 'remotion';
import {rowShift} from '../../videos/edu-ep51/captions';
import {CAPTION_OUTLINE, channelLabelLook, defaultChrome} from '../../scenes/media';
import {Subtitles} from '../../scenes/Subtitles';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {Grain} from '../kit/screen';
import {drawPlate} from '../plate';
import type {PaintedShot} from '../shot';
import {edu51Shots} from '../shots/edu51';
import {CAPTION_BOTTOM, STORY_LABEL} from './look';
import {lengthOf, RANGE51} from './shot51';

const settings = {width: 1080, height: 1920, fps: 30};
/** Film's caption split (BOARD-R3, composition frames); shots not yet listed show none. */
export const CAPS51: [number, number, string][] = [
  [0, 55, 'ทำไมบอลอัดเป้าคนอื่น…'], [55, 108, 'แต่เราดันเสียวแปลบตาม'], [117, 148, 'เจย์กินก๋วยเตี๋ยว…'], [148, 182, 'ปลอดภัยสุด ๆ'],
  [313, 372, 'อู๊ย… เจ็บแทน…'], [382, 436, 'เฮ้ย ก๋วยเตี๋ยว!'],
  // G3 (B03-SH03, B03-SH04, B04-SH02): K17, K18, K20, K45, K46
  [840, 884, 'คนราว ๆ หนึ่งในสี่'], [887, 942, 'ถึงขั้นเจ็บที่ตัวเองจริง ๆ'], [951, 1014, 'ผมนี่แหละ… หนึ่งในสี่'], [1137, 1166, 'แมวอ้วนโดด…'], [1166, 1207, 'ลงเป้าเจ้าของเป๊ะ'],
  // G2 (Boss): B02-SH04, B03-SH01 (reconcile), B03-SH02, B04-SH03
  [445, 503, 'คนในจอโดนบอลลูกเดียว…'], [503, 538, 'เจย์โดนทั้งชาม'], [548, 597, 'ไม่ใช่เป้าผมสักหน่อย…'], [597, 638, 'เสียวทำไมวะ'],
  [647, 682, 'เพราะเห็นคนอื่นเจ็บ'], [682, 721, 'สมองเปิดวงจรความเจ็บ'], [721, 765, 'ของเราเองบางส่วน'],
  [774, 810, 'นี่สมองแอบต่อบลูทูธ'], [810, 831, 'เหรอเนี่ย'], [1216, 1290, 'โอ๊ย… ทำไมจุกท้อง'],
  // G4: B02-SH02, B04-SH01, B05-SH01, B05-SH02
  [190, 294, 'ซู้ด… ชีวิตดี'], [1022, 1060, 'งั้นปิดบลูทูธ…'], [1060, 1128, 'ดูคลิปแมว ปลอดภัยกว่า'], [1512, 1588, 'ปิดบลูทูธแล้วนะเว้ย…'],
  [1598, 1637, 'บลูทูธน่ะปิดได้…'], [1637, 1675, 'แต่สมองปิดไม่ได้'],
];
const labelOn = (F: number) => (F < 1294 || F >= 1507);

const Frame = ({shot, f}: {shot: PaintedShot; f: number}) => {
  const tl = f / 30, camera = shot.camera(tl), O = shot.Overlay, start = RANGE51[shot.serves[0]]?.[0] ?? 0, F = start + f;
  const props = getInputProps() as {caption?: boolean; guides?: boolean};
  const paint = useCallback(({brush}: PaintContext) => drawPlate(brush, shot, {tl, ...settings}), [shot, tl]);
  const cap = CAPS51.find(([a, b]) => F >= a && F < b)?.[2];
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#2f4a2a')};
  return <AbsoluteFill style={{background: shot.paper}}>
    <BrushCanvas paint={paint} paper={shot.paper} />
    {O && <O {...settings} tl={tl} camera={camera} opacity={1} />}
    <Grain opacity={0.05} />
    {props.caption !== false && <>
      {cap && <Subtitles text={cap} style={{preset: 'outline', bottomEdgeY: CAPTION_BOTTOM + rowShift(F), scale: 1.4, ...CAPTION_OUTLINE}} />}
      <span lang="th" style={{position: 'absolute', top: 128, left: 120, ...lab}}>{defaultChrome.channelLabel}</span>
      {labelOn(F) && <span lang="th" style={{position: 'absolute', top: 158, left: 120, ...lab}}>{STORY_LABEL}</span>}
    </>}
    {props.guides && <div style={{position: 'absolute', left: 0, right: 0, top: 1090, height: 254, borderTop: '2px dashed #ffffff99', borderBottom: '2px dashed #ffffff99'}} />}
  </AbsoluteFill>;
};
const Local = ({shot}: {shot: PaintedShot}) => <Frame shot={shot} f={useCurrentFrame()} />;

registerRoot(() => <>
  {edu51Shots.map((shot) => <Composition key={shot.id} id={`EDU51S-${shot.serves[0]}`} component={() => <Local shot={shot} />} durationInFrames={lengthOf(shot.serves[0])} {...settings} />)}
</>);
