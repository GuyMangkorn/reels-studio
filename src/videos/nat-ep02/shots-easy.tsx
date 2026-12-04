import type {ReactNode} from 'react';
import {useCurrentFrame} from 'remotion';
import {byAnchor, EASE, stickerLand} from '../../photo/kit/camera';
import {type EyeMood} from '../../photo/kit/GooglyEyes';
import {photoView} from '../../photo/kit/manifest';
import {PhotoAnimal} from '../../photo/kit/PhotoAnimal';
import {PhotoShot, Plate, PlateImage, WorldLayer} from '../../photo/kit/PhotoShot';
import {CaptionUnits} from './shot-caps';
import {units, type ShotDef} from '../nat-ep01/common';
import {ROCK_SPOTS} from './looks';

/**
 * NAT-EP02 easy batch (Boss-apply W5.2, 4 Dec 2026; scene sheets NAT-EP02-SHEETS-R1, the six `Build: easy` shots):
 * B01-SH01, B01-SH02, B04-SH02, B04-SH03, B04-SH04, B05-SH02. `easyShots` is keyed by shot ID; each ShotDef carries `from` (composition
 * frame g) and `frames`, and `Shot` reads the shot-local frame from the enclosing Sequence (as NAT-EP01's ShotDefs). Captions are drawn here
 * (CaptionUnits, shot-local) like the look frames; the channel mark and the Sequence wrapping belong to the composition assembly.
 */

const FRONT = photoView('wombat', 'front');
const FRONT_MID = {x: (FRONT.eyes[0].x + FRONT.eyes[1].x) / 2, y: (FRONT.eyes[0].y + FRONT.eyes[1].y) / 2};
const BURROW_PLATE = {id: 'bush-burrow-dusk', top: -200, blur: 6} as const;
const GROUND = 1610;

/** Wombat `front` placed by its eye-mid anchor; googlies on both real eyes with one look. */
const Wombat = ({s, eye, k, mood, look = {x: 0, y: 0}, shadow = false}: {s: number; eye: readonly [number, number]; k: number; mood: EyeMood; look?: {x: number; y: number}; shadow?: boolean}) =>
  <PhotoAnimal id="wombat" view="front" {...byAnchor(FRONT, s, FRONT_MID, eye[0], eye[1])} motions={['idle']} shadow={shadow} eyes={{mood, scale: k, look}}/>;

/** Pop (sheet conventions): scale 0 -> 1.15 -> 1.00 over 6 f (easeOutBack), dropping 24 px onto the contact point (px, py) of its layer. */
const Pop = ({at, px, py, children}: {at: number; px: number; py: number; children: ReactNode}) => {
  const l = useCurrentFrame() - at;
  if (l < 0) return null;
  const u = Math.min(1, l / 6);
  return <div style={{position: 'absolute', inset: 0, transformOrigin: `${px}px ${py}px`, transform: `translate(0px, ${-24 * (1 - EASE.easeOutCubic(u))}px) scale(${EASE.easeOutBack(u)})`}}>{children}</div>;
};

// ---------------------------------------------------------------- B01-SH01

/** B01-SH01 [84, 121): front medium at the burrow, bored eyes at the lens, cube before her paws; camera 1.00 -> 1.04 about (540,1000). */
const B01_SH01: ShotDef = {id: 'B01-SH01', from: 84, frames: 37, Shot: () => <PhotoShot frames={37} camera={{about: [540, 1000], scale: {from: 1, to: 1.04, f0: 0, f1: 37, ease: 'easeInOutSine'}}}>
  <Plate zoom={1.1} {...BURROW_PLATE}/>
  <WorldLayer>
    <Wombat s={0.5} eye={[500, 830]} k={3.6} mood="bored"/>
    <PhotoAnimal id="scat-cube-b" view="3q-L" x={560} floorY={GROUND} width={72} motions={[]} eyes={false}/>
  </WorldLayer>
  <CaptionUnits units={units(84, [['นี่คือวอมแบต…', 87, 123]])}/>
</PhotoShot>};

// ---------------------------------------------------------------- B01-SH02

/** B01-SH02 [121, 209): cube macro (width 330) in front, wombat 8 px blurred behind (subject-layer CSS blur, googlies included); punch +0.12 at l57. */
const B01_SH02: ShotDef = {id: 'B01-SH02', from: 121, frames: 88, Shot: () => <PhotoShot frames={88} camera={{about: [560, 1300], scale: {from: 1, to: 1.04, f0: 0, f1: 88}, punches: [{at: 57, p: 0.12, about: [560, 1300]}]}}>
  <Plate id="bush-burrow-dusk" zoom={1.3} top={-640} blur={6}/>
  <WorldLayer style={{filter: 'blur(8px)'}}>
    <Wombat s={0.42} eye={[600, 880]} k={3.6} mood="normal" look={{x: 0, y: 0.2}}/>
  </WorldLayer>
  <WorldLayer>
    <PhotoAnimal id="scat-cube-a" view="3q-L" x={560} floorY={1500} width={330} motions={[]} eyes={false}/>
  </WorldLayer>
  <CaptionUnits units={units(121, [['และใช่', 123, 151], ['อึของมัน', 151, 178], ['เหลี่ยมจริงๆ', 178, 209]])}/>
</PhotoShot>};

