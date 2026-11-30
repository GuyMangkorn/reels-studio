import type {ReactNode} from 'react';
import {useCallback} from 'react';
import {AbsoluteFill, getInputProps} from 'remotion';
import {CAPTION_OUTLINE, channelLabelLook, defaultChrome} from '../../scenes/media';
import {Subtitles} from '../../scenes/Subtitles';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {Hands3D} from '../kit/hand3d';
import {makePainter} from '../kit/painter';
import {Grain} from '../kit/screen';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {lens} from './cast55';
import {CAM_FRAME_0, paintPhoto, type PhotoLook} from './insert-photo';
import {CAM_JAM_0, CAM_JAM_R3, paintTraffic, TRAF_PAL, type TrafficLook} from './insert-traffic';
import {BRAIN_PAL, BRAIN_PAL_DARK, BRAIN_PLATE, BRAIN_SIGN, BRAIN_SIGN_W, CAM_ROOM_END, paintBrain, type BrainLook} from './set-brain';
import {CAM_HALL_0, HALL_PAL, paintHall, type HallLook} from './set-hall';
import {CAM_KEY_0, CAM_KEY_R, PORCH_PAL, PORCH_PAL_GLINT, paintPorch, porchKeyHand, porchKeySvg, type PorchLook} from './set-porch';

// EDU-EP55-SHORT W3.1 look thumbnails and look frames (Film, 30 Nov 2026; EDU-EP55-BRIEF-R1 "Look stills and look frames needed",
// EDU-EP55-BOARD-R1 shot blocks B01-SH01, B01-SH04, B03-SH02 end, B04-SH01 start, B05-SH01). Same still frame as EDU-EP54: one BrushCanvas
// per still, light Grain, the edu outline caption at scale 1.4 (71.4 px) with its bottom edge at y 1344, chrome (NG Story; label
// "เรื่องสมมุติ" under it unless `label: false`). Props: {"caption": false} drops caption and chrome; {"guides": true} adds the caption band
// 1090-1344 as dashed lines. The measured anchors of each still are logged as `LOOK55 <id> {...}` (stills log).
// Thumbnails are draft grade (no surface marks), each a different framing or light balance; look frames are finished grade.

export const CAPTION_BOTTOM = 1344;
export const STORY_LABEL = 'เรื่องสมมุติ';

export type Look = {paper: string; caption?: string; label?: boolean; porch?: PorchLook; traffic?: TrafficLook; brain?: BrainLook; photo?: PhotoLook; hall?: HallLook;
  /** five-finger key hand (Three.js layer through this camera) */ keyHand?: YCam};

const K01 = 'ทำไมปวดฉี่…', K05 = 'แบงค์อั้นได้ทั้งสุขุมวิท…', K16 = 'ได้ฉี่เมื่อนั้น', K19 = 'คนมีอาการนี้บางคน', K24 = 'เข้าแล้ว! รอดแล้ว!';

const CAM_KEY_LOW = {...CAM_KEY_0, y: 0.8};
const CAM_JAM_LOW = lens(2.2, 1.35, -2.6, -146, -4, 900, 900);
const CAM_PHOTO_WIDE = lens(0.02, 1.5, 0.95, 2, 0, 1000, 760);
const CAM_HALL_LOW = lens(-0.12, 1.0, -2.3, 180, 6, 950, 1000);

