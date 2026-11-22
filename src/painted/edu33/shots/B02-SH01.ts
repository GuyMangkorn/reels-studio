import {paintCatAction} from '../pet-actions';
import {ease, paintPet, shotCamera, defineEp33Plate} from '../plate';
import {paintEvidence, paintFallingStuffing, paintRoom, ROOM_CAM} from '../room';

const to = {...ROOM_CAM, x: -1.25, z: 2.30, yaw: 26 * Math.PI / 180, f: 810};

export default defineEp33Plate('B02-SH01', {
  
  paper: '#b9aa91',
  paint(p, f) {
    const c = shotCamera(ROOM_CAM, to, f, 0, 107);
    paintRoom(p, c, {chartNumbers: true});
    paintEvidence(p, c, {
      chalk: ease(f, 96, 106), tag: ease(f, 104, 107),
    });
    paintCatAction(p, c, {frame: f, pose: {lid: .5}, tufts: 2});
    paintPet(p, c, 'khaotu', {mouth: f < 74 ? 'open' : 'closed', guilt: .12 * ease(f, 66, 80), wag: .4}, undefined, f / 30);
    paintFallingStuffing(p, c, ease(f, 84, 104));
  },
});
