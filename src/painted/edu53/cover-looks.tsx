import type {ReactNode} from 'react';
import type {FigAnchors} from '../kit/cast';
import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import type {Painter, Pt} from '../kit/painter';
import {facePoint} from '../kit/tongue-out';
import {AbsoluteFill} from 'remotion';
import {faceGeoOf, FORCED_SMILE, GAG_FACE, MINT, paintStrangledSmile, paintTearLines, WELLNESS} from './cast53';
import {type LookDef, LookPicture} from './look';
import {
  bodyFacing, chainOf, glassOccluder, glassOf, hand3dOf, keyOf, hangOf, lens, MINT_SIP, paintFig, paintForearm, paintJuiceGlass, paintKitchen,
  placeKey, TUBE_FLAT_AT, type ArmChain, type FigSpec, type HandKey,
} from './set-kitchen';
import {KEY_AWAY, KEY_HANG, mintLive} from './shots-h1';
import {shotFn} from './shots-map';
import {orbit} from './shots53';

// EDU-EP53-SHORT cover-only pictures (Cover, 29 Nov 2026). Episode painters and shot looks reframed (lens, screen scale); the only drawing of
// its own is a larger copy of the lip foam. No episode module imports this file, so no episode pixel or scene key changes.
const MINT_AT = [0.05, 0, 0.45] as const;
const BODY = bodyFacing(MINT, [...MINT_AT], 0);
const SIP: HandKey = keyOf(BODY, 'right', MINT_SIP, 7000);
/** The glass held up beside the chin, nearer the lens than the on-air chest key, so it reads at phone size. */
const TOAST: HandKey = {gesture: 'grip', lm: 'grip', at: [-0.135, 1.285, 0.68], thumb: [0, 1, 0], b: [0.3, 0, 1], pole: [0.45, -1, 0.15]};
const HANG: HandKey = keyOf(BODY, 'left', hangOf(BODY.def), 7240, 'palm');
const CAM = lens(0.03, 1.42, 1.6, 0, 1980, 1190, -2);

/** B04-SH02's lip foam, scaled up for the cover (scale emphasis only). */
const paintFoam = (p: Painter, a: FigAnchors) => {
  const h = a.chin - a.head[1], at = (u: number, v: number): Pt => facePoint(a, u, v);
  ([[0.19, 0.6, 0.095], [0.29, 0.55, 0.07], [0.27, 0.68, 0.062], [0.1, 0.68, 0.055], [-0.22, 0.62, 0.075], [-0.15, 0.7, 0.05], [0.36, 0.63, 0.04]] as const)
    .forEach(([u, v, r], k) => {
      const q = at(u, v), e = ell(q[0], q[1], r * h * 1.25, r * h * 1.2, 16);
      hardFill(p, 7920 + k * 2, '#ffffff', e); inkLine(p, 7921 + k * 2, e, {weight: 2.2, color: '#7f98a4'});
    });
};

type CoverMint = {right: HandKey; face: FigSpec['face']; faceState: FigSpec['faceState']; tears?: number; strangled?: boolean; foam?: boolean; level?: number};
const coverMint = (m: CoverMint): LookDef => {
  const r = placeKey(BODY, 'right', m.right, 7000), l = placeKey(BODY, 'left', HANG, 7240), gf = glassOf(r.hand);
  const rc: ArmChain = {...chainOf(r), over: true}, lc: ArmChain = {...chainOf(l), over: true};
  return {paper: '#efe6d6', paint: (p) => {
    paintKitchen(p, CAM, {lamp: false, tubeFlat: TUBE_FLAT_AT});
    const a = paintFig(p, CAM, {def: MINT, at: [...MINT_AT], heading: 0, view: 'front', face: m.face, faceState: m.faceState, r: rc, l: lc});
    if (a) {
      paintTearLines(p, a, m.tears ?? 0, faceGeoOf(CAM, MINT, {at: [...MINT_AT], view: 'front'}));
      const hr = (a.chin - a.headTop) * 0.5; washAt(p, 7900, '#fff4e2', 40, ell(a.head[0], a.head[1] + hr * 0.1, hr * 0.8, hr * 0.85, 22), 0.4, 0.05);
      if (m.strangled) paintStrangledSmile(p, a);
      if (m.foam) paintFoam(p, a);
    }
    if (rc.W[1] > rc.E[1] + 0.03) paintForearm(p, CAM, 7580, rc.E, rc.W, WELLNESS.top);
    paintJuiceGlass(p, CAM, 7600, gf, m.level ?? 0.6);
  }, hands: {cam: CAM, arms: [...hand3dOf(rc), ...hand3dOf(lc)], occluders: [glassOccluder(gf)]}};
};

const Pic = ({look, style}: {look: LookDef; style?: React.CSSProperties}) =>
  <AbsoluteFill style={{background: look.paper}}><AbsoluteFill style={style}><LookPicture look={{...look, ui: undefined}} /></AbsoluteFill></AbsoluteFill>;
const push = (s: number, x: number, y: number): React.CSSProperties => ({transform: `scale(${s})`, transformOrigin: `${x}px ${y}px`});

export const PICTURES53: Record<string, () => ReactNode> = {
  // face and emotion: B04-SH03's strangled smile and tears with the glass held up
  'P1-fake-smile': () => <Pic look={coverMint({right: TOAST, level: 0.85, face: 'happy', faceState: {...FORCED_SMILE, mouth: 'flat', tears: 0.2, eyes: 'wide'}, tears: 1, strangled: true})} />,
  // subject close: B01-SH02's mouthful, cheeks bulging
  'P2-mouthful': () => <Pic look={mintLive({cam: orbit([0, 1.36, 0.5], -16, 0.74, 1.4, -2, 1360, 1030), facing: true, ring: false, label: false, noJug: true, level: 0.9,
    r: KEY_AWAY, l: KEY_HANG, face: 'disgusted', faceState: {...GAG_FACE, squint: 1}, puff: 1, tears: 0.7})} />,
  // seen by the phone: B03-SH05, her tongue out while Mom sips the same juice
  'P3-bitter-vs-sweet': () => <Pic look={shotFn('B03-SH05')!(30)} style={push(1.05, 0, 0)} />,
  // danger moment: foam still on her lips, the glass arriving
  'P4-foam-and-sip': () => <Pic look={coverMint({right: {...SIP, at: [SIP.at[0], SIP.at[1] - 0.025, SIP.at[2] + 0.025]}, level: 0.9, face: 'surprised', faceState: {eyes: 'wide', brow: 'worry', mouth: 'flat', look: [0, 0]}, foam: true})} />,
  // odd view: the tongue theatre, Sour dragging Bitter on stage
  'P5-tongue-stage': () => <Pic look={shotFn('B03-SH04')!(112)} style={push(1.16, 430, 1050)} />,
};
