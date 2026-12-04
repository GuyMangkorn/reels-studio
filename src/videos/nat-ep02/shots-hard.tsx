import type {ReactNode} from 'react';
import {useCurrentFrame} from 'remotion';
import {compose, EASE, stickerLand} from '../../photo/kit/camera';
import {type EyeMood} from '../../photo/kit/GooglyEyes';
import {photoView} from '../../photo/kit/manifest';
import {PhotoAnimal} from '../../photo/kit/PhotoAnimal';
import {PhotoShot, Plate, WorldLayer, type CaptionUnit} from '../../photo/kit/PhotoShot';
import {CaptionUnits} from './shot-caps';
import {units, type ShotDef} from '../nat-ep01/common';
import {bandZoom, CARD_CENTRE, cardPunch, GutCard, GutIcon, T as GUT_T} from './hard-gut';
import {clamp01, DIGV, FaceRig, FrontWombat, lerpLook, mouthDrive, placeDig, placeSide, placeTql, ramp, SIDE, TQL, TQL_MOUTH, TQL_S, tqlScales, walkPose, type Look} from './hard-rig';
import {CAMS, D1_STAGE, DIG, digRot, GUT_POLY, TAPE_A, TAPE_B, TQL_ARROW, digPawStage, pileCube} from './hard-data';
import {DirtSpray, Pop, Sparkle, Trophy} from './hard-props';
import {BodyTape, CurvedArrow, DigitTab, GutTape, gutHeadUnits, pointAtLen, type Pt} from './hard-tapes';

/**
 * NAT-EP02 hard batch (Boss W5.2, 4 Dec 2026; scene sheets NAT-EP02-SHEETS-R1, the 17 `Build: hard` shots). `hardShots` is keyed by shot ID; each
 * ShotDef carries `from` (composition frame g) and `frames`; `Shot` reads the shot-local frame `l` from the enclosing Sequence. Captions are drawn here
 * (CaptionUnits, shot-local). The channel mark and the Sequence wrapping belong to the assembly (short.tsx).
 */
const BURROW = {id: 'bush-burrow-dusk', top: -200} as const;
const cubeView = (id: string) => photoView(id, '3q-L');
const bob = (l: number) => 6 * Math.sin((l / 30) * 2 * Math.PI * 0.8);
/** Captions on; set to false only for the caption-free pass that feeds scripts/caption-zone.py (band 300:620). */
const CAPTIONS_ON = true;
const Caps = (p: {units: readonly CaptionUnit[]}) => CAPTIONS_ON ? <CaptionUnits {...p}/> : null;
const NEUTRAL: Look = {x: 0, y: 0};

/** A floating cube (factor 1.15 layer): centre (cx, cy), width w, bobbing ±6 px at 0.8 Hz. */
const FloatCube = ({id, cx, cy, w, l, dy = 0}: {id: string; cx: number; cy: number; w: number; l: number; dy?: number}) => {
  const v = cubeView(id);
  return <PhotoAnimal id={id} view="3q-L" x={cx} floorY={cy + (w * v.h) / v.w / 2 + bob(l) + dy} width={w} motions={[]} eyes={false} shadow={false}/>;
};
const StageSvg = ({children}: {children: ReactNode}) => <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>;
const PngSvg = ({v, children}: {v: {w: number; h: number}; children: ReactNode}) => <svg width={v.w} height={v.h} viewBox={`0 0 ${v.w} ${v.h}`} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>;

// ---------------------------------------------------------------- B00-SH01

/** B00-SH01 [0, 84): the hook, LF-BURROW on the real L01 line; cross-eyed at the cube, snap to the lens at l54, slow blink, smug half-lid from l72. */
const B00_SH01: ShotDef = {id: 'B00-SH01', from: 0, frames: 84, Shot: () => {
  const l = useCurrentFrame(), g = l;
  const u = EASE.easeOutCubic(clamp01((l - 54) / 3));
  const cross = (sx: number): Look => ({x: sx * 0.55 * (1 - u), y: 0.7 * (1 - u)});
  const mood: EyeMood = l >= 72 ? 'bored' : 'normal';
  return <PhotoShot frames={84} camera={CAMS['B00-SH01']}>
    <Plate {...BURROW} zoom={1.1} blur={10}/>
    <WorldLayer>
      <FrontWombat s={1.0} eye={[540, 820]} k={2.8} mood={mood} looks={[cross(1), cross(-1)]} blink={[66]} blinkFrames={12} mouth={mouthDrive('L01', 0, g, 1.0)}/>
    </WorldLayer>
    <WorldLayer factor={1.15}><FloatCube id="scat-cube-a" cx={540} cy={1440} w={240} l={l}/></WorldLayer>
    <Caps units={units(0, [['นี่ไม่ใช่', 0, 23], ['ลูกเต๋านะ…', 23, 54], ['อึฉันเอง', 54, 84]])}/>
  </PhotoShot>;
}};

