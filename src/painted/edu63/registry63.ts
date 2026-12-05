// EDU-EP63-SHORT shot registry (Boss K0, 5 Dec 2026): one table shared by the QA entry (`shots-index.tsx`, which calls registerRoot and
// cannot be imported) and the episode overlay Editor writes at W5.3. Every shot points at its own file; a batch replaces only its files.
import type {Shot63, ShotFn63} from './shots63';
import * as B01SH01 from './shots/B01-SH01';
import * as B01SH02 from './shots/B01-SH02';
import * as B01SH03 from './shots/B01-SH03';
import * as B02SH01 from './shots/B02-SH01';
import * as B02SH02 from './shots/B02-SH02';
import * as B02SH03 from './shots/B02-SH03';
import * as B03SH01 from './shots/B03-SH01';
import * as B03SH02 from './shots/B03-SH02';
import * as B03SH03 from './shots/B03-SH03';
import * as B04SH01 from './shots/B04-SH01';
import * as B04SH02 from './shots/B04-SH02';
import * as B04SH03 from './shots/B04-SH03';
import * as B04SH04 from './shots/B04-SH04';
import * as B04SH05 from './shots/B04-SH05';
import * as B05SH01 from './shots/B05-SH01';
import * as B05SH02 from './shots/B05-SH02';
import * as B05SH03 from './shots/B05-SH03';

export const SHOT_FNS63: Record<Shot63, ShotFn63> = {
  'B01-SH01': B01SH01.shot,
  'B01-SH02': B01SH02.shot,
  'B01-SH03': B01SH03.shot,
  'B02-SH01': B02SH01.shot,
  'B02-SH02': B02SH02.shot,
  'B02-SH03': B02SH03.shot,
  'B03-SH01': B03SH01.shot,
  'B03-SH02': B03SH02.shot,
  'B03-SH03': B03SH03.shot,
  'B04-SH01': B04SH01.shot,
  'B04-SH02': B04SH02.shot,
  'B04-SH03': B04SH03.shot,
  'B04-SH04': B04SH04.shot,
  'B04-SH05': B04SH05.shot,
  'B05-SH01': B05SH01.shot,
  'B05-SH02': B05SH02.shot,
  'B05-SH03': B05SH03.shot,
};
