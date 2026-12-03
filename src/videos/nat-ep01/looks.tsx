import type {ReactNode} from 'react';
import {AbsoluteFill, Img, Sequence, staticFile} from 'remotion';
import {PhotoAnimal} from '../../photo/kit/PhotoAnimal';
import {PHOTO_PLATES} from '../../photo/kit/manifest';
import {channelLabelLook} from '../../scenes/media';
import {Subtitles} from '../../scenes/Subtitles';

/**
 * NAT-EP01 look frames (Film W3.1, 3 Dec 2026; brief scripts/nature-series/ep01/brief.md "Look frames (W3)"). One shot per
 * look family, each a real storyboard shot at its rest state after the punch. Every scene is LOOK_FRAMES long: frames
 * 0–9 have no caption (caption-zone background read), from frame 10 the shot's caption unit shows (look frame).
 * Stickers and the plate layer are plain code here: the Boss shot kit (PhotoShot, Sticker, caption pop) is not built.
 * Stills: `node scripts/render.mjs NAT-EP01-LOOKS --stills --frames=...` or scripts/stills.mjs.
 */
export const LOOK_FRAMES = 30;
export const LOOK_IDS = ['LF-SAV', 'LF-CMP', 'LF-SEA', 'LF-NIGHT', 'LF-DOME'] as const;

/** Caption band (brief "Captions"): block bottom edge at y 620, outline preset, scale 1.4 (71 px). */
const CAPTION = {preset: 'outline', bottomEdgeY: 620, scale: 1.4} as const;
const CAPTION_FROM = 10;

/** Photo plate: covers the 1080 width at `zoom`, top edge at `top` (stage px), optional depth blur and dim. */
const Plate = ({id, zoom = 1, top = 0, blur = 0, dim = 0}: {id: string; zoom?: number; top?: number; blur?: number; dim?: number}) => {
  const p = PHOTO_PLATES[id];
  const w = 1080 * zoom, h = (p.h / p.w) * w;
  return <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
    <Img src={staticFile(p.file)} style={{position: 'absolute', left: (1080 - w) / 2, top, width: w, height: h, filter: blur ? `blur(${blur}px)` : undefined}}/>
    {dim ? <AbsoluteFill style={{background: `rgba(0,0,0,${dim})`}}/> : null}
  </AbsoluteFill>;
};