// ---------------------------------------------------------------- B01-SH03

/** B01-SH03 [209, 302): ECU front, the cube floats lower right; a sparkle blinks on its rounded corner at l37; smug on "ไม่บาดใคร" (l63). */
const B01_SH03: ShotDef = {id: 'B01-SH03', from: 209, frames: 93, Shot: () => {
  const l = useCurrentFrame(), g = 209 + l;
  return <PhotoShot frames={93} camera={CAMS['B01-SH03']}>
    <Plate {...BURROW} zoom={1.1} blur={10}/>
    <WorldLayer>
      <FrontWombat s={0.95} eye={[540, 826]} k={2.8} mood={l >= 63 ? 'bored' : 'normal'} mouth={mouthDrive('L03', 211, g, 1.0)}/>
    </WorldLayer>
    <WorldLayer factor={1.15}>
      <FloatCube id="scat-cube-c" cx={820} cy={1500} w={230} l={l}/>
      <StageSvg><Sparkle x={915} y={1395 + bob(l)} at={37}/></StageSvg>
    </WorldLayer>
    <Caps units={units(209, [['เหลี่ยมแต่', 212, 238], ['มุมมนนะ…', 238, 272], ['ไม่บาดใคร', 272, 302]])}/>
  </PhotoShot>;
}};

// ---------------------------------------------------------------- B01-SH04


/** B01-SH04 [302, 426): the pile, 18 pops one every 3 f from g359 to g410; count-rhythm pupils on every third pop; whip out on the last 4 f. */
const B01_SH04: ShotDef = {id: 'B01-SH04', from: 302, frames: 124, Shot: () => {
  const l = useCurrentFrame(), g = 302 + l;
  // Pupil jump on pops k = 2, 5, ... (j-th jump): look y -0.6 -> 0 over 3 f, x alternating +0.3 / -0.3; between jumps the pupils rest at y 0.
  const jumps = Array.from({length: 6}, (_, j) => ({at: 57 + 3 * (2 + 3 * j), x: j % 2 ? -0.3 : 0.3}));
  const cur = jumps.filter(j => l >= j.at).at(-1);
  const look: Look = cur ? {x: cur.x, y: -0.6 * (1 - EASE.easeOutCubic(clamp01((l - cur.at) / 3)))} : NEUTRAL;
  return <PhotoShot frames={124} whip={{out: true}} camera={CAMS['B01-SH04']}>
    <Plate {...BURROW} zoom={1.1} blur={6}/>
    <WorldLayer>
      <FrontWombat s={0.5} eye={[500, 830]} k={3.6} mood="normal" look={look} mouth={mouthDrive('L05', 304, g, 1.0)}/>
      <PhotoAnimal id="scat-cube-b" view="3q-L" x={560} floorY={1610} width={72} motions={[]} eyes={false}/>
      {Array.from({length: 18}, (_, k) => pileCube(k)).map(c => <Pop key={c.k} at={c.at} px={c.x} py={c.floorY}>
        <PhotoAnimal id={c.id} view="3q-L" x={c.x} floorY={c.floorY} width={c.w} motions={[]} eyes={false}/>
      </Pop>)}
    </WorldLayer>
    <Caps units={units(302, [['แล้ววันนึง', 305, 343], ['ฉันอึ…', 343, 359], ['ราว 80', 359, 383], ['ถึง 100 ก้อน', 383, 426]])}/>
  </PhotoShot>;
}};

// ---------------------------------------------------------------- B02-SH01

