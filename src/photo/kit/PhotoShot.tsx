import {createContext, useContext, useId, type CSSProperties, type ReactNode} from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Subtitles} from '../../scenes/Subtitles';
import {cssMatrix, layerMatrix, popScale, whipState, STAGE, type CamSpec, type WhipSpec} from './camera';
import {PHOTO_PLATES} from './manifest';

/**
 * PhotoShot (Boss build list 1, 2, 6, 8): one shot = plate layer + world layers under one camera (camera.ts), a whip on the
 * world layers, and screen-locked layers (stickers, captions) outside it. Shot-local frame = the enclosing Sequence's frame.
 *   <PhotoShot frames={91} camera={{...}} whip={{out: true}}>
 *     <Plate id="savanna-day" .../>            plate, parallax 0.4
 *     <WorldLayer> ...PhotoAnimal... </WorldLayer>   subject layer, parallax 1.0 (cameo layers: factor 1.15)
 *     <CaptionUnits units={...}/>               screen-locked
 *   </PhotoShot>
 */
type ShotCtx = {frame: number; frames: number; camera: CamSpec; whip?: WhipSpec; filterId: string};
const Ctx = createContext<ShotCtx | null>(null);
const useShot = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error('photo kit: WorldLayer/Plate must sit inside <PhotoShot>');
  return c;
};

export type PhotoShotProps = {frames: number; camera?: CamSpec; whip?: WhipSpec; children: ReactNode};

