// EDU-EP55-SHORT shot registry (split out of shots-index.tsx by Editor at W5.3 so the episode overlay and the QA entry share one table;
// shots-index.tsx calls registerRoot and cannot be imported).
import type {Shot55, ShotFn55} from './shots55';
import * as B01SH01 from './shots/B01-SH01';
import * as B01SH02 from './shots/B01-SH02';
import * as B01SH03 from './shots/B01-SH03';
import * as B01SH04 from './shots/B01-SH04';
import * as B01SH05 from './shots/B01-SH05';
import * as B01SH06 from './shots/B01-SH06';
import * as B02SH01 from './shots/B02-SH01';
import * as B02SH02 from './shots/B02-SH02';
import * as B02SH03 from './shots/B02-SH03';
import * as B03SH01 from './shots/B03-SH01';
import * as B03SH02 from './shots/B03-SH02';
import * as B03SH03 from './shots/B03-SH03';
import * as B03SH04 from './shots/B03-SH04';
import * as B04SH01 from './shots/B04-SH01';
import * as B04SH02 from './shots/B04-SH02';
import * as B04SH03 from './shots/B04-SH03';
import * as B05SH01 from './shots/B05-SH01';
import * as B05SH02 from './shots/B05-SH02';
import * as B05SH03 from './shots/B05-SH03';
import * as B06SH01 from './shots/B06-SH01';
import * as B06SH02 from './shots/B06-SH02';
import * as B06SH03 from './shots/B06-SH03';
import * as B06SH04 from './shots/B06-SH04';

/** Every shot module's `shot` (the batch files return the `Pic55` shape or a subset of it: EP54 `Pic`, batch-B `BrainPic`). */
export const SHOT_FNS55: Record<Shot55, ShotFn55> = {
  'B01-SH01': B01SH01.shot, 'B01-SH02': B01SH02.shot, 'B01-SH03': B01SH03.shot, 'B01-SH04': B01SH04.shot, 'B01-SH05': B01SH05.shot,
  'B01-SH06': B01SH06.shot, 'B02-SH01': B02SH01.shot, 'B02-SH02': B02SH02.shot, 'B02-SH03': B02SH03.shot, 'B03-SH01': B03SH01.shot,
  'B03-SH02': B03SH02.shot, 'B03-SH03': B03SH03.shot, 'B03-SH04': B03SH04.shot, 'B04-SH01': B04SH01.shot, 'B04-SH02': B04SH02.shot,
  'B04-SH03': B04SH03.shot, 'B05-SH01': B05SH01.shot, 'B05-SH02': B05SH02.shot, 'B05-SH03': B05SH03.shot, 'B06-SH01': B06SH01.shot,
  'B06-SH02': B06SH02.shot, 'B06-SH03': B06SH03.shot, 'B06-SH04': B06SH04.shot,
};