/** B02-SH01 [426, 519): whip in; side-L medium, a gut sticker lands on her belly at l8 (glued to the cutout's own space), her eyes drop to it at l12. */
const SIDE_S = 0.4;
const B02_SH01: ShotDef = {id: 'B02-SH01', from: 426, frames: 93, Shot: () => {
  const l = useCurrentFrame();
  const look = lerpLook({x: -0.4, y: 0.1}, {x: 0.3, y: 0.8}, ramp(l, 12, 15, 'easeOutCubic'));
  const land = stickerLand(l, 8, -4);
  // Belly point measured on the side-L cutout (belly line between the legs at PNG x 1100-1200, y 933-953): the sticker is centred just above it.
  const BELLY = {x: 1010, y: 790};
  return <PhotoShot frames={93} whip={{in: true}} camera={CAMS['B02-SH01']}>
    <Plate {...BURROW} zoom={1.1} blur={6}/>
    <WorldLayer>
      <PhotoAnimal id="wombat" view="side-L" {...placeSide(SIDE_S, 252, 1170)} motions={['idle']} shadow={false} eyes={false}
        front={<FaceRig v={SIDE} looks={[look]} mood="normal" scale={5}/>}>
        {land.scale > 0 ? <PngSvg v={SIDE}><GutIcon cx={BELLY.x} cy={BELLY.y} w={300 / SIDE_S} h={220 / SIDE_S} rot={land.rot} scale={land.scale}/></PngSvg> : null}
      </PhotoAnimal>
    </WorldLayer>
    <Caps units={units(426, [['ที่แปลกกว่านั้น…', 429, 468], ['ก้นมัน', 468, 483], ['ไม่ใช่คนปั้นนะ', 483, 519]])}/>
  </PhotoShot>;
}};

// ---------------------------------------------------------------- gut-card shots (B02-SH02/03/04, B03-SH03)

/** Face peek (front s 0.36, eye-mid (880, 1470), googly 3.2 looking up-left at the card): slides up 18 px over 6 f from `at`; `nod` = [frames] of 8-f nods (+12 px and back). */
const Peek = ({l, at, mood = 'normal', nods = []}: {l: number; at: number; mood?: EyeMood; nods?: number[]}) => {
  const u = EASE.easeOutCubic(clamp01((l - at) / 6));
  if (l < at) return null;
  const nod = nods.reduce((s, n) => s + 12 * Math.sin(Math.PI * clamp01((l - n) / 8)), 0);
  return <WorldLayer><div style={{position: 'absolute', inset: 0, opacity: u, transform: `translateY(${18 * (1 - u) + nod}px)`}}>
    <FrontWombat s={0.36} eye={[880, 1470]} k={3.2} mood={mood} look={{x: -0.85, y: -0.3}}/>
  </div></WorldLayer>;
};
const CardPlate = () => <Plate id="bush-burrow-dusk" zoom={1.1} top={-200} blur={14} dim={0.25} drift={-20} bleed={40}/>;

/** B02-SH02 [519, 644): the card fills the frame; the lump travels the tube (l6-l48) and squares up in the banded end (l48-l60); peek at l12; card punch at l109. */
const B02_SH02: ShotDef = {id: 'B02-SH02', from: 519, frames: 125, Shot: () => {
  const l = useCurrentFrame(), g = 519 + l;
  return <PhotoShot frames={125} camera={{}}>
    <CardPlate/>
    <GutCard g={g} m={cardPunch(g, 628)}/>
    <Peek l={l} at={12}/>
    <Caps units={units(519, [['ลำไส้ช่วงท้าย…', 522, 567], ['ปั้นให้เป็นเหลี่ยม', 567, 602], ['ตั้งแต่', 602, 615], ['ยังอยู่ข้างใน', 615, 644]])}/>
  </PhotoShot>;
}};

/** B02-SH03 [644, 768): zoom on the banded end; stiff bands darken at l68, soft bands lighten at l91. Card only. */
const B02_SH03: ShotDef = {id: 'B02-SH03', from: 644, frames: 124, Shot: () => {
  const l = useCurrentFrame(), g = 644 + l;
  return <PhotoShot frames={124} camera={{}}>
    <CardPlate/>
    <GutCard g={g} m={bandZoom(l, 124)}/>
    <Caps units={units(644, [['นักวิจัยคิดว่า…', 647, 683], ['ผนังลำไส้', 683, 712], ['แข็งบ้าง', 712, 735], ['นิ่มบ้าง…', 735, 770]])}/>
  </PhotoShot>;
}};

