// EDU-EP56-LONG shot registry (Boss A0, 30 Nov 2026; EDU-EP56-BOARD-R2): every shot file's `shot`, keyed by shot ID. Owner A0; the G batches
// replace their own `shots/<SHOT>.tsx` and never edit this file (the import list is fixed by the shot map).
import {authoredFrame56} from './retime56';
import type {Shot56, ShotFn56} from './shots56';
import * as C01S01SH01 from './shots/C01-S01-SH01';
import * as C01S01SH02 from './shots/C01-S01-SH02';
import * as C01S01SH03 from './shots/C01-S01-SH03';
import * as C01S01SH04 from './shots/C01-S01-SH04';
import * as C01S01SH05 from './shots/C01-S01-SH05';
import * as C01S01SH06 from './shots/C01-S01-SH06';
import * as C01S02SH01 from './shots/C01-S02-SH01';
import * as C01S02SH02 from './shots/C01-S02-SH02';
import * as C01S02SH03 from './shots/C01-S02-SH03';
import * as C01S02SH04 from './shots/C01-S02-SH04';
import * as C01S02SH05 from './shots/C01-S02-SH05';
import * as C01S02SH06 from './shots/C01-S02-SH06';
import * as C01S02SH07 from './shots/C01-S02-SH07';
import * as C01S03SH01 from './shots/C01-S03-SH01';
import * as C01S03SH02 from './shots/C01-S03-SH02';
import * as C01S03SH03 from './shots/C01-S03-SH03';
import * as C01S03SH04 from './shots/C01-S03-SH04';
import * as C01S03SH05 from './shots/C01-S03-SH05';
import * as C01S04SH01 from './shots/C01-S04-SH01';
import * as C01S04SH02 from './shots/C01-S04-SH02';
import * as C01S04SH03 from './shots/C01-S04-SH03';
import * as C02S01SH01 from './shots/C02-S01-SH01';
import * as C02S01SH02 from './shots/C02-S01-SH02';
import * as C02S01SH03 from './shots/C02-S01-SH03';
import * as C02S01SH04 from './shots/C02-S01-SH04';
import * as C02S01SH05 from './shots/C02-S01-SH05';
import * as C02S02SH01 from './shots/C02-S02-SH01';
import * as C02S02SH02 from './shots/C02-S02-SH02';
import * as C02S02SH03 from './shots/C02-S02-SH03';
import * as C02S02SH04 from './shots/C02-S02-SH04';
import * as C02S02SH05 from './shots/C02-S02-SH05';
import * as C02S02SH06 from './shots/C02-S02-SH06';
import * as C02S02SH07 from './shots/C02-S02-SH07';
import * as C02S03SH01 from './shots/C02-S03-SH01';
import * as C02S03SH02 from './shots/C02-S03-SH02';
import * as C02S03SH03 from './shots/C02-S03-SH03';
import * as C03S01SH01 from './shots/C03-S01-SH01';
import * as C03S01SH02 from './shots/C03-S01-SH02';
import * as C03S01SH03 from './shots/C03-S01-SH03';
import * as C03S01SH04 from './shots/C03-S01-SH04';
import * as C03S01SH05 from './shots/C03-S01-SH05';
import * as C03S01SH06 from './shots/C03-S01-SH06';
import * as C03S02SH01 from './shots/C03-S02-SH01';
import * as C03S02SH02 from './shots/C03-S02-SH02';
import * as C03S02SH03 from './shots/C03-S02-SH03';
import * as C03S02SH04 from './shots/C03-S02-SH04';
import * as C03S02SH05 from './shots/C03-S02-SH05';
import * as C03S02SH06 from './shots/C03-S02-SH06';
import * as C03S02SH07 from './shots/C03-S02-SH07';
import * as C03S03SH01 from './shots/C03-S03-SH01';
import * as C03S03SH02 from './shots/C03-S03-SH02';
import * as C03S03SH03 from './shots/C03-S03-SH03';
import * as C03S03SH04 from './shots/C03-S03-SH04';
import * as C04S01SH01 from './shots/C04-S01-SH01';
import * as C04S01SH02 from './shots/C04-S01-SH02';
import * as C04S01SH03 from './shots/C04-S01-SH03';
import * as C04S01SH04 from './shots/C04-S01-SH04';
import * as C04S01SH05 from './shots/C04-S01-SH05';
import * as C04S02SH01 from './shots/C04-S02-SH01';
import * as C04S02SH02 from './shots/C04-S02-SH02';
import * as C04S02SH03 from './shots/C04-S02-SH03';
import * as C04S02SH04 from './shots/C04-S02-SH04';
import * as C04S03SH01 from './shots/C04-S03-SH01';
import * as C04S03SH02 from './shots/C04-S03-SH02';
import * as C04S03SH03 from './shots/C04-S03-SH03';
import * as C04S03SH04 from './shots/C04-S03-SH04';
import * as C04S04SH01 from './shots/C04-S04-SH01';
import * as C04S04SH02 from './shots/C04-S04-SH02';
import * as C04S04SH03 from './shots/C04-S04-SH03';
import * as C04S04SH04 from './shots/C04-S04-SH04';
import * as C04S04SH05 from './shots/C04-S04-SH05';
import * as C04S05SH01 from './shots/C04-S05-SH01';
import * as C04S05SH02 from './shots/C04-S05-SH02';
import * as C04S05SH03 from './shots/C04-S05-SH03';
import * as C04S05SH04 from './shots/C04-S05-SH04';
import * as C04S05SH05 from './shots/C04-S05-SH05';
import * as C04S05SH06 from './shots/C04-S05-SH06';
import * as C05S01SH01 from './shots/C05-S01-SH01';
import * as C05S01SH02 from './shots/C05-S01-SH02';
import * as C05S01SH03 from './shots/C05-S01-SH03';
import * as C05S01SH04 from './shots/C05-S01-SH04';
import * as C05S01SH05 from './shots/C05-S01-SH05';
import * as C05S01SH06 from './shots/C05-S01-SH06';
import * as C05S01SH07 from './shots/C05-S01-SH07';
import * as C05S01SH08 from './shots/C05-S01-SH08';
import * as C05S02SH01 from './shots/C05-S02-SH01';
import * as C05S02SH02 from './shots/C05-S02-SH02';
import * as C05S02SH03 from './shots/C05-S02-SH03';
import * as C05S02SH04 from './shots/C05-S02-SH04';
import * as C05S02SH05 from './shots/C05-S02-SH05';
import * as C05S03SH01 from './shots/C05-S03-SH01';
import * as C05S03SH02 from './shots/C05-S03-SH02';
import * as C05S03SH03 from './shots/C05-S03-SH03';
import * as C05S03SH04 from './shots/C05-S03-SH04';
import * as C05S03SH05 from './shots/C05-S03-SH05';
import * as C05S03SH06 from './shots/C05-S03-SH06';
import * as C05S03SH07 from './shots/C05-S03-SH07';
import * as C05S03SH08 from './shots/C05-S03-SH08';
import * as C05S03SH09 from './shots/C05-S03-SH09';
import * as C06S01SH01 from './shots/C06-S01-SH01';
import * as C06S01SH02 from './shots/C06-S01-SH02';
import * as C06S01SH03 from './shots/C06-S01-SH03';
import * as C06S01SH04 from './shots/C06-S01-SH04';
import * as C06S01SH05 from './shots/C06-S01-SH05';
import * as C06S01SH06 from './shots/C06-S01-SH06';
import * as C06S01SH07 from './shots/C06-S01-SH07';
import * as C06S02SH01 from './shots/C06-S02-SH01';
import * as C06S02SH02 from './shots/C06-S02-SH02';
import * as C06S02SH03 from './shots/C06-S02-SH03';
import * as C06S02SH04 from './shots/C06-S02-SH04';
import * as C06S02SH05 from './shots/C06-S02-SH05';
import * as C06S02SH06 from './shots/C06-S02-SH06';
import * as C06S02SH07 from './shots/C06-S02-SH07';
import * as C06S03SH01 from './shots/C06-S03-SH01';
import * as C06S03SH02 from './shots/C06-S03-SH02';
import * as C06S03SH03 from './shots/C06-S03-SH03';
import * as C06S04SH01 from './shots/C06-S04-SH01';
import * as C06S04SH02 from './shots/C06-S04-SH02';
import * as C06S04SH03 from './shots/C06-S04-SH03';
import * as C06S04SH04 from './shots/C06-S04-SH04';
import * as C06S05SH01 from './shots/C06-S05-SH01';
import * as C06S05SH02 from './shots/C06-S05-SH02';
import * as C06S05SH03 from './shots/C06-S05-SH03';
import * as C06S05SH04 from './shots/C06-S05-SH04';
import * as C06S05SH05 from './shots/C06-S05-SH05';
import * as C06S06SH01 from './shots/C06-S06-SH01';
import * as C06S06SH02 from './shots/C06-S06-SH02';
import * as C06S06SH03 from './shots/C06-S06-SH03';
import * as C06S06SH04 from './shots/C06-S06-SH04';
import * as C06S06SH05 from './shots/C06-S06-SH05';
import * as C06S06SH06 from './shots/C06-S06-SH06';
import * as C06S06SH07 from './shots/C06-S06-SH07';
import * as C06S06SH08 from './shots/C06-S06-SH08';