// ---------------------------------------------------------------- B04 (rock)

/** Plate px -> stage px for `rock-ledge-day` at zoom z (1440 px plate, centred on x, top edge `top`). */
const plateMap = (z: number, top: number, dx = 0) => (px: number, py: number) => ({x: (1080 - 1080 * z) / 2 + dx + px * (1080 * z / 1440), y: top + py * (1080 * z / 1440)});
const RockCubeAt = ({id, x, y, w}: {id: string; x: number; y: number; w: number}) => <PhotoAnimal id={id} view="3q-L" x={x} floorY={y} width={w} motions={[]} eyes={false}/>;

/** B04-SH02 [1201, 1280): LF-ROCK animated. Cubes pop at l29, l35 (rock) and l49, l55 (log); camera slides to the log over l32-47. */
const logCube = (id: string, [px, py]: readonly [number, number], at: number) => {
  // LF-ROCK's own mapping (x = -81 + px * 0.8625): the plate is 1242 px wide, left edge -81.
  const p = {x: -81 + px * 0.8625, y: py * 0.8625};
  return <Pop key={`${id}${at}`} at={at} px={p.x} py={p.y}><RockCubeAt id={id} x={p.x} y={p.y} w={80}/></Pop>;
};
const B04_SH02: ShotDef = {id: 'B04-SH02', from: 1201, frames: 79, Shot: () => <PhotoShot frames={79} camera={{
  about: [540, 960],
  scale: [{from: 1, to: 1.02, f0: 0, f1: 32}, {from: 1.02, to: 1.12, f0: 32, f1: 47, ease: 'easeInOutCubic'}, {from: 1.12, to: 1.14, f0: 47, f1: 79}],
  panX: {from: 0, to: -220, f0: 32, f1: 47, ease: 'easeInOutCubic'},
}}>
  <Plate id="rock-ledge-day" zoom={1.15} top={0}/>
  <WorldLayer factor={0.4}>
    {logCube('scat-cube-a', ROCK_SPOTS.rock[0], 29)}
    {logCube('scat-cube-b', ROCK_SPOTS.rock[1], 35)}
    {logCube('scat-cube-c', ROCK_SPOTS.log[0], 49)}
    {logCube('scat-cube-a', ROCK_SPOTS.log[1], 55)}
  </WorldLayer>
  <CaptionUnits units={units(1201, [['ฉันวางไว้', 1203, 1230], ['บนหิน', 1230, 1245], ['บนท่อนไม้', 1245, 1280]])}/>
</PhotoShot>};

/** Paw-print sign on a stick (no text): cream board, white border, one pad and four toes, pink down arrow. Base of the stick at (bx, by). */
const Sign = ({bx, by, at}: {bx: number; by: number; at: number}) => {
  const frame = useCurrentFrame(), l = frame - at;
  if (l < 0) return null;
  const land = stickerLand(frame, at, 0);
  const rot = -8 * (1 - EASE.easeOutCubic(Math.min(1, l / 6)));
  const top = by - 185; // board top y
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    <g transform={`translate(${bx} ${by}) rotate(${rot}) scale(${land.scale}) translate(${-bx} ${-by})`}>
      <ellipse cx={bx} cy={by} rx={18} ry={7} fill="#2b1a12" opacity={0.55}/>
      <rect x={bx - 5} y={top + 90} width={10} height={by - top - 90} fill="#8b5a2b" stroke="#5c3a18" strokeWidth={2}/>
      <g style={{filter: 'drop-shadow(0 6px 8px rgba(0,0,0,0.4))'}}>
        <rect x={bx - 60} y={top} width={120} height={90} rx={10} fill="#fff4e0" stroke="#fff" strokeWidth={8} paintOrder="stroke"/>
      </g>
      <g fill="#7a5638">
        <ellipse cx={bx - 12} cy={top + 52} rx={13} ry={10}/>
        {[[-30, 36, 5], [-17, 26, 5.5], [-3, 24, 5.5], [11, 29, 5]].map(([dx, dy, r], i) => <circle key={i} cx={bx + dx + 6} cy={top + dy} r={r}/>)}
      </g>
      <path d={`M ${bx + 30} ${top + 24} v 26 m -9 -9 l 9 10 l 9 -10`} stroke="#c4706a" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </g>
  </svg>;
};