/** B02-SH04 [768, 829): three squeeze pulses (g774, 783, 792), corner firm-up + card punch at g801, peek nods at l37 and l45. */
const B02_SH04: ShotDef = {id: 'B02-SH04', from: 768, frames: 61, Shot: () => {
  const l = useCurrentFrame(), g = 768 + l;
  return <PhotoShot frames={61} camera={{}}>
    <CardPlate/>
    <GutCard g={g} m={compose(cardPunch(g, GUT_T.firm), bandZoom(200, 61))}/>
    <Peek l={l} at={10} nods={[37, 45]}/>
    <Caps units={units(768, [['พอบีบตัว', 770, 801], ['ก็เกิดมุม', 801, 829]])}/>
  </PhotoShot>;
}};

/** B03-SH03 [1000, 1117): droplets from the tube walls (g1028-1075), cube dries (g1064-1078) and cracks at g1078 with a card punch; peek at l10, bored from l64. */
const B03_SH03: ShotDef = {id: 'B03-SH03', from: 1000, frames: 117, Shot: () => {
  const l = useCurrentFrame(), g = 1000 + l;
  return <PhotoShot frames={117} camera={{}}>
    <CardPlate/>
    <GutCard g={g} m={cardPunch(g, GUT_T.crack)} drops/>
    <Peek l={l} at={10} mood={l >= 64 ? 'bored' : 'normal'}/>
    <Caps units={units(1000, [['ลำไส้เลย', 1003, 1028], ['ดูดน้ำออกไปเยอะ…', 1028, 1064], ['อึเลย', 1064, 1078], ['แห้งแข็ง', 1078, 1117]])}/>
  </PhotoShot>;
}};

// ---------------------------------------------------------------- B03-SH01 / SH02 (3q-L, tapes)


const TqlWombat = ({l, g, mood = 'normal', k, children, mouth = true}: {l: number; g: number; mood?: EyeMood; k: number; children?: ReactNode; mouth?: boolean}) =>
  <PhotoAnimal id="wombat" view="3q-L" {...placeTql} motions={['idle']} shadow={false} eyes={false}
    front={<FaceRig v={TQL} looks={[NEUTRAL, NEUTRAL]} mood={mood} scale={tqlScales(k)} mouth={mouth ? mouthDrive('L09', 830, g, TQL_MOUTH.scale, Infinity, TQL_MOUTH.dx) : undefined}/>}>{children}</PhotoAnimal>;

/** B03-SH01 [829, 909): 3q-L medium, talking (scale 1.6 on the untested anchor); yellow tape draws over l42-l54 from the nose, tab "1" lands at l54. */
const B03_SH01: ShotDef = {id: 'B03-SH01', from: 829, frames: 80, Shot: () => {
  const l = useCurrentFrame(), g = 829 + l;
  return <PhotoShot frames={80} camera={CAMS['B03-SH01']}>
    <Plate {...BURROW} zoom={1.1} blur={6}/>
    <WorldLayer>
      <TqlWombat l={l} g={g} k={5}>
        <PngSvg v={TQL}>
          <BodyTape a={TAPE_A} b={TAPE_B} draw={ramp(l, 42, 54)} unit={1 / TQL_S}/>
          <DigitTab p={TAPE_B} text="1" at={54} unit={1 / TQL_S}/>
        </PngSvg>
      </TqlWombat>
    </WorldLayer>
    <Caps units={units(829, [['แถมตัวฉัน', 832, 866], ['ยาวแค่เมตรเดียว…', 866, 911]])}/>
  </PhotoShot>;
}};

