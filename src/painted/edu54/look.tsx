import type {ReactNode} from 'react';
import {useCallback} from 'react';
import {AbsoluteFill, getInputProps} from 'remotion';
import {CAPTION_OUTLINE, channelLabelLook, defaultChrome} from '../../scenes/media';
import {Subtitles} from '../../scenes/Subtitles';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {makePainter} from '../kit/painter';
import {Grain} from '../kit/screen';
import {paintCarpark, type CarparkLook} from './set-carpark';
import {LOBBY_PAL, LOBBY_PAL_WARM, paintLobby, type LobbyLook} from './set-lobby';
import {lens, LIFT_PAL, LIFT_PAL_WARM, paintLiftOts, type LiftShot} from './set-lift';

// EDU-EP54-SHORT W3.1 look thumbnails and look frames (Film, 29 Nov 2026; EDU-EP54-BRIEF-R1 "Look stills and look frames needed",
// EDU-EP54-BOARD-R1 "Look frames and thumbnails still to paint"). Same still frame as EDU-EP52: one BrushCanvas per still, light Grain,
// the edu outline caption at scale 1.4 (71.4 px) with its bottom edge at y 1344, chrome (NG Story; label "เรื่องสมมุติ" under it unless
// `label: false`). Props: {"caption": false} drops caption and chrome; {"guides": true} adds the caption band 1090-1344 as dashed lines.
// The measured anchors of each still are logged as `LOOK54 <id> {...}` (stills log).

export const CAPTION_BOTTOM = 1344;
export const STORY_LABEL = 'เรื่องสมมุติ';

export type Look = {paper: string; caption?: string; label?: boolean; tale?: boolean; /** the เรื่องเล่า label without the storybook grain */ taleLabel?: boolean; lift?: LiftShot; lobby?: LobbyLook; car?: CarparkLook; extra?: (p: ReturnType<typeof makePainter>) => void};

const K01 = 'ทำไมลิฟต์ชอบติดกระจกเงา';
/** CAM-OTS, B01-SH01 frame 0, as built (LF54-01): over Tee's LEFT shoulder, pos (-0.48, 1.52, 0.62), yaw +22, pitch -2, f 950, hy 900
 *  (BOARD-R1 had pos (0.36, 1.52, 0.55), yaw -12: from his right the raised RIGHT arm covered the reflected face, sheet v1). */
const K08 = 'มีเรื่องเล่าคลาสสิกว่า';
const K30 = 'กว่าตี๋ถอยรถเข้าซองอีก';
export const CAM_LOBBY = lens(0.3, 1.6, 1.0, -3, 0, 820, 760);
export const CAM_CAR_A = lens(-3.4, 2.2, -1.6, 72, -24, 950, 760);
/** LF-CARPARK lens, fix round 1 (LF54-05): pos (0.6, 2.45, 2.6), yaw -12, pitch -30, f 1000, hy 1000. */
export const CAM_CAR_LF = lens(0.6, 2.45, 2.6, -12, -30, 1000, 1000);
export const CAM_OTS_0 = lens(-0.48, 1.52, 0.62, 22, -2, 950, 900);
/** LF-LIFT lens, fix round 1 (LF54-04; F2): a high over-the-shoulder, eye 2.10 (0.30 above his head top), behind his LEFT shoulder at
 *  x -0.46, z 0.64, yaw 22, pitched down 19 deg, f 1000, hy 760. The height drops his real head below the reflected face and the wide
 *  offset (with TEE-M at x +0.22) moves his image left of his head, so the reflected elbow clears it; f 1000 keeps his real raised RIGHT
 *  arm inside the frame (r1's f 1250 at eye 1.52 cut it off at the right edge). */
export const CAM_OTS_LF = lens(-0.46, 2.1, 0.64, 22, -19, 1000, 760);