export const LOOK_DEFS: Record<string, Look> = {
  // LF-PORCH, B01-SH01 frame 0 (K01, label off). A: CAM-KEY as written. B: the lens 0.10 m lower (more knees). C: A's lens, lower stronger sun.
  'TH-PORCH-A': {paper: PORCH_PAL.sky, caption: K01, label: false, porch: {cam: CAM_KEY_0, draft: true}, keyHand: CAM_KEY_0},
  'TH-PORCH-B': {paper: PORCH_PAL.sky, caption: K01, label: false, porch: {cam: CAM_KEY_LOW, draft: true}, keyHand: CAM_KEY_LOW},
  'TH-PORCH-C': {paper: PORCH_PAL_GLINT.sky, caption: K01, label: false, porch: {cam: CAM_KEY_0, draft: true, pal: PORCH_PAL_GLINT}, keyHand: CAM_KEY_0},
  // r2 (viewer check look r1): CAM-KEY-R reverse lens and the r2 stance, the TH-PORCH-C warm low sun the critic picked.
  'LF-PORCH': {paper: PORCH_PAL_GLINT.sky, caption: K01, label: false, porch: {cam: CAM_KEY_R, pal: PORCH_PAL_GLINT, r2: true}, keyHand: CAM_KEY_R},
  // LF-TRAFFIC, B01-SH04 (K05). A: CAM-JAM high three-quarter as written. B: lower and closer on his window.
  'TH-TRAF-A': {paper: TRAF_PAL.sky, caption: K05, traffic: {cam: CAM_JAM_0, draft: true}},
  'TH-TRAF-B': {paper: TRAF_PAL.sky, caption: K05, traffic: {cam: CAM_JAM_LOW, draft: true}},
  // r2 (viewer check look r1): the TH-TRAF-B side lens the critic picked, moved in on his open window.
  // r3 (viewer check look r2, LF55-12): behind-right of his window looking forward down the queue, tail lights under the deck.
  'LF-TRAFFIC': {paper: TRAF_PAL.sky, caption: K05, traffic: {cam: CAM_JAM_R3, r3: true}},
  // LF-BRAIN, B03-SH02 end (K16, chart lit). A: pink folds, teal console. B: darker room, screens brighter.
  'TH-BRAIN-A': {paper: BRAIN_PAL.wall, caption: K16, brain: {cam: CAM_ROOM_END, draft: true, lit: true}},
  'TH-BRAIN-B': {paper: BRAIN_PAL_DARK.wall, caption: K16, brain: {cam: CAM_ROOM_END, draft: true, lit: true, pal: BRAIN_PAL_DARK}},
  // r2 (viewer check look r1): the darker TH-BRAIN-B room the critic picked, mug held out, no glow rectangles, the wide sign.
  'LF-BRAIN': {paper: BRAIN_PAL_DARK.wall, caption: K16, brain: {cam: CAM_ROOM_END, lit: true, pal: BRAIN_PAL_DARK, r2: true}},
  // LF-PHOTO, B04-SH01 start (K19). A: CAM-FRAME as written. B: wider, two other frames soft beside it.
  'TH-PHOTO-A': {paper: '#b3aaa0', caption: K19, photo: {cam: CAM_FRAME_0, draft: true}},
  'TH-PHOTO-B': {paper: '#b3aaa0', caption: K19, photo: {cam: CAM_PHOTO_WIDE, draft: true, neighbours: true}},
  'LF-PHOTO': {paper: '#b3aaa0', caption: K19, photo: {cam: CAM_FRAME_0}},
  // LF-HALL, B05-SH01 (K24). A: CAM-HALL-DOOR as written. B: lens lower (eye 1.0), more floor shaft.
  'TH-HALL-A': {paper: HALL_PAL.wall, caption: K24, hall: {cam: CAM_HALL_0, draft: true}},
  'TH-HALL-B': {paper: HALL_PAL.wall, caption: K24, hall: {cam: CAM_HALL_LOW, draft: true}},
  'LF-HALL': {paper: HALL_PAL.wall, caption: K24, hall: {cam: CAM_HALL_0}},
};

