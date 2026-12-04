import {createContext, useContext} from 'react';
import {CaptionUnits as KitCaptionUnits} from '../../photo/kit/PhotoShot';

/** NAT-EP02-SHORT draws its captions once, in short.tsx (scale 1.8). It sets this flag so the per-shot kit captions (scale 1.4) are not drawn under them. */
export const ShortOwnsCaptions = createContext(false);
export const CaptionUnits = (p: Parameters<typeof KitCaptionUnits>[0]) => useContext(ShortOwnsCaptions) ? null : <KitCaptionUnits {...p}/>;
