// EDU-EP62-SHORT shot registry (Boss M1, 4 Dec 2026): one table shared by the QA entry (`shots-index.tsx`, which calls registerRoot and
// cannot be imported) and the episode overlay Editor writes at W5.3. Every shot points at its own file; a batch replaces only its files.
import type {Shot62, ShotFn62} from './shots62';
import * as B01SH01 from './shots/B01-SH01';
import * as B01SH02 from './shots/B01-SH02';
import * as B01SH03 from './shots/B01-SH03';
import * as B01SH04 from './shots/B01-SH04';
import * as B01SH05 from './shots/B01-SH05';
import * as B01SH06 from './shots/B01-SH06';
import * as B02SH01 from './shots/B02-SH01';
import * as B02SH02 from './shots/B02-SH02';
import * as B03SH01 from './shots/B03-SH01';
import * as B03SH02 from './shots/B03-SH02';
import * as B03SH03 from './shots/B03-SH03';
import * as B03SH04 from './shots/B03-SH04';
import * as B03SH05 from './shots/B03-SH05';
import * as B04SH01 from './shots/B04-SH01';
import * as B04SH02 from './shots/B04-SH02';
import * as B04SH03 from './shots/B04-SH03';
import * as B04SH04 from './shots/B04-SH04';
import * as B04SH05 from './shots/B04-SH05';
import * as B04SH06 from './shots/B04-SH06';
import * as B04SH07 from './shots/B04-SH07';
import * as B05SH01 from './shots/B05-SH01';
import * as B05SH02 from './shots/B05-SH02';
import * as B05SH03 from './shots/B05-SH03';

export const SHOT_FNS62: Record<Shot62, ShotFn62> = {
  'B01-SH01': B01SH01.shot, 'B01-SH02': B01SH02.shot, 'B01-SH03': B01SH03.shot, 'B01-SH04': B01SH04.shot, 'B01-SH05': B01SH05.shot, 'B01-SH06': B01SH06.shot, 'B02-SH01': B02SH01.shot, 'B02-SH02': B02SH02.shot, 'B03-SH01': B03SH01.shot, 'B03-SH02': B03SH02.shot, 'B03-SH03': B03SH03.shot, 'B03-SH04': B03SH04.shot, 'B03-SH05': B03SH05.shot, 'B04-SH01': B04SH01.shot, 'B04-SH02': B04SH02.shot, 'B04-SH03': B04SH03.shot, 'B04-SH04': B04SH04.shot, 'B04-SH05': B04SH05.shot, 'B04-SH06': B04SH06.shot, 'B04-SH07': B04SH07.shot, 'B05-SH01': B05SH01.shot, 'B05-SH02': B05SH02.shot, 'B05-SH03': B05SH03.shot,
};
