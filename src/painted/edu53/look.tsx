import type {ReactNode} from 'react';
import {useCallback} from 'react';
import {AbsoluteFill, getInputProps} from 'remotion';
import {CAPTION_OUTLINE, channelLabelLook, defaultChrome} from '../../scenes/media';
import {Subtitles} from '../../scenes/Subtitles';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import type {FigAnchors} from '../kit/cast';
import {Hands3D, type Hand3DArm, type Occluder3D, type Prop3D} from '../kit/hand3d';
import {ell, washAt} from '../kit/draw';
import {makePainter, type Painter} from '../kit/painter';
import {Grain} from '../kit/screen';
import type {V3} from '../kit/space';
import type {YCam} from '../kit/ycam';
import {LiveUI, type LiveUIState} from './live-ui';
import {lens, mintLiveHands, paintKitchen, paintMintFar, paintMintLive, paintMomJuicer, paintPhone, paintRig, type KitchenOpts} from './set-kitchen';
import {paintTheatre, TH, type TheatreState} from './theatre';

// EDU-EP53-SHORT W3.1 look thumbnails and look frames (Film, 29 Nov 2026; EDU-EP53-BRIEF-R1 "Look stills and look frames needed", BOARD-R1
// camera lines). Same still frame as EDU-EP51/52: one BrushCanvas per still, the LIVE-UI as an SVG layer over it, light Grain, the edu
// outline caption at scale 1.4 (71.4 px) with its bottom edge at y 1344, chrome (NG Story top-left, label "เรื่องสมมุติ" under it; off for
// LF-LIVE: B01-SH01 is before L02, VD53-09). Thumbnails (`-T<n>`) paint `draft` (flat fills, no texture, grout or grain).
// Props: {"caption": false} drops caption and chrome; {"guides": true} adds the caption band 1090-1344 as dashed lines.
// Render: sh scripts/edu-series/ep53/short/render-looks.sh <version> [IDs]

export const CAPTION_BOTTOM = 1344;
export const STORY_LABEL = 'เรื่องสมมุติ';

/** `hands`: five-finger hands drawn by `Hands3D` over the canvas (user, 29 Nov 2026: "มือใช้ three วาดนะ"). */
/** `zoom` (W5.2): the picture-stage auto-frame zoom about the frame centre (CAM-LIVE "phone face tracking"); canvas and 3D hands scale
 *  together, the LIVE-UI never does. Below 1 the canvas shows its edge: the caller paints the set past the frame (BOARD-R2 1.12x margin). */
export type LookDef = {paper: string; caption?: string; label?: boolean; paint?: (p: Painter) => void; ui?: LiveUIState; hands?: {cam: YCam; arms: Hand3DArm[]; occluders?: Occluder3D[]; /** W5.2 H2: 3D props (kit `PROPS` ids) */ props?: Prop3D[]}; zoom?: number;
  /** W5.2 E1: CSS filter on the picture (the freeze grade) and a screen layer above it and under the UI (doodle, tubes, vignette). */ filter?: string; overlay?: ReactNode};
/** Anchors of the figures painted by the last paint call (for lead and caption-band measures). */
export const MEASURE: {who: string; a: FigAnchors | null}[] = [];

const K01 = 'ทำไมแปรงฟันเสร็จ แล้วกินน้ำส้ม…';
const K06 = 'แถมยังไลฟ์อยู่ด้วย';
const K24 = 'ดันหิ้วความขมมาด้วย';
const KITCHEN_PAPER = '#efe6d6';

