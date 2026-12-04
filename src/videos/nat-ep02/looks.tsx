import type {ReactNode} from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {byAnchor, EASE} from '../../photo/kit/camera';
import {GooglyEyes, type EyeMood} from '../../photo/kit/GooglyEyes';
import {photoView} from '../../photo/kit/manifest';
import {PhotoAnimal} from '../../photo/kit/PhotoAnimal';
import {CaptionUnits, PhotoShot, Plate, WorldLayer, type CaptionUnit} from '../../photo/kit/PhotoShot';
import {TalkingMouth} from '../../photo/kit/TalkingMouth';
import {Mark} from '../nat-ep01/common';
import L01 from './mouth-L01.json';

/**
 * NAT-EP02 look frames (Film W3.1, 3 Dec 2026; brief scripts/nature-series/ep02/brief.md "Look frames (W3)", NAT-EP02-BRIEF-R1).
 * Scenes on the composition clock (overlay `nat02-looks`):
 *   LF-BURROW  B00-SH01, 96 f: the hook shot animated on the real L01 line (W1 Leda, out/nat-ep02/lines/L01.wav, envelope
 *              ./mouth-L01.json from scripts/mouth-envelope.mjs) = the VD03 TalkingMouth spike. Eyes crossed down at the floating
 *              cube, snap to the lens on "อึฉันเอง" (l54), slow blink into the smug half-lid (l66–78); push 1.00→1.05, punch l54.
 *   LF-BURROW-CLEAN  the same shot at l64 with no caption (caption-zone background read), 10 f.
 *   LF-GUT     B02-SH02 end state at "ปั้นให้เป็นเหลี่ยม": STATIC schematic of the gut card (not the animated VD06 build) + face peek.
 *   LF-ROCK    B04-SH02 end state at "บนท่อนไม้": camera re-framed to the log, 2 cubes on the rock top, 2 on the log.
 * LF-GUT and LF-ROCK: frames 0–9 clean, caption from l10 (EP01 look-frame convention).
 */
export const LOOKS = [
  {id: 'LF-BURROW', frames: 96},
  {id: 'LF-BURROW-CLEAN', frames: 10},
  {id: 'LF-GUT', frames: 30},
  {id: 'LF-ROCK', frames: 30},
] as const;

const FACE = photoView('wombat', 'face');
const FRONT = photoView('wombat', 'front');
const mid = (v: typeof FACE) => ({x: (v.eyes[0].x + v.eyes[1].x) / 2, y: (v.eyes[0].y + v.eyes[1].y) / 2});
const FRONT_MID = mid(FRONT);
const CUBE_A = photoView('scat-cube-a', '3q-L');

/** Per-eye googly + TalkingMouth in the face PNG space (PhotoAnimal `front` slot): two instances so each eye has its own look. */
const FaceRig = ({v, looks, mood, scale, blink, blinkFrames, mouth}: {
  v: typeof FACE;
  looks: readonly [{x: number; y: number}, {x: number; y: number}]; mood: EyeMood; scale: number; blink?: number[]; blinkFrames?: number;
  mouth?: {open: number; tone: number; stress: number; scale: number};
}) => <svg style={{position: 'absolute', inset: 0, overflow: 'visible'}} width={v.w} height={v.h} viewBox={`0 0 ${v.w} ${v.h}`}>
  {mouth && v.mouth ? <TalkingMouth mouth={v.mouth} open={mouth.open} tone={mouth.tone} stress={mouth.stress} scale={mouth.scale}/> : null}
  {v.eyes.map((e, i) => <GooglyEyes key={i} eyes={[e]} look={looks[i]} mood={mood} scale={scale} blink={blink} blinkFrames={blinkFrames}/>)}
</svg>;

/**
 * LF-BURROW geometry (brief VD02, changed in W3.1): the `front` view at s 1.0 (head ≈920 px, 85% W; chest runs off the frame bottom),
 * not the `face` crop, whose cut chin read as a floating head on sheet v1. Real-eye midpoint at (540, 820), cube 240 px centred
 * (540, 1440) in front of the chest; googly 2.8 (brief 1.8 read small on sheet v1).
 */
const BURROW = {s: 1.0, eye: [540, 820] as const, cubeW: 240, cubeX: 540, cubeY: 1440, googly: 2.8, mouthScale: 1.0};
const SNAP = 54, BLINK = 66, BLINK_F = 12;

const L01_UNITS: CaptionUnit[] = [{text: 'นี่ไม่ใช่', from: 0, until: 23}, {text: 'ลูกเต๋านะ…', from: 23, until: 54}, {text: 'อึฉันเอง', from: 54, until: 96}];

