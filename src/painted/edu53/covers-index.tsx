// Cover-only entry for EDU-EP53-SHORT (Cover, 29 Nov 2026): compositions `EDU-EP53-SHORT-PIC-COVERS` (pick 1) and `EDU-EP53-SHORT-COVERS`
// (pick 2), one 1 s scene per candidate, the cover at scene frame 15. EP53 shots are Look functions, not registry plates, so the covers cannot use
// `coversVideo`; this entry draws them with the shared `CoverOverlay`. Nothing imports it.
//   printf 'EDU-EP53-SHORT-PIC-COVERS 15 out/x.png\n' | node scripts/stills.mjs src/painted/edu53/covers-index.tsx --gl=angle
import {loadFont} from '@remotion/fonts';
import type {ReactNode} from 'react';
import {AbsoluteFill, Composition, registerRoot, staticFile, useCurrentFrame} from 'remotion';
import {type Cover, CoverOverlay, type CoverStyle} from '../../videos/cover-overlay';
import {EDU53_COVER_STYLE, EDU53_COVERS, EDU53_PICKED, EDU53_PICS} from '../../videos/covers/edu-ep53';
import {PICTURES53} from './cover-looks';

if (typeof document !== 'undefined') loadFont({family: 'Noto Sans Thai', url: staticFile('fonts/NotoSansThai.ttf'), weight: '100 900'});

const Sheet = ({covers, pictures, style}: {covers: Cover[]; pictures: (id: string) => ReactNode; style: CoverStyle}) => {
  const c = covers[Math.min(covers.length - 1, Math.floor(useCurrentFrame() / 30))];
  return <AbsoluteFill>{pictures(c.id)}<CoverOverlay covers={covers} style={style} /></AbsoluteFill>;
};
const settings = {width: 1080, height: 1920, fps: 30};

registerRoot(() => <>
  <Composition id="EDU-EP53-SHORT-PIC-COVERS" durationInFrames={30 * EDU53_PICS.length} {...settings}
    component={() => <Sheet covers={EDU53_PICS} pictures={(id) => PICTURES53[id]()} style={EDU53_COVER_STYLE} />} />
  <Composition id="EDU-EP53-SHORT-COVERS" durationInFrames={30 * EDU53_COVERS.length} {...settings}
    component={() => <Sheet covers={EDU53_COVERS} pictures={() => PICTURES53[EDU53_PICKED]()} style={EDU53_COVER_STYLE} />} />
</>);