// ---- LF-LIVE (B01-SH01 frame 0): CAM-LIVE at the phone (+0.05, 1.42, +1.60), yaw 0, pitch -2, f 1500, hy 640; Mint at MINT-LIVE mid-sip
const MINT_AT: V3 = [0.05, 0, 0.45];
const liveHands = (c: YCam) => ({cam: c, ...mintLiveHands(c, {at: MINT_AT, sip: true})});
const UI_B01: LiveUIState = {viewers: '312', chat: ['อรุณสวัสดิ์ค่า', 'น้ำส้มน่ากินจัง']};
const liveShot = (c: YCam, o: KitchenOpts & {ring?: number}) => (p: Painter) => {
  MEASURE.length = 0;
  paintKitchen(p, c, o);
  const r = paintMintLive(p, c, {at: MINT_AT, sip: true, level: 0.9, face: 'surprised', faceState: {brow: 'worry', mouth: 'flat'}});
  MEASURE.push({who: 'MINT', a: r.a});
  // ring-light key: a soft warm frontal bloom on the face and a ring catchlight in each eye (painted per lens; no runtime light)
  if (r.a) {
    const a = r.a, hr = (a.chin - a.headTop) * 0.5;
    washAt(p, 7900, '#fff4e2', 40 * (o.ring ?? 1), ell(a.head[0], a.head[1] + hr * 0.1, hr * 0.8, hr * 0.85, 22), 0.4, 0.05);
  }
};
// ---- LF-KITCHEN (B02-SH01 end): CAM-RING end (-0.55, 1.55, +3.45) yaw -4, f 1150, pitch -6, hy 760; Mint frozen with the glass, Mom squeezing
const MOM_AT: V3 = [-1.15, 0, 0.14];
const kitchenShot = (c: YCam, o: KitchenOpts) => (p: Painter) => {
  MEASURE.length = 0;
  paintKitchen(p, c, o);
  MEASURE.push({who: 'MOM', a: paintMomJuicer(p, c, MOM_AT)});
  MEASURE.push({who: 'MINT', a: paintMintFar(p, c, MINT_AT, 'happy', {brow: 'worry', eyes: 'wide', look: [0.2, 0]})});
  paintRig(p, c, {draft: o.draft});
  paintPhone(p, c);
};
const theatreShot = (s: TheatreState) => (p: Painter) => { MEASURE.length = 0; paintTheatre(p, s); };

const CAM_LIVE = lens(0.05, 1.42, 1.6, 0, 1500, 640, -2);
// Look pass revision (Film, 29 Nov 2026): the brief's CAM-RING end (-0.55, 1.55, +3.45) yaw -4 put Mint at screen right behind the ring
// (t1 sheet); the end lens moves 0.75 m left and turns 20 deg toward +x, so the rig sits at screen right (x ~ 890), Mint centre-right
// (x ~ 630) and Mom at screen left (x ~ 180). W5.1 takes this as the reveal's end key.
const CAM_RING_END = lens(-1.3, 1.55, 3.4, 20, 1150, 1060, -6);
// Look pass revision: cast x 1.6 of the board estimates (150-170 px read as specks at 270 px); x 1.45, Sweet at x 715, Sour 455, Bitter 245 (inside the curtains).
const CAM_KITCHEN_T2 = lens(-1.2, 1.25, 3.0, 24, 1000, 1000, -2);
// Fix round 0 (T0-2): Sweet 20 px right, Sour 15 and Bitter 10 left, so Sour's free mitten clears Sweet by more than 50 px
const TH_END = {sweetSpot: 0.35, sweetX: 735, castScale: 1.45, sourX: 440, bitterX: 235};