const Burrow = ({at, captions}: {at?: number; captions: boolean}) => {
  const cur = useCurrentFrame();
  const l = at ?? cur;
  const i = Math.min(L01.frames - 1, l);
  const speaking = l < L01.frames;
  const mouth = {open: speaking ? L01.open[i] : 0, tone: speaking ? L01.tone[i] : 0, stress: speaking ? L01.stress[i] : 0, scale: BURROW.mouthScale};
  // Crossed down at the cube (screen-left eye looks right-down, screen-right eye left-down), snap to the lens over 3 frames.
  const u = EASE.easeOutCubic(Math.min(1, Math.max(0, (l - SNAP) / 3)));
  const cross = (sx: number) => ({x: sx * 0.55 * (1 - u), y: 0.7 * (1 - u)});
  const mood: EyeMood = l >= BLINK + BLINK_F / 2 ? 'bored' : 'normal';
  const bob = 6 * Math.sin((l / 30) * 2 * Math.PI * 0.8);
  return <PhotoShot frames={96} camera={{about: [540, 900], scale: {from: 1, to: 1.05, f0: 0, f1: 96}, punches: [{at: SNAP, p: 0.12, about: [540, 900]}]}}>
    <Plate id="bush-burrow-dusk" zoom={1.1} top={-200} blur={10}/>
    <WorldLayer>
      <PhotoAnimal id="wombat" view="front" {...byAnchor(FRONT, BURROW.s, FRONT_MID, BURROW.eye[0], BURROW.eye[1])} motions={['idle']} shadow={false} eyes={false} frame={l}
        front={<FaceRig v={FRONT} looks={[cross(1), cross(-1)]} mood={mood} scale={BURROW.googly} blink={[BLINK]} blinkFrames={BLINK_F} mouth={mouth}/>}/>
    </WorldLayer>
    <WorldLayer factor={1.15}>
      <PhotoAnimal id="scat-cube-a" view="3q-L" x={BURROW.cubeX} floorY={BURROW.cubeY + BURROW.cubeW * (CUBE_A.h / CUBE_A.w) / 2 + bob} width={BURROW.cubeW}
        motions={[]} eyes={false} shadow={false} frame={l}/>
    </WorldLayer>
    {captions ? <CaptionUnits units={L01_UNITS} frame={l}/> : null}
  </PhotoShot>;
};

/** Stage geometry of the LF-GUT card (screen-locked sticker): top edge below the caption band (y 650 > 620). */
const CARD = {x: 70, y: 650, w: 940, h: 1050};
const TUBE = 'M 250 560 V 760 Q 250 840 330 840 H 760 Q 860 840 860 940 Q 860 1040 760 1040 H 330 Q 230 1040 230 1140 Q 230 1240 330 1240 H 760 Q 860 1240 860 1340 Q 860 1440 760 1440 H 0';
const BANDS = Array.from({length: 10}, (_, k) => ({x0: 110 + k * 52, stiff: k % 2 === 0}));

/** Static schematic of the gut card at the end state of B02-SH02: coiled tube, banded end segment, rounded cube still inside, end cropped by the card edge. */
const GutCard = () => <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, filter: 'drop-shadow(0 12px 22px rgba(0,0,0,0.45))'}}>
  <defs><clipPath id="nat02-card"><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={40}/></clipPath></defs>
  <rect x={CARD.x - 10} y={CARD.y - 10} width={CARD.w + 20} height={CARD.h + 20} rx={50} fill="#fff"/>
  <rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={40} fill="#fff4e0"/>
  <g clipPath="url(#nat02-card)" fill="none">
    <path d={TUBE} stroke="#8a4b45" strokeWidth={112} strokeLinejoin="round"/>
    <path d={TUBE} stroke="#f0b7ad" strokeWidth={96} strokeLinejoin="round"/>
    {BANDS.map(b => <line key={b.x0} x1={b.x0} x2={b.x0 + 52} y1={1440} y2={1440} stroke={b.stiff ? '#c4706a' : '#f6d3cc'} strokeWidth={96}/>)}
    <line x1={0} x2={760} y1={1392} y2={1392} stroke="#8a4b45" strokeWidth={8}/>
    <line x1={0} x2={760} y1={1488} y2={1488} stroke="#8a4b45" strokeWidth={8}/>
    <rect x={330 - 36} y={1440 - 36} width={72} height={72} rx={13} fill="#7a5638" stroke="#4f3622" strokeWidth={4}/>
    <path d="M 304 1420 Q 312 1412 322 1412" stroke="#a8865f" strokeWidth={5} strokeLinecap="round"/>
  </g>