export const PhotoShot = ({frames, camera = {}, whip, children}: PhotoShotProps) => {
  const frame = useCurrentFrame();
  const filterId = `ps-whip-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const w = whipState(whip, frame, frames);
  return <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
    {/* Directional (horizontal) blur of the whip, as an SVG filter on the world layers. */}
    <svg width={0} height={0} style={{position: 'absolute'}}><defs>
      <filter id={filterId} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={`${(w.blur / 2).toFixed(2)} 0`}/></filter>
    </defs></svg>
    <Ctx.Provider value={{frame, frames, camera, whip, filterId}}>{children}</Ctx.Provider>
  </AbsoluteFill>;
};

/** Shot-local frame inside a PhotoShot (for children that need it without their own `useCurrentFrame`). */
export const useShotFrame = () => useShot().frame;

/** A world layer under the shot camera at parallax `factor` (plate 0.4, subject 1.0, cameo 1.15). */
export const WorldLayer = ({factor = 1, children, style}: {factor?: number; children: ReactNode; style?: CSSProperties}) => {
  const {frame, frames, camera, whip, filterId} = useShot();
  const m = layerMatrix(camera, frame, frames, factor, whip);
  const blur = whipState(whip, frame, frames).blur;
  return <div style={{position: 'absolute', left: 0, top: 0, width: STAGE.w, height: STAGE.h, transformOrigin: '0 0', transform: cssMatrix(m), filter: blur > 0.5 ? `url(#${filterId})` : undefined, ...style}}>{children}</div>;
};

export type PlateProps = {
  id: string;
  /** Covers the 1080 width at `zoom` (default 1). */
  zoom?: number;
  /** Stage y of the plate's top edge at camera scale 1. */
  top?: number;
  /** Depth blur in px, or a function of the shot-local frame. */
  blur?: number | ((frame: number) => number);
  dim?: number | ((frame: number) => number);
  /** Plate drift in px/s (+ = right), for life; widened by `bleed` so no edge shows. */
  drift?: number;
  /** Extra width on each side in px (pan or drift travel), so a parallax shift never exposes the plate edge. */
  bleed?: number;
  fps?: number;
};

/** The plate picture without a camera (used inside bands and by `Plate`). */
export const PlateImage = ({id, zoom = 1, top = 0, blur = 0, dim = 0, drift = 0, bleed = 0, fps = 30, clip = false, frame: frameProp}: PlateProps & {frame?: number; /** Clip to the stage (flat use in bands); under a camera the shot root clips. */ clip?: boolean}) => {
  const current = useCurrentFrame();
  const frame = frameProp ?? current;
  const p = PHOTO_PLATES[id];
  if (!p) throw new Error(`photo kit: unknown plate "${id}"`);
  const w = STAGE.w * zoom + 2 * bleed, h = (p.h / p.w) * w;
  const b = typeof blur === 'function' ? blur(frame) : blur, d = typeof dim === 'function' ? dim(frame) : dim;
  const x = (STAGE.w - w) / 2 + (drift * frame) / fps;
  // The picture must cover the stage bottom: when `top` would leave a strip (zoom x height < stage), slide it down to meet the bottom edge (at most a few px).
  const topC = h >= STAGE.h ? Math.max(top, STAGE.h - h) : top;
  return <AbsoluteFill style={{overflow: clip ? 'hidden' : 'visible'}}>
    <Img src={staticFile(p.file)} style={{position: 'absolute', left: x, top: topC, width: w, height: h, filter: b > 0 ? `blur(${b}px)` : undefined}}/>
    {d > 0 ? <div style={{position: 'absolute', left: x, top: topC, width: w, height: h, background: `rgba(0,0,0,${d})`}}/> : null}
  </AbsoluteFill>;
};

/** Plate layer: the plate under the camera at parallax 0.4. */
export const Plate = (props: PlateProps) => {
  const {frame} = useShot();
  return <WorldLayer factor={0.4}><PlateImage {...props} frame={frame}/></WorldLayer>;
};

/**
 * Caption units, one at a time (NE05): outline preset, bottom edge 620, scale 1.4; each unit pops 0.85 → 1.08 → 1.00 over
 * 6 frames at its first frame, then hard-swaps to the next unit. Ranges are shot-local [from, until); `at` marks a unit that
 * starts before the shot (continues across a cut) so it does not pop again.
 */
export type CaptionUnit = {text: string; from: number; until: number; noPop?: boolean};
export const CAPTION_STYLE = {preset: 'outline', bottomEdgeY: 620, scale: 1.4} as const;
export const CaptionUnits = ({units, frame: frameProp}: {units: readonly CaptionUnit[]; frame?: number}) => {
  const current = useCurrentFrame();
  const frame = frameProp ?? current;
  const u = units.find(x => frame >= x.from && frame < x.until);
  if (!u) return null;
  const s = u.noPop ? 1 : popScale(frame, u.from);
  return <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: '540px 590px'}}><Subtitles text={u.text} style={CAPTION_STYLE}/></AbsoluteFill>;
};

/** Three clipped bands for the B00-SH02 layout: each its own plate + subject, white gutters between them. */
export type BandSpec = {y0: number; y1: number; /** Shot-local frame of the band's pop (scale 0.9 → 1.0 over 6 frames); omitted = always shown. */ popAt?: number; children: ReactNode};
export const Bands = ({bands, gutter = 6}: {bands: readonly BandSpec[]; gutter?: number}) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{background: '#fff'}}>
    {bands.map((b, i) => {
      const t = b.popAt === undefined ? 6 : frame - b.popAt;
      if (t < 0) return null;
      const s = t >= 6 ? 1 : 0.9 + 0.1 * (1 - (1 - t / 6) ** 3);
      const g = gutter / 2, top = b.y0 + (i > 0 ? g : 0), bottom = b.y1 >= STAGE.h ? STAGE.h : b.y1 - (i < bands.length - 1 ? g : 0);
      return <div key={i} style={{position: 'absolute', left: 0, top, width: STAGE.w, height: bottom - top, overflow: 'hidden', transform: `scale(${s})`, transformOrigin: `${STAGE.w / 2}px ${(b.y0 + b.y1) / 2 - top}px`}}>
        <div style={{position: 'absolute', left: 0, top: -top, width: STAGE.w, height: STAGE.h}}>{b.children}</div>
      </div>;
    })}
  </AbsoluteFill>;
};