const r = (n: number) => Math.round(n);
const Painted = ({id, look}: {id: string; look: Look}) => {
  const fn = useCallback(({brush, frame: fr}: PaintContext) => {
    const p = makePainter(brush, {t: 0, frame: fr, seedBase: 55000, fade: look.paper});
    const log = (o: unknown) => console.log(`LOOK55 ${id} ${JSON.stringify(o)}`);
    if (look.porch) { const a = paintPorch(p, look.porch); log({face: a.face.map(r), headTop: r(a.headTop), keyHand: a.keyHand?.map(r), keyhole: a.keyhole?.map(r), knees: a.knees?.map(r), top: r(a.bankTop)}); }
    if (look.traffic) { const a = paintTraffic(p, look.traffic); log({car: a.car?.map(r), sun: a.sun?.map(r)}); }
    if (look.brain) { const a = paintBrain(p, look.brain); log({op: a.a && {top: r(a.a.top), feet: r(a.a.feet[1]), h: r(a.a.feet[1] - a.a.top)}, button: a.button?.map(r), plate: a.plate?.map(r), monitor: a.monitor.map((q) => q?.map(r))}); }
    if (look.photo) { const a = paintPhoto(p, look.photo); log({frame: a.frame.map((q) => q?.map(r)), centre: a.centre?.map(r)}); }
    if (look.hall) { const a = paintHall(p, look.hall); log({bank: a.a && {top: r(a.a.top), feet: r(a.a.feet[1]), h: r(a.a.feet[1] - a.a.top), head: a.a.head.map(r)}, doorTop: a.doorTop?.map(r), doorL: a.doorL?.map(r), doorR: a.doorR?.map(r)}); }
  }, [id, look]);
  return <BrushCanvas paint={fn} paper={look.paper} />;
};

const Still = ({id}: {id: string}) => {
  const look = LOOK_DEFS[id];
  const props = getInputProps() as {caption?: boolean; guides?: boolean};
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#2f4a2a')};
  const key = look.keyHand ? porchKeySvg(look.keyHand) : null;
  const plate = look.brain ? camPoint(look.brain.cam, look.brain.r2 ? BRAIN_SIGN : BRAIN_PLATE, 0.05) : null;
  // r2: the sign text sized to the board (0.8 m) so it reads at 270 px; r1 kept 22 px on the small plate
  const signW = look.brain?.r2 ? camUnit(look.brain.cam, BRAIN_SIGN) * BRAIN_SIGN_W : 120, signF = look.brain?.r2 ? Math.round(signW * 0.19) : 22;
  return (
    <AbsoluteFill style={{background: look.paper}}>
      <Painted id={id} look={look} />
      {look.keyHand && <Hands3D cam={look.keyHand} arms={[porchKeyHand().arm]} />}
      {key && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <polygon points={key.blade.map((q) => q.join(',')).join(' ')} fill="#d9a531" stroke="#4a3510" strokeWidth={3} strokeLinejoin="round" />
        <line x1={key.hi[0][0]} y1={key.hi[0][1]} x2={key.hi[1][0]} y2={key.hi[1][1]} stroke="#ffe9a6" strokeWidth={4} strokeLinecap="round" />
      </svg>}
      {plate && <span lang="th" style={{position: 'absolute', left: plate[0] - signW / 2, top: plate[1] - signF * 0.7, width: signW, textAlign: 'center', fontSize: signF, fontWeight: 800,
        fontFamily: 'Noto Sans Thai', color: '#3a2508', lineHeight: `${Math.round(signF * 1.4)}px`}}>เตรียมตัว!</span>}
      <Grain opacity={0.05} />
      {props.caption !== false && <>
        {look.caption && <Subtitles text={look.caption} style={{preset: 'outline', bottomEdgeY: CAPTION_BOTTOM, scale: 1.4, ...CAPTION_OUTLINE}} />}
        <span lang="th" style={{position: 'absolute', top: 128, left: 120, ...lab}}>{defaultChrome.channelLabel}</span>
        {look.label !== false && <span lang="th" style={{position: 'absolute', top: 158, left: 120, ...lab}}>{STORY_LABEL}</span>}
      </>}
      {props.guides && <div style={{position: 'absolute', left: 0, right: 0, top: 1090, height: 254, borderTop: '2px dashed rgba(255,255,255,0.8)', borderBottom: '2px dashed rgba(255,255,255,0.8)'}} />}
    </AbsoluteFill>
  );
};

export const LOOKS = Object.fromEntries(Object.keys(LOOK_DEFS).map((id) => [id, () => <Still id={id} />])) as Record<string, () => ReactNode>;
