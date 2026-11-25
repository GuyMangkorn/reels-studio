// Rasterises SVG card and surface textures on a transparent 2048 px canvas, one per frame (scripts/cards-blender.mjs).
import {AbsoluteFill, Composition, Img, registerRoot, useCurrentFrame} from 'remotion';

type Tex = {src: string; w: number; h: number};
const Frame = ({textures}: {textures: Tex[]}) => {
  const t = textures[useCurrentFrame()];
  return <AbsoluteFill>{t && <Img src={t.src} style={{position: 'absolute', left: 0, top: 0, width: t.w, height: t.h}}/>}</AbsoluteFill>;
};
registerRoot(() => <Composition id="CARDS-TEX" component={Frame} defaultProps={{textures: [] as Tex[]}} durationInFrames={1} fps={30} width={2048} height={2048}
  calculateMetadata={({props}) => ({durationInFrames: Math.max(1, props.textures.length)})}/>);
