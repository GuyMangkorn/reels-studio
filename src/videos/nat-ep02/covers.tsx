import {AbsoluteFill, Sequence} from 'remotion';
import {CoverSvg} from '../cover-overlay';
import {NAT02_COVERS, NAT02_COVER_STYLE} from '../covers/nat-ep02';
import {PicA} from './cover-pics';

/**
 * NAT-EP02-COVERS (Cover W6c.2, 4 Dec 2026): five text versions on picture A (PicA of ./cover-pics.tsx), 30 f per scene, the cover is scene frame 15.
 * Overlay `nat02-covers`; data and hook sheet in src/videos/covers/nat-ep02.ts. The picture's own "NG Story" mark is replaced by the cover's mark element (same place).
 */
export const NatEp02Covers = () => <AbsoluteFill style={{background: '#000'}}>
  {NAT02_COVERS.map((c, i) => <Sequence key={c.id} from={i * 30} durationInFrames={30} name={c.id}>
    <PicA/>
    <CoverSvg cover={c} style={NAT02_COVER_STYLE}/>
  </Sequence>)}
</AbsoluteFill>;