/** B03-SH02 [909, 1000): wider (camera 0.80 -> 0.84, plate zoom 1.3); the pink tape shoots out of the belly and folds in switchback rows; "6" at 6 D1 (l59), "9" at 9 D1 (l77). */
const B03_SH02: ShotDef = {id: 'B03-SH02', from: 909, frames: 91, Shot: () => {
  const l = useCurrentFrame(), g = 909 + l;
  const head = gutHeadUnits(l);
  const p6 = pointAtLen(GUT_POLY, 6 * D1_STAGE), p9 = pointAtLen(GUT_POLY, 9 * D1_STAGE);
  return <PhotoShot frames={91} camera={CAMS['B03-SH02']}>
    <Plate id="bush-burrow-dusk" zoom={1.3} top={-290} blur={6}/>
    <WorldLayer>
      <TqlWombat l={l} g={g} k={6}>
        <PngSvg v={TQL}>
          <BodyTape a={TAPE_A} b={TAPE_B} draw={1} unit={1 / TQL_S}/>
          <DigitTab p={TAPE_B} text="1" at={-100} unit={1 / TQL_S}/>
        </PngSvg>
      </TqlWombat>
      <StageSvg>
        <GutTape poly={GUT_POLY} D1={D1_STAGE} head={head} l={l}/>
        <DigitTab p={p6} text="6" at={59}/>
        <DigitTab p={p9} text="9" at={77}/>
      </StageSvg>
    </WorldLayer>
    <Caps units={units(909, [['แต่ลำไส้ฉัน', 911, 948], ['ยาวราว', 948, 968], ['6 ถึง 9 เมตร', 968, 1000]])}/>
  </PhotoShot>;
}};

// ---------------------------------------------------------------- B04-SH01

/** B04-SH01 [1117, 1201): side-L wide on the rock plate, walks right to left (eye x 640 -> 472 over l0-l83, walkPose: 3.5 px lift, 0.6 deg roll, 0.3 deg nod, 2.5 px sway at 4 Hz steps); side-eye to the lens from l28. */
const B04_SH01: ShotDef = {id: 'B04-SH01', from: 1117, frames: 84, Shot: () => {
  const l = useCurrentFrame();
  const ex = 640 + (472 - 640) * clamp01(l / 83);
  const look = lerpLook({x: -0.6, y: 0}, NEUTRAL, ramp(l, 28, 31, 'easeOutCubic'));
  const w = walkPose(l);
  return <PhotoShot frames={84} camera={CAMS['B04-SH01']}>
    <Plate id="rock-ledge-day" zoom={1.15} top={0}/>
    <WorldLayer>
      <PhotoAnimal id="wombat" view="side-L" {...placeSide(0.211, ex + w.dx, 1276 + w.dy)} rotate={w.rot} motions={['idle']} shadow eyes={false}
        front={<FaceRig v={SIDE} looks={[look]} mood="normal" scale={7}/>}/>
    </WorldLayer>
    <Caps units={units(1117, [['ฉันไม่ได้', 1120, 1145], ['อึทิ้งขว้างนะ…', 1145, 1203]])}/>
  </PhotoShot>;
}};

// ---------------------------------------------------------------- B05-SH01

const TROPHY = {x: 800, floorY: 1610, at: 46};
/** B05-SH01 [1505, 1646): the burrow front medium; a gold trophy lands beside the cube at l46 ("รางวัล"), smug from l76 with the punch ("อิกโนเบล"). */
const B05_SH01: ShotDef = {id: 'B05-SH01', from: 1505, frames: 141, Shot: () => {
  const l = useCurrentFrame(), g = 1505 + l;
  return <PhotoShot frames={141} camera={CAMS['B05-SH01']}>
    <Plate {...BURROW} zoom={1.1} blur={6}/>
    <WorldLayer>
      <FrontWombat s={0.5} eye={[500, 830]} k={3.6} mood={l >= 76 ? 'bored' : 'normal'} mouth={mouthDrive('L15', 1506, g, 1.0)}/>
      <PhotoAnimal id="scat-cube-a" view="3q-L" x={560} floorY={1610} width={72} motions={[]} eyes={false}/>
      <Trophy {...TROPHY}/>
    </WorldLayer>
    <Caps units={units(1505, [['อึฉัน', 1508, 1539], ['เคยได้รางวัลนะ…', 1539, 1581], ['อิกโนเบล', 1581, 1609], ['สาขาฟิสิกส์', 1609, 1646]])}/>
  </PhotoShot>;
}};

// ---------------------------------------------------------------- B06