/** B04-SH03 [1280, 1397): macro of two stacked cubes on the rock top (plate 1.8, rock top line at y 1400, centred x 600), sign lands at l50. */
const SH03_MAP = plateMap(1.8, -159, -304.5);
const B04_SH03: ShotDef = {id: 'B04-SH03', from: 1280, frames: 117, Shot: () => {
  const base = SH03_MAP(990, 1155); // (600, 1400)
  return <PhotoShot frames={117} camera={{about: [560, 1100], scale: {from: 1, to: 1.06, f0: 0, f1: 117, ease: 'easeInOutSine'}, punches: [{at: 77, p: 0.12, about: [560, 1100]}]}}>
    <WorldLayer factor={0.4}>
      <div style={{position: 'absolute', inset: 0, transform: 'translateX(-304.5px)'}}><PlateImage id="rock-ledge-day" zoom={1.8} top={-159}/></div>
      <RockCubeAt id="scat-cube-a" x={base.x} y={base.y} w={270}/>
      <RockCubeAt id="scat-cube-b" x={base.x} y={1146} w={250}/>
      <Sign bx={base.x} by={970} at={50}/>
    </WorldLayer>
    <CaptionUnits units={units(1280, [['เชื่อกันว่า…', 1283, 1314], ['นี่คือป้าย', 1314, 1341], ['บอกว่า', 1341, 1357], ['"ฉันอยู่ตรงนี้"', 1357, 1397]])}/>
  </PhotoShot>;
}};

/** B04-SH04 [1397, 1505): cube on the rock edge (plate 1.9), camera roll -2 -> -6 deg; tips +4 deg about its lower-right corner at l81 and settles flat. */
const SH04_MAP = plateMap(1.9, -273, -25);
const tip = (l: number) => {
  const t = l - 81;
  if (t < 0) return {rot: 0, squash: 0};
  if (t < 3) return {rot: 4 * EASE.easeOutCubic(t / 3), squash: 0};
  if (t < 5) return {rot: 4, squash: 0};
  if (t < 11) { const u = (t - 5) / 6; return {rot: 4 * (1 - EASE.easeInOutQuad(u)), squash: Math.sin(Math.PI * u)}; }
  return {rot: 0, squash: 0};
};
const B04_SH04: ShotDef = {id: 'B04-SH04', from: 1397, frames: 108, Shot: () => {
  const l = useCurrentFrame();
  const c = SH04_MAP(850, 1160); // cube floor centre (≈ 700, 1380)
  const {rot, squash} = tip(l), w = 300;
  const corner = {x: c.x + w * 0.42, y: c.y};
  return <PhotoShot frames={108} camera={{about: [700, 1380], scale: {from: 1, to: 1.08, f0: 0, f1: 108}, rot: {from: -2, to: -6, f0: 0, f1: 81}, punches: [{at: 81, p: 0.12, about: [700, 1380]}]}}>
    <WorldLayer factor={0.4}>
      <div style={{position: 'absolute', inset: 0, transform: 'translateX(-25px)'}}><PlateImage id="rock-ledge-day" zoom={1.9} top={-273}/></div>
      <div style={{position: 'absolute', inset: 0, transformOrigin: `${corner.x}px ${corner.y}px`, transform: `rotate(${rot}deg) scale(1, ${1 - 0.0065 * squash})`}}>
        <RockCubeAt id="scat-cube-c" x={c.x} y={c.y} w={w}/>
      </div>
    </WorldLayer>
    <CaptionUnits units={units(1397, [['และเชื่อกันว่า', 1400, 1431], ['ทรงเหลี่ยม…', 1431, 1457], ['ช่วยให้', 1457, 1478], ['ไม่กลิ้งหาย', 1478, 1505]])}/>
  </PhotoShot>;
}};

// ---------------------------------------------------------------- B05-SH02

/** Generic gold cup (no engraving), base centre at (0, 0), about 240 px tall, white die-cut border. */
export const Trophy = () => {
  const bowl = 'M -80 -240 H 80 Q 80 -110 0 -90 Q -80 -110 -80 -240 Z';
  const handles = 'M -80 -218 Q -128 -218 -118 -172 Q -108 -138 -68 -142 M 80 -218 Q 128 -218 118 -172 Q 108 -138 68 -142';
  return <g>
    <g stroke="#fff" strokeWidth={22} strokeLinejoin="round" strokeLinecap="round" fill="#fff">
      <path d={bowl}/><rect x={-12} y={-92} width={24} height={66}/><rect x={-52} y={-28} width={104} height={28} rx={6}/><path d={handles} fill="none" strokeWidth={30}/>
    </g>
    <path d={handles} stroke="#ffd23f" strokeWidth={12} fill="none" strokeLinecap="round"/>
    <path d={bowl} fill="#ffd23f"/><rect x={-12} y={-92} width={24} height={66} fill="#e8b82a"/><rect x={-52} y={-28} width={104} height={28} rx={6} fill="#ffd23f"/>
    <path d="M -56 -226 Q -58 -150 -22 -118" stroke="#fff6c8" strokeWidth={9} fill="none" strokeLinecap="round"/>
  </g>;
};

