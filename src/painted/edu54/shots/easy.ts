import type {Shot54, ShotFn} from '../shots54';
import {shot as b01sh05} from './B01-SH05';
import {shot as b02sh01} from './B02-SH01';
import {shot as b02sh02} from './B02-SH02';
import {shot as b02sh03} from './B02-SH03';
import {shot as b02sh04} from './B02-SH04';
import {shot as b02sh06} from './B02-SH06';
import {shot as b03sh01} from './B03-SH01';
import {shot as b03sh07} from './B03-SH07';
import {shot as b04sh02} from './B04-SH02';
import {shot as b04sh03} from './B04-SH03';

// EDU-EP54-SHORT easy batch inventory (boss-apply, W5.2): add `shots/<ID>.ts` files and list them here; never edit the hard shot files.
export const easyShots: Partial<Record<Shot54, ShotFn>> = {
  'B01-SH05': b01sh05, 'B02-SH01': b02sh01, 'B02-SH02': b02sh02, 'B02-SH03': b02sh03, 'B02-SH04': b02sh04, 'B02-SH06': b02sh06,
  'B03-SH01': b03sh01, 'B03-SH07': b03sh07, 'B04-SH02': b04sh02, 'B04-SH03': b04sh03,
};