export const LOOK_DEFS: Record<string, () => LookDef> = {
  // LF-LIVE thumbnails: T1 the brief's CAM-LIVE; T2 lower lens (eye 1.36) from 0.2 m to the right, yawed back 5 deg (Mint a little screen
  // left, the toothbrush corner larger); T3 warmer ring-light balance, window toned down, tighter (f 1850, mid-chest up)
  'LF-LIVE-T1': () => ({paper: KITCHEN_PAPER, caption: K01, label: false, ui: UI_B01, paint: liveShot(CAM_LIVE, {draft: true, lamp: false}), hands: liveHands(CAM_LIVE)}),
  'LF-LIVE-T2': () => ({paper: KITCHEN_PAPER, caption: K01, label: false, ui: UI_B01, paint: liveShot(lens(0.25, 1.36, 1.6, -5, 1500, 600, 0), {draft: true, lamp: false}), hands: liveHands(lens(0.25, 1.36, 1.6, -5, 1500, 600, 0))}),
  'LF-LIVE-T3': () => ({paper: KITCHEN_PAPER, caption: K01, label: false, ui: UI_B01, paint: liveShot(lens(0.05, 1.42, 1.6, 0, 1850, 560, -1), {draft: true, win: 0.6, ring: 2.2, lamp: false}), hands: liveHands(lens(0.05, 1.42, 1.6, 0, 1850, 560, -1))}),
  // LF-KITCHEN thumbnails: T1 the brief's reveal end; T2 the camera 0.3 m lower and 0.5 m nearer the rig (the ring larger, "behind the scenes")
  'LF-KITCHEN-T1': () => ({paper: KITCHEN_PAPER, caption: K06, ui: undefined, paint: kitchenShot(CAM_RING_END, {draft: true})}),
  'LF-KITCHEN-T2': () => ({paper: KITCHEN_PAPER, caption: K06, paint: kitchenShot(CAM_KITCHEN_T2, {draft: true})}),
  // LF-THEATRE thumbnails (B03-SH04 near its end: Sweet dimmed, Sour lit, Bitter dragged in): T1 dark house, two warm spots; T2 lifted plum,
  // fuller curtains, the stage larger in frame
  'LF-THEATRE-T1': () => ({paper: TH.house, caption: K24, paint: theatreShot({win: {cx: 500, cy: 1080, zoom: 1.0}, draft: true, ...TH_END})}),
  'LF-THEATRE-T2': () => ({paper: TH.house, caption: K24, paint: theatreShot({win: {cx: 540, cy: 1010, zoom: 1.15}, draft: true, lift: 0.6, full: 0.3, ...TH_END})}),
  // Finished look frames from Film's fast-lane picks (29 Nov 2026; the coordinator's viewer check follows): LF-LIVE T1 (the brief's CAM-LIVE:
  // the resting LEFT hand whole in frame, the toothbrush corner and window readable; T3 crops the hand at the frame edge), LF-KITCHEN T1
  // (the revised reveal end: Mint, Mom and the ring larger than T2's lower 1000 lens, less empty floor; UT13), LF-THEATRE T2 (lifted house, larger stage: less black, UT03)
  'LF-LIVE': () => ({paper: KITCHEN_PAPER, caption: K01, label: false, ui: UI_B01, paint: liveShot(CAM_LIVE, {lamp: false}), hands: liveHands(CAM_LIVE)}),
  'LF-KITCHEN': () => ({paper: KITCHEN_PAPER, caption: K06, paint: kitchenShot(CAM_RING_END, {})}),
  'LF-THEATRE': () => ({paper: TH.house, caption: K24, paint: theatreShot({win: {cx: 540, cy: 1010, zoom: 1.15}, lift: 0.6, full: 0.3, ...TH_END})}),
};

const Painted = ({look}: {look: LookDef}) => {
  const fn = useCallback(({brush, frame: f}: PaintContext) => { look.paint?.(makePainter(brush, {t: 0, frame: f, fade: look.paper})); }, [look]);
  return <BrushCanvas paint={fn} paper={look.paper} />;
};
/** The picture of a look (canvas, 3D hands, zoom, UI, grain), without caption or chrome: the shot modules render through this. */
export const LookPicture = ({look}: {look: LookDef}) => {
  const z = look.zoom ?? 1;
  return <>
    <AbsoluteFill style={{...(z !== 1 ? {transform: `scale(${z})`, transformOrigin: '540px 960px'} : {}), ...(look.filter ? {filter: look.filter} : {})}}>
      {look.paint && <Painted look={look} />}
      {look.hands && look.hands.arms.length > 0 && <Hands3D cam={look.hands.cam} arms={look.hands.arms} occluders={look.hands.occluders} props={look.hands.props} />}
    </AbsoluteFill>
    {look.overlay}
    {look.ui && <LiveUI s={look.ui} />}
    <Grain opacity={0.05} />
  </>;
};
const Still = ({id}: {id: string}) => {
  const look = LOOK_DEFS[id]();
  const props = getInputProps() as {caption?: boolean; guides?: boolean};
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#2f4a2a')};
  return (
    <AbsoluteFill style={{background: look.paper}}>
      {look.paint && <Painted look={look} />}
      {look.hands && <Hands3D cam={look.hands.cam} arms={look.hands.arms} occluders={look.hands.occluders} />}
      {look.ui && <LiveUI s={look.ui} />}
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