/** Faceless lab-coat silhouette facing left, feet at (0, 0), ~420 px tall; the upper body bends `bend` deg about the hips (0, -170). */
const Scientist = ({bend}: {bend: number}) => <g fill="#2b1a12" opacity={0.85}>
  <rect x={-34} y={-175} width={30} height={175} rx={8}/><rect x={4} y={-175} width={30} height={175} rx={8}/>
  <g transform={`rotate(${-bend} 0 -170)`}>
    <circle cx={-6} cy={-385} r={34}/>
    <path d="M -24 -350 H 24 L 62 -165 H -62 Z"/>
    <path d="M -10 -330 L -80 -255 L -66 -240 L 10 -300 Z"/>
    <rect x={-132} y={-300} width={64} height={86} rx={6} transform="rotate(-12 -100 -257)"/>
  </g>
</g>;

const BodyPart = ({x, bend}: {x: number; bend: number}) => <g transform={`translate(${x} ${GROUND})`}><Scientist bend={bend}/></g>;

/** B05-SH02 [1646, 1773): wider (camera 0.92 -> 0.94); two silhouettes slide in, A studies the cube then lifts the trophy at l56 and both leave; she deflates (sad, squash 0.97). */
const B05_SH02: ShotDef = {id: 'B05-SH02', from: 1646, frames: 127, Shot: () => {
  const l = useCurrentFrame();
  const slide = (to: number) => {
    if (l < 3) return 1300;
    if (l < 30) return 1300 + (to - 1300) * EASE.easeOutCubic((l - 3) / 26);
    if (l < 60) return to;
    return to + (1300 - to) * EASE.easeInQuad(Math.min(1, (l - 60) / 29));
  };
  const ax = slide(820), bx = slide(960);
  // A: bend 18 deg over l36-46, held, upright again by l56.
  const bendA = l < 36 ? 0 : l < 46 ? 18 * EASE.easeInOutQuad((l - 36) / 10) : l < 50 ? 18 : l < 56 ? 18 * (1 - EASE.easeInOutQuad((l - 50) / 6)) : 0;
  const sad = l >= 56;
  const squash = 1 - 0.03 * EASE.easeOutQuad(Math.min(1, Math.max(0, (l - 56) / 8)));
  // The trophy lifts from the table spot (800, GROUND) to A's clipboard hand over l56-61, then rides with A.
  const hand = {x: ax - 100, y: GROUND - 205};
  const u = EASE.easeOutCubic(Math.min(1, Math.max(0, (l - 56) / 5)));
  const tr = l < 56 ? {x: 800, y: GROUND, s: 1} : {x: 800 + (hand.x - 800) * u, y: GROUND + (hand.y - GROUND) * u, s: 1 - 0.2 * u};
  const trophy = <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}><g transform={`translate(${tr.x} ${tr.y}) scale(${tr.s})`}><Trophy/></g></svg>;
  const silhouettes = <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}><BodyPart x={bx} bend={0}/><BodyPart x={ax} bend={bendA}/></svg>;
  return <PhotoShot frames={127} whip={{out: true}} camera={{about: [540, 1100], scale: {from: 0.92, to: 0.94, f0: 0, f1: 127}}}>
    <Plate id="bush-burrow-dusk" zoom={1.2} top={-230} blur={6}/>
    <WorldLayer>
      <div style={{position: 'absolute', inset: 0, transformOrigin: '500px 1568px', transform: `scaleY(${squash})`}}>
        <Wombat s={0.5} eye={[500, 830]} k={3.6} mood={sad ? 'sad' : 'bored'} look={sad ? {x: 0, y: 0.8} : {x: 0, y: 0}}/>
      </div>
      <PhotoAnimal id="scat-cube-a" view="3q-L" x={560} floorY={GROUND} width={72} motions={[]} eyes={false}/>
      {l < 56 ? <>{trophy}{silhouettes}</> : <>{silhouettes}{trophy}</>}
    </WorldLayer>
    <CaptionUnits units={units(1646, [['ที่ได้รางวัลคือ…', 1649, 1702], ['นักวิทยาศาสตร์', 1702, 1763]])}/>
  </PhotoShot>;
}};

export const easyShots = {
  'B01-SH01': B01_SH01,
  'B01-SH02': B01_SH02,
  'B04-SH02': B04_SH02,
  'B04-SH03': B04_SH03,
  'B04-SH04': B04_SH04,
  'B05-SH02': B05_SH02,
} as const satisfies Record<string, ShotDef>;
export type EasyShotId = keyof typeof easyShots;
