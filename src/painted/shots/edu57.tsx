import type {PaintedShot} from '../shot';
import b01sh01 from '../edu57/shots/B01-SH01';
import b01sh02 from '../edu57/shots/B01-SH02';
import b01sh03 from '../edu57/shots/B01-SH03';
import b01sh04 from '../edu57/shots/B01-SH04';
import b01sh05 from '../edu57/shots/B01-SH05';
import b01sh06 from '../edu57/shots/B01-SH06';
import b02sh01 from '../edu57/shots/B02-SH01';
import b02sh02 from '../edu57/shots/B02-SH02';
import b02sh03 from '../edu57/shots/B02-SH03';
import b03sh01 from '../edu57/shots/B03-SH01';
import b03sh02 from '../edu57/shots/B03-SH02';
import b03sh03 from '../edu57/shots/B03-SH03';
import b03sh04 from '../edu57/shots/B03-SH04';
import b04sh01 from '../edu57/shots/B04-SH01';
import b04sh02 from '../edu57/shots/B04-SH02';
import b04sh03 from '../edu57/shots/B04-SH03';
import b04sh04 from '../edu57/shots/B04-SH04';
import b04sh05 from '../edu57/shots/B04-SH05';
import b05sh01 from '../edu57/shots/B05-SH01';
import b05sh02 from '../edu57/shots/B05-SH02';
import b05sh03 from '../edu57/shots/B05-SH03';
import b05sh04 from '../edu57/shots/B05-SH04';

// EDU-EP57-SHORT painted plates (Boss W5.2, easy batches A-C and hard batches D-E, 3 Dec 2026): one file per shot, registry ID `EDU57-<shot id>`; the inventory lists the shot files so the scene cache isolates their dependencies.
export const edu57Shots: PaintedShot[] = [b01sh01, b01sh02, b01sh03, b01sh04, b01sh05, b01sh06, b02sh01, b02sh02, b02sh03, b03sh01, b03sh02, b03sh03, b03sh04, b04sh01, b04sh02, b04sh03, b04sh04, b04sh05, b05sh01, b05sh02, b05sh03, b05sh04];
