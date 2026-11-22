import type {ReactNode} from 'react';

/** EP31 VD31-08 reference: soften the recorded picture, then add screen-fixed recorder graphics. */
export const CCTV_FILTERS = {
  green: 'grayscale(1) sepia(0.45) hue-rotate(48deg) saturate(1.25) contrast(0.72) brightness(1.22)',
  infrared: 'grayscale(1) contrast(0.88) brightness(0.83)',
} as const;

export const cctvHold = (frame: number, every = 3): number => frame - (((frame % every) + every) % every);

export const CctvPicture = ({children, tint, zoom = 1, centre = [540, 960], blur = 1.4}: {
  children: ReactNode; tint: keyof typeof CCTV_FILTERS; zoom?: number; centre?: readonly [number, number]; blur?: number;
}) => (
  <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: 0, transformOrigin: '0 0',
      transform: `translate(540px, 960px) scale(${zoom}) translate(${-centre[0]}px, ${-centre[1]}px)`,
      filter: `${CCTV_FILTERS[tint]} blur(${blur}px)`}}>{children}</div>
  </div>
);

export const CctvOverlay = ({stamp, cam, frame, tint}: {
  stamp: string; cam: string; frame?: number; tint: keyof typeof CCTV_FILTERS;
}) => {
  const infrared = tint === 'infrared';
  const ink = infrared ? '#eef0ef' : '#e6f2dc';
  const band = frame === undefined ? 1010 : ((1010 + frame * 41) % 2100) - 90;
  return <>
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none',
      background: `repeating-linear-gradient(0deg, rgba(0,0,0,${infrared ? 0.14 : 0.22}) 0px 3px, transparent 3px 6px)`}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: band, height: 70,
      background: `linear-gradient(180deg, transparent, ${infrared ? 'rgba(238,240,239,0.13)' : 'rgba(220,240,210,0.13)'}, transparent)`}} />
    <div style={{position: 'absolute', inset: 0,
      background: `radial-gradient(ellipse at 50% 45%, transparent 55%, ${infrared ? 'rgba(12,12,12,0.55)' : 'rgba(10,20,12,0.55)'} 100%)`}} />
    <div style={{position: 'absolute', left: 120, top: 1440, font: "700 52px 'Courier New', monospace", color: ink,
      letterSpacing: 4, textShadow: '0 0 6px #ddd8, 3px 3px 0 #121212'}}>{stamp}</div>
    <div style={{position: 'absolute', right: 110, top: 250, display: 'flex', alignItems: 'center', gap: 12,
      font: "700 46px 'Courier New', monospace", color: ink, letterSpacing: 3, textShadow: '3px 3px 0 #121212'}}>
      REC<span style={{width: 22, height: 22, borderRadius: '50%', background: '#ff2a1e', boxShadow: '0 0 9px #ff2a1e'}} />{cam}
    </div>
  </>;
};