const AUTHORED56: Record<Shot56, ShotFn56> = {
  'C01-S01-SH01': C01S01SH01.shot, 'C01-S01-SH02': C01S01SH02.shot, 'C01-S01-SH03': C01S01SH03.shot, 'C01-S01-SH04': C01S01SH04.shot,
  'C01-S01-SH05': C01S01SH05.shot, 'C01-S01-SH06': C01S01SH06.shot, 'C01-S02-SH01': C01S02SH01.shot, 'C01-S02-SH02': C01S02SH02.shot,
  'C01-S02-SH03': C01S02SH03.shot, 'C01-S02-SH04': C01S02SH04.shot, 'C01-S02-SH05': C01S02SH05.shot, 'C01-S02-SH06': C01S02SH06.shot,
  'C01-S02-SH07': C01S02SH07.shot, 'C01-S03-SH01': C01S03SH01.shot, 'C01-S03-SH02': C01S03SH02.shot, 'C01-S03-SH03': C01S03SH03.shot,
  'C01-S03-SH04': C01S03SH04.shot, 'C01-S03-SH05': C01S03SH05.shot, 'C01-S04-SH01': C01S04SH01.shot, 'C01-S04-SH02': C01S04SH02.shot,
  'C01-S04-SH03': C01S04SH03.shot, 'C02-S01-SH01': C02S01SH01.shot, 'C02-S01-SH02': C02S01SH02.shot, 'C02-S01-SH03': C02S01SH03.shot,
  'C02-S01-SH04': C02S01SH04.shot, 'C02-S01-SH05': C02S01SH05.shot, 'C02-S02-SH01': C02S02SH01.shot, 'C02-S02-SH02': C02S02SH02.shot,
  'C02-S02-SH03': C02S02SH03.shot, 'C02-S02-SH04': C02S02SH04.shot, 'C02-S02-SH05': C02S02SH05.shot, 'C02-S02-SH06': C02S02SH06.shot,
  'C02-S02-SH07': C02S02SH07.shot, 'C02-S03-SH01': C02S03SH01.shot, 'C02-S03-SH02': C02S03SH02.shot, 'C02-S03-SH03': C02S03SH03.shot,
  'C03-S01-SH01': C03S01SH01.shot, 'C03-S01-SH02': C03S01SH02.shot, 'C03-S01-SH03': C03S01SH03.shot, 'C03-S01-SH04': C03S01SH04.shot,
  'C03-S01-SH05': C03S01SH05.shot, 'C03-S01-SH06': C03S01SH06.shot, 'C03-S02-SH01': C03S02SH01.shot, 'C03-S02-SH02': C03S02SH02.shot,
  'C03-S02-SH03': C03S02SH03.shot, 'C03-S02-SH04': C03S02SH04.shot, 'C03-S02-SH05': C03S02SH05.shot, 'C03-S02-SH06': C03S02SH06.shot,
  'C03-S02-SH07': C03S02SH07.shot, 'C03-S03-SH01': C03S03SH01.shot, 'C03-S03-SH02': C03S03SH02.shot, 'C03-S03-SH03': C03S03SH03.shot,
  'C03-S03-SH04': C03S03SH04.shot, 'C04-S01-SH01': C04S01SH01.shot, 'C04-S01-SH02': C04S01SH02.shot, 'C04-S01-SH03': C04S01SH03.shot,
  'C04-S01-SH04': C04S01SH04.shot, 'C04-S01-SH05': C04S01SH05.shot, 'C04-S02-SH01': C04S02SH01.shot, 'C04-S02-SH02': C04S02SH02.shot,
  'C04-S02-SH03': C04S02SH03.shot, 'C04-S02-SH04': C04S02SH04.shot, 'C04-S03-SH01': C04S03SH01.shot, 'C04-S03-SH02': C04S03SH02.shot,
  'C04-S03-SH03': C04S03SH03.shot, 'C04-S03-SH04': C04S03SH04.shot, 'C04-S04-SH01': C04S04SH01.shot, 'C04-S04-SH02': C04S04SH02.shot,
  'C04-S04-SH03': C04S04SH03.shot, 'C04-S04-SH04': C04S04SH04.shot, 'C04-S04-SH05': C04S04SH05.shot, 'C04-S05-SH01': C04S05SH01.shot,
  'C04-S05-SH02': C04S05SH02.shot, 'C04-S05-SH03': C04S05SH03.shot, 'C04-S05-SH04': C04S05SH04.shot, 'C04-S05-SH05': C04S05SH05.shot,
  'C04-S05-SH06': C04S05SH06.shot, 'C05-S01-SH01': C05S01SH01.shot, 'C05-S01-SH02': C05S01SH02.shot, 'C05-S01-SH03': C05S01SH03.shot,
  'C05-S01-SH04': C05S01SH04.shot, 'C05-S01-SH05': C05S01SH05.shot, 'C05-S01-SH06': C05S01SH06.shot, 'C05-S01-SH07': C05S01SH07.shot,
  'C05-S01-SH08': C05S01SH08.shot, 'C05-S02-SH01': C05S02SH01.shot, 'C05-S02-SH02': C05S02SH02.shot, 'C05-S02-SH03': C05S02SH03.shot,
  'C05-S02-SH04': C05S02SH04.shot, 'C05-S02-SH05': C05S02SH05.shot, 'C05-S03-SH01': C05S03SH01.shot, 'C05-S03-SH02': C05S03SH02.shot,
  'C05-S03-SH03': C05S03SH03.shot, 'C05-S03-SH04': C05S03SH04.shot, 'C05-S03-SH05': C05S03SH05.shot, 'C05-S03-SH06': C05S03SH06.shot,
  'C05-S03-SH07': C05S03SH07.shot, 'C05-S03-SH08': C05S03SH08.shot, 'C05-S03-SH09': C05S03SH09.shot, 'C06-S01-SH01': C06S01SH01.shot,
  'C06-S01-SH02': C06S01SH02.shot, 'C06-S01-SH03': C06S01SH03.shot, 'C06-S01-SH04': C06S01SH04.shot, 'C06-S01-SH05': C06S01SH05.shot,
  'C06-S01-SH06': C06S01SH06.shot, 'C06-S01-SH07': C06S01SH07.shot, 'C06-S02-SH01': C06S02SH01.shot, 'C06-S02-SH02': C06S02SH02.shot,
  'C06-S02-SH03': C06S02SH03.shot, 'C06-S02-SH04': C06S02SH04.shot, 'C06-S02-SH05': C06S02SH05.shot, 'C06-S02-SH06': C06S02SH06.shot,
  'C06-S02-SH07': C06S02SH07.shot, 'C06-S03-SH01': C06S03SH01.shot, 'C06-S03-SH02': C06S03SH02.shot, 'C06-S03-SH03': C06S03SH03.shot,
  'C06-S04-SH01': C06S04SH01.shot, 'C06-S04-SH02': C06S04SH02.shot, 'C06-S04-SH03': C06S04SH03.shot, 'C06-S04-SH04': C06S04SH04.shot,
  'C06-S05-SH01': C06S05SH01.shot, 'C06-S05-SH02': C06S05SH02.shot, 'C06-S05-SH03': C06S05SH03.shot, 'C06-S05-SH04': C06S05SH04.shot,
  'C06-S05-SH05': C06S05SH05.shot, 'C06-S06-SH01': C06S06SH01.shot, 'C06-S06-SH02': C06S06SH02.shot, 'C06-S06-SH03': C06S06SH03.shot,
  'C06-S06-SH04': C06S06SH04.shot, 'C06-S06-SH05': C06S06SH05.shot, 'C06-S06-SH06': C06S06SH06.shot, 'C06-S06-SH07': C06S06SH07.shot,
  'C06-S06-SH08': C06S06SH08.shot,
};
/** These index or compare the frame exactly, so they get a whole authored frame. */
const WHOLE56: readonly Shot56[] = ['C04-S03-SH04', 'C06-S06-SH04'];
/** Shot-local (R2) frame -> picture. */
export const SHOT_FNS56: Record<Shot56, ShotFn56> = Object.fromEntries((Object.keys(AUTHORED56) as Shot56[]).map((id) =>
  [id, (local: number) => AUTHORED56[id](authoredFrame56(id, local, WHOLE56.includes(id)))])) as Record<Shot56, ShotFn56>;