export const LOOK_DEFS: Record<string, Look> = {
  // Thumbnails (draft grade: flat fills, no speckle, streaks or ink), each a different framing or light balance.
  // A: CAM-OTS as written. B: lens lower (eye 1.30) and tilted up 6 deg, wider (f 900): the mirror taller in frame. C: A's lens, warmer
  // walls and a cooler mirror (LIFT_PAL_WARM).
  'TH-LIFT-A': {paper: LIFT_PAL.wall, caption: K01, label: false, lift: {cam: CAM_OTS_0, opts: {draft: true}}},
  'TH-LIFT-B': {paper: LIFT_PAL.wall, caption: K01, label: false, lift: {cam: lens(-0.46, 1.3, 0.62, 22, 6, 860, 940), opts: {draft: true}}},
  'TH-LIFT-C': {paper: LIFT_PAL_WARM.wall, caption: K01, label: false, lift: {cam: CAM_OTS_0, opts: {draft: true, pal: LIFT_PAL_WARM}}},
  // Finished look frame, Film's recommendation C (warm walls, cool glass: the mirror is the one cool, bright surface, UT02), on the A lens
  // pulled back 0.06 m and narrowed to f 1250 so the reflection grows against the real foreground figure.
  // Repainted from the viewer check's pick if it is not C.
  'LF-LIFT': {paper: LIFT_PAL_WARM.wall, caption: K01, label: false, lift: {cam: CAM_OTS_LF, opts: {pal: LIFT_PAL_WARM}}},
  // LF-LOBBY, B02-SH01 (K08 on screen, labels เรื่องสมมุติ + เรื่องเล่า). CAM-LOBBY-WIDE as built: pos (0.3, 1.6, 1.0), yaw -3, pitch 0, f 820,
  // hy 760 (heads above the caption band) (BOARD-R1's estimate (0.8, 1.6, 4.0) left the crowd at about 280 px in a frame of empty floor and ceiling; LF54-02).
  // A: paper grain + vignette. B: the same set, plain painted. C: warmer honey, lamps brighter.
  'TH-LOBBY-A': {paper: LOBBY_PAL.wall, caption: K08, tale: true, lobby: {cam: CAM_LOBBY, draft: true, vignette: true}},
  'TH-LOBBY-B': {paper: LOBBY_PAL.wall, caption: K08, lobby: {cam: CAM_LOBBY, draft: true}},
  'TH-LOBBY-C': {paper: LOBBY_PAL_WARM.wall, caption: K08, tale: true, lobby: {cam: CAM_LOBBY, draft: true, pal: LOBBY_PAL_WARM, vignette: true}},
  // Fix round 1 (F4): the viewer check picked B, so LF-LOBBY is painted plain (no vignette rings, light grain) and keeps the label เรื่องเล่า.
  'LF-LOBBY': {paper: LOBBY_PAL.wall, caption: K08, taleLabel: true, lobby: {cam: CAM_LOBBY}},
  // LF-CARPARK, B03-SH07 (K30). A: high three-quarter on the driver's side (car right), the rear on the pillar in view. B: low behind the bumper at the pillar.
  'TH-CAR-A': {paper: '#9a9a96', caption: K30, car: {cam: CAM_CAR_A, draft: true}},
  'TH-CAR-B': {paper: '#9a9a96', caption: K30, car: {cam: lens(-2.6, 0.5, -5.05, 105, 4, 720, 1000), draft: true}},
  // Fix round 1 (LF54-05; F6): high in the aisle in front of the bay pair, looking down the car's length at the pillar. The bay lines run
  // straight to the far wall and the car lies 25 deg across the shared line; its rear-left corner meets the pillar face at the car's right
  // silhouette, with nothing in front of the contact. Tee looks back over his LEFT shoulder through the windscreen (F7).
  'LF-CARPARK': {paper: '#9a9a96', caption: K30, car: {cam: CAM_CAR_LF}},
};

const Painted = ({id, look}: {id: string; look: Look}) => {
  const fn = useCallback(({brush, frame: f}: PaintContext) => {
    const p = makePainter(brush, {t: 0, frame: f, seedBase: 54000, fade: look.paper});
    if (look.lift) {
      const a = paintLiftOts(p, look.lift);
      const r = (n: number) => Math.round(n);
      console.log(`LOOK54 ${id} ${JSON.stringify({
        refl: a.refl && {headTop: r(a.refl.headTop), chin: r(a.refl.chin), headX: r(a.refl.head[0]), rHand: a.refl.rHand.map(r), lHand: a.refl.lHand.map(r)},
        real: a.real && {headTop: r(a.real.headTop), chin: r(a.real.chin), headX: r(a.real.head[0]), rHand: a.real.rHand.map(r), top: r(a.real.top)},
        quad: a.quad.map((q) => q.map(r))})}`);
    }
    if (look.lobby) paintLobby(p, look.lobby);
    if (look.car) paintCarpark(p, look.car);
    look.extra?.(p);
  }, [id, look]);
  return <BrushCanvas paint={fn} paper={look.paper} />;
};

const Still = ({id}: {id: string}) => {
  const look = LOOK_DEFS[id];
  const props = getInputProps() as {caption?: boolean; guides?: boolean};
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#2f4a2a')};
  return (
    <AbsoluteFill style={{background: look.paper}}>
      <Painted id={id} look={look} />
      <Grain opacity={look.tale ? 0.16 : 0.05} />
      {props.caption !== false && <>
        {look.caption && <Subtitles text={look.caption} style={{preset: 'outline', bottomEdgeY: CAPTION_BOTTOM, scale: 1.4, ...CAPTION_OUTLINE}} />}
        <span lang="th" style={{position: 'absolute', top: 128, left: 120, ...lab}}>{defaultChrome.channelLabel}</span>
        {look.label !== false && <span lang="th" style={{position: 'absolute', top: 158, left: 120, ...lab}}>{STORY_LABEL}</span>}
        {(look.tale || look.taleLabel) && <span lang="th" style={{position: 'absolute', top: 188, left: 120, ...lab}}>เรื่องเล่า</span>}
      </>}
      {props.guides && <div style={{position: 'absolute', left: 0, right: 0, top: 1090, height: 254, borderTop: '2px dashed rgba(255,255,255,0.8)', borderBottom: '2px dashed rgba(255,255,255,0.8)'}} />}
    </AbsoluteFill>
  );
};

export const LOOKS = Object.fromEntries(Object.keys(LOOK_DEFS).map((id) => [id, () => <Still id={id} />])) as Record<string, () => ReactNode>;
