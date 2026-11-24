import {defineEp44Plate, span} from '../plate';
import {INSERT_PAPER, insertLabel, paintCanInsert, pushAbout} from '../inserts';

// B05-SH02: INSERT-CAN [1406, 1510), heat makes the scissors droop and fold shut (A08, `inserts.tsx`). Fixed plane; picture-stage push 1.00 -> 1.05 about (540, 760) over the shot; label 'ภาพจำลอง' held still.
const ID = 'B05-SH02';
const picture = (L: number) => pushAbout(1 + 0.05 * span(L, 0, 103), 540, 760);
export default defineEp44Plate(ID, {paper: INSERT_PAPER, paint: paintCanInsert, picture, overlay: (L) => insertLabel(picture(L))});
