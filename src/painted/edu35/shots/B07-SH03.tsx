import {mixYCam} from '../../kit/ycam';
import {LF_MU_CAM} from '../looks3';
import {MEASURE} from '../measure';
import {defineEp35Plate} from '../plate';
import {MU, paintCase, paintMUBack} from '../sets2b';
import {DEG, easeInOut, lin} from '../village35';

const ENTRY = {...LF_MU_CAM, x: 0.9, y: 1.3, z: 2.8, yaw: -18 * DEG};

export default defineEp35Plate('B07-SH03', {
  paper: MU.wall,
  paint: (p, L) => {
    const cam = mixYCam(ENTRY, LF_MU_CAM, (1 - Math.cos(Math.PI * lin(L, 0, 77))) / 2);
    const light = easeInOut(lin(L, 64, 77));
    paintMUBack(p, cam);
    const flake = paintCase(p, cam, light);
    if (flake) MEASURE['B07-SH03-case'] = {width: Math.round(flake.box[2] - flake.box[0]), cameraX: cam.x, cameraY: cam.y, cameraZ: cam.z, light};
  },
});
