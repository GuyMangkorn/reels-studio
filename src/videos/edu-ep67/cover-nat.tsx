import type {ReactNode} from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {CoverSvg} from '../cover-overlay';
import {EDU67_COVER_STYLE, EDU67_NAT_COVERS, type NatLook} from '../covers/edu-ep67';
import {Defs, full, HeadSvg, INK, Tilt, Txt} from '../nat-ep02/cover-demos';

/**
 * EDU-EP67 covers in the NAT-EP02 style (Cover, 5 Dec 2026). One scene per version, drawn with the Nature engine: `Defs` (die-cut sticker filter `stk`), `Tilt`, `Txt`
 * (Mali Bold lettering, loaded by nat-ep02/cover-demos.tsx), the marker loop, arrow and "NG Story" tag from `CoverSvg`. The head is a painted still (src/painted/edu67/cover-art.tsx,
 * public/covers/edu67/<art>.png on a flat #00e676 ground) keyed to transparent by `keyart`, then given the sticker outline. Data: src/videos/covers/edu-ep67.ts.
 * Standalone entry (./cover-nat-index.ts), not an episode video. Render: sh scripts/edu-series/ep67/short/cover/render-covers.sh
 */
const Key = () => <svg width={0} height={0} style={{position: 'absolute'}}><defs>
  {/* alpha = 1 - (G - (R+B)/2) / 0.67 (0.67 = that value on #00e676), then the key colour is taken out of the edge pixels */}
  <filter id="keyart" colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0.746 -1.4925 0.746 0 1"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0.902 -0.902  0 0 1 0.463 -0.463  0 0 0 1 0"/>
  </filter>
</defs></svg>;

/** The yellow side brush as its own sticker: a bristle band with a saw-tooth top over a grey skirt, ink outline. */
const Brush = ({cx, cy, w, deg}: {cx: number; cy: number; w: number; deg: number}) => {
  const h = w * 0.3, x0 = cx - w / 2, y1 = cy + h * 0.1, n = 26, top: string[] = [];
  for (let i = 0; i <= n; i++) top.push(`${(x0 + (w * i) / n).toFixed(1)},${(cy - h * 0.5 - (i % 2 ? 0 : h * 0.16)).toFixed(1)}`);
  const band = `M ${x0},${y1} L ${top.join(' L ')} L ${x0 + w},${y1} Z`;
  return <svg style={full} width={1080} height={1920} viewBox="0 0 1080 1920"><g transform={`rotate(${deg} ${cx} ${cy})`}>
    <rect x={x0 - 14} y={y1 - 4} width={w + 28} height={h * 0.42} rx={12} fill="#9aa3b0" stroke={INK} strokeWidth={10}/>
    <path d={band} fill="#ffd21f" stroke={INK} strokeWidth={10} strokeLinejoin="round"/>
    {Array.from({length: n - 1}, (_, i) => <path key={i} d={`M ${(x0 + (w * (i + 1)) / n).toFixed(1)} ${(cy - h * 0.2).toFixed(1)} L ${(x0 + (w * (i + 1)) / n).toFixed(1)} ${y1}`} stroke="#e39a00" strokeWidth={5} opacity={0.8}/>)}
    <path d={`M ${x0 + 10} ${cy - h * 0.1} H ${x0 + w - 10}`} stroke="#fff3a0" strokeWidth={8} opacity={0.7}/>
  </g></svg>;
};

const Scene = ({n}: {n: NatLook}) => {
  const {head, obj} = n;
  return <AbsoluteFill style={{background: n.bg}}>
    <Defs/><Key/>
    <Tilt deg={n.tilt} at={[540, 1100]} filter="url(#stk)">
      <div style={{...full, transform: `translate(${head.dx}px, ${head.dy}px) scale(${head.scale})`, transformOrigin: '540px 1100px'}}>
        <img src={staticFile(`covers/edu67/${n.art}.png`)} style={{...full, width: 1080, height: 1920, filter: 'url(#keyart)'}}/>
      </div>
    </Tilt>
    <Tilt deg={0} at={[obj.x, obj.y]} filter="url(#stk)"><Brush cx={obj.x} cy={obj.y} w={obj.w} deg={obj.deg}/></Tilt>
  </AbsoluteFill>;
};

const MALI = {family: 'Mali', weight: 700};
const Head = ({n}: {n: NatLook}) => <HeadSvg>{[...n.words, ...(n.label ? [{...n.label, key: false}] : [])].map((w) => <g key={w.t}>
  <Txt t={w.t} x={w.x} y={w.y} size={w.size} rot={w.rot} {...MALI} fill={INK} stroke={INK} sw={52} dx={12} dy={16}/>
  <Txt t={w.t} x={w.x} y={w.y} size={w.size} rot={w.rot} {...MALI} fill={INK} stroke={INK} sw={50}/>
  <Txt t={w.t} x={w.x} y={w.y} size={w.size} rot={w.rot} {...MALI} fill="#ffffff" stroke="#ffffff" sw={32}/>
  <Txt t={w.t} x={w.x} y={w.y} size={w.size} rot={w.rot} {...MALI} fill={w.key ? '#ffd23f' : INK} stroke={w.key ? INK : undefined} sw={w.key ? 4 : 0}/>
</g>)}</HeadSvg>;

export const COVER_NAT = Object.fromEntries(EDU67_NAT_COVERS.map((c) => [c.id, () => <AbsoluteFill>
  <Scene n={c.nat}/><Head n={c.nat}/><CoverSvg cover={c} style={EDU67_COVER_STYLE}/>
</AbsoluteFill>])) as Record<string, () => ReactNode>;