/** B06-SH01 [1773, 1795): whip in; front ECU, wide innocent googlies (+15% over 4 f from l4) at the lens, "อ้อ…". */
const B06_SH01: ShotDef = {id: 'B06-SH01', from: 1773, frames: 22, Shot: () => {
  const l = useCurrentFrame(), g = 1773 + l;
  return <PhotoShot frames={22} whip={{in: true}} camera={CAMS['B06-SH01']}>
    <Plate {...BURROW} zoom={1.1} blur={10}/>
    <WorldLayer>
      <FrontWombat s={0.95} eye={[540, 810]} k={2.8 * (1 + 0.15 * EASE.easeOutCubic(clamp01((l - 4) / 4)))} mood="normal" mouth={mouthDrive('L17', 1775, g, 1.0)}/>
    </WorldLayer>
    <Caps units={units(1773, [['อ้อ…', 1776, 1787], ['กระเป๋าหน้าท้องฉัน', 1787, 1819]])}/>
  </PhotoShot>;
}};

/** B06-SH02 [1795, 1867): 3q-L; the yellow arrow draws along the belly over l24-l46 (head lands at l46 with the punch), glued to the cutout. */
const B06_SH02: ShotDef = {id: 'B06-SH02', from: 1795, frames: 72, Shot: () => {
  const l = useCurrentFrame(), g = 1795 + l;
  const head = stickerLand(l, 46, 0).scale;
  return <PhotoShot frames={72} camera={CAMS['B06-SH02']}>
    <Plate {...BURROW} zoom={1.1} blur={6}/>
    <WorldLayer>
      <PhotoAnimal id="wombat" view="3q-L" {...placeTql} motions={['idle']} shadow={false} eyes={false}
        front={<FaceRig v={TQL} looks={[NEUTRAL, NEUTRAL]} mood="normal" scale={tqlScales(5)} mouth={mouthDrive('L17', 1775, g, TQL_MOUTH.scale, Infinity, TQL_MOUTH.dx)}/>}>
        <PngSvg v={TQL}><CurvedArrow {...TQL_ARROW} draw={ramp(l, 24, 46, 'easeInOutSine')} head={head} unit={1 / TQL_S}/></PngSvg>
      </PhotoAnimal>
    </WorldLayer>
    <Caps units={units(1795, [['กระเป๋าหน้าท้องฉัน', 1787, 1819], ['เปิดไปทาง', 1819, 1841], ['ข้างหลัง', 1841, 1867]])}/>
  </PhotoShot>;
}};

/** B06-SH03 [1867, 1968): dig (`wombat-dig` side-L, scrape dip), soil sprays backwards under the belly from l30, sparkle at the pouch at l63, the belly arrow stays. */
const B06_SH03: ShotDef = {id: 'B06-SH03', from: 1867, frames: 101, Shot: () => {
  const l = useCurrentFrame();
  const paw = digPawStage(36);
  return <PhotoShot frames={101} camera={CAMS['B06-SH03']}>
    <Plate {...BURROW} zoom={1.1} blur={6}/>
    <WorldLayer>
      <PhotoAnimal id="wombat-dig" view="side-L" {...placeDig(DIG.s, DIG.eye[0], DIG.eye[1])} motions={['idle']} shadow={false} eyes={false}
        pivot={DIG.pivot} rotate={digRot(l)}
        front={<FaceRig v={DIGV} looks={[NEUTRAL]} mood="normal" scale={5}/>}>
        <PngSvg v={DIGV}>
          <CurvedArrow p0={{x: 700, y: 800}} c={{x: 1000, y: 930}} p1={{x: 1350, y: 800}} draw={1} head={1} unit={1 / DIG.s} size={0.7}/>
          <Sparkle x={DIG.pouch.x} y={DIG.pouch.y - 40} at={63} unit={1 / DIG.s}/>
        </PngSvg>
      </PhotoAnimal>
      <DirtSpray l={l} start={30} ox={paw.x + 10} oy={paw.y - 4} count={24}/>
    </WorldLayer>
    <Caps units={units(1867, [['น่าจะเพราะ…', 1870, 1889], ['เวลาขุดดิน', 1889, 1913], ['ดินจะได้', 1913, 1928], ['ไม่เข้ากระเป๋า', 1928, 1968]])}/>
  </PhotoShot>;
}};

