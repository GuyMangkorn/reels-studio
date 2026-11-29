import type {Shot54, ShotFn} from '../shots54';
import {shot as b01sh01} from './B01-SH01';
import {shot as b01sh02} from './B01-SH02';
import {shot as b01sh03} from './B01-SH03';
import {shot as b01sh04} from './B01-SH04';
import {shot as b02sh05} from './B02-SH05';
import {shot as b03sh02} from './B03-SH02';
import {shot as b03sh03} from './B03-SH03';
import {shot as b03sh04} from './B03-SH04';
import {shot as b03sh05} from './B03-SH05';
import {shot as b03sh06} from './B03-SH06';
import {shot as b04sh01} from './B04-SH01';
import {shot as b04sh04} from './B04-SH04';

// EDU-EP54-SHORT hard batch inventory (Boss W5.2, 29 Nov 2026): the only importer of the hard shot files (one shot, one file).
export const hardShots: Partial<Record<Shot54, ShotFn>> = {
  'B01-SH01': b01sh01, 'B01-SH02': b01sh02, 'B01-SH03': b01sh03, 'B01-SH04': b01sh04, 'B02-SH05': b02sh05, 'B03-SH02': b03sh02,
  'B03-SH03': b03sh03, 'B03-SH04': b03sh04, 'B03-SH05': b03sh05, 'B03-SH06': b03sh06, 'B04-SH01': b04sh01, 'B04-SH04': b04sh04,
};
