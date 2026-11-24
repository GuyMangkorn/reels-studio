import {defineEp44Plate, span} from '../plate';
import {INSERT_PAPER, insertLabel, paintTongueInsert, pushAbout} from '../inserts';

// B02-SH03: INSERT-TONGUE [408, 551), scissors snip the gel only; sour drops seep through the patches (A08, `inserts.tsx`). Fixed plane; picture-stage push 1.00 -> 1.06 about (540, 830) over the shot; label 'ภาพจำลอง' held still.
const ID = 'B02-SH03';
const picture = (L: number) => pushAbout(1 + 0.06 * span(L, 0, 142), 540, 830);
export default defineEp44Plate(ID, {paper: INSERT_PAPER, paint: paintTongueInsert, picture, overlay: (L) => insertLabel(picture(L))});
