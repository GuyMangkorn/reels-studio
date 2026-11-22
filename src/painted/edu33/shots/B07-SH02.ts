import {cctvHold} from '../../kit/cctv';
import {CctvShelfChrome, cctvStyle, paintCctvShelf} from '../cctv-plate';
import {defineEp33Plate} from '../plate';

export default defineEp33Plate('B07-SH02', {
  paper: '#2c3a52', clock: cctvHold,
  canvasStyle: () => cctvStyle({zoom: 2.2, centre: [613, 480], blur: 1.55}),
  Overlay: CctvShelfChrome,
  paint: paintCctvShelf,
});