/** Die-cut sticker (brief "Cartoon layer"): flat fill, white 10 px border, soft drop shadow; screen-locked. */
const Sticker = ({x, y, rot = 0, children}: {x: number; y: number; rot?: number; children: ReactNode}) =>
  <div lang="th" style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg)`, background: '#ffd23f', color: '#2b1a12',
    border: '10px solid #fff', borderRadius: 28, padding: '6px 30px 10px', fontFamily: 'Noto Sans Thai', fontWeight: 800, fontSize: 84, lineHeight: 1.15,
    whiteSpace: 'nowrap', boxShadow: '0 10px 22px rgba(0,0,0,0.45)'}}>{children}</div>;

const Mark = () => <span lang="th" style={{position: 'absolute', top: 128, left: 120, fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#fff')}}>NG Story</span>;

/**
 * Placement of a floating cutout from its alpha bbox (PNG px, measured 3 Dec 2026 on the cached PNGs): `left`/`top` are the
 * stage position of the bbox's top-left corner at display scale `s`. Returns PhotoAnimal's x (PNG centre) and floorY.
 */
const byBox = (png: {w: number; ground: number; bx: number; by: number}, s: number, left: number, top: number) =>
  ({x: left - png.bx * s + (png.w / 2) * s, floorY: top - png.by * s + png.ground * s, width: png.w * s});
const EYEBALL = {w: 2048, ground: 1768, bx: 78, by: 78};
const BRAIN = {w: 2048, ground: 1545, bx: 73, by: 75};

/**
 * LF-CMP scale (VD05 area rule): silhouette areas at PNG scale eyeball 2,200,921 px, brain 1,689,832 px. Brain s 0.27,
 * eye s 0.2244 → each eye 0.90 × the brain's area, the pair 1.80 ×.
 */
const CMP = {brain: 0.27, eye: 0.2244};

/** B01-SH02 at the googly pop on "ตาการ์ตูน": real eye 196 → 431 px (40% W, brief asks ≈60%), lashes, beak off left. */
const LfSav = () => <>
  <Plate id="savanna-day" zoom={1.05} top={-60} blur={10}/>
  <PhotoAnimal id="ostrich" view="face" x={-1464 + 727.5 * 2.2} floorY={980 - 440 * 2.2 + 1973 * 2.2} width={1455 * 2.2} motions={[]} shadow={false}
    eyes={{mood: 'normal', scale: 1, look: {x: -0.35, y: 0.1}}}/>
</>;

/** B03-SH02 end state on "ใหญ่กว่าสมอง": one brain left, two eyeball models grouped right, one px/cm scale, no googly eyes. */
const LfCmp = () => {
  const brain = byBox(BRAIN, CMP.brain, 50, 952);
  const eyeA = byBox(EYEBALL, CMP.eye, 605, 760), eyeB = byBox(EYEBALL, CMP.eye, 605, 1159);
  return <>
    <Plate id="savanna-day" zoom={1.1} top={-200} blur={22} dim={0.08}/>
    <PhotoAnimal id="ostrich-brain-model" view="3q-L" {...brain} motions={[]} eyes={false} shadow={false}/>
    <PhotoAnimal id="ostrich-eyeball-model" view="3q-L" {...eyeA} motions={[]} eyes={false} shadow={false}/>
    <PhotoAnimal id="ostrich-eyeball-model" view="3q-L" {...eyeB} motions={[]} eyes={false} shadow={false}/>
  </>;
};

/**
 * B07-SH02 on "ราว 150 ปี": whole shark head (snout, mouth, eye) so it reads as a shark, crying googly eye, counter landed
 * on "~150 ปี". Face PNG at s 0.6: snout tip at x 40, the cut rear edge (PNG x 1967) at x 1171, off-frame right.
 */
const SEA = {s: 0.6, eyeX: 758, eyeY: 1050};
const LfSea = () => <>
  <Plate id="arctic-deep-blue" zoom={1.05} top={-40} blur={4} dim={0.1}/>
  <PhotoAnimal id="shark-greenland" view="face" x={SEA.eyeX + (1024 - 1278) * SEA.s} floorY={SEA.eyeY + (1780 - 807) * SEA.s} width={2048 * SEA.s} motions={[]} shadow={false}
    eyes={{mood: 'crying', scale: 3, look: {x: -0.2, y: 0.2}}}/>
  <Sticker x={330} y={730} rot={-6}>~150 ปี</Sticker>
</>;

/** B10-SH01 low angle: beetle 3q-L lower third on the sand, Milky Way band across the upper frame, googly eyes looking up. */
const LfNight = () => <>
  <Plate id="night-sky-sand" zoom={1} top={-100}/>
  <PhotoAnimal id="beetle-dung" view="3q-L" x={560} floorY={1700} width={2048 * 0.5} motions={[]}
    eyes={{mood: 'normal', scale: 3, look: {x: 0.25, y: -1}}}/>
</>;

/** B10-SH03 planetarium wide: beetle ≈10% H inside the round sand arena, dome walls and projected band visible. */
const LfDome = () => <>
  <Plate id="planetarium-dome" zoom={1}/>
  <PhotoAnimal id="beetle-dung" view="3q-L" x={540} floorY={1500} width={2048 * 0.141} motions={[]}
    eyes={{mood: 'normal', scale: 4, look: {x: 0.2, y: -1}}}/>
</>;

const SHOTS: {id: (typeof LOOK_IDS)[number]; caption: string; body: () => ReactNode}[] = [
  {id: 'LF-SAV', caption: 'ตาการ์ตูน', body: LfSav},
  {id: 'LF-CMP', caption: 'ใหญ่กว่าสมอง', body: LfCmp},
  {id: 'LF-SEA', caption: 'ราว 150 ปี', body: LfSea},
  {id: 'LF-NIGHT', caption: 'เป็นสัตว์ชนิดแรก', body: LfNight},
  {id: 'LF-DOME', caption: 'ในท้องฟ้าจำลอง', body: LfDome},
];

/** Overlay `nat01-looks`: the five look shots in a row on the composition clock. */
export const NatEp01Looks = () => <AbsoluteFill style={{background: '#000'}}>
  {SHOTS.map((s, i) => <Sequence key={s.id} from={i * LOOK_FRAMES} durationInFrames={LOOK_FRAMES} name={s.id}>
    <s.body/>
    <Mark/>
    <Sequence from={CAPTION_FROM} layout="none"><Subtitles text={s.caption} style={CAPTION}/></Sequence>
  </Sequence>)}
</AbsoluteFill>;
