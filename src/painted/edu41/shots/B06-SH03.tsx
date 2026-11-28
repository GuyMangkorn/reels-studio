import {LF_BUS_CAM, lfBus} from '../looks';
import {camMove, easeInOut, shot41, span, type CamLine} from '../shot41';
import {C} from '../set';

// B06-SH03 (Boss W5.2 batch B, 28 Nov 2026; BOARD-R2): "อ้าว หมดแล้วเหรอ…". = LF-BUS (v6) in motion, slow push to `LF_BUS_CAM`. DRIVER: torso
// turns 25 deg to his left local 0-10, head to left profile local 2-12 (the profile head from local 7), brows up from local 4, eyes down on
// the crushed cup from 12, mouth on the line local 4-56; both hands stay on the rim. PAO on the top step: eyes on the driver, a weak nod local
// 46-54. The turn starts at 0.65 (16 deg): at 0 the kit's back view mirrors the rim targets and his RIGHT arm shot out sideways. M4: the profile head scaled 0.85 (target <= 1.3 x PAO's head on screen at the end).
const ID = 'B06-SH03';
const A: CamLine = [-0.2, 1.4, -1.0, 168, 820, 590], B: CamLine = [-0.19, 1.4, -0.93, 168, 850, 590];
void LF_BUS_CAM;
export const shot = shot41(ID, C.busIn, (p, f) => {
  const c = camMove(A, B, easeInOut(f / 61)), talk = f >= 4 && f < 56 ? 0.15 + 0.4 * Math.abs(Math.sin((f - 4) * 0.85)) : 0.08;
  lfBus(c, {id: ID, turn: 0.65 + 0.35 * easeInOut(span(f, 0, 10)), profile: f >= 7, headK: 0.85, brows: f >= 4, look: f >= 12 ? [-0.5, 0.9] : [-0.9, 0], mouth: talk, paoNod: 0.06 * Math.sin(Math.PI * span(f, 46, 54))}).paint(p);
});