/** Recap props (B06-SH04, carried into SH05): the cube floating in from the left and the small arrow sticker at the right. */
const Recap = ({l, cubeDx = 0, arrowDx = 0, bobL, popAt = 41}: {l: number; cubeDx?: number; arrowDx?: number; bobL: number; popAt?: number}) => {
  const fly = EASE.easeOutBack(clamp01(l / 10)), cx = -150 + (230 + 150) * fly;
  return <WorldLayer factor={1.15}>
    <FloatCube id="scat-cube-b" cx={cx + cubeDx} cy={1480} w={190} l={bobL}/>
    <div style={{position: 'absolute', inset: 0, transform: `translateX(${arrowDx}px)`}}>
      <Pop at={popAt} px={840} py={1510}>
        <StageSvg><g transform="rotate(10 840 1500)"><CurvedArrow p0={{x: 745, y: 1520}} c={{x: 840, y: 1555}} p1={{x: 935, y: 1520}} draw={1} head={1} size={0.8}/></g></StageSvg>
      </Pop>
    </div>
  </WorldLayer>;
};

/** B06-SH04 [1968, 2054): front medium-close; the cube floats in at l0-l10, the small arrow pops at l41; pupils flick to each for 6 f. */
const B06_SH04: ShotDef = {id: 'B06-SH04', from: 1968, frames: 86, Shot: () => {
  const l = useCurrentFrame(), g = 1968 + l;
  const look: Look = l >= 3 && l < 9 ? {x: -0.5, y: 0.3} : l >= 41 && l < 47 ? {x: 0.5, y: 0.3} : NEUTRAL;
  return <PhotoShot frames={86} camera={CAMS['B06-SH04']}>
    <Plate {...BURROW} zoom={1.1} blur={10}/>
    <WorldLayer><FrontWombat s={0.8} eye={[540, 860]} k={2.8} mood="normal" look={look} mouth={mouthDrive('L19', 1970, g, 1.0)}/></WorldLayer>
    <Recap l={l} bobL={l}/>
    <Caps units={units(1968, [['อึก็เหลี่ยม…', 1970, 2007], ['กระเป๋าก็หันหลัง…', 2007, 2041]])}/>
  </PhotoShot>;
}};

/** B06-SH05 [2054, 2182): push to ECU (1.00 -> 1.18, punch at l79 "ไม่มีมุม", hold 1.18 -> 1.21); cube and arrow slide off l2-l16; smug at l66, slow blink at l101; mouth closed from g2150 (L19 r1.5, Editor 4 Dec 2026). */
const B06_SH05: ShotDef = {id: 'B06-SH05', from: 2054, frames: 128, Shot: () => {
  const l = useCurrentFrame(), g = 2054 + l;
  const out = clamp01((l - 2) / 14) ** 3;
  return <PhotoShot frames={128} camera={CAMS['B06-SH05']}>
    <Plate {...BURROW} zoom={1.1} blur={10}/>
    <WorldLayer><FrontWombat s={0.8} eye={[540, 860]} k={2.8} mood={l >= 66 ? 'bored' : 'normal'} blink={[101]} blinkFrames={12} mouth={mouthDrive('L19', 1970, g, 1.0, 2150)}/></WorldLayer>
    <Recap l={100} popAt={-100} bobL={l + 86} cubeDx={-(230 + 300) * out} arrowDx={(1400 - 840) * out}/>
    <Caps units={units(2054, [['ฉันไม่ได้แปลกนะ…', 2049, 2092], ['ก็อึของพวกเธอ', 2092, 2117], ['ต่างหาก', 2117, 2126], ['ที่ไม่มีมุม', 2126, 2158]])}/>
  </PhotoShot>;
}};

export const hardShots: Record<string, ShotDef> = Object.fromEntries([
  B00_SH01, B01_SH03, B01_SH04, B02_SH01, B02_SH02, B02_SH03, B02_SH04, B03_SH01, B03_SH02, B03_SH03, B04_SH01, B05_SH01, B06_SH01, B06_SH02, B06_SH03, B06_SH04, B06_SH05,
].map(s => [s.id, s]));
export {CAMS, D1_STAGE, GUT_POLY, TAPE_A, TAPE_B, TQL_ARROW, digPawStage, pileCube};