</svg>;

/** Face peek (front view, s 0.36: head ≈330 px ≈31% W) standing at the lower right in front of the card, body off the frame bottom. */
const GUT_PEEK = {s: 0.36, eye: [880, 1470] as const};
const Gut = () => <PhotoShot frames={30} camera={{}}>
  <Plate id="bush-burrow-dusk" zoom={1.1} top={-200} blur={14} dim={0.25}/>
  <GutCard/>
  <WorldLayer>
    <PhotoAnimal id="wombat" view="front" {...byAnchor(FRONT, GUT_PEEK.s, FRONT_MID, GUT_PEEK.eye[0], GUT_PEEK.eye[1])} motions={['idle']} shadow={false} eyes={false}
      front={<FaceRig v={FRONT} looks={[{x: -0.85, y: -0.3}, {x: -0.85, y: -0.3}]} mood="normal" scale={3.2}/>}/>
  </WorldLayer>
  <CaptionUnits units={[{text: 'ปั้นให้เป็นเหลี่ยม', from: 10, until: 30, noPop: true}]}/>
</PhotoShot>;

/**
 * LF-ROCK (B04-SH02 end state). Plate zoom 1.15 (1242 px wide, left −81) so the 1.12 / pan −220 re-frame shows no edge. Cubes rest
 * on the plate, so they ride the plate's parallax (factor 0.4), not the subject factor 1.0 (a pan would slide them off the rock).
 * Cube display width 80 px (≈70 px cube side at camera 1.12 ≈ 78 px): ≈2.5–3× real against an estimated 0.8 m boulder (stated stylisation, open in the build note).
 */
const ROCK_CAM = {about: [540, 960] as const, scale: 1.12, panX: -220};
const plateXY = (px: number, py: number) => ({x: -81 + px * 0.8625, y: py * 0.8625});
const RockCube = ({id, px, py, w = 80}: {id: string; px: number; py: number; w?: number}) => {
  const p = plateXY(px, py);
  return <PhotoAnimal id={id} view="3q-L" x={p.x} floorY={p.y} width={w} motions={[]} eyes={false}/>;
};
export const ROCK_SPOTS = {rock: [[930, 1150], [1045, 1160]], log: [[330, 1660], [445, 1668]]} as const;
const Rock = () => <PhotoShot frames={30} camera={ROCK_CAM}>
  <Plate id="rock-ledge-day" zoom={1.15} top={0}/>
  <WorldLayer factor={0.4}>
    <RockCube id="scat-cube-a" px={ROCK_SPOTS.rock[0][0]} py={ROCK_SPOTS.rock[0][1]}/>
    <RockCube id="scat-cube-b" px={ROCK_SPOTS.rock[1][0]} py={ROCK_SPOTS.rock[1][1]}/>
    <RockCube id="scat-cube-c" px={ROCK_SPOTS.log[0][0]} py={ROCK_SPOTS.log[0][1]}/>
    <RockCube id="scat-cube-a" px={ROCK_SPOTS.log[1][0]} py={ROCK_SPOTS.log[1][1]}/>
  </WorldLayer>
  <CaptionUnits units={[{text: 'บนท่อนไม้', from: 10, until: 30, noPop: true}]}/>
</PhotoShot>;

const BODY: Record<(typeof LOOKS)[number]['id'], () => ReactNode> = {
  'LF-BURROW': () => <Burrow captions/>,
  'LF-BURROW-CLEAN': () => <Burrow at={64} captions={false}/>,
  'LF-GUT': () => <Gut/>,
  'LF-ROCK': () => <Rock/>,
};

const starts = LOOKS.reduce<number[]>((a, s, i) => [...a, i === 0 ? 0 : a[i - 1] + LOOKS[i - 1].frames], []);
export const LOOK_START = Object.fromEntries(LOOKS.map((s, i) => [s.id, starts[i]])) as Record<(typeof LOOKS)[number]['id'], number>;

/** Overlay `nat02-looks`. */
export const NatEp02Looks = () => <AbsoluteFill style={{background: '#000'}}>
  {LOOKS.map((s, i) => {
    const Body = BODY[s.id];
    return <Sequence key={s.id} from={starts[i]} durationInFrames={s.frames} name={s.id}>
      <Body/>
      <Mark/>
    </Sequence>;
  })}
</AbsoluteFill>;
